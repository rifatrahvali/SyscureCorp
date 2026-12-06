const VIEWER_DIR_SEGMENTS = [
  '00 - Kurumsal Yönetim',
  '02 - Ofis ve Fiziksel Yerleşim',
  '3B Sanal Ofis',
];

export function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function stripAngleAndDecode(raw) {
  let s = String(raw || '').trim();
  if (s.startsWith('<') && s.endsWith('>')) {
    s = s.slice(1, -1).trim();
  }
  return s;
}

function splitHash(href) {
  const idx = href.indexOf('#');
  if (idx === -1) return { path: href, hash: '' };
  return { path: href.slice(0, idx), hash: href.slice(idx + 1) };
}

function safeDecode(segment) {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

function resolveSegments(baseSegments, relPath) {
  const decoded = safeDecode(relPath).replaceAll('\\', '/');
  if (!decoded || decoded.includes('\0') || decoded.startsWith('/')) {
    return null;
  }
  const stack = [...baseSegments];
  const parts = decoded.split('/');
  for (const rawPart of parts) {
    const part = safeDecode(rawPart);
    if (part.includes('/') || part.includes('\\') || part.includes('\0')) {
      return null;
    }
    if (!part || part === '.') continue;
    if (part === '..') {
      if (stack.length === 0) return null;
      stack.pop();
    } else {
      stack.push(part);
    }
  }
  return stack;
}

function relativeFromViewer(targetSegments) {
  let common = 0;
  while (
    common < VIEWER_DIR_SEGMENTS.length &&
    common < targetSegments.length &&
    VIEWER_DIR_SEGMENTS[common] === targetSegments[common]
  ) {
    common += 1;
  }
  const ups = Array(VIEWER_DIR_SEGMENTS.length - common).fill('..');
  const downs = targetSegments.slice(common);
  return [...ups, ...downs].join('/');
}

function encodePathSegments(relPath) {
  return relPath
    .split('/')
    .map((seg) => (seg === '.' || seg === '..' ? seg : encodeURIComponent(seg)))
    .join('/');
}

export function isExternalHref(href) {
  return /^(?:[a-zA-Z][a-zA-Z0-9+.-]*:|\/\/)/.test(href);
}

/**
 * Validates and resolves a `?doc=` parameter (relative to `3B Sanal Ofis/`).
 * Returns null if the path is missing, external, traverses above repo root, or is not `.md`.
 */
export function resolveDocRequest(rawDocParam) {
  const cleaned = stripAngleAndDecode(rawDocParam);
  const decoded = safeDecode(cleaned).replaceAll('\\', '/');
  if (!decoded || decoded.startsWith('/') || decoded.includes('\0') || isExternalHref(decoded)) {
    return null;
  }
  const { path, hash } = splitHash(cleaned);
  const decodedPath = splitHash(decoded).path;
  if (!decodedPath.toLowerCase().endsWith('.md')) {
    return null;
  }
  const repoSegments = resolveSegments(VIEWER_DIR_SEGMENTS, path);
  if (!repoSegments || repoSegments.length === 0) {
    return null;
  }
  const viewerRelPath = relativeFromViewer(repoSegments);
  return {
    repoPath: repoSegments.join('/'),
    repoSegments,
    viewerRelPath,
    fetchUrl: './' + encodePathSegments(viewerRelPath),
    hash: safeDecode(hash),
  };
}

/**
 * Resolves a link found inside `currentViewerRelPath` to either `belge.html?doc=...`
 * (for `.md` files) or a safe relative asset URL (for `.svg`, `.png`, etc.).
 */
export function resolveMarkdownHref(rawHref, currentViewerRelPath) {
  const cleaned = stripAngleAndDecode(rawHref);
  if (!cleaned) return { href: '#', external: false, isDoc: false };
  if (cleaned.startsWith('#')) {
    return { href: `#${encodeURIComponent(cleaned.slice(1))}`, external: false, isDoc: false };
  }
  if (/^https?:\/\//i.test(cleaned)) {
    return { href: cleaned, external: true, isDoc: false };
  }
  if (isExternalHref(cleaned)) {
    return { href: '#', external: false, isDoc: false };
  }

  const { path, hash } = splitHash(cleaned);
  const currentInfo = resolveDocRequest(currentViewerRelPath);
  const baseSegments = currentInfo ? currentInfo.repoSegments.slice(0, -1) : VIEWER_DIR_SEGMENTS;
  const targetSegments = resolveSegments(baseSegments, path);
  if (!targetSegments || targetSegments.length === 0) {
    return { href: '#', external: false, isDoc: false };
  }

  const viewerRel = relativeFromViewer(targetSegments);
  if (path.toLowerCase().endsWith('.md')) {
    const hashPart = hash ? `#${encodeURIComponent(safeDecode(hash))}` : '';
    return {
      href: `./belge.html?doc=${encodeURIComponent(viewerRel)}${hashPart}`,
      external: false,
      isDoc: true,
    };
  }

  return {
    href: './' + encodePathSegments(viewerRel) + (hash ? `#${encodeURIComponent(hash)}` : ''),
    external: false,
    isDoc: false,
  };
}

export function toDocViewerHref(viewerRelHref) {
  const cleaned = stripAngleAndDecode(viewerRelHref);
  const { path, hash } = splitHash(cleaned);
  const hashPart = hash ? `#${encodeURIComponent(safeDecode(hash))}` : '';
  return `./belge.html?doc=${encodeURIComponent(path)}${hashPart}`;
}

export function slugifyHeading(text) {
  return String(text)
    .toLocaleLowerCase('tr-TR')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

function renderFormattedSegment(raw, currentViewerRelPath) {
  let out = escapeHtml(raw);
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  out = out.replace(/(^|[\s(>])_([^_]+)_([\s).,;:<]|$)/g, '$1<em>$2</em>$3');
  return out;
}

/**
 * Renders inline Markdown safely (HTML-escaping all plain text first).
 */
export function renderInline(text, currentViewerRelPath = '') {
  const input = String(text || '');
  const tokens = [];
  let cursor = 0;

  // Tokenize inline code, images, and links first so markdown syntax inside them stays intact.
  const pattern =
    /`([^`]+)`|!\[([^\]]*)\]\((<[^>]+>|[^)\s]+)\)|\[([^\]]+)\]\((<[^>]+>|[^)\s]+)\)/g;
  let match;

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > cursor) {
      tokens.push(renderFormattedSegment(input.slice(cursor, match.index), currentViewerRelPath));
    }

    if (match[1] !== undefined) {
      tokens.push(`<code>${escapeHtml(match[1])}</code>`);
    } else if (match[2] !== undefined) {
      const resolved = resolveMarkdownHref(match[3], currentViewerRelPath);
      tokens.push(
        `<figure class="md-figure"><img src="${escapeHtml(resolved.href)}" alt="${escapeHtml(match[2])}" loading="lazy" /><figcaption>${escapeHtml(match[2])}</figcaption></figure>`
      );
    } else {
      const labelHtml = renderFormattedSegment(match[4], currentViewerRelPath);
      const resolved = resolveMarkdownHref(match[5], currentViewerRelPath);
      const attrs = resolved.external
        ? ' target="_blank" rel="noopener noreferrer"'
        : '';
      tokens.push(`<a href="${escapeHtml(resolved.href)}"${attrs}>${labelHtml}</a>`);
    }

    cursor = pattern.lastIndex;
  }

  if (cursor < input.length) {
    tokens.push(renderFormattedSegment(input.slice(cursor), currentViewerRelPath));
  }

  return tokens.join('');
}

function parseTableCells(line) {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  return trimmed.split('|').map((cell) => cell.trim());
}

function isTableSeparator(line) {
  const cells = parseTableCells(line);
  return cells.length > 0 && cells.every((c) => /^:?-{3,}:?$/.test(c));
}

function isBlockStart(lines, idx) {
  const line = lines[idx];
  const trimmed = line.trim();
  if (!trimmed) return true;
  if (/^```/.test(trimmed)) return true;
  if (/^#{1,4}\s+/.test(trimmed)) return true;
  if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(trimmed)) return true;
  if (/^>\s?/.test(trimmed)) return true;
  if (/^\s*[-*]\s+/.test(line)) return true;
  if (/^\s*\d+\.\s+/.test(line)) return true;
  if (/^!\[[^\]]*\]\((<[^>]+>|[^)\s]+)\)$/.test(trimmed)) return true;
  if (
    trimmed.includes('|') &&
    idx + 1 < lines.length &&
    isTableSeparator(lines[idx + 1])
  ) {
    return true;
  }
  return false;
}

/**
 * Renders full Markdown text into semantic HTML with SyscureCorp link rewriting.
 */
export function renderMarkdown(mdText, options = {}) {
  const currentDoc = options.currentDoc || '';
  const lines = String(mdText || '').replace(/\r\n?/g, '\n').split('\n');
  const html = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim();
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      const langClass = lang ? ` class="lang-${escapeHtml(lang)}"` : '';
      html.push(`<pre><code${langClass}>${escapeHtml(codeLines.join('\n'))}</code></pre>`);
      continue;
    }

    // Heading (# - ####)
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const rawHeading = headingMatch[2].trim();
      const slug = slugifyHeading(rawHeading);
      html.push(`<h${level} id="${escapeHtml(slug)}">${renderInline(rawHeading, currentDoc)}</h${level}>`);
      i += 1;
      continue;
    }

    // Horizontal rule
    if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      html.push('<hr />');
      i += 1;
      continue;
    }

    // Blockquote
    if (/^>\s?/.test(trimmed)) {
      const quoteLines = [];
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i += 1;
      }
      html.push(`<blockquote><p>${renderInline(quoteLines.join(' '), currentDoc)}</p></blockquote>`);
      continue;
    }

    // GFM Table
    if (trimmed.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = parseTableCells(line);
      const alignments = parseTableCells(lines[i + 1]).map((c) => {
        if (c.startsWith(':') && c.endsWith(':')) return 'center';
        if (c.endsWith(':')) return 'right';
        return 'left';
      });
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().includes('|') && lines[i].trim() !== '') {
        rows.push(parseTableCells(lines[i]));
        i += 1;
      }
      const thead = `<thead><tr>${headers
        .map((h, idx) => `<th style="text-align:${alignments[idx] || 'left'}">${renderInline(h, currentDoc)}</th>`)
        .join('')}</tr></thead>`;
      const tbody = `<tbody>${rows
        .map(
          (row) =>
            `<tr>${headers
              .map(
                (_, idx) =>
                  `<td style="text-align:${alignments[idx] || 'left'}">${renderInline(row[idx] || '', currentDoc)}</td>`
              )
              .join('')}</tr>`
        )
        .join('')}</tbody>`;
      html.push(`<div class="table-wrap"><table>${thead}${tbody}</table></div>`);
      continue;
    }

    // Lists (ul / ol)
    if (/^\s*[-*]\s+/.test(line) || /^\s*\d+\.\s+/.test(line)) {
      const isOrdered = /^\s*\d+\.\s+/.test(line);
      const tag = isOrdered ? 'ol' : 'ul';
      const itemPattern = isOrdered ? /^\s*\d+\.\s+(.+)$/ : /^\s*[-*]\s+(.+)$/;
      const items = [];
      while (i < lines.length) {
        const m = lines[i].match(itemPattern);
        if (!m) break;
        items.push(`<li>${renderInline(m[1].trim(), currentDoc)}</li>`);
        i += 1;
      }
      html.push(`<${tag}>${items.join('')}</${tag}>`);
      continue;
    }

    // Standalone image line
    if (/^!\[[^\]]*\]\((<[^>]+>|[^)\s]+)\)$/.test(trimmed)) {
      html.push(renderInline(trimmed, currentDoc));
      i += 1;
      continue;
    }

    // Paragraph
    const paraLines = [];
    while (i < lines.length && !isBlockStart(lines, i)) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    if (paraLines.length > 0) {
      html.push(`<p>${renderInline(paraLines.join(' '), currentDoc)}</p>`);
    } else {
      i += 1;
    }
  }

  return html.join('\n');
}

/**
 * Extracts a compact structured summary from a SyscureCorp person profile or unit card
 * without duplicating data out of the authoritative Markdown file.
 */
export function extractDocSummary(mdText, currentDoc = '') {
  const lines = String(mdText || '').replace(/\r\n?/g, '\n').split('\n');
  let title = '';
  const metadata = [];
  const sections = [];
  let currentSection = null;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) continue;

    if (!title && trimmed.startsWith('# ')) {
      title = trimmed.slice(2).trim();
      continue;
    }

    const secMatch = trimmed.match(/^##\s+(.+)$/);
    if (secMatch) {
      currentSection = { heading: secMatch[1].trim(), paragraphs: [], bullets: [], rows: [] };
      sections.push(currentSection);
      continue;
    }

    if (!currentSection) {
      const kvMatch = trimmed.match(/^(?:[-*]\s+)?\*\*([^*:]+):\*\*\s*(.+)$/);
      if (kvMatch) {
        const label = kvMatch[1].trim();
        const val = kvMatch[2].trim();
        if (label !== 'Şema') {
          metadata.push({
            label,
            valueHtml: renderInline(val, currentDoc),
          });
        }
      }
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      currentSection.bullets.push(renderInline(trimmed.replace(/^[-*]\s+/, ''), currentDoc));
    } else if (trimmed.startsWith('|') && !isTableSeparator(trimmed)) {
      const cells = parseTableCells(trimmed);
      if (cells.length > 0 && cells[0] !== 'Kişi') {
        currentSection.rows.push(renderInline(cells.slice(0, 2).join(' - '), currentDoc));
      }
    } else if (!trimmed.startsWith('![')) {
      currentSection.paragraphs.push(renderInline(trimmed, currentDoc));
    }
  }

  const pickSection = (names) =>
    sections.find((s) => names.some((n) => s.heading.toLocaleLowerCase('tr-TR').includes(n)));

  const roleSec = pickSection(['görev', 'amaç']);
  const limitsSec = pickSection(['sınır']);
  const teamSec = pickSection(['ekip', 'departman', 'direktörlük', 'direktör profili', 'genel müdür profili']);

  const summaryBlocks = [];
  if (roleSec) {
    const leadHtml = roleSec.paragraphs[0] || '';
    const bullets = roleSec.bullets.slice(0, 3);
    summaryBlocks.push({
      heading: roleSec.heading,
      leadHtml,
      bullets,
    });
  }
  if (teamSec && (teamSec.bullets.length > 0 || teamSec.rows.length > 0 || teamSec.paragraphs.length > 0)) {
    const items = teamSec.bullets.length > 0 ? teamSec.bullets : teamSec.rows;
    summaryBlocks.push({
      heading: teamSec.heading,
      leadHtml: items.length === 0 ? teamSec.paragraphs[0] || '' : '',
      bullets: items.slice(0, 4),
    });
  }
  if (limitsSec && (limitsSec.bullets.length > 0 || limitsSec.paragraphs.length > 0)) {
    summaryBlocks.push({
      heading: limitsSec.heading,
      leadHtml: limitsSec.bullets.length === 0 ? limitsSec.paragraphs[0] || '' : '',
      bullets: limitsSec.bullets.slice(0, 3),
    });
  }

  return {
    title,
    metadata,
    blocks: summaryBlocks,
  };
}

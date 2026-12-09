#!/usr/bin/env python3
"""Sync Codex agent TOML definitions (.codex/agents/*.toml) to Antigravity
(.agents/agents/*.md) and OpenCode (.opencode/agents/*.md) definitions.

Usage:
  python3 .agents/sync_agents.py          # Generate/update .agents/agents/*.md and .opencode/agents/*.md
  python3 .agents/sync_agents.py --check  # Verify both targets match .codex/agents/*.toml
"""

from __future__ import annotations

import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
CODEX_DIR = ROOT / ".codex" / "agents"
AGY_DIR = ROOT / ".agents" / "agents"
OPENCODE_DIR = ROOT / ".opencode" / "agents"

# Temporarily use Muse's free tier for all OpenCode roles.
OPENCODE_MAIN_MODEL = "opencode/muse-ember-1.1-free"
OPENCODE_FAST_MODEL = OPENCODE_MAIN_MODEL

READ_ONLY_TOOLS = [
    "read_file",
    "run_command",
    "search_web",
]

VERIFIER_TOOLS = [
    "read_file",
    "run_command",
]

WORKER_TOOLS = [
    "read_file",
    "edit_file",
    "write_file",
    "run_command",
]

SPECIALIST_TOOLS = [
    "read_file",
    "edit_file",
    "write_file",
    "run_command",
    "search_web",
]


def tools_for_agent(name: str) -> list[str]:
    if name == "explorer":
        return READ_ONLY_TOOLS
    if name == "verifier":
        return VERIFIER_TOOLS
    if name == "worker":
        return WORKER_TOOLS
    return SPECIALIST_TOOLS


def parse_simple_toml(text: str, path: pathlib.Path) -> dict[str, str]:
    """Minimal, strict TOML parser for flat string/multiline-string agent files."""
    data: dict[str, str] = {}
    i = 0
    n = len(text)

    while i < n:
        # Skip whitespace and comments
        while i < n and text[i] in " \t\r\n":
            i += 1
        if i >= n:
            break
        if text[i] == "#":
            while i < n and text[i] != "\n":
                i += 1
            continue

        # Parse key
        key_start = i
        while i < n and (text[i].isalnum() or text[i] in "_-"):
            i += 1
        key = text[key_start:i]
        if not key:
            raise ValueError(f"{path}: unexpected character at offset {i}")

        while i < n and text[i] in " \t":
            i += 1
        if i >= n or text[i] != "=":
            raise ValueError(f"{path}: expected '=' after key {key!r}")
        i += 1
        while i < n and text[i] in " \t":
            i += 1

        # Parse multiline basic string """...""" or single-line basic string "..."
        if text.startswith('"""', i):
            i += 3
            if i < n and text[i] == "\r":
                i += 1
            if i < n and text[i] == "\n":
                i += 1
            end = text.find('"""', i)
            if end == -1:
                raise ValueError(f"{path}: unterminated multiline string for {key!r}")
            raw = text[i:end]
            # Standard basic string escapes if present
            val = raw.replace("\\n", "\n").replace("\\t", "\t").replace('\\"', '"').replace("\\\\", "\\")
            i = end + 3
        elif i < n and text[i] == '"':
            # Use JSON string decoding for standard single-line basic TOML string
            j = i + 1
            while j < n:
                if text[j] == "\\":
                    j += 2
                    continue
                if text[j] == '"':
                    break
                j += 1
            if j >= n or text[j] != '"':
                raise ValueError(f"{path}: unterminated string for {key!r}")
            val = json.loads(text[i : j + 1])
            i = j + 1
        else:
            raise ValueError(f"{path}: unsupported value syntax for {key!r}")

        data[key] = val

    return data


def render_agent_md(agent: dict[str, str]) -> str:
    name = agent["name"].strip()
    description = agent["description"].strip()
    instructions = agent["developer_instructions"].strip()
    tools = tools_for_agent(name)

    lines = [
        "---",
        f"name: {json.dumps(name, ensure_ascii=False)}",
        f"description: {json.dumps(description, ensure_ascii=False)}",
        "model: inherit",
        "tools:",
        *[f"  - {tool}" for tool in tools],
        "mainAgent: false",
        "subagent: true",
        "---",
        "",
        f"<!-- Kaynak: .codex/agents/{name}.toml (python3 .agents/sync_agents.py ile üretilir) -->",
        "",
        instructions,
        "",
    ]
    return "\n".join(lines)


def render_opencode_agent_md(agent: dict[str, str]) -> str:
    name = agent["name"].strip()
    description = agent["description"].strip()
    instructions = agent["developer_instructions"].strip()
    model = OPENCODE_FAST_MODEL if name in ("explorer", "verifier") else OPENCODE_MAIN_MODEL

    lines = [
        "---",
        f"description: {json.dumps(description, ensure_ascii=False)}",
        "mode: subagent",
        f"model: {model}",
    ]
    if name in ("explorer", "verifier"):
        lines.extend(
            [
                "permission:",
                "  edit: deny",
                "  write: deny",
            ]
        )
    lines.extend(
        [
            "---",
            "",
            f"<!-- Kaynak: .codex/agents/{name}.toml (python3 .agents/sync_agents.py ile üretilir) -->",
            "",
            instructions,
            "",
        ]
    )
    return "\n".join(lines)


def verify_target(target_dir: pathlib.Path, label: str, expected: dict[str, str]) -> list[str]:
    if not target_dir.is_dir():
        return [f"Hata: {target_dir} klasörü yok ({label})."]
    actual_files = {p.name for p in target_dir.glob("*.md")}
    expected_files = set(expected.keys())

    missing = sorted(expected_files - actual_files)
    extra = sorted(actual_files - expected_files)
    mismatched = sorted(
        fname
        for fname in (expected_files & actual_files)
        if (target_dir / fname).read_text(encoding="utf-8") != expected[fname]
    )

    errors: list[str] = []
    if missing:
        errors.append(f"Eksik {label} ajanları: {', '.join(missing)}")
    if extra:
        errors.append(f"Fazla {label} ajanları: {', '.join(extra)}")
    if mismatched:
        errors.append(f"İçeriği güncel olmayan {label} ajanları: {', '.join(mismatched)}")
    return errors


def write_target(target_dir: pathlib.Path, expected: dict[str, str]) -> None:
    target_dir.mkdir(parents=True, exist_ok=True)
    for fname, content in expected.items():
        (target_dir / fname).write_text(content, encoding="utf-8")

    for existing in target_dir.glob("*.md"):
        if existing.name not in expected:
            existing.unlink()


def main(argv: list[str]) -> int:
    check_only = "--check" in argv
    if not CODEX_DIR.is_dir():
        print(f"Hata: {CODEX_DIR} bulunamadı.", file=sys.stderr)
        return 1

    toml_files = sorted(CODEX_DIR.glob("*.toml"))
    if not toml_files:
        print(f"Hata: {CODEX_DIR} altında .toml dosyası yok.", file=sys.stderr)
        return 1

    expected_agy: dict[str, str] = {}
    expected_opencode: dict[str, str] = {}
    for toml_path in toml_files:
        parsed = parse_simple_toml(toml_path.read_text(encoding="utf-8"), toml_path)
        for required in ("name", "description", "developer_instructions"):
            if required not in parsed or not parsed[required].strip():
                raise ValueError(f"{toml_path}: eksik zorunlu alan: {required}")
        name = parsed["name"].strip()
        if name != toml_path.stem:
            raise ValueError(f"{toml_path}: name ({name}) dosya adıyla ({toml_path.stem}) uyuşmuyor")
        expected_agy[f"{name}.md"] = render_agent_md(parsed)
        expected_opencode[f"{name}.md"] = render_opencode_agent_md(parsed)

    if check_only:
        errors = verify_target(AGY_DIR, "Antigravity", expected_agy)
        errors.extend(verify_target(OPENCODE_DIR, "OpenCode", expected_opencode))
        if errors:
            for err in errors:
                print(err, file=sys.stderr)
            return 1

        print(
            f"OK: {len(expected_agy)} Antigravity ve {len(expected_opencode)} OpenCode alt ajanı "
            ".codex/agents/*.toml ile tam eşleşiyor."
        )
        return 0

    write_target(AGY_DIR, expected_agy)
    write_target(OPENCODE_DIR, expected_opencode)

    print(
        f"Üretildi: {len(expected_agy)} Antigravity ({AGY_DIR.relative_to(ROOT)}) ve "
        f"{len(expected_opencode)} OpenCode ({OPENCODE_DIR.relative_to(ROOT)}) alt ajanı"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))

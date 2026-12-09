import type { OfficePickEntry, OfficeSceneData } from './office-geometry';

export interface OfficeSearchItem {
  entry: OfficePickEntry;
  title: string;
  detail: string;
  kindLabel: string;
  searchText: string;
}

/** Türkçe harfleri ve yazım farklarını aramada eşitler (İ/ı, ş/ğ/ü/ö/ç). */
export function normalizeSearchText(value: string): string {
  return value
    .toLocaleLowerCase('tr-TR')
    .replaceAll('ı', 'i')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function item(entry: OfficePickEntry, title: string, detail: string, kindLabel: string, fields: string[]): OfficeSearchItem {
  return { entry, title, detail, kindLabel, searchText: normalizeSearchText([title, detail, kindLabel, entry.id, ...fields].join(' ')) };
}

/** Arama dizini doğrulanmış sahne verisinden üretilir; ikinci bir kişi/birim listesi tutulmaz. */
export function buildOfficeSearchIndex(data: OfficeSceneData): OfficeSearchItem[] {
  // Bozuk/eksik veri modül yükünde uygulamayı düşürmemeli; sahne doğrulaması hatayı panelde gösterir.
  if (!data || !Array.isArray(data.rooms) || !Array.isArray(data.desks)) return [];
  const rooms = data.rooms.filter(Boolean);
  const desks = data.desks.filter(Boolean);
  const roomName = new Map(rooms.map(room => [room.id, room.name]));
  const items: OfficeSearchItem[] = [];

  for (const desk of desks) {
    const room = roomName.get(desk.roomId) ?? desk.roomId;
    const entry: OfficePickEntry = {
      kind: 'desk',
      id: desk.id,
      name: desk.name,
      roomId: desk.roomId,
      personId: desk.code,
      unitCode: desk.unitCode,
      unitName: desk.unitName,
    };
    const unit = desk.unitCode ? `${desk.unitCode}${desk.unitName ? ` - ${desk.unitName}` : ''}` : '';
    items.push(item(entry, desk.name, [unit, room].filter(Boolean).join(' · '), 'Kişi / masa', [desk.code, desk.unitCode ?? '', desk.unitName ?? '', room, desk.roomId]));
  }

  for (const room of rooms) {
    const entry: OfficePickEntry = { kind: 'room', id: room.id, name: room.name };
    const units = room.units ?? [];
    const detail = units.length ? units.map(unit => `${unit.code} - ${unit.name}`).join(' · ') : (room.category ?? '');
    items.push(item(entry, room.name, detail, 'Oda', [
      room.id,
      room.category ?? '',
      ...units.flatMap(unit => [unit.code, unit.name]),
      ...desks.filter(desk => desk.roomId === room.id).flatMap(desk => [desk.name, desk.code]),
    ]));
  }

  return items;
}

export function searchOfficeItems(items: readonly OfficeSearchItem[], query: string, limit = 8): OfficeSearchItem[] {
  const tokens = normalizeSearchText(query).split(/\s+/).filter(Boolean);
  const normalizedQuery = tokens.join(' ');
  if (!tokens.length) return [];

  const rank = (searchItem: OfficeSearchItem): number => {
    const id = normalizeSearchText(searchItem.entry.id);
    const title = normalizeSearchText(searchItem.title);
    if (id === normalizedQuery || title === normalizedQuery) return 0;
    if (title.startsWith(tokens[0])) return 1;
    return 2;
  };

  return items
    .filter(searchItem => tokens.every(token => searchItem.searchText.includes(token)))
    .sort((a, b) => rank(a) - rank(b) || a.title.localeCompare(b.title, 'tr-TR'))
    .slice(0, Math.max(0, limit));
}

import { createHash } from 'node:crypto';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';

const repoRoot = fileURLToPath(new URL('../../', import.meta.url));
const sourcePaths = {
  organization: '00 - Kurumsal Yönetim/01 - Şirket ve Organizasyon/01 - Organizasyon Şeması.md',
  catalog: '00 - Kurumsal Yönetim/01 - Şirket ve Organizasyon/02 - Birim Kataloğu.md',
  scene: '00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/ofis-sahnesi.json',
};

export function readCompanySources() {
  return Object.fromEntries(Object.entries(sourcePaths).map(([key, path]) =>
    [key, readFileSync(resolve(repoRoot, path), 'utf8')]));
}

function requireCondition(condition, message) {
  if (!condition) throw new Error(message);
}

function indexBy(items, key, label) {
  const index = new Map();
  for (const item of items) {
    const id = item[key];
    requireCondition(typeof id === 'string' && id.trim() !== '', `${label}: boş kimlik.`);
    requireCondition(!index.has(id), `${label}: yinelenen kimlik ${id}.`);
    index.set(id, item);
  }
  return index;
}

/** Türetilmiş yayın verisi; yetkili belgeleri değiştirmez ve ikinci bir kadro listesi tutmaz. */
export function deriveCompanyReference(sources) {
  const units = [...sources.catalog.matchAll(/^\| \[((?:ORG|DIR|DEP)-\d{3})\]\(<[^>]+>\) \| ([^|]+) \|/gm)]
    .map((match) => ({ code: match[1], name: match[2].trim() }));
  const unitIndex = indexBy(units, 'code', 'Birim');
  const tree = sources.organization.match(/```text\s*\n([\s\S]*?)```/)?.[1];
  requireCondition(tree, 'Organizasyon kadro ağacı bulunamadı.');
  const people = [];
  let currentUnit;
  for (const line of tree.split('\n')) {
    const person = line.match(/^[│├└─\s]*(P\d{3}) (.*?) - /u);
    if (!person) continue;
    const unit = line.match(/\[((?:ORG|DIR|DEP)-\d{3}) - ([^\]]+)\]/);
    if (unit) {
      requireCondition(unitIndex.get(unit[1])?.name === unit[2], `Organizasyon/birim adı uyuşmuyor: ${unit[1]}.`);
      currentUnit = unit[1];
    }
    requireCondition(currentUnit, `Kişinin birimi yok: ${person[1]} ${person[2]}.`);
    people.push({ id: person[1], name: person[2], unitCode: currentUnit });
  }
  const personIndex = indexBy(people, 'id', 'Kişi');
  const scene = JSON.parse(sources.scene);
  requireCondition(Array.isArray(scene.rooms) && Array.isArray(scene.desks) && Array.isArray(scene.fixtures), 'Sahne koleksiyonları eksik.');
  const rooms = scene.rooms.map(room => ({
    id: room.id, name: room.name, unitCodes: (room.units ?? []).map(unit => {
      requireCondition(unitIndex.get(unit.code)?.name === unit.name, `Sahne/birim adı uyuşmuyor: ${room.id}.`);
      return unit.code;
    }),
  }));
  const roomIndex = indexBy(rooms, 'id', 'Oda');
  const assignedPeople = new Set();
  const desks = scene.desks.map(desk => {
    const person = personIndex.get(desk.code);
    requireCondition(person && desk.id === desk.code && person.name === desk.name, `Sahne/kişi kimliği veya adı uyuşmuyor: ${desk.id}.`);
    requireCondition(person.unitCode === desk.unitCode && unitIndex.get(desk.unitCode)?.name === desk.unitName, `Masa/birim uyuşmuyor: ${desk.id}.`);
    requireCondition(roomIndex.has(desk.roomId), `Masanın odası yok: ${desk.id}.`);
    requireCondition(!assignedPeople.has(person.id), `Kişiye birden fazla masa atanmış: ${person.id}.`);
    assignedPeople.add(person.id);
    return { id: desk.id, personId: person.id, roomId: desk.roomId };
  });
  indexBy(desks, 'id', 'Masa');
  requireCondition(assignedPeople.size === people.length, 'Masası bulunmayan kişi var.');
  const fixtures = scene.fixtures.map(fixture => {
    requireCondition(roomIndex.has(fixture.roomId), `Donatının odası yok: ${fixture.id}.`);
    requireCondition(typeof fixture.type === 'string' && fixture.type.length > 0, `Donatı türü yok: ${fixture.id}.`);
    return { id: fixture.id, kind: fixture.type, roomId: fixture.roomId };
  });
  indexBy(fixtures, 'id', 'Donatı');
  requireCondition(people.length === 44 && units.length === 24 && rooms.length === 29 && desks.length === 44 && fixtures.length === 45,
    'Onaylı şirket/sahne başlangıç sayıları uyuşmuyor.');
  const revision = createHash('sha256').update(JSON.stringify(sources)).digest('hex');
  return { revision, reference: { people, units, rooms, desks, fixtures } };
}

export function generateCompanyReference() {
  const sources = readCompanySources();
  const data = deriveCompanyReference(sources);
  const output = resolve(repoRoot, 'app/src/core/generated/company-reference.json');
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, JSON.stringify(data, null, 2) + '\n');
  // Sahne geometrisi de aynı doğrulanmış JSON kaynağından build sırasında türetilir.
  const sceneOutput = resolve(repoRoot, 'app/src/scene/generated/office-scene.json');
  mkdirSync(dirname(sceneOutput), { recursive: true });
  writeFileSync(sceneOutput, sources.scene);
  console.log(`Şirket referansı doğrulandı: ${data.reference.people.length} kişi, ${data.reference.units.length} birim, ${data.reference.rooms.length} oda.`);
  return data;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) generateCompanyReference();

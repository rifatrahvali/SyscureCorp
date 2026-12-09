import { describe, expect, it } from 'vitest';
import scene from '../../src/scene/generated/office-scene.json';
import { validateOfficeSceneData } from '../../src/scene/office-geometry';
import { buildOfficeSearchIndex, searchOfficeItems } from '../../src/scene/office-search';

const index = buildOfficeSearchIndex(scene);

describe('ofis araması (APP-04.2.1)', () => {
  it('dizinde 44 kişi/masa ve 29 oda var; kimlikler tekil', () => {
    expect(index.filter(item => item.entry.kind === 'desk')).toHaveLength(44);
    expect(index.filter(item => item.entry.kind === 'room')).toHaveLength(29);
    expect(new Set(index.map(item => item.entry.id)).size).toBe(index.length);
  });

  it('bozuk girdide çökmeden boş dizin döner (modül yükü koruması)', () => {
    expect(buildOfficeSearchIndex({} as typeof scene)).toEqual([]);
    expect(buildOfficeSearchIndex({ rooms: [] } as unknown as typeof scene)).toEqual([]);
    expect(buildOfficeSearchIndex(null as unknown as typeof scene)).toEqual([]);
    expect(buildOfficeSearchIndex({ rooms: [null], desks: [] } as unknown as typeof scene)).toEqual([]);
    expect(buildOfficeSearchIndex({ rooms: [], desks: [null] } as unknown as typeof scene)).toEqual([]);
  });

  it('boş sorgu sonuç döndürmez', () => {
    expect(searchOfficeItems(index, '')).toEqual([]);
    expect(searchOfficeItems(index, '   ')).toEqual([]);
  });

  it('kişi adıyla kısmi ve büyük harfli arama bulur', () => {
    expect(searchOfficeItems(index, 'levent').map(item => item.entry.id)).toContain('P029');
    expect(searchOfficeItems(index, 'LEVENT').map(item => item.entry.id)).toContain('P029');
  });

  it('Türkçe karakter katlama ile ascii yazım da bulur', () => {
    const results = searchOfficeItems(index, 'cem aydin');
    expect(results.map(item => item.entry.id)).toContain('P038');
    expect(searchOfficeItems(index, 'Cem').map(item => item.entry.id)).toContain('P038');
  });

  it('birim koduyla o birimin kişilerini ve oda adıyla odayı bulur', () => {
    const desk = scene.desks.find(item => item.unitCode)!;
    const byUnit = searchOfficeItems(index, desk.unitCode!);
    expect(byUnit.map(item => item.entry.id)).toContain(desk.id);
    expect(searchOfficeItems(index, 'sistem odasi').map(item => item.entry.id)).toContain('room-06');
    expect(searchOfficeItems(index, 'room-06').map(item => item.entry.id)).toContain('room-06');
  });

  it('çok parçalı sorguda tüm parçalar bulunmalı; eşleşme yoksa boş döner ve sınır uygulanır', () => {
    expect(searchOfficeItems(index, 'levent xyz')).toEqual([]);
    expect(searchOfficeItems(index, 'a', 3)).toHaveLength(3);
    expect(searchOfficeItems(index, 'a', 0)).toEqual([]);
  });
});

describe('sahne verisi doğrulaması (APP-04.2.3 eksik dosya yolu)', () => {
  it('üretilmiş sahne geçerli; eksik/bozuk veri hata bildirir', () => {
    expect(validateOfficeSceneData(scene)).toEqual([]);
    expect(validateOfficeSceneData(null).length).toBeGreaterThan(0);
    expect(validateOfficeSceneData({ rooms: [] }).join(' ')).toContain('rooms');
    const broken = structuredClone(scene) as unknown as Record<string, unknown>;
    delete (broken.desks as Array<Record<string, unknown>>)[0].name;
    expect(validateOfficeSceneData(broken).join(' ')).toContain('desks[0].name');
  });
});

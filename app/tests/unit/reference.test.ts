import { describe, expect, it } from 'vitest';
import { deriveCompanyReference, readCompanySources } from '../../scripts/company-reference.mjs';

describe('Yetkili kaynaklardan şirket referansı', () => {
  it('44 kişiyi ve sahne ilişkilerini elle ikinci liste tutmadan eşler', () => {
    const { reference, revision } = deriveCompanyReference(readCompanySources());
    expect(reference.people).toHaveLength(44);
    expect(reference.units).toHaveLength(24);
    expect(reference.rooms).toHaveLength(29);
    expect(reference.desks).toHaveLength(44);
    expect(reference.fixtures).toHaveLength(45);
    expect(revision).toMatch(/^[a-f0-9]{64}$/);
  });

  it('kaynak aynıysa aynı referans sürümünü üretir', () => {
    const sources = readCompanySources();
    expect(deriveCompanyReference(sources)).toEqual(deriveCompanyReference(sources));
  });

  it.each(['name', 'unitCode', 'roomId', 'code'])('masanın %s alanı kaynakla çelişirse reddeder', (field) => {
    const sources = readCompanySources();
    const scene = JSON.parse(sources.scene);
    scene.desks[0][field] = 'uyumsuz';
    expect(() => deriveCompanyReference({ ...sources, scene: JSON.stringify(scene) })).toThrow();
  });

  it('yinelenen oda kimliğini reddeder', () => {
    const sources = readCompanySources();
    const scene = JSON.parse(sources.scene);
    scene.rooms[1].id = scene.rooms[0].id;
    expect(() => deriveCompanyReference({ ...sources, scene: JSON.stringify(scene) })).toThrow(/yinelenen/);
  });

  it('masası olmayan kişiyi ve eksik donatı odasını reddeder', () => {
    const sources = readCompanySources();
    const scene = JSON.parse(sources.scene);
    scene.desks.pop();
    expect(() => deriveCompanyReference({ ...sources, scene: JSON.stringify(scene) })).toThrow(/Masası/);
    const secondScene = JSON.parse(sources.scene);
    secondScene.fixtures[0].roomId = 'olmayan-oda';
    expect(() => deriveCompanyReference({ ...sources, scene: JSON.stringify(secondScene) })).toThrow(/Donatının/);
  });
});

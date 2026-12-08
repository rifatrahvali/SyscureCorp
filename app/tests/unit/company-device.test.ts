import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { companyReference } from '../../src/core/company-reference';
import { validateDeviceReferences, type SimulationDeviceRef } from '../../src/core/device-reference';

describe('çalışma zamanı cihaz kimlikleri', () => {
  const sample = JSON.parse(readFileSync(new URL('../../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/test-verileri/localstorage-v2-ornek.json', import.meta.url), 'utf8'));
  it('korunan örnekteki 20 cihazın uid ve oda ilişkisini yeniden numaralamadan kabul eder', () => {
    expect(sample.nodes).toHaveLength(20);
    expect(validateDeviceReferences(sample.nodes, companyReference)).toEqual([]);
  });
  const desk = companyReference.desks[0];
  const device: SimulationDeviceRef = { uid: 'sample-device', modelId: 'sample-model', roomId: desk.roomId, deskId: desk.id, personId: desk.personId };
  it('masa/kişi/oda ilişkisini birlikte kabul eder', () => {
    expect(validateDeviceReferences([device], companyReference)).toEqual([]);
  });
  it('oda dışı yerleşimde koordinat ister ve odaya bağlı masayı kabul etmez', () => {
    const free = { uid: 'free-device', modelId: 'sample-model', roomId: null, x: 10, y: 20 };
    expect(validateDeviceReferences([free], companyReference)).toEqual([]);
    expect(validateDeviceReferences([{ ...free, x: undefined }], companyReference).length).toBeGreaterThan(0);
    expect(validateDeviceReferences([{ ...free, deskId: desk.id }], companyReference).length).toBeGreaterThan(0);
  });
  it('aynı cihaz kimliğinin iki kez kullanılmasını ve boş kimliği reddeder', () => {
    expect(validateDeviceReferences([device, device], companyReference).length).toBeGreaterThan(0);
    expect(validateDeviceReferences([{ ...device, uid: ' ' }], companyReference).length).toBeGreaterThan(0);
  });
  it('eksik veya çelişkili oda, masa ve kişiyi reddeder', () => {
    for (const change of [{ roomId: 'missing' }, { deskId: 'missing' }, { personId: 'missing' }, { roomId: companyReference.rooms.find(room => room.id !== desk.roomId)!.id }]) {
      expect(validateDeviceReferences([{ ...device, ...change }], companyReference).length).toBeGreaterThan(0);
    }
  });
});

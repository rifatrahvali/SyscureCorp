import { describe, expect, it } from 'vitest';
import scene from '../../src/scene/generated/office-scene.json';
import { companyReference } from '../../src/core/company-reference';

describe('3B ofisin şirket kimlikleri', () => {
  it('çizimde kullanılan oda, masa, kişi ve donatı kimlikleri doğrulanmış referansla eşleşir', () => {
    expect(scene.rooms.map(room => room.id).sort()).toEqual(companyReference.rooms.map(room => room.id).sort());
    expect(scene.desks.map(desk => [desk.id, desk.code, desk.name, desk.roomId]).sort())
      .toEqual(companyReference.desks.map(desk => {
        const person = companyReference.people.find(person => person.id === desk.personId);
        return [desk.id, desk.personId, person?.name, desk.roomId];
      }).sort());
    expect(scene.fixtures.map(fixture => fixture.id).sort()).toEqual(companyReference.fixtures.map(fixture => fixture.id).sort());
    const serverRoom = scene.rooms.find(room => room.name === 'Sistem odası');
    expect(serverRoom?.id).toBe('room-06');
    expect(scene.fixtures.filter(fixture => fixture.roomId === serverRoom?.id && fixture.type === 'rack-placeholder')).toHaveLength(2);
  });
});

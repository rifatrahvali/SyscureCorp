import type { CompanyReference } from './company-contract';

/** Çalışma zamanı kimliği; eski düğümlerin uid değeri yeniden numaralanmaz. */
export type DeviceId = string;
export interface SimulationDeviceRef {
  readonly uid: DeviceId
  readonly modelId: string
  readonly roomId: string | null
  readonly x?: number
  readonly y?: number
  readonly deskId?: string
  readonly personId?: string
}

/** Modül adaptörlerinin yerleştirme/aktarım sırasında kullanacağı kimlik kontrolü. */
export function validateDeviceReferences(devices: readonly SimulationDeviceRef[], reference: CompanyReference): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();
  for (const device of devices) {
    if (!device.uid.trim() || seen.has(device.uid)) errors.push(`Cihaz kimliği boş veya yineleniyor: ${device.uid}`);
    seen.add(device.uid);
    if (!device.modelId.trim()) errors.push(`Cihaz modeli eksik: ${device.uid}`);
    // Mevcut motor koridor/ortak alan cihazını roomId:null ve x/y ile saklar.
    if (device.roomId === null) {
      if (!Number.isFinite(device.x) || !Number.isFinite(device.y)) errors.push(`Oda dışı cihazın konumu eksik: ${device.uid}`);
    } else if (!reference.rooms.some(room => room.id === device.roomId)) errors.push(`Cihaz odası bulunamadı: ${device.uid}`);
    const desk = device.deskId === undefined ? undefined : reference.desks.find(item => item.id === device.deskId);
    if (device.deskId !== undefined && (!desk || desk.roomId !== device.roomId)) errors.push(`Cihazın masa/oda ilişkisi uyuşmuyor: ${device.uid}`);
    if (device.personId !== undefined && !reference.people.some(person => person.id === device.personId)) errors.push(`Cihazın kişisi bulunamadı: ${device.uid}`);
    if (desk && device.personId !== undefined && desk.personId !== device.personId) errors.push(`Cihazın masa/kişi ilişkisi uyuşmuyor: ${device.uid}`);
  }
  return errors;
}

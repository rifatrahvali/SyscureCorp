import { HARDWARE_CATALOG, type EngineHardwareModel } from './engine-adapter';

/**
 * Donanım kataloğunun yapısal görünümü (APP-07.1.1).
 * Cihaz/port/PoE/kapsama alanları motor kataloğundan okunur; ders
 * metinleri (*Tr özetleri) bu görünüme girmez — metinler rehber ve
 * BT belgelerindedir. Çizimden bağımsızdır.
 */
export interface DeviceModel {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly ports: number;
  readonly uplinkPorts: number;
  readonly totalPorts: number;
  readonly poeBudgetW: number;
  readonly maxPoePerPortW: number;
  readonly poeDrawW: number;
  readonly poeRequired: boolean;
  readonly wifi: boolean;
  readonly media: readonly string[];
  readonly layer: number;
  readonly isSwitchLike: boolean;
}

function toDeviceModel(raw: EngineHardwareModel): DeviceModel {
  const ports = raw.ports ?? 0;
  const uplinkPorts = raw.uplinkPorts ?? 0;
  return {
    id: raw.id,
    name: raw.name,
    category: raw.category,
    ports,
    uplinkPorts,
    totalPorts: ports + uplinkPorts,
    poeBudgetW: raw.poeBudgetW ?? 0,
    maxPoePerPortW: raw.maxPoePerPortW ?? 0,
    poeDrawW: raw.poeDrawW ?? 0,
    poeRequired: raw.poeRequired ?? false,
    wifi: raw.wifi ?? false,
    media: raw.media ?? [],
    layer: raw.layer ?? 0,
    isSwitchLike: raw.category === 'switch' || raw.category === 'core' || raw.isIdf === true,
  };
}

export function listDeviceModels(): DeviceModel[] {
  return Object.values(HARDWARE_CATALOG).map(toDeviceModel).sort((a, b) => a.id.localeCompare(b.id));
}

export function getDeviceModel(modelId: string): DeviceModel | undefined {
  const raw = HARDWARE_CATALOG[modelId];
  return raw ? toDeviceModel(raw) : undefined;
}

export function listDeviceModelsByCategory(category: string): DeviceModel[] {
  return listDeviceModels().filter(model => model.category === category);
}

/** Bir cihazın toplam PoE çekişi (W). PoE gerektirmeyen cihazlar 0 sayılmaz; katalog değeri korunur. */
export function poeDrawFor(modelId: string): number {
  return getDeviceModel(modelId)?.poeDrawW ?? 0;
}

export function totalPoeDraw(modelIds: readonly string[]): number {
  return modelIds.reduce((sum, modelId) => sum + poeDrawFor(modelId), 0);
}

/** Anahtarın PoE bütçesi, bağlı cihazların toplam çekişini karşılıyor mu? */
export function fitsPoeBudget(switchModelId: string, poweredModelIds: readonly string[]): boolean {
  const budget = getDeviceModel(switchModelId)?.poeBudgetW ?? 0;
  return totalPoeDraw(poweredModelIds) <= budget;
}

/** Kablolu bağlantı için iki model de RJ45 medya destekliyor mu? */
export function supportsCopperLink(fromModelId: string, toModelId: string): boolean {
  const from = getDeviceModel(fromModelId);
  const to = getDeviceModel(toModelId);
  return Boolean(from && to && from.media.includes('rj45') && to.media.includes('rj45'));
}

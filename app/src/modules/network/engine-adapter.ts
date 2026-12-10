import {
  createInitialStudioState as engineCreateInitialStudioState,
  evaluateNetworkState as engineEvaluateNetworkState,
  parseCidr as engineParseCidr,
  validateLinkCandidate as engineValidateLinkCandidate,
  HARDWARE_CATALOG as ENGINE_HARDWARE_CATALOG,
  DEFAULT_ACLS as ENGINE_DEFAULT_ACLS,
  DEFAULT_VLANS as ENGINE_DEFAULT_VLANS,
} from '../../../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/network-engine.js';

// Motor JS'inden taşınan yapısal tipler (ders metni alanları üst katmana geçmez).
export interface EngineHardwareModel {
  readonly id: string;
  readonly category: string;
  readonly name: string;
  readonly ports?: number;
  readonly uplinkPorts?: number;
  readonly poeBudgetW?: number;
  readonly maxPoePerPortW?: number;
  readonly poeDrawW?: number;
  readonly poeRequired?: boolean;
  readonly wifi?: boolean;
  readonly media?: string[];
  readonly layer?: number;
  readonly isIdf?: boolean;
}

export interface EngineVlanPlan {
  readonly id: number;
  readonly name: string;
  readonly subnet: string;
  readonly gateway: string;
  readonly dhcp: boolean;
}

export interface EngineAclRule {
  readonly id: string;
  readonly name: string;
  readonly srcVlan: number | string;
  readonly dstVlan: number | string;
  readonly protocol: string;
  readonly action: string;
  readonly enabled: boolean;
}

export interface EngineCidrInfo {
  readonly cidr: string;
  readonly prefix: number;
  readonly maskStr: string;
  readonly networkInt: number;
  readonly broadcastInt: number;
  readonly networkStr: string;
  readonly broadcastStr: string;
  readonly gatewayInt: number;
  readonly gatewayStr: string;
  readonly usableHosts: number;
  readonly maxClientHosts: number;
}

export interface EngineLinkValidation {
  readonly ok: boolean;
  readonly reasonTr?: string;
  readonly lengthM?: number;
}

export interface EngineNodeEval {
  readonly uid: string;
  readonly modelId: string;
  readonly powered: boolean;
  readonly linkUp: boolean;
  readonly ip: string | null;
  readonly subnet: string | null;
  readonly gateway: string | null;
  readonly vlanId: number | null;
  readonly usedPorts: number;
  readonly totalPorts: number;
  readonly poeUsedW: number;
  readonly poeBudgetW: number;
  readonly statusCode: string;
}

export interface EngineEvaluation {
  readonly nodeEval: Record<string, EngineNodeEval>;
  readonly metrics: {
    readonly totalNodes: number;
    readonly totalLinks: number;
    readonly endpointCount: number;
    readonly activeIpCount: number;
    readonly apipaCount: number;
    readonly unpoweredCount: number;
    readonly wifiCoveragePct: number;
    readonly fwReady: boolean;
  };
}

/**
 * Korunan prototip ağ motoruna tek giriş noktası (APP-07.1.1 sınırı).
 *
 * Uygulama kodu motoru yalnız bu adaptörden çağırır; motor dosyası
 * değiştirilmez. Ders metni alanları ortak sözleşme çıktılarına girmez;
 * bağlantı nedeni gibi kullanıcıya dönük motor metni yalnız ara katmanda
 * (topoloji/dilim) hata nedeni olarak taşınır, yapısal sonuçlar üst
 * katmanda kendi tipleriyle sunulur.
 */
export const HARDWARE_CATALOG: Record<string, EngineHardwareModel> = ENGINE_HARDWARE_CATALOG as unknown as Record<string, EngineHardwareModel>;
export const DEFAULT_VLANS: EngineVlanPlan[] = ENGINE_DEFAULT_VLANS as unknown as EngineVlanPlan[];
export const DEFAULT_ACLS: EngineAclRule[] = ENGINE_DEFAULT_ACLS as unknown as EngineAclRule[];

export interface EngineStudioStateLike {
  nodes: Array<Record<string, unknown>>;
  links: Array<Record<string, unknown>>;
  scaleMode: string;
}

export function createEngineStudioState(): EngineStudioStateLike {
  return engineCreateInitialStudioState() as unknown as EngineStudioStateLike;
}

export function validateEngineLink(
  state: EngineStudioStateLike,
  sceneData: unknown,
  fromUid: string,
  toUid: string,
  cableType: string,
): EngineLinkValidation {
  return engineValidateLinkCandidate(state, sceneData, fromUid, toUid, cableType);
}

export function evaluateEngineNetwork(state: unknown, sceneData: unknown): EngineEvaluation {
  return engineEvaluateNetworkState(state, sceneData) as EngineEvaluation;
}

export function parseEngineCidr(cidr: string): EngineCidrInfo | null {
  return engineParseCidr(cidr) as EngineCidrInfo | null;
}

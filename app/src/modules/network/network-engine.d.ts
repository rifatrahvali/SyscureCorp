declare module '../../../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/network-engine.js' {
  export interface EngineLinkValidation {
    readonly ok: boolean;
    readonly reasonTr?: string;
    readonly lengthM?: number;
  }

  export function createInitialStudioState(): {
    version: number;
    scaleMode: string;
    rfBand: string;
    nodes: Array<Record<string, unknown>>;
    links: Array<Record<string, unknown>>;
    vlans: Array<Record<string, unknown>>;
    acls: Array<Record<string, unknown>>;
    activeFault: unknown;
    packetTestCount: number;
    lastPacketTestOk: boolean;
  };

  export function validateLinkCandidate(
    state: { nodes: Array<Record<string, unknown>>; links: Array<Record<string, unknown>>; scaleMode?: string },
    sceneData: unknown,
    fromUid: string,
    toUid: string,
    cableType: string,
  ): EngineLinkValidation;
}

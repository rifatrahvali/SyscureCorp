import { createEngineStudioState, evaluateEngineNetwork, validateEngineLink, type EngineLinkValidation, type EngineStudioStateLike } from './engine-adapter';
import { getDeviceModel } from './hardware';

export interface TopologyNodeInput {
  readonly uid: string;
  readonly modelId: string;
  readonly roomId?: string;
  readonly x?: number;
  readonly y?: number;
  readonly label?: string;
  readonly vlanId?: number;
}

export interface TopologyLinkInput {
  readonly id?: string;
  readonly fromUid: string;
  readonly toUid: string;
  readonly cableType: string;
  readonly mode?: string;
  readonly vlanId?: number;
  readonly allowedVlans?: readonly number[];
}

/** Ortak şirket cihaz/bağlantı girdisinden motor stüdyo durumunu kurar (çizimden bağımsız). */
export function buildStudioState(nodes: readonly TopologyNodeInput[], links: readonly TopologyLinkInput[]): EngineStudioStateLike {
  const studio = createEngineStudioState();
  studio.nodes = nodes.map(node => ({
    uid: node.uid,
    modelId: node.modelId,
    roomId: node.roomId ?? null,
    x: node.x ?? 0,
    y: node.y ?? 0,
    label: node.label ?? node.uid,
    ...(node.vlanId !== undefined ? { vlanId: node.vlanId } : {}),
  }));
  studio.links = links.map((link, index) => ({
    id: link.id ?? `link-${index + 1}`,
    fromUid: link.fromUid,
    toUid: link.toUid,
    cableType: link.cableType,
    mode: link.mode ?? 'access',
    vlanId: link.vlanId ?? 40,
    ...(link.allowedVlans ? { allowedVlans: [...link.allowedVlans] } : {}),
  }));
  return studio;
}

export type LinkValidation = EngineLinkValidation;

/** Bağlantı adayını motor kurallarıyla doğrular (port/kablo/PoE/topoloji). */
export function validateLink(
  studio: EngineStudioStateLike,
  sceneData: unknown,
  fromUid: string,
  toUid: string,
  cableType: string,
): LinkValidation {
  return validateEngineLink(studio, sceneData, fromUid, toUid, cableType);
}

export interface TopologyNodeSummary {
  readonly uid: string;
  readonly modelId: string;
  readonly category: string;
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

export interface TopologyMetrics {
  readonly totalNodes: number;
  readonly totalLinks: number;
  readonly endpointCount: number;
  readonly activeIpCount: number;
  readonly apipaCount: number;
  readonly unpoweredCount: number;
  readonly wifiCoveragePct: number;
  readonly fwReady: boolean;
}

export interface TopologySummary {
  readonly nodes: Readonly<Record<string, TopologyNodeSummary>>;
  readonly metrics: TopologyMetrics;
}

/** Motor değerlendirmesinin yapısal özeti; ders metinleri ve aşama önerileri taşınmaz. */
export function evaluateTopology(studio: EngineStudioStateLike, sceneData: unknown): TopologySummary {
  const evaluation = evaluateEngineNetwork(studio, sceneData);
  const nodes: Record<string, TopologyNodeSummary> = {};
  for (const [uid, node] of Object.entries(evaluation.nodeEval)) {
    nodes[uid] = {
      uid,
      modelId: node.modelId,
      category: getDeviceModel(node.modelId)?.category ?? '',
      powered: node.powered,
      linkUp: node.linkUp,
      ip: node.ip,
      subnet: node.subnet,
      gateway: node.gateway,
      vlanId: node.vlanId,
      usedPorts: node.usedPorts,
      totalPorts: node.totalPorts,
      poeUsedW: node.poeUsedW,
      poeBudgetW: node.poeBudgetW,
      statusCode: node.statusCode,
    };
  }
  return {
    nodes,
    metrics: {
      totalNodes: evaluation.metrics.totalNodes,
      totalLinks: evaluation.metrics.totalLinks,
      endpointCount: evaluation.metrics.endpointCount,
      activeIpCount: evaluation.metrics.activeIpCount,
      apipaCount: evaluation.metrics.apipaCount,
      unpoweredCount: evaluation.metrics.unpoweredCount,
      wifiCoveragePct: evaluation.metrics.wifiCoveragePct,
      fwReady: evaluation.metrics.fwReady,
    },
  };
}

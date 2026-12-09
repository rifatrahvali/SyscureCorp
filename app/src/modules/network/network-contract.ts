import { parseEngineCidr } from './engine-adapter';
import type { TopologyLinkInput, TopologySummary } from './topology';

/**
 * Ağ modülünün ortak sözleşme çıktıları (APP-07.1.3).
 * Bağlantı özeti, IP atama, ağ geçidi erişimi ve paket yolu; diğer modüller
 * bu yapısal sonuçları tüketir, motorun ders metinlerine bağımlı olmaz.
 * Adresleme girdileri parametredir; senaryo değerleri BT belgesinden gelir.
 */
export interface ConnectionSummary {
  readonly deviceUid: string;
  readonly peerUid: string | null;
  readonly cableType: string | null;
  readonly powered: boolean;
  readonly linkUp: boolean;
  readonly ip: string | null;
  readonly subnet: string | null;
  readonly gateway: string | null;
  readonly vlanId: number | null;
  readonly statusCode: string;
}

export function summarizeConnections(topology: TopologySummary, links: readonly TopologyLinkInput[]): ConnectionSummary[] {
  return Object.values(topology.nodes)
    .filter(node => node.category === 'endpoint')
    .sort((a, b) => a.uid.localeCompare(b.uid))
    .map(node => {
      const link = links.find(item => item.fromUid === node.uid || item.toUid === node.uid);
      return {
        deviceUid: node.uid,
        peerUid: link ? (link.fromUid === node.uid ? link.toUid : link.fromUid) : null,
        cableType: link?.cableType ?? null,
        powered: node.powered,
        linkUp: node.linkUp,
        ip: node.ip,
        subnet: node.subnet,
        gateway: node.gateway,
        vlanId: node.vlanId,
        statusCode: node.statusCode,
      };
    });
}

function intToIp(value: number): string {
  return [(value >>> 24) & 255, (value >>> 16) & 255, (value >>> 8) & 255, value & 255].join('.');
}

export interface AddressAllocation {
  readonly ok: boolean;
  readonly ip: string | null;
  readonly gateway: string | null;
  readonly subnet: string | null;
  readonly message: string;
}

/** CIDR havuzunda ağ geçidi ve alınmış adresler hariç ilk boş istemci adresini verir. */
export function allocateAddress(cidr: string, takenIps: readonly string[]): AddressAllocation {
  const parsed = parseEngineCidr(cidr);
  if (!parsed) return { ok: false, ip: null, gateway: null, subnet: null, message: 'Geçersiz CIDR aralığı.' };
  const taken = new Set(takenIps);
  for (let host = parsed.networkInt + 2; host < parsed.broadcastInt; host++) {
    const candidate = intToIp(host);
    if (!taken.has(candidate)) {
      return { ok: true, ip: candidate, gateway: parsed.gatewayStr, subnet: parsed.cidr, message: 'Adres atandı.' };
    }
  }
  return { ok: false, ip: null, gateway: parsed.gatewayStr, subnet: parsed.cidr, message: 'Havuzda boş adres kalmadı.' };
}

export function isGatewayReachable(summary: ConnectionSummary): boolean {
  return summary.powered && summary.linkUp && summary.ip !== null && summary.gateway !== null;
}

export interface PacketPathSummary {
  readonly reachable: boolean;
  readonly path: readonly string[];
  readonly hops: number;
}

/**
 * Değerlendirilen bağlantı grafiğinde kaynak-hedef arası yolu özetler (deterministik BFS).
 * Erişilebilirlik yalnız kablo yoluna değil motor değerlendirmesine bağlıdır:
 * yoldaki tüm düğümler enerjili olmalı, uç düğmeler linkUp olmalıdır.
 * Enerji alamayan cihaz (ör. PoE'suz anahtara bağlı IP telefon) erişilemez sayılır;
 * fiziksel yol yine de path alanında tanıda görünür.
 */
export function findPacketPath(
  topology: TopologySummary,
  links: readonly TopologyLinkInput[],
  fromUid: string,
  toUid: string,
): PacketPathSummary {
  if (!(fromUid in topology.nodes) || !(toUid in topology.nodes)) {
    return { reachable: false, path: [], hops: 0 };
  }
  const adjacency = new Map<string, string[]>();
  for (const link of links) {
    for (const [a, b] of [[link.fromUid, link.toUid], [link.toUid, link.fromUid]] as const) {
      const list = adjacency.get(a) ?? [];
      if (!list.includes(b)) list.push(b);
      adjacency.set(a, list.sort());
    }
  }
  const visited = new Set([fromUid]);
  const queue: string[][] = [[fromUid]];
  while (queue.length > 0) {
    const path = queue.shift()!;
    const current = path[path.length - 1];
    if (current === toUid) {
      const nodesOnPath = path.map(uid => topology.nodes[uid]!);
      const allPowered = nodesOnPath.every(node => node.powered);
      // linkUp yalnız gerçek uç cihazlarda aranır; pasif patch panel gibi ara
      // düğmelerin link durumu trafiği tanımlamaz, enerjileri yeterlidir.
      const endpointUp = (node: (typeof nodesOnPath)[number]) => node.category !== 'endpoint' || node.linkUp;
      const endpointsUp = endpointUp(nodesOnPath[0]) && endpointUp(nodesOnPath[nodesOnPath.length - 1]);
      return { reachable: allPowered && endpointsUp, path, hops: path.length - 1 };
    }
    for (const next of adjacency.get(current) ?? []) {
      if (!visited.has(next)) {
        visited.add(next);
        queue.push([...path, next]);
      }
    }
  }
  return { reachable: false, path: [], hops: 0 };
}

/**
 * Stage 4 (#7) prototype: 5 toggleable BT service layers routed through corridors
 * into Sistem odası (Kabin 1 / Kabin 2). Pure-data route builder can run in Node
 * or browser; 3D mesh builder accepts `THREE` via dependency injection.
 */

const BT_SCOPE_GUIDE = {
  title: '00 - BT Hizmet Kapsamı ve Öncelik Sırası',
  kind: 'Kapsam Belgesi',
  href: '../../../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md',
};

export const IT_LAYER_DEFS = [
  {
    id: 'it-network',
    shortName: '1. Ağ ve Bağlantı',
    name: '1 - Ağ ve Bağlantı Altyapısı',
    color: '#1d6fa5',
    colorHex: 0x1d6fa5,
    elevation: 20,
    laneOffset: -12,
    targetRackId: 'rack-placeholder-01',
    targetRackLabel: 'Kabin 1 (Şematik)',
    responsibleUnits: [
      {
        code: 'DEP-013',
        name: 'Ağ ve İletişim Altyapısı',
        href: '../../../70 - Bilgi Teknolojileri Direktörlüğü/03 - Ağ ve İletişim Altyapısı/DEP-013 - Ağ ve İletişim Altyapısı.md',
      },
    ],
    guides: [
      {
        title: '01 - Ağ Departmanı ve Temel Kavramlar',
        kind: 'Öğrenme Rehberi',
        href: '../../../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/Öğrenme Rehberleri/01 - Ağ Departmanı ve Temel Kavramlar.md',
      },
      BT_SCOPE_GUIDE,
    ],
    description:
      'Tüm çalışma, toplantı ve karşılama odalarını omurga anahtarlamaya ve koridor/ortak alan Wi-Fi erişim noktalarına bağlayan şematik ağ katmanı.',
    roomFilter: (room) =>
      !['room-06', 'room-22', 'room-28', 'room-29'].includes(room.id),
    highlightRoomIds: [],
    hasWifiAps: true,
    hasSharedPrinter: false,
    hasRackBridge: false,
  },
  {
    id: 'it-identity',
    shortName: '2. Kimlik ve Sunucu',
    name: '2 - Kimlik, Dizin ve Sunucu',
    color: '#6d4aff',
    colorHex: 0x6d4aff,
    elevation: 32,
    laneOffset: -6,
    targetRackId: 'rack-placeholder-02',
    targetRackLabel: 'Kabin 2 (Şematik)',
    responsibleUnits: [
      {
        code: 'DEP-012',
        name: 'Sistem ve Sunucu Yönetimi',
        href: '../../../70 - Bilgi Teknolojileri Direktörlüğü/02 - Sistem ve Sunucu Yönetimi/DEP-012 - Sistem ve Sunucu Yönetimi.md',
      },
      {
        code: 'DEP-014',
        name: 'Bilgi Güvenliği ve Erişim',
        href: '../../../70 - Bilgi Teknolojileri Direktörlüğü/04 - Bilgi Güvenliği ve Erişim/DEP-014 - Bilgi Güvenliği ve Erişim.md',
      },
    ],
    guides: [BT_SCOPE_GUIDE],
    description:
      '44 çalışan ve 24 birimin yer aldığı tüm çalışma odalarını merkezi dizin, kimlik doğrulama ve temel sunucu hizmetlerine bağlar.',
    roomFilter: (_room, deskCount) => deskCount > 0,
    highlightRoomIds: [],
    hasWifiAps: false,
    hasSharedPrinter: false,
    hasRackBridge: false,
  },
  {
    id: 'it-workplace',
    shortName: '3. Son Kullanıcı ve Dosya',
    name: '3 - Son Kullanıcı, Dosya ve İletişim',
    color: '#0e9f6e',
    colorHex: 0x0e9f6e,
    elevation: 44,
    laneOffset: 0,
    targetRackId: 'rack-placeholder-02',
    targetRackLabel: 'Kabin 2 (Şematik)',
    responsibleUnits: [
      {
        code: 'DEP-011',
        name: 'Help Desk ve Son Kullanıcı Hizmetleri',
        href: '../../../70 - Bilgi Teknolojileri Direktörlüğü/01 - Help Desk ve Son Kullanıcı Hizmetleri/DEP-011 - Help Desk ve Son Kullanıcı Hizmetleri.md',
      },
      {
        code: 'DEP-012',
        name: 'Sistem ve Sunucu Yönetimi',
        href: '../../../70 - Bilgi Teknolojileri Direktörlüğü/02 - Sistem ve Sunucu Yönetimi/DEP-012 - Sistem ve Sunucu Yönetimi.md',
      },
    ],
    guides: [BT_SCOPE_GUIDE],
    description:
      'Tüm personel odalarını dosya paylaşımı, iletişim ve koridordaki ortak yazıcı noktasına bağlar; Mimarlık, Mühendislik ve Proje/Şantiye için kalınlaştırılmış CAD/BIM omurgası içerir.',
    roomFilter: (_room, deskCount) => deskCount > 0,
    highlightRoomIds: ['room-01', 'room-02', 'room-03'],
    hasWifiAps: false,
    hasSharedPrinter: true,
    hasRackBridge: false,
  },
  {
    id: 'it-apps',
    shortName: '4. İş Uygulamaları',
    name: '4 - Kurumsal İş Uygulamaları',
    color: '#d97706',
    colorHex: 0xd97706,
    elevation: 56,
    laneOffset: 6,
    targetRackId: 'rack-placeholder-02',
    targetRackLabel: 'Kabin 2 (Şematik)',
    responsibleUnits: [
      {
        code: 'DEP-015',
        name: 'Kurumsal Uygulamalar ve Yazılım',
        href: '../../../70 - Bilgi Teknolojileri Direktörlüğü/05 - Kurumsal Uygulamalar ve Yazılım/DEP-015 - Kurumsal Uygulamalar ve Yazılım.md',
      },
    ],
    guides: [BT_SCOPE_GUIDE],
    description:
      'Genel Müdürlük, Ticari, Satış, Pazarlama, Çağrı Merkezi, Mali İşler, Satın Alma ve İK birimlerini kurumsal iş uygulamalarına bağlar.',
    roomFilter: (room) =>
      [
        'room-07',
        'room-08',
        'room-09',
        'room-10',
        'room-11',
        'room-12',
        'room-13',
        'room-16',
        'room-17',
        'room-19',
        'room-20',
      ].includes(room.id),
    highlightRoomIds: [],
    hasWifiAps: false,
    hasSharedPrinter: false,
    hasRackBridge: false,
  },
  {
    id: 'it-backup',
    shortName: '5. Yedekleme ve İzleme',
    name: '5 - Yedekleme, Güvenlik ve İzleme',
    color: '#dc2626',
    colorHex: 0xdc2626,
    elevation: 68,
    laneOffset: 12,
    targetRackId: 'rack-placeholder-02',
    targetRackLabel: 'Kabin 2 (Şematik)',
    responsibleUnits: [
      {
        code: 'DEP-016',
        name: 'Veri, Yedekleme ve İş Sürekliliği',
        href: '../../../70 - Bilgi Teknolojileri Direktörlüğü/06 - Veri, Yedekleme ve İş Sürekliliği/DEP-016 - Veri, Yedekleme ve İş Sürekliliği.md',
      },
      {
        code: 'DEP-014',
        name: 'Bilgi Güvenliği ve Erişim',
        href: '../../../70 - Bilgi Teknolojileri Direktörlüğü/04 - Bilgi Güvenliği ve Erişim/DEP-014 - Bilgi Güvenliği ve Erişim.md',
      },
    ],
    guides: [BT_SCOPE_GUIDE],
    description:
      'Kritik veri üreten tasarım, mühendislik, şantiye, satış, çağrı merkezi, finans, İK ve BT çalışma alanlarını yedekleme/izleme hattına ve Kabin 1 ↔ Kabin 2 replikasyon köprüsüne bağlar.',
    roomFilter: (room) =>
      [
        'room-01',
        'room-02',
        'room-03',
        'room-05',
        'room-08',
        'room-09',
        'room-12',
        'room-13',
        'room-17',
        'room-20',
      ].includes(room.id),
    highlightRoomIds: [],
    hasWifiAps: false,
    hasSharedPrinter: false,
    hasRackBridge: true,
  },
];

function svgToWorld(x, y, elev, footprint) {
  return {
    x: x - footprint.width / 2,
    y: elev,
    z: y - footprint.height / 2,
  };
}

function getCorridorCenters(sceneData) {
  const c1 = sceneData.corridors.find((c) => c.id === 'corridor-01');
  const c2 = sceneData.corridors.find((c) => c.id === 'corridor-02');
  const c3 = sceneData.corridors.find((c) => c.id === 'corridor-03');
  return {
    northCorridorY: c1 ? c1.rect.y + c1.rect.h / 2 : 283,
    crossX: c2 ? c2.rect.x + c2.rect.w / 2 : 1005,
    southCorridorY: c3 ? c3.rect.y + c3.rect.h / 2 : 707,
  };
}

function dedupeSequentialPoints(pts) {
  const out = [];
  for (const p of pts) {
    const prev = out[out.length - 1];
    if (
      !prev ||
      Math.abs(prev.x - p.x) > 0.05 ||
      Math.abs(prev.y - p.y) > 0.05 ||
      Math.abs(prev.z - p.z) > 0.05
    ) {
      out.push(p);
    }
  }
  return out;
}

/**
 * Pure-data route computation for all 5 BT layers against `ofis-sahnesi.json`.
 * All coordinates are converted to Three.js world space `(x, y, z)`.
 */
export function buildLayerRoutes(sceneData) {
  const footprint = sceneData.meta.footprint;
  const { northCorridorY, crossX, southCorridorY } = getCorridorCenters(sceneData);
  const sysRoom = sceneData.rooms.find((r) => r.id === 'room-06');
  const sysDoor = sysRoom?.doors?.[0] || { x1: 1950, y1: 252, x2: 1982, y2: 252 };
  const sysDoorX = (sysDoor.x1 + sysDoor.x2) / 2;
  const sysDoorY = (sysDoor.y1 + sysDoor.y2) / 2;

  const rackById = new Map();
  for (const fx of sceneData.fixtures || []) {
    if (fx.type === 'rack-placeholder') {
      rackById.set(fx.id, {
        id: fx.id,
        label: fx.label,
        cx: fx.rect.x + fx.rect.w / 2,
        cy: fx.rect.y + fx.rect.h / 2,
        topY: 68,
      });
    }
  }

  const deskCountByRoom = new Map();
  for (const d of sceneData.desks || []) {
    deskCountByRoom.set(d.roomId, (deskCountByRoom.get(d.roomId) || 0) + 1);
  }

  const layers = [];

  for (const def of IT_LAYER_DEFS) {
    const targetRack = rackById.get(def.targetRackId) || {
      id: def.targetRackId,
      label: def.targetRackLabel,
      cx: 1900,
      cy: 153.82,
      topY: 68,
    };

    const elev = def.elevation;
    const lane = def.laneOffset;
    const northLaneY = northCorridorY + lane;
    const southLaneY = southCorridorY + lane;
    const crossLaneX = crossX + lane * 0.7;
    const sysEntryX = sysDoorX + lane * 0.45; // stays strictly within [1950..1982] doorway
    const sysBusY = 212 + lane * 0.7; // inside Sistem odası south of racks (y≈176.3)

    const servedRooms = [];
    const routes = [];

    for (const room of sceneData.rooms) {
      const deskCount = deskCountByRoom.get(room.id) || 0;
      if (!def.roomFilter(room, deskCount)) continue;

      const door = room.doors?.[0];
      if (!door) continue;

      const startX = room.rect.x + room.rect.w / 2;
      const startY = room.rect.y + room.rect.h / 2;
      const doorX = (door.x1 + door.x2) / 2;
      const doorY = (door.y1 + door.y2) / 2;

      const svgPts = [];
      svgPts.push({ x: startX, y: startY });
      svgPts.push({ x: doorX, y: startY });
      svgPts.push({ x: doorX, y: doorY });

      const touchesNorthCorridor = Math.abs(doorY - 252) < 2 || Math.abs(doorY - 314) < 2;
      if (touchesNorthCorridor) {
        svgPts.push({ x: doorX, y: northLaneY });
      } else {
        // Middle-Lower & South rows exit to GİRİŞ KORİDORU -> GEÇİŞ -> PERSONEL KORİDORU
        svgPts.push({ x: doorX, y: southLaneY });
        svgPts.push({ x: crossLaneX, y: southLaneY });
        svgPts.push({ x: crossLaneX, y: northLaneY });
      }

      svgPts.push({ x: sysEntryX, y: northLaneY });
      svgPts.push({ x: sysEntryX, y: sysDoorY });
      svgPts.push({ x: sysEntryX, y: sysBusY });
      svgPts.push({ x: targetRack.cx, y: sysBusY });
      svgPts.push({ x: targetRack.cx, y: targetRack.cy });

      const worldPts = svgPts.map((p) => svgToWorld(p.x, p.y, elev, footprint));
      // Vertical drop riser into the top of the rack cabinet
      worldPts.push(svgToWorld(targetRack.cx, targetRack.cy, targetRack.topY, footprint));

      const cleanPts = dedupeSequentialPoints(worldPts);
      const isHighlight = def.highlightRoomIds.includes(room.id);

      servedRooms.push({
        id: room.id,
        name: room.name,
        category: room.category,
        deskCount,
        isHighlight,
      });

      routes.push({
        roomId: room.id,
        roomName: room.name,
        isHighlight,
        radius: isHighlight ? 2.55 : 1.7,
        points: cleanPts,
        originWorld: cleanPts[0],
        terminalWorld: cleanPts[cleanPts.length - 1],
      });
    }

    const extras = {
      wifiAps: [],
      sharedPrinters: [],
      rackBridge: null,
    };

    if (def.hasWifiAps) {
      const apSvgCoords = [
        { label: 'AP-01 (Kuzey Batı Koridor)', x: 420, y: northCorridorY },
        { label: 'AP-02 (Merkez Kavşak)', x: crossX, y: northCorridorY },
        { label: 'AP-03 (BT Koridoru)', x: 1520, y: northCorridorY },
        { label: 'AP-04 (Giriş Koridoru Batı)', x: 520, y: southCorridorY },
        { label: 'AP-05 (Giriş Koridoru Doğu)', x: 1360, y: southCorridorY },
      ];
      for (const ap of apSvgCoords) {
        extras.wifiAps.push({
          label: ap.label,
          apWorld: svgToWorld(ap.x, ap.y, 82, footprint),
          tapWorld: svgToWorld(
            ap.x,
            ap.y === northCorridorY ? northLaneY : southLaneY,
            elev,
            footprint
          ),
        });
      }
    }

    if (def.hasSharedPrinter) {
      // Shared printer / MFP station near central corridor intersection
      const px = 1072;
      const py = northCorridorY + 14;
      extras.sharedPrinters.push({
        label: 'Ortak Yazıcı / MFP (Şematik)',
        deviceWorld: svgToWorld(px, py, 16, footprint),
        tapWorld: svgToWorld(px, northLaneY, elev, footprint),
      });
    }

    if (def.hasRackBridge) {
      const r1 = rackById.get('rack-placeholder-01');
      const r2 = rackById.get('rack-placeholder-02');
      if (r1 && r2) {
        extras.rackBridge = {
          label: 'Kabin 1 ↔ Kabin 2 Replikasyon / İzleme Köprüsü',
          points: [
            svgToWorld(r1.cx, r1.cy, r1.topY, footprint),
            svgToWorld(r1.cx, r1.cy, elev + 8, footprint),
            svgToWorld(r2.cx, r2.cy, elev + 8, footprint),
            svgToWorld(r2.cx, r2.cy, r2.topY, footprint),
          ],
        };
      }
    }

    layers.push({
      def,
      targetRack,
      servedRooms,
      routes,
      extras,
    });
  }

  return layers;
}

function buildPolylineTube(THREE, points, radius, mat) {
  if (points.length < 2) return null;
  const curvePath = new THREE.CurvePath();
  let totalLen = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const a = new THREE.Vector3(points[i].x, points[i].y, points[i].z);
    const b = new THREE.Vector3(points[i + 1].x, points[i + 1].y, points[i + 1].z);
    const segLen = a.distanceTo(b);
    if (segLen < 0.1) continue;
    totalLen += segLen;
    curvePath.add(new THREE.LineCurve3(a, b));
  }
  if (curvePath.curves.length === 0) return null;
  const tubularSegments = Math.max(16, Math.min(96, Math.round(totalLen / 35)));
  const geo = new THREE.TubeGeometry(curvePath, tubularSegments, radius, 8, false);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  return { mesh, curvePath };
}

/**
 * Builds Three.js layer groups + pulse animation state for the 5 BT service layers.
 */
export function createItLayersController(THREE, sceneData) {
  const rootGroup = new THREE.Group();
  rootGroup.name = 'bt-service-layers';

  const computedLayers = buildLayerRoutes(sceneData);
  const layerMap = new Map();
  const pulseGeo = new THREE.SphereGeometry(4.2, 12, 12);
  const endpointGeo = new THREE.CylinderGeometry(5.5, 5.5, 3, 16);
  const riserDotGeo = new THREE.SphereGeometry(5.2, 12, 12);

  for (const layerData of computedLayers) {
    const { def, routes, extras } = layerData;
    const group = new THREE.Group();
    group.name = def.id;
    group.visible = false; // Stage 3 Output 1 stays clean on initial load

    const branchMat = new THREE.MeshStandardMaterial({
      color: def.colorHex,
      emissive: def.colorHex,
      emissiveIntensity: 0.28,
      roughness: 0.35,
      metalness: 0.15,
    });

    const trunkMat = new THREE.MeshStandardMaterial({
      color: def.colorHex,
      emissive: def.colorHex,
      emissiveIntensity: 0.42,
      roughness: 0.25,
      metalness: 0.2,
    });

    const nodeMat = new THREE.MeshBasicMaterial({
      color: def.colorHex,
      transparent: true,
      opacity: 0.9,
    });

    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
    });

    const pulseHaloMat = new THREE.MeshBasicMaterial({
      color: def.colorHex,
      transparent: true,
      opacity: 0.55,
    });

    const pulses = [];

    routes.forEach((route, idx) => {
      const built = buildPolylineTube(
        THREE,
        route.points,
        route.radius,
        route.isHighlight ? trunkMat : branchMat
      );
      if (!built) return;
      group.add(built.mesh);

      // Glowing room endpoint beacon
      const beacon = new THREE.Mesh(endpointGeo, nodeMat);
      beacon.position.set(route.originWorld.x, route.originWorld.y, route.originWorld.z);
      group.add(beacon);

      // Vertical drop indicator just above target rack
      const dropDot = new THREE.Mesh(riserDotGeo, nodeMat);
      dropDot.position.set(route.terminalWorld.x, route.terminalWorld.y + 4, route.terminalWorld.z);
      group.add(dropDot);

      // Animated pulse sphere traveling from room -> Sistem odası
      // Keep pulse count clean so all 5 layers together stay crisp & smooth
      if (idx % 2 === 0 || route.isHighlight) {
        const pulseGroup = new THREE.Group();
        const core = new THREE.Mesh(pulseGeo, pulseMat);
        const halo = new THREE.Mesh(new THREE.SphereGeometry(7, 12, 12), pulseHaloMat);
        pulseGroup.add(halo, core);
        pulseGroup.position.copy(built.curvePath.getPointAt((idx * 0.17) % 1));
        group.add(pulseGroup);
        pulses.push({
          mesh: pulseGroup,
          curvePath: built.curvePath,
          phase: (idx * 0.17) % 1,
          speed: route.isHighlight ? 0.19 : 0.14,
        });
      }
    });

    // Schematic Wi-Fi AP markers (Layer 1)
    for (const ap of extras.wifiAps) {
      const apDisc = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 8.5, 3, 20), trunkMat);
      apDisc.position.set(ap.apWorld.x, ap.apWorld.y, ap.apWorld.z);
      group.add(apDisc);

      const waveRing = new THREE.Mesh(
        new THREE.RingGeometry(13, 16, 24),
        new THREE.MeshBasicMaterial({
          color: def.colorHex,
          transparent: true,
          opacity: 0.45,
          side: THREE.DoubleSide,
        })
      );
      waveRing.rotation.x = -Math.PI / 2;
      waveRing.position.set(ap.apWorld.x, ap.apWorld.y - 1.5, ap.apWorld.z);
      group.add(waveRing);

      const drop = buildPolylineTube(THREE, [ap.apWorld, ap.tapWorld], 1.3, branchMat);
      if (drop) group.add(drop.mesh);
    }

    // Schematic shared printer node (Layer 3)
    for (const prn of extras.sharedPrinters) {
      const body = new THREE.Mesh(new THREE.BoxGeometry(20, 22, 16), trunkMat);
      body.position.set(prn.deviceWorld.x, 11, prn.deviceWorld.z);
      group.add(body);

      const drop = buildPolylineTube(
        THREE,
        [
          { x: prn.deviceWorld.x, y: 22, z: prn.deviceWorld.z },
          prn.tapWorld,
        ],
        1.6,
        trunkMat
      );
      if (drop) group.add(drop.mesh);
    }

    // Kabin 1 <-> Kabin 2 replication bridge (Layer 5)
    if (extras.rackBridge) {
      const bridge = buildPolylineTube(THREE, extras.rackBridge.points, 2.3, trunkMat);
      if (bridge) group.add(bridge.mesh);
    }

    rootGroup.add(group);
    layerMap.set(def.id, {
      data: layerData,
      group,
      pulses,
      emphasisRemaining: 0,
      emphasisMaterials: [branchMat, trunkMat],
    });
  }

  const motionPreference = typeof window !== 'undefined' ? window.matchMedia?.('(prefers-reduced-motion: reduce)') : null;

  return {
    rootGroup,
    layers: computedLayers,
    setLayerVisible(id, visible) {
      const entry = layerMap.get(id);
      if (entry) {
        entry.group.visible = Boolean(visible);
        if (!visible) {
          entry.emphasisRemaining = 0;
          entry.emphasisMaterials.forEach((mat, i) => { mat.emissiveIntensity = i ? 0.42 : 0.28; });
        }
      }
    },
    emphasizeLayer(id, reducedMotion = false) {
      const entry = layerMap.get(id);
      if (entry && !reducedMotion) entry.emphasisRemaining = 1.8;
    },
    isLayerVisible(id) {
      return Boolean(layerMap.get(id)?.group.visible);
    },
    getLayerInfo(id) {
      return layerMap.get(id)?.data || null;
    },
    update(dt) {
      const reducedMotion = Boolean(motionPreference?.matches);
      for (const entry of layerMap.values()) {
        if (!entry.group.visible) continue;
        entry.emphasisRemaining = reducedMotion ? 0 : Math.max(0, entry.emphasisRemaining - dt);
        const boost = entry.emphasisRemaining > 0 ? 0.65 * entry.emphasisRemaining / 1.8 : 0;
        entry.emphasisMaterials.forEach((mat, i) => { mat.emissiveIntensity = (i ? 0.42 : 0.28) + boost; });
        for (const p of entry.pulses) p.mesh.visible = !reducedMotion;
        if (reducedMotion) continue;
        for (const p of entry.pulses) {
          p.phase = (p.phase + dt * p.speed) % 1;
          const pt = p.curvePath.getPointAt(p.phase);
          if (pt) p.mesh.position.copy(pt);
        }
      }
    },
  };
}

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  escapeHtml,
  extractDocSummary,
  resolveDocRequest,
  toDocViewerHref,
} from './markdown.js';
import { IT_LAYER_DEFS, createItLayersController } from './it-layers.js';

const SCENE_URL = './ofis-sahnesi.json';

const PRIVACY_LABELS = {
  open: 'Açık çalışma alanı',
  'semi-open': 'Yarı açık / Yönetici & Ortak',
  closed: 'Kapalı / Mahremiyet odası',
  restricted: 'Kısıtlı teknik hacim',
};

const PALETTE = {
  bg: 0xf3efe4,
  plinth: 0xd8d7cb,
  corridorFloor: 0xf4f0e4,
  wallDark: 0x2b4142,
  wallTeal: 0x234c49,
  wallClosed: 0xdfd8c7,
  wallSemiBase: 0xd2ddd9,
  wallOpen: 0xc4d6d2,
  glassTint: 0x9bc4c0,
  terracotta: 0xa45539,
  deskWood: 0xc89d6c,
  deskEdge: 0x8a643b,
  chairFabric: 0x334e4c,
  rackBody: 0x1e3332,
  rackPanel: 0x365250,
  tableWood: 0xd1b088,
  fixtureLight: 0xe9e4d7,
  metal: 0x627370,
  highlight: 0xa45539,
};

const FLOOR_COLORS = {
  open: 0xe2efec,
  'semi-open': 0xeaf1ee,
  closed: 0xebe4d3,
  restricted: 0xd5dddd,
};

const params = new URLSearchParams(window.location.search);
if (params.get('hud') === 'clean') {
  document.body.classList.add('hud-clean');
}

const canvas = document.getElementById('sceneCanvas');
const viewportWrap = document.getElementById('viewportWrap');
const loadOverlay = document.getElementById('loadOverlay');
const loadMessage = document.getElementById('loadMessage');
const hoverTooltip = document.getElementById('hoverTooltip');
const detailContent = document.getElementById('detailContent');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

const layerShellInput = document.getElementById('layerShell');
const layerFurnitureInput = document.getElementById('layerFurniture');
const layerLabelsInput = document.getElementById('layerLabels');

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  preserveDrawingBuffer: true,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.04;

const scene = new THREE.Scene();
scene.background = new THREE.Color(PALETTE.bg);
scene.fog = new THREE.Fog(PALETTE.bg, 2600, 5200);

const camera = new THREE.PerspectiveCamera(36, 1, 10, 8000);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.screenSpacePanning = false;
controls.rotateSpeed = 0.65;
controls.panSpeed = 0.85;
controls.zoomSpeed = 0.85;
controls.maxPolarAngle = Math.PI * 0.46;
controls.minDistance = 120;
controls.maxDistance = 2600;

const shellGroup = new THREE.Group();
const furnitureGroup = new THREE.Group();
const labelsGroup = new THREE.Group();
const roomLabelsGroup = new THREE.Group();
const deskLabelsGroup = new THREE.Group();
labelsGroup.add(roomLabelsGroup, deskLabelsGroup);
scene.add(shellGroup, furnitureGroup, labelsGroup);

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const pickables = [];

let sceneData = null;
let roomById = new Map();
let desksByRoomId = new Map();
let roomMeshById = new Map();
let deskMeshById = new Map();
let selectedEntry = null;
let hoveredEntry = null;
let cameraAnim = null;
let activeDetailSeq = 0;
let itLayersCtrl = null;
let navMode = 'rotate';
let spacePanActive = false;
let lastFrameTime = performance.now();
const pressedKeys = new Set();
const docCache = new Map();
const WORLD_UP = new THREE.Vector3(0, 1, 0);
const _fwd = new THREE.Vector3();
const _right = new THREE.Vector3();
const _moveDelta = new THREE.Vector3();
const _offset = new THREE.Vector3();

function setupLights() {
  const hemi = new THREE.HemisphereLight(0xfffdf7, 0xd4cec0, 0.98);
  hemi.position.set(0, 900, 0);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff8ed, 1.15);
  keyLight.position.set(780, 1250, 920);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 200;
  keyLight.shadow.camera.far = 3600;
  keyLight.shadow.camera.left = -1350;
  keyLight.shadow.camera.right = 1350;
  keyLight.shadow.camera.top = 950;
  keyLight.shadow.camera.bottom = -950;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xd9ebe8, 0.42);
  fillLight.position.set(-900, 720, -680);
  scene.add(fillLight);
}

function getPresets(footprint) {
  return {
    overview: {
      pos: new THREE.Vector3(210, 1220, 1460),
      target: new THREE.Vector3(0, 18, -10),
    },
    bt: {
      pos: new THREE.Vector3(680, 410, 385),
      target: new THREE.Vector3(620, 26, -245),
    },
    entrance: {
      pos: new THREE.Vector3(-45, 510, 870),
      target: new THREE.Vector3(-35, 22, 290),
    },
    exec: {
      pos: new THREE.Vector3(-480, 500, 380),
      target: new THREE.Vector3(-520, 24, -65),
    },
    top: {
      pos: new THREE.Vector3(0, 2150, 220),
      target: new THREE.Vector3(0, 0, 0),
    },
  };
}

function toWorld(x, y, footprint) {
  return {
    x: x - footprint.width / 2,
    z: y - footprint.height / 2,
  };
}

function makeRoundedRectTexture({
  title,
  subtitle = '',
  bg = 'rgba(251, 249, 243, 0.94)',
  border = '#234c49',
  text = '#1e3332',
  subColor = '#4e6460',
  accent = null,
  fontSize = 24,
  subSize = 18,
}) {
  const padX = 18;
  const padY = 10;
  const measure = document.createElement('canvas').getContext('2d');
  measure.font = `700 ${fontSize}px "Helvetica Neue", Arial, sans-serif`;
  const titleW = measure.measureText(title).width;
  measure.font = `600 ${subSize}px "Helvetica Neue", Arial, sans-serif`;
  const subW = subtitle ? measure.measureText(subtitle).width : 0;

  const width = Math.ceil(Math.max(titleW, subW) + padX * 2 + (accent ? 10 : 0));
  const height = Math.ceil(subtitle ? fontSize + subSize + padY * 2 + 6 : fontSize + padY * 2);

  const c = document.createElement('canvas');
  c.width = width * 2;
  c.height = height * 2;
  const ctx = c.getContext('2d');
  ctx.scale(2, 2);

  ctx.fillStyle = bg;
  ctx.strokeStyle = border;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(1.5, 1.5, width - 3, height - 3, 8);
  ctx.fill();
  ctx.stroke();

  if (accent) {
    ctx.fillStyle = accent;
    ctx.fillRect(1.5, 5, 6, height - 10);
  }

  const textX = padX + (accent ? 8 : 0);
  ctx.fillStyle = text;
  ctx.textBaseline = 'top';
  ctx.font = `700 ${fontSize}px "Helvetica Neue", Arial, sans-serif`;
  ctx.fillText(title, textX, padY);

  if (subtitle) {
    ctx.fillStyle = subColor;
    ctx.font = `600 ${subSize}px "Helvetica Neue", Arial, sans-serif`;
    ctx.fillText(subtitle, textX, padY + fontSize + 4);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  return { tex, aspect: width / height };
}

function makeSprite(texOpts, worldHeight) {
  const { tex, aspect } = makeRoundedRectTexture(texOpts);
  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthTest: true,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(worldHeight * aspect, worldHeight, 1);
  return sprite;
}

function makeFloorDecal(text, width, height, color = '#4e6460', bg = 'transparent') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  if (bg !== 'transparent') {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, c.width, c.height);
  }
  ctx.fillStyle = color;
  ctx.font = '700 34px "Helvetica Neue", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, c.width / 2, c.height / 2);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

function buildGroundAndPlinth(footprint) {
  const groundMat = new THREE.MeshStandardMaterial({
    color: 0xece6d6,
    roughness: 0.96,
    metalness: 0.0,
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(6400, 4400), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -6.2;
  ground.receiveShadow = true;
  shellGroup.add(ground);

  const grid = new THREE.GridHelper(3200, 64, 0xc7c3b4, 0xdcd7c8);
  grid.position.y = -5.8;
  grid.material.opacity = 0.45;
  grid.material.transparent = true;
  shellGroup.add(grid);

  const plinthGeo = new THREE.BoxGeometry(footprint.width + 24, 6, footprint.height + 24);
  const plinthMat = new THREE.MeshStandardMaterial({
    color: PALETTE.plinth,
    roughness: 0.88,
  });
  const plinth = new THREE.Mesh(plinthGeo, plinthMat);
  plinth.position.set(0, -3, 0);
  plinth.receiveShadow = true;
  shellGroup.add(plinth);
}

function buildCorridors(corridors, footprint) {
  const mat = new THREE.MeshStandardMaterial({
    color: PALETTE.corridorFloor,
    roughness: 0.92,
  });

  for (const cor of corridors) {
    const pos = toWorld(cor.rect.x + cor.rect.w / 2, cor.rect.y + cor.rect.h / 2, footprint);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(cor.rect.w, 0.4, cor.rect.h), mat);
    mesh.position.set(pos.x, 0.2, pos.z);
    mesh.receiveShadow = true;
    shellGroup.add(mesh);

    if (cor.rect.w > cor.rect.h) {
      const decal = makeFloorDecal(cor.name, 260, 44, '#607470');
      decal.position.set(pos.x, 0.55, pos.z);
      shellGroup.add(decal);
    } else {
      const decal = makeFloorDecal(cor.name, 180, 38, '#607470');
      decal.rotation.z = -Math.PI / 2;
      decal.position.set(pos.x, 0.55, pos.z);
      shellGroup.add(decal);
    }
  }

  // Main entrance callout outside South entrance (x ≈ 1003, y = 909)
  const entrancePos = toWorld(1003, footprint.height + 34, footprint);
  const entranceDecal = makeFloorDecal('▲ ANA GİRİŞ', 180, 42, '#a45539');
  entranceDecal.position.set(entrancePos.x, 0.6, entrancePos.z);
  shellGroup.add(entranceDecal);
}

const PRIVACY_RANK = { open: 1, 'semi-open': 2, closed: 3, restricted: 4 };

function collectWallSegments(rooms, corridors, footprint) {
  const lines = new Map();

  function addLineSegment(axis, coord, start, end, privacy, isExterior) {
    const key = `${axis}:${Math.round(coord * 100)}`;
    if (!lines.has(key)) {
      lines.set(key, { axis, coord, spans: [], openings: [] });
    }
    lines.get(key).spans.push({ start, end, privacy, isExterior });
  }

  function addOpening(axis, coord, start, end, kind, data) {
    const key = `${axis}:${Math.round(coord * 100)}`;
    if (!lines.has(key)) {
      lines.set(key, { axis, coord, spans: [], openings: [] });
    }
    lines.get(key).openings.push({ start, end, kind, data });
  }

  for (const room of rooms) {
    const { x, y, w, h } = room.rect;
    const p = room.privacy || 'open';
    addLineSegment('H', y, x, x + w, p, Math.abs(y) < 0.1 || Math.abs(y - footprint.height) < 0.1);
    addLineSegment('H', y + h, x, x + w, p, Math.abs(y + h) < 0.1 || Math.abs(y + h - footprint.height) < 0.1);
    addLineSegment('V', x, y, y + h, p, Math.abs(x) < 0.1 || Math.abs(x - footprint.width) < 0.1);
    addLineSegment('V', x + w, y, y + h, p, Math.abs(x + w) < 0.1 || Math.abs(x + w - footprint.width) < 0.1);

    for (const d of room.doors || []) {
      const horiz = Math.abs(d.y1 - d.y2) < 0.1;
      if (horiz) {
        addOpening('H', d.y1, Math.min(d.x1, d.x2), Math.max(d.x1, d.x2), 'door', d);
      } else {
        addOpening('V', d.x1, Math.min(d.y1, d.y2), Math.max(d.y1, d.y2), 'door', d);
      }
    }

    for (const win of room.windows || []) {
      const horiz = Math.abs(win.y1 - win.y2) < 0.1;
      if (horiz) {
        addOpening('H', win.y1, Math.min(win.x1, win.x2), Math.max(win.x1, win.x2), 'window', win);
      } else {
        addOpening('V', win.x1, Math.min(win.y1, win.y2), Math.max(win.y1, win.y2), 'window', win);
      }
    }
  }

  // Enclose West/East corridor ends on the exterior perimeter
  for (const cor of corridors) {
    const { x, y, w, h } = cor.rect;
    if (Math.abs(x) < 0.1) {
      addLineSegment('V', 0, y, y + h, 'closed', true);
    }
    if (Math.abs(x + w - footprint.width) < 0.1) {
      addLineSegment('V', footprint.width, y, y + h, 'closed', true);
    }
  }

  const atomicSegments = [];

  for (const line of lines.values()) {
    const cuts = new Set();
    for (const s of line.spans) {
      cuts.add(Number(s.start.toFixed(3)));
      cuts.add(Number(s.end.toFixed(3)));
    }
    for (const o of line.openings) {
      cuts.add(Number(o.start.toFixed(3)));
      cuts.add(Number(o.end.toFixed(3)));
    }
    const sorted = Array.from(cuts).sort((a, b) => a - b);

    for (let i = 0; i < sorted.length - 1; i++) {
      const a = sorted[i];
      const b = sorted[i + 1];
      if (b - a < 0.5) continue;
      const mid = (a + b) / 2;

      const covering = line.spans.filter((s) => mid >= s.start - 0.01 && mid <= s.end + 0.01);
      if (covering.length === 0) continue;

      let topPrivacy = 'open';
      let isExterior = false;
      for (const s of covering) {
        if (PRIVACY_RANK[s.privacy] > PRIVACY_RANK[topPrivacy]) {
          topPrivacy = s.privacy;
        }
        if (s.isExterior) isExterior = true;
      }

      const opening = line.openings.find((o) => mid >= o.start - 0.01 && mid <= o.end + 0.01);
      atomicSegments.push({
        axis: line.axis,
        coord: line.coord,
        start: a,
        end: b,
        privacy: topPrivacy,
        isExterior,
        openingKind: opening ? opening.kind : null,
        openingData: opening ? opening.data : null,
      });
    }
  }

  return atomicSegments;
}

function buildWallBox(axis, coord, start, end, yBottom, yTop, thickness, mat, footprint) {
  const len = end - start;
  const h = yTop - yBottom;
  if (len <= 0.1 || h <= 0.1) return null;
  const mid = (start + end) / 2;
  const pos = axis === 'H' ? toWorld(mid, coord, footprint) : toWorld(coord, mid, footprint);
  const geo =
    axis === 'H'
      ? new THREE.BoxGeometry(len, h, thickness)
      : new THREE.BoxGeometry(thickness, h, len);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(pos.x, yBottom + h / 2, pos.z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function buildWallsAndOpenings(rooms, corridors, footprint) {
  const wallH = footprint.wallHeight || 92;
  const thick = footprint.wallThickness || 5;

  const mats = {
    exterior: new THREE.MeshStandardMaterial({ color: PALETTE.wallDark, roughness: 0.78 }),
    restricted: new THREE.MeshStandardMaterial({ color: PALETTE.wallTeal, roughness: 0.72 }),
    restrictedBand: new THREE.MeshStandardMaterial({ color: PALETTE.terracotta, roughness: 0.5 }),
    closed: new THREE.MeshStandardMaterial({ color: PALETTE.wallClosed, roughness: 0.85 }),
    semiBase: new THREE.MeshStandardMaterial({ color: PALETTE.wallSemiBase, roughness: 0.85 }),
    open: new THREE.MeshStandardMaterial({ color: PALETTE.wallOpen, roughness: 0.85 }),
    cap: new THREE.MeshStandardMaterial({ color: PALETTE.wallDark, roughness: 0.65 }),
    glass: new THREE.MeshPhysicalMaterial({
      color: PALETTE.glassTint,
      transparent: true,
      opacity: 0.36,
      roughness: 0.18,
      metalness: 0.05,
      depthWrite: false,
    }),
    doorLeaf: new THREE.MeshStandardMaterial({ color: 0xb98c5b, roughness: 0.65 }),
    doorLeafTech: new THREE.MeshStandardMaterial({ color: PALETTE.terracotta, roughness: 0.55 }),
    swingArc: new THREE.MeshBasicMaterial({
      color: 0x4e6460,
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
    }),
  };

  const segments = collectWallSegments(rooms, corridors, footprint);

  for (const seg of segments) {
    const t = seg.isExterior ? thick + 2 : thick;

    if (seg.openingKind === 'window') {
      const sill = buildWallBox(seg.axis, seg.coord, seg.start, seg.end, 0, 26, t, mats.exterior, footprint);
      const header = buildWallBox(seg.axis, seg.coord, seg.start, seg.end, 76, wallH, t, mats.exterior, footprint);
      const glass = buildWallBox(seg.axis, seg.coord, seg.start, seg.end, 26, 76, 1.8, mats.glass, footprint);
      if (sill) shellGroup.add(sill);
      if (header) shellGroup.add(header);
      if (glass) {
        glass.castShadow = false;
        shellGroup.add(glass);
      }
      // Window frame mullions
      const mullionPos = [seg.start + 1.5, (seg.start + seg.end) / 2, seg.end - 1.5];
      for (const mp of mullionPos) {
        const mullion = buildWallBox(seg.axis, seg.coord, mp - 1.2, mp + 1.2, 26, 76, 3.2, mats.cap, footprint);
        if (mullion) shellGroup.add(mullion);
      }
      continue;
    }

    if (seg.openingKind === 'door') {
      const doorH = 72;
      const topMat = seg.isExterior
        ? mats.exterior
        : seg.privacy === 'restricted'
          ? mats.restricted
          : seg.privacy === 'closed'
            ? mats.closed
            : mats.cap;
      const header = buildWallBox(seg.axis, seg.coord, seg.start, seg.end, doorH, wallH, t, topMat, footprint);
      if (header) {
        if (seg.privacy === 'open') {
          // Open studios have lower walls, so just a slim portal bar at y=44..47
          shellGroup.remove(header);
        } else {
          shellGroup.add(header);
        }
      }

      // Ajar door leaf + floor swing arc (symmetric for double-leaf entrance doors)
      const leafLen = Math.min(seg.end - seg.start, 32);
      const isSouthWall = seg.openingData?.wall === 'S';
      const isRightDoubleLeaf =
        Boolean(seg.openingData?.doubleLeaf) && Math.abs((seg.start % 1000) - 4.5) < 1;
      const hingeCoord = isRightDoubleLeaf ? seg.end : seg.start;
      const hingeWorld =
        seg.axis === 'H' ? toWorld(hingeCoord, seg.coord, footprint) : toWorld(seg.coord, hingeCoord, footprint);

      const leafPivot = new THREE.Group();
      leafPivot.position.set(hingeWorld.x, 0, hingeWorld.z);
      const leafGeo = new THREE.BoxGeometry(leafLen, doorH - 2, 2.2);
      const leafMesh = new THREE.Mesh(
        leafGeo,
        seg.privacy === 'restricted' ? mats.doorLeafTech : mats.doorLeaf
      );
      leafMesh.position.set(isRightDoubleLeaf ? -leafLen / 2 : leafLen / 2, (doorH - 2) / 2, 0);
      leafMesh.castShadow = true;
      leafPivot.add(leafMesh);
      // Right-handed +Y rotation swings +X toward -Z (North)
      const baseAngle = isSouthWall ? 0.58 : -0.58;
      leafPivot.rotation.y = isRightDoubleLeaf ? -baseAngle : baseAngle;
      shellGroup.add(leafPivot);

      const arcGeo = new THREE.RingGeometry(leafLen - 1.4, leafLen, 20, 1, 0, Math.PI / 2);
      const arcMesh = new THREE.Mesh(arcGeo, mats.swingArc);
      arcMesh.rotation.x = -Math.PI / 2;
      if (isRightDoubleLeaf) {
        arcMesh.rotation.z = isSouthWall ? Math.PI / 2 : Math.PI;
      } else {
        arcMesh.rotation.z = isSouthWall ? 0 : -Math.PI / 2;
      }
      arcMesh.position.set(hingeWorld.x, 0.55, hingeWorld.z);
      shellGroup.add(arcMesh);
      continue;
    }

    // Solid / privacy-tiered wall segment
    if (seg.isExterior || seg.privacy === 'restricted') {
      const m = seg.privacy === 'restricted' ? mats.restricted : mats.exterior;
      const wall = buildWallBox(seg.axis, seg.coord, seg.start, seg.end, 0, wallH, t, m, footprint);
      if (wall) shellGroup.add(wall);
      if (seg.privacy === 'restricted') {
        const band = buildWallBox(
          seg.axis,
          seg.coord,
          seg.start,
          seg.end,
          wallH - 7,
          wallH - 2,
          t + 0.6,
          mats.restrictedBand,
          footprint
        );
        if (band) shellGroup.add(band);
      }
    } else if (seg.privacy === 'closed') {
      const wall = buildWallBox(seg.axis, seg.coord, seg.start, seg.end, 0, wallH - 3, t, mats.closed, footprint);
      const cap = buildWallBox(seg.axis, seg.coord, seg.start, seg.end, wallH - 3, wallH, t + 0.4, mats.cap, footprint);
      if (wall) shellGroup.add(wall);
      if (cap) shellGroup.add(cap);
    } else if (seg.privacy === 'semi-open') {
      const base = buildWallBox(seg.axis, seg.coord, seg.start, seg.end, 0, 36, t, mats.semiBase, footprint);
      const glass = buildWallBox(seg.axis, seg.coord, seg.start, seg.end, 36, 80, 1.8, mats.glass, footprint);
      const cap = buildWallBox(seg.axis, seg.coord, seg.start, seg.end, 80, 84, t, mats.cap, footprint);
      if (base) shellGroup.add(base);
      if (glass) {
        glass.castShadow = false;
        shellGroup.add(glass);
      }
      if (cap) shellGroup.add(cap);
    } else {
      // open
      const base = buildWallBox(seg.axis, seg.coord, seg.start, seg.end, 0, 44, t, mats.open, footprint);
      const cap = buildWallBox(seg.axis, seg.coord, seg.start, seg.end, 44, 47, t, mats.cap, footprint);
      if (base) shellGroup.add(base);
      if (cap) shellGroup.add(cap);
    }
  }
}

function buildRooms(rooms, footprint) {
  const wallH = footprint.wallHeight || 92;

  for (const room of rooms) {
    const { x, y, w, h } = room.rect;
    const pos = toWorld(x + w / 2, y + h / 2, footprint);
    const baseColor = FLOOR_COLORS[room.privacy] || 0xe2efec;

    const floorMat = new THREE.MeshStandardMaterial({
      color: baseColor,
      roughness: 0.9,
      metalness: 0.0,
    });
    const floor = new THREE.Mesh(new THREE.BoxGeometry(w - 2, 0.6, h - 2), floorMat);
    floor.position.set(pos.x, 0.3, pos.z);
    floor.receiveShadow = true;
    floor.userData = {
      pickType: 'room',
      room,
      baseColor,
    };
    shellGroup.add(floor);
    pickables.push(floor);
    roomMeshById.set(room.id, floor);

    // Subtle accent border strip on restricted room floor
    if (room.privacy === 'restricted') {
      const strip = new THREE.Mesh(
        new THREE.PlaneGeometry(w - 14, h - 14),
        new THREE.MeshBasicMaterial({ color: 0xa45539, transparent: true, opacity: 0.09, side: THREE.DoubleSide })
      );
      strip.rotation.x = -Math.PI / 2;
      strip.position.set(pos.x, 0.72, pos.z);
      shellGroup.add(strip);
    }

    // Room label sprite
    const unitSub =
      room.units && room.units.length === 1
        ? `${room.units[0].code} · ${room.category}`
        : room.units && room.units.length > 1
          ? `${room.units[0].code}..${room.units[room.units.length - 1].code}`
          : room.category;

    const labelY =
      room.privacy === 'open' ? 68 : room.privacy === 'semi-open' ? 102 : wallH + 14;

    const sprite = makeSprite(
      {
        title: room.name,
        subtitle: unitSub,
        bg: room.privacy === 'restricted' ? 'rgba(35, 76, 73, 0.95)' : 'rgba(251, 249, 243, 0.92)',
        border: room.privacy === 'restricted' ? '#a45539' : '#234c49',
        text: room.privacy === 'restricted' ? '#fbf9f3' : '#1e3332',
        subColor: room.privacy === 'restricted' ? '#f1cabd' : '#4e6460',
        accent: room.privacy === 'restricted' ? '#a45539' : null,
        fontSize: 22,
        subSize: 15,
      },
      26
    );
    sprite.position.set(pos.x, labelY, pos.z);
    roomLabelsGroup.add(sprite);
  }
}

function buildDesks(desks, footprint) {
  const topMatBase = new THREE.MeshStandardMaterial({ color: PALETTE.deskWood, roughness: 0.62 });
  const legMat = new THREE.MeshStandardMaterial({ color: PALETTE.wallDark, roughness: 0.5, metalness: 0.2 });
  const chairMat = new THREE.MeshStandardMaterial({ color: PALETTE.chairFabric, roughness: 0.72 });
  const padMat = new THREE.MeshStandardMaterial({ color: 0xeae5d8, roughness: 0.85 });

  for (const desk of desks) {
    const { x, y, w, h } = desk.rect;
    const pos = toWorld(x + w / 2, y + h / 2, footprint);
    const room = roomById.get(desk.roomId);

    const group = new THREE.Group();
    group.position.set(pos.x, 0, pos.z);

    // Desk occupies North ~58% of the 62x41.34 bounding rect, chair on South ~42%
    const tableW = w * 0.86;
    const tableD = h * 0.5;
    const tableZ = -h * 0.19;

    const topMat = topMatBase.clone();
    const tabletop = new THREE.Mesh(new THREE.BoxGeometry(tableW, 2.4, tableD), topMat);
    tabletop.position.set(0, 22.5, tableZ);
    tabletop.castShadow = true;
    tabletop.receiveShadow = true;
    group.add(tabletop);

    // Subtle desk mat
    const pad = new THREE.Mesh(new THREE.BoxGeometry(tableW * 0.42, 0.4, tableD * 0.6), padMat);
    pad.position.set(0, 23.9, tableZ + 1);
    group.add(pad);

    // Legs
    const lx = tableW / 2 - 2.5;
    const lz = tableD / 2 - 2.5;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(2, 21.3, 2), legMat);
        leg.position.set(sx * lx, 10.65, tableZ + sz * lz);
        leg.castShadow = true;
        group.add(leg);
      }
    }

    // Ergonomic schematic chair
    const chairZ = h * 0.25;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(15, 2.4, 13), chairMat);
    seat.position.set(0, 14, chairZ);
    seat.castShadow = true;
    group.add(seat);

    const backrest = new THREE.Mesh(new THREE.BoxGeometry(14, 15, 2.5), chairMat);
    backrest.position.set(0, 21.5, chairZ + 5.6);
    backrest.castShadow = true;
    group.add(backrest);

    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 5.5, 13, 8), legMat);
    pedestal.position.set(0, 6.5, chairZ);
    group.add(pedestal);

    // Invisible clean hit target for easy picking
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const hitMesh = new THREE.Mesh(new THREE.BoxGeometry(w, 34, h), hitMat);
    hitMesh.position.set(0, 17, 0);
    const pickEntry = {
      pickType: 'desk',
      desk,
      room,
      topMesh: tabletop,
      baseColor: PALETTE.deskWood,
    };
    hitMesh.userData = pickEntry;
    group.add(hitMesh);
    pickables.push(hitMesh);
    deskMeshById.set(desk.id, pickEntry);

    furnitureGroup.add(group);

    // Desk floating nameplate
    const shortName = desk.name;
    const sprite = makeSprite(
      {
        title: shortName,
        subtitle: desk.code,
        bg: 'rgba(255, 255, 255, 0.90)',
        border: '#4e6460',
        text: '#1e3332',
        subColor: '#a45539',
        fontSize: 18,
        subSize: 14,
      },
      14.5
    );
    sprite.position.set(pos.x, 38, pos.z - 2);
    deskLabelsGroup.add(sprite);
  }
}

function buildFixtures(fixtures, footprint) {
  const tableMat = new THREE.MeshStandardMaterial({ color: PALETTE.tableWood, roughness: 0.62 });
  const legMat = new THREE.MeshStandardMaterial({ color: PALETTE.wallDark, roughness: 0.55 });
  const chairMat = new THREE.MeshStandardMaterial({ color: PALETTE.chairFabric, roughness: 0.72 });
  const benchMat = new THREE.MeshStandardMaterial({ color: 0x3b635e, roughness: 0.78 });
  const lightMat = new THREE.MeshStandardMaterial({ color: PALETTE.fixtureLight, roughness: 0.45 });
  const metalMat = new THREE.MeshStandardMaterial({ color: PALETTE.metal, roughness: 0.4, metalness: 0.35 });
  const rackMat = new THREE.MeshStandardMaterial({ color: PALETTE.rackBody, roughness: 0.5, metalness: 0.25 });
  const rackFrontMat = new THREE.MeshStandardMaterial({ color: PALETTE.rackPanel, roughness: 0.45 });
  const rackAccentMat = new THREE.MeshStandardMaterial({ color: PALETTE.terracotta, roughness: 0.4 });
  const sampleMat = new THREE.MeshStandardMaterial({ color: 0xb0664b, roughness: 0.65 });

  // Index tables to orient chairs toward nearest table
  const tables = fixtures.filter((f) => f.type === 'meeting-table' || f.type === 'cafe-table');

  for (const fx of fixtures) {
    const { x, y, w, h } = fx.rect;
    const pos = toWorld(x + w / 2, y + h / 2, footprint);

    if (fx.type === 'rack-placeholder') {
      const rackH = 68;
      const g = new THREE.Group();
      g.position.set(pos.x, 0, pos.z);

      const body = new THREE.Mesh(new THREE.BoxGeometry(w, rackH, h), rackMat);
      body.position.y = rackH / 2;
      body.castShadow = true;
      body.receiveShadow = true;
      g.add(body);

      const front = new THREE.Mesh(new THREE.BoxGeometry(w * 0.82, rackH * 0.82, 1.5), rackFrontMat);
      front.position.set(0, rackH / 2, h / 2 + 0.3);
      g.add(front);

      const topAccent = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 3, h + 0.6), rackAccentMat);
      topAccent.position.y = rackH - 3;
      g.add(topAccent);

      furnitureGroup.add(g);

      const tag = makeSprite(
        {
          title: fx.label || 'Kabin (Şematik)',
          bg: 'rgba(30, 51, 50, 0.92)',
          border: '#a45539',
          text: '#fbf9f3',
          fontSize: 16,
        },
        13
      );
      tag.position.set(pos.x, rackH + 13, pos.z);
      deskLabelsGroup.add(tag);
      continue;
    }

    if (fx.type === 'meeting-table') {
      const top = new THREE.Mesh(new THREE.BoxGeometry(w, 2.8, h), tableMat);
      top.position.set(pos.x, 22, pos.z);
      top.castShadow = true;
      top.receiveShadow = true;
      furnitureGroup.add(top);

      for (const sx of [-w * 0.35, w * 0.35]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(4, 21, h * 0.65), legMat);
        leg.position.set(pos.x + sx, 10.5, pos.z);
        leg.castShadow = true;
        furnitureGroup.add(leg);
      }
      continue;
    }

    if (fx.type === 'cafe-table') {
      const r = Math.min(w, h) / 2;
      const top = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 2.4, 24), tableMat);
      top.position.set(pos.x, 22, pos.z);
      top.castShadow = true;
      furnitureGroup.add(top);

      const post = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 21, 12), legMat);
      post.position.set(pos.x, 10.5, pos.z);
      furnitureGroup.add(post);

      const base = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.45, r * 0.45, 1.5, 16), legMat);
      base.position.set(pos.x, 0.75, pos.z);
      furnitureGroup.add(base);
      continue;
    }

    if (fx.type === 'chair') {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(w, 2.2, h), chairMat);
      seat.position.set(pos.x, 13.5, pos.z);
      seat.castShadow = true;
      furnitureGroup.add(seat);

      // Find nearest table in same room to place backrest on opposite side
      let backZ = 0;
      const roomTables = tables.filter((t) => t.roomId === fx.roomId);
      if (roomTables.length > 0) {
        let nearest = roomTables[0];
        let bestD = Infinity;
        for (const t of roomTables) {
          const d = Math.hypot(t.rect.x + t.rect.w / 2 - (x + w / 2), t.rect.y + t.rect.h / 2 - (y + h / 2));
          if (d < bestD) {
            bestD = d;
            nearest = t;
          }
        }
        const ty = nearest.rect.y + nearest.rect.h / 2;
        backZ = y + h / 2 < ty ? -h / 2 + 1.2 : h / 2 - 1.2;
      }

      const back = new THREE.Mesh(new THREE.BoxGeometry(w * 0.92, 13, 2.2), chairMat);
      back.position.set(pos.x, 20, pos.z + backZ);
      back.castShadow = true;
      furnitureGroup.add(back);
      continue;
    }

    if (fx.type === 'bench') {
      const cushion = new THREE.Mesh(new THREE.BoxGeometry(w, 12, h), benchMat);
      cushion.position.set(pos.x, 6.5, pos.z);
      cushion.castShadow = true;
      cushion.receiveShadow = true;
      furnitureGroup.add(cushion);

      const backDir = pos.x < 0 ? -1 : 1;
      const backrest = new THREE.Mesh(new THREE.BoxGeometry(4.5, 16, h), benchMat);
      backrest.position.set(pos.x + backDir * (w / 2 - 2.25), 14, pos.z);
      backrest.castShadow = true;
      furnitureGroup.add(backrest);
      continue;
    }

    if (fx.type === 'kitchen-counter') {
      const counter = new THREE.Mesh(new THREE.BoxGeometry(w, 27, h), lightMat);
      counter.position.set(pos.x, 13.5, pos.z);
      counter.castShadow = true;
      counter.receiveShadow = true;
      furnitureGroup.add(counter);

      const sink = new THREE.Mesh(new THREE.BoxGeometry(18, 1.5, 13), metalMat);
      sink.position.set(pos.x + w * 0.24, 27.3, pos.z);
      furnitureGroup.add(sink);
      continue;
    }

    if (fx.type === 'wc-stall') {
      const part = new THREE.Mesh(new THREE.BoxGeometry(w, 56, h), lightMat);
      part.position.set(pos.x, 28, pos.z);
      part.castShadow = true;
      furnitureGroup.add(part);
      continue;
    }

    if (fx.type === 'vanity') {
      const vanity = new THREE.Mesh(new THREE.BoxGeometry(w, 25, h), lightMat);
      vanity.position.set(pos.x, 12.5, pos.z);
      vanity.castShadow = true;
      furnitureGroup.add(vanity);

      for (const dz of [-h * 0.24, h * 0.24]) {
        const basin = new THREE.Mesh(new THREE.CylinderGeometry(6, 5, 1.4, 16), metalMat);
        basin.position.set(pos.x, 25.3, pos.z + dz);
        furnitureGroup.add(basin);
      }
      continue;
    }

    if (fx.type === 'storage-rack') {
      for (const sx of [-w / 2 + 2, w / 2 - 2]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(2.5, 52, h), metalMat);
        post.position.set(pos.x + sx, 26, pos.z);
        post.castShadow = true;
        furnitureGroup.add(post);
      }
      for (const sy of [8, 22, 36, 50]) {
        const shelf = new THREE.Mesh(new THREE.BoxGeometry(w, 1.8, h), tableMat);
        shelf.position.set(pos.x, sy, pos.z);
        shelf.castShadow = true;
        furnitureGroup.add(shelf);
      }
      continue;
    }

    if (fx.type === 'sample-plate') {
      const plate = new THREE.Mesh(new THREE.BoxGeometry(w, 2, h), sampleMat);
      plate.position.set(pos.x, 24.4, pos.z);
      furnitureGroup.add(plate);
    }
  }
}

function clearSelection() {
  if (!selectedEntry) return;
  if (selectedEntry.pickType === 'desk') {
    selectedEntry.topMesh.material.color.setHex(selectedEntry.baseColor);
  } else if (selectedEntry.pickType === 'room') {
    selectedEntry.mesh.material.color.setHex(selectedEntry.baseColor);
  }
  selectedEntry = null;
}

function selectDesk(deskId, focusCamera = false) {
  const entry = deskMeshById.get(deskId);
  if (!entry) return;
  clearSelection();
  entry.topMesh.material.color.setHex(PALETTE.highlight);
  selectedEntry = entry;
  renderDeskDetail(entry.desk, entry.room);

  if (focusCamera && sceneData) {
    const pos = toWorld(
      entry.desk.rect.x + entry.desk.rect.w / 2,
      entry.desk.rect.y + entry.desk.rect.h / 2,
      sceneData.meta.footprint
    );
    animateCameraTo(
      new THREE.Vector3(pos.x + 120, 210, pos.z + 210),
      new THREE.Vector3(pos.x, 20, pos.z)
    );
  }
}

function selectRoom(roomId, focusCamera = false) {
  const room = roomById.get(roomId);
  const mesh = roomMeshById.get(roomId);
  if (!room || !mesh) return;
  clearSelection();
  mesh.material.color.setHex(0xd4c3b4);
  selectedEntry = {
    pickType: 'room',
    room,
    mesh,
    baseColor: mesh.userData.baseColor,
  };
  renderRoomDetail(room);

  if (focusCamera && sceneData) {
    const pos = toWorld(
      room.rect.x + room.rect.w / 2,
      room.rect.y + room.rect.h / 2,
      sceneData.meta.footprint
    );
    const span = Math.max(240, Math.max(room.rect.w, room.rect.h));
    animateCameraTo(
      new THREE.Vector3(pos.x + span * 0.42, span * 0.95, pos.z + span * 0.95),
      new THREE.Vector3(pos.x, 20, pos.z)
    );
  }
}

async function fetchDocSummary(href) {
  if (docCache.has(href)) return docCache.get(href);
  const resolved = resolveDocRequest(href);
  if (!resolved) {
    return { ok: false, error: 'Geçersiz belge yolu.' };
  }
  try {
    const res = await fetch(resolved.fetchUrl);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const mdText = await res.text();
    const summary = extractDocSummary(mdText, resolved.viewerRelPath);
    const result = { ok: true, summary };
    docCache.set(href, result);
    return result;
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function renderSummaryMarkup(result) {
  if (!result.ok) {
    return `
      <div class="summary-error">
        <strong>Belge özeti yüklenemedi</strong> (${escapeHtml(result.error)}).
        Yerel HTTP sunucusunu <code>SyscureCorp</code> depo kök dizininden başlatırsanız
        (<code>python3 -m http.server 8000</code>) canlı özetler burada görünür.
      </div>
    `;
  }

  const { metadata, blocks } = result.summary;
  const metaHtml =
    metadata.length > 0
      ? `<div class="summary-meta">${metadata
          .map((m) => `<div><strong>${escapeHtml(m.label)}:</strong> ${m.valueHtml}</div>`)
          .join('')}</div>`
      : '';

  const blocksHtml = blocks
    .map(
      (b) => `
      <div class="summary-block">
        <h3>${escapeHtml(b.heading)}</h3>
        ${b.leadHtml ? `<p>${b.leadHtml}</p>` : ''}
        ${
          b.bullets.length > 0
            ? `<ul class="summary-list">${b.bullets.map((item) => `<li>${item}</li>`).join('')}</ul>`
            : ''
        }
      </div>`
    )
    .join('');

  return `${metaHtml}${blocksHtml || '<p class="summary-loading">Özetlenecek ek bölüm bulunamadı.</p>'}`;
}

async function populateLiveSummary(href, seq) {
  const container = document.getElementById('liveSummary');
  if (!container) return;
  const result = await fetchDocSummary(href);
  if (seq !== activeDetailSeq) return;
  container.innerHTML = renderSummaryMarkup(result);
}

function renderDeskDetail(desk, room) {
  activeDetailSeq += 1;
  const seq = activeDetailSeq;
  const unitObj = room?.units?.find((u) => u.code === desk.unitCode);
  const privacy = room?.privacy || 'open';
  const privacyText = PRIVACY_LABELS[privacy] || privacy;

  detailContent.innerHTML = `
    <span class="detail-kicker">ÇALIŞAN MASASI · ${escapeHtml(desk.code)}</span>
    <h2 class="detail-title">${escapeHtml(desk.name)}</h2>
    <span class="privacy-pill privacy-${escapeHtml(privacy)}">${escapeHtml(privacyText)}</span>

    <div class="detail-meta">
      <div class="meta-row">
        <strong>Birim</strong>
        ${escapeHtml(desk.unitCode)} - ${escapeHtml(desk.unitName)}
      </div>
      <div class="meta-row">
        <strong>Oda</strong>
        ${escapeHtml(room ? room.name : desk.roomId)}
      </div>
    </div>

    <div class="action-links">
      <a class="doc-link" href="${escapeHtml(toDocViewerHref(desk.href))}" target="_blank" rel="noopener">
        <span>Personel Profilini Yeni Sekmede Aç</span>
        <span>↗</span>
      </a>
      ${
        unitObj
          ? `<a class="doc-link is-secondary" href="${escapeHtml(toDocViewerHref(unitObj.href))}" target="_blank" rel="noopener">
              <span>${escapeHtml(unitObj.code)} Birim Kartını Yeni Sekmede Aç</span>
              <span>↗</span>
            </a>`
          : ''
      }
    </div>

    <div class="live-summary" id="liveSummary">
      <div class="summary-loading">Personel profili özeti yükleniyor…</div>
    </div>
  `;

  populateLiveSummary(desk.href, seq);
}

function renderRoomDetail(room) {
  activeDetailSeq += 1;
  const seq = activeDetailSeq;
  const desks = desksByRoomId.get(room.id) || [];
  const privacy = room.privacy || 'open';
  const privacyText = PRIVACY_LABELS[privacy] || privacy;
  const doorsCount = (room.doors || []).length;
  const winCount = (room.windows || []).length;
  const units = room.units || [];

  const unitsHtml = units
    .map(
      (u) => `
      <a class="doc-link is-secondary" href="${escapeHtml(toDocViewerHref(u.href))}" target="_blank" rel="noopener">
        <span>${escapeHtml(u.code)} - ${escapeHtml(u.name)}</span>
        <span>↗</span>
      </a>`
    )
    .join('');

  const desksHtml =
    desks.length > 0
      ? `
      <div class="sub-list-title">Odadaki Çalışanlar (${desks.length})</div>
      <div class="sub-list">
        ${desks
          .map(
            (d) => `
          <button type="button" class="sub-item-btn" data-select-desk="${escapeHtml(d.id)}">
            <span><strong>${escapeHtml(d.code)}</strong> ${escapeHtml(d.name)}</span>
            <span>${escapeHtml(d.unitCode)}</span>
          </button>`
          )
          .join('')}
      </div>`
      : '';

  const techNote =
    privacy === 'restricted'
      ? `<div class="note-box">
          <strong>Teknik hacim sınırları:</strong> Penceresiz, koridordan ayrı kapılı alan. Sürekli personel masası bulunmaz; kabinler şematiktir. Donanım ve ağ ayrıntısı Aşama 4-6 sonrasında eklenecektir.
        </div>`
      : '';

  const summaryStub =
    units.length > 0
      ? `<div class="live-summary" id="liveSummary">
          <div class="summary-loading">${escapeHtml(units[0].code)} birim özeti yükleniyor…</div>
        </div>`
      : '';

  detailContent.innerHTML = `
    <span class="detail-kicker">${escapeHtml(room.category)}</span>
    <h2 class="detail-title">${escapeHtml(room.name)}</h2>
    <span class="privacy-pill privacy-${escapeHtml(privacy)}">${escapeHtml(privacyText)}</span>

    <div class="detail-meta">
      <div class="meta-row">
        <strong>Kapasite / Açıklık</strong>
        ${desks.length} çalışma masası · ${doorsCount} kapı kanadı · ${winCount} dış pencere
      </div>
    </div>

    ${unitsHtml ? `<div class="action-links">${unitsHtml}</div>` : ''}
    ${summaryStub}
    ${desksHtml}
    ${techNote}
  `;

  detailContent.querySelectorAll('[data-select-desk]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectDesk(btn.getAttribute('data-select-desk'), true);
    });
  });

  if (units.length > 0) {
    populateLiveSummary(units[0].href, seq);
  }
}

function animateCameraTo(targetPos, targetLookAt, instant = false) {
  if (instant) {
    camera.position.copy(targetPos);
    controls.target.copy(targetLookAt);
    controls.update();
    cameraAnim = null;
    return;
  }
  cameraAnim = {
    startPos: camera.position.clone(),
    endPos: targetPos.clone(),
    startTarget: controls.target.clone(),
    endTarget: targetLookAt.clone(),
    startTime: performance.now(),
    duration: 550,
  };
}

function applyPreset(name, instant = false) {
  if (!sceneData) return;
  const presets = getPresets(sceneData.meta.footprint);
  const preset = presets[name] || presets.overview;
  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.preset === name);
  });
  animateCameraTo(preset.pos, preset.target, instant);
}

function setupSearch() {
  const buildResults = (query) => {
    const q = query.trim().toLocaleLowerCase('tr-TR');
    if (!q || !sceneData) {
      searchResults.hidden = true;
      searchResults.innerHTML = '';
      return;
    }

    const matches = [];
    for (const d of sceneData.desks) {
      const hay = `${d.code} ${d.name} ${d.unitCode} ${d.unitName}`.toLocaleLowerCase('tr-TR');
      if (hay.includes(q)) {
        matches.push({
          kind: 'desk',
          id: d.id,
          title: `${d.code} - ${d.name}`,
          sub: `${d.unitCode} - ${d.unitName}`,
        });
      }
    }
    for (const r of sceneData.rooms) {
      const unitStr = (r.units || []).map((u) => `${u.code} ${u.name}`).join(' ');
      const hay = `${r.name} ${r.category} ${unitStr}`.toLocaleLowerCase('tr-TR');
      if (hay.includes(q)) {
        matches.push({
          kind: 'room',
          id: r.id,
          title: r.name,
          sub: unitStr || r.category,
        });
      }
    }

    const top = matches.slice(0, 14);
    if (top.length === 0) {
      searchResults.innerHTML = `<div class="search-item"><span>Eşleşen kayıt bulunamadı.</span></div>`;
      searchResults.hidden = false;
      return;
    }

    searchResults.innerHTML = top
      .map(
        (m) => `
      <button type="button" class="search-item" data-kind="${m.kind}" data-id="${escapeHtml(m.id)}">
        <strong>${escapeHtml(m.title)}</strong>
        <span>${escapeHtml(m.sub)}</span>
      </button>`
      )
      .join('');
    searchResults.hidden = false;

    searchResults.querySelectorAll('.search-item[data-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const kind = btn.getAttribute('data-kind');
        const id = btn.getAttribute('data-id');
        if (kind === 'desk') {
          selectDesk(id, true);
        } else {
          selectRoom(id, true);
        }
        searchResults.hidden = true;
      });
    });
  };

  searchInput.addEventListener('input', () => buildResults(searchInput.value));
  searchInput.addEventListener('focus', () => {
    if (searchInput.value.trim()) buildResults(searchInput.value);
  });
}

function setupPicking() {
  let downPos = { x: 0, y: 0 };

  const updatePointer = (ev) => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    return rect;
  };

  const findHit = () => {
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(pickables, false);
    for (const h of hits) {
      if (h.object.userData?.pickType === 'desk' && furnitureGroup.visible) {
        return h.object.userData;
      }
    }
    for (const h of hits) {
      if (h.object.userData?.pickType === 'room' && shellGroup.visible) {
        return h.object.userData;
      }
    }
    return null;
  };

  renderer.domElement.addEventListener('pointerdown', (ev) => {
    downPos = { x: ev.clientX, y: ev.clientY };
  });

  renderer.domElement.addEventListener('pointermove', (ev) => {
    const rect = updatePointer(ev);
    const hit = findHit();
    hoveredEntry = hit;

    if (!hit) {
      hoverTooltip.hidden = true;
      renderer.domElement.style.cursor = spacePanActive || navMode === 'pan' ? 'move' : 'grab';
      return;
    }

    renderer.domElement.style.cursor = 'pointer';
    if (hit.pickType === 'desk') {
      hoverTooltip.innerHTML = `<strong>${escapeHtml(hit.desk.code)} - ${escapeHtml(hit.desk.name)}</strong><small>${escapeHtml(hit.desk.unitCode)} - ${escapeHtml(hit.desk.unitName)}</small>`;
    } else {
      hoverTooltip.innerHTML = `<strong>${escapeHtml(hit.room.name)}</strong><small>${escapeHtml(hit.room.category)}</small>`;
    }

    const left = Math.min(ev.clientX - rect.left + 14, rect.width - 260);
    const top = Math.max(ev.clientY - rect.top - 12, 10);
    hoverTooltip.style.left = `${left}px`;
    hoverTooltip.style.top = `${top}px`;
    hoverTooltip.hidden = false;
  });

  renderer.domElement.addEventListener('pointerleave', () => {
    hoverTooltip.hidden = true;
    hoveredEntry = null;
  });

  renderer.domElement.addEventListener('pointerup', (ev) => {
    const moved = Math.hypot(ev.clientX - downPos.x, ev.clientY - downPos.y);
    if (moved > 5) return;
    updatePointer(ev);
    const hit = findHit();
    if (!hit) return;
    if (hit.pickType === 'desk') {
      selectDesk(hit.desk.id, false);
    } else if (hit.pickType === 'room') {
      selectRoom(hit.room.id, false);
    }
  });

  renderer.domElement.addEventListener('dblclick', (ev) => {
    updatePointer(ev);
    const hit = findHit();
    if (!hit) return;
    if (hit.pickType === 'desk') {
      selectDesk(hit.desk.id, true);
    } else if (hit.pickType === 'room') {
      selectRoom(hit.room.id, true);
    }
  });
}

function applyEffectivePointerMode() {
  const panPrimary = navMode === 'pan' || spacePanActive;
  controls.mouseButtons.LEFT = panPrimary ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE;
  controls.mouseButtons.RIGHT = panPrimary ? THREE.MOUSE.ROTATE : THREE.MOUSE.PAN;
  controls.touches.ONE = panPrimary ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE;
  if (!hoveredEntry) {
    renderer.domElement.style.cursor = panPrimary ? 'move' : 'grab';
  }
}

function setNavMode(mode) {
  navMode = mode === 'pan' ? 'pan' : 'rotate';
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.navMode === navMode);
  });
  applyEffectivePointerMode();
}

function isTypingTarget(target) {
  if (!target) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  return Boolean(target.isContentEditable);
}

function setupKeyboardAndPointerModes() {
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => setNavMode(btn.dataset.navMode));
  });

  const resetBtn = document.getElementById('resetViewBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => applyPreset('overview'));
  }

  controls.addEventListener('start', () => {
    cameraAnim = null;
  });

  renderer.domElement.addEventListener(
    'wheel',
    () => {
      cameraAnim = null;
    },
    { passive: true }
  );

  const moveCodes = new Set([
    'KeyW',
    'KeyS',
    'KeyA',
    'KeyD',
    'ArrowUp',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'KeyQ',
    'KeyE',
  ]);

  window.addEventListener('keydown', (ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.altKey || isTypingTarget(ev.target)) {
      return;
    }

    if (ev.code === 'Space') {
      const tag = ev.target?.tagName;
      if (tag !== 'BUTTON' && tag !== 'A') {
        ev.preventDefault();
        if (!spacePanActive) {
          spacePanActive = true;
          applyEffectivePointerMode();
        }
      }
      return;
    }

    if (ev.code === 'KeyR' && !ev.repeat) {
      applyPreset('overview');
      return;
    }

    if (moveCodes.has(ev.code)) {
      ev.preventDefault();
      cameraAnim = null;
      pressedKeys.add(ev.code);
    }
  });

  window.addEventListener('keyup', (ev) => {
    if (ev.code === 'Space' && spacePanActive) {
      spacePanActive = false;
      applyEffectivePointerMode();
    }
    pressedKeys.delete(ev.code);
  });

  window.addEventListener('blur', () => {
    pressedKeys.clear();
    if (spacePanActive) {
      spacePanActive = false;
      applyEffectivePointerMode();
    }
  });

  applyEffectivePointerMode();
}

function clampControlsTarget() {
  const prevX = controls.target.x;
  const prevY = controls.target.y;
  const prevZ = controls.target.z;
  const nx = THREE.MathUtils.clamp(prevX, -1150, 1150);
  const ny = THREE.MathUtils.clamp(prevY, 0, 60);
  const nz = THREE.MathUtils.clamp(prevZ, -650, 650);
  if (nx !== prevX || ny !== prevY || nz !== prevZ) {
    camera.position.x += nx - prevX;
    camera.position.y += ny - prevY;
    camera.position.z += nz - prevZ;
    controls.target.set(nx, ny, nz);
  }
}

function applyKeyboardMovement(dt) {
  if (pressedKeys.size === 0) return;

  const forwardInput =
    (pressedKeys.has('KeyW') || pressedKeys.has('ArrowUp') ? 1 : 0) -
    (pressedKeys.has('KeyS') || pressedKeys.has('ArrowDown') ? 1 : 0);
  const strafeInput =
    (pressedKeys.has('KeyD') || pressedKeys.has('ArrowRight') ? 1 : 0) -
    (pressedKeys.has('KeyA') || pressedKeys.has('ArrowLeft') ? 1 : 0);
  const yawInput = (pressedKeys.has('KeyQ') ? 1 : 0) - (pressedKeys.has('KeyE') ? 1 : 0);

  if (forwardInput !== 0 || strafeInput !== 0) {
    _fwd.subVectors(controls.target, camera.position);
    _fwd.y = 0;
    if (_fwd.lengthSq() < 1e-6) {
      _fwd.set(0, 0, -1);
    } else {
      _fwd.normalize();
    }
    _right.crossVectors(_fwd, WORLD_UP).normalize();

    _moveDelta.set(0, 0, 0);
    _moveDelta.addScaledVector(_fwd, forwardInput);
    _moveDelta.addScaledVector(_right, strafeInput);
    if (_moveDelta.lengthSq() > 0) {
      _moveDelta.normalize();
      const dist = camera.position.distanceTo(controls.target);
      const speed = Math.max(180, dist * 0.72) * dt;
      _moveDelta.multiplyScalar(speed);
      camera.position.add(_moveDelta);
      controls.target.add(_moveDelta);
    }
  }

  if (yawInput !== 0) {
    _offset.subVectors(camera.position, controls.target);
    _offset.applyAxisAngle(WORLD_UP, yawInput * 1.45 * dt);
    camera.position.copy(controls.target).add(_offset);
  }
}

function setupControls() {
  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyPreset(btn.dataset.preset));
  });

  layerShellInput.addEventListener('change', () => {
    shellGroup.visible = layerShellInput.checked;
  });
  layerFurnitureInput.addEventListener('change', () => {
    furnitureGroup.visible = layerFurnitureInput.checked;
  });
  layerLabelsInput.addEventListener('change', () => {
    labelsGroup.visible = layerLabelsInput.checked;
  });

  const labelMode = params.get('labels');
  if (labelMode === 'none') {
    labelsGroup.visible = false;
    layerLabelsInput.checked = false;
  } else if (labelMode === 'rooms') {
    deskLabelsGroup.visible = false;
  }
}

function renderItLayerDetail(layerId) {
  if (!itLayersCtrl) return;
  const info = itLayersCtrl.getLayerInfo(layerId);
  if (!info) return;

  activeDetailSeq += 1;
  clearSelection();

  const { def, targetRack, servedRooms, extras } = info;
  const unitsHtml = def.responsibleUnits
    .map(
      (u) => `
      <a class="doc-link is-secondary" href="${escapeHtml(toDocViewerHref(u.href))}" target="_blank" rel="noopener">
        <span>${escapeHtml(u.code)} - ${escapeHtml(u.name)}</span>
        <span>↗</span>
      </a>`
    )
    .join('');

  const guidesHtml = (def.guides || [])
    .map(
      (g) => `
      <a class="doc-link" href="${escapeHtml(toDocViewerHref(g.href))}" target="_blank" rel="noopener">
        <span>${escapeHtml(g.title)} <small style="opacity:0.82">(${escapeHtml(g.kind)})</small></span>
        <span>↗</span>
      </a>`
    )
    .join('');

  const extrasLines = [];
  if (extras.wifiAps.length > 0) extrasLines.push(`${extras.wifiAps.length} koridor Wi-Fi AP noktası`);
  if (extras.sharedPrinters.length > 0) extrasLines.push('Ortak yazıcı / MFP noktası');
  if (extras.rackBridge) extrasLines.push('Kabin 1 ↔ Kabin 2 replikasyon/izleme köprüsü');

  const roomsHtml = servedRooms
    .map(
      (r) => `
      <button type="button" class="sub-item-btn" data-it-room="${escapeHtml(r.id)}">
        <span>${escapeHtml(r.name)}${r.isHighlight ? ' (CAD/BIM omurga)' : ''}</span>
        <span>${r.deskCount > 0 ? `${r.deskCount} masa` : r.category}</span>
      </button>`
    )
    .join('');

  detailContent.innerHTML = `
    <span class="detail-kicker" style="color:${escapeHtml(def.color)}">BT HİZMET KATMANI · Y=${def.elevation}</span>
    <h2 class="detail-title">${escapeHtml(def.name)}</h2>
    <div class="it-preview-badge">
      <i class="it-dot" style="background:${escapeHtml(def.color)}"></i>
      <span>Şematik Tasarım Önizlemesi - Henüz kurulu değil</span>
    </div>

    <div class="detail-meta">
      <div class="meta-row">
        <strong>Hedef Kabin</strong>
        Sistem odası - ${escapeHtml(targetRack.label)}
      </div>
      <div class="meta-row">
        <strong>Kapsam</strong>
        ${servedRooms.length} oda${extrasLines.length ? ` · ${escapeHtml(extrasLines.join(' · '))}` : ''}
      </div>
    </div>

    <div class="summary-block">
      <h3>Katman Açıklaması</h3>
      <p>${escapeHtml(def.description)}</p>
    </div>

    ${
      guidesHtml
        ? `<div class="sub-list-title">Öğrenme ve Tasarım Rehberleri</div>
           <div class="action-links">${guidesHtml}</div>`
        : ''
    }

    <div class="sub-list-title">Sorumlu Birimler</div>
    <div class="action-links">${unitsHtml}</div>

    <div class="sub-list-title">Bağlı Odalar (${servedRooms.length})</div>
    <div class="sub-list">${roomsHtml}</div>
  `;

  detailContent.querySelectorAll('[data-it-room]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectRoom(btn.getAttribute('data-it-room'), true);
    });
  });
}

function setupItLayerControls() {
  const listEl = document.getElementById('itLayerList');
  const toggleAllBtn = document.getElementById('toggleAllItBtn');
  if (!listEl || !itLayersCtrl) return;

  listEl.innerHTML = IT_LAYER_DEFS.map(
    (def) => `
    <div class="it-layer-row">
      <label class="it-layer-toggle" title="${escapeHtml(def.name)}">
        <input type="checkbox" class="it-layer-checkbox" data-it-layer="${escapeHtml(def.id)}" />
        <i class="it-dot" style="background:${escapeHtml(def.color)}"></i>
        <span class="it-layer-name">${escapeHtml(def.shortName)}</span>
      </label>
      <button type="button" class="it-info-btn" data-it-info="${escapeHtml(def.id)}" title="${escapeHtml(def.name)} ayrıntısı">i</button>
    </div>`
  ).join('');

  const checkboxes = Array.from(listEl.querySelectorAll('.it-layer-checkbox'));

  const syncToggleAllBtn = () => {
    if (!toggleAllBtn) return;
    const allOn = checkboxes.length > 0 && checkboxes.every((cb) => cb.checked);
    toggleAllBtn.textContent = allOn ? 'Kapat' : 'Tümü';
  };

  checkboxes.forEach((cb) => {
    cb.addEventListener('change', () => {
      const id = cb.getAttribute('data-it-layer');
      itLayersCtrl.setLayerVisible(id, cb.checked);
      syncToggleAllBtn();
      if (cb.checked) {
        renderItLayerDetail(id);
      }
    });
  });

  listEl.querySelectorAll('[data-it-info]').forEach((btn) => {
    btn.addEventListener('click', () => {
      renderItLayerDetail(btn.getAttribute('data-it-info'));
    });
  });

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener('click', () => {
      const allOn = checkboxes.every((cb) => cb.checked);
      const next = !allOn;
      checkboxes.forEach((cb) => {
        cb.checked = next;
        itLayersCtrl.setLayerVisible(cb.getAttribute('data-it-layer'), next);
      });
      syncToggleAllBtn();
      if (next && IT_LAYER_DEFS[0]) {
        renderItLayerDetail(IT_LAYER_DEFS[0].id);
      }
    });
  }

  const itParam = params.get('it');
  if (itParam) {
    const wanted = itParam === 'all' ? new Set(IT_LAYER_DEFS.map((d) => d.id)) : new Set(itParam.split(','));
    checkboxes.forEach((cb) => {
      const id = cb.getAttribute('data-it-layer');
      if (wanted.has(id)) {
        cb.checked = true;
        itLayersCtrl.setLayerVisible(id, true);
      }
    });
    syncToggleAllBtn();
  }
}

function handleResize() {
  const w = viewportWrap.clientWidth || 1280;
  const h = viewportWrap.clientHeight || 720;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
}

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
  lastFrameTime = now;

  if (cameraAnim) {
    const t = Math.min(1, (now - cameraAnim.startTime) / cameraAnim.duration);
    const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    camera.position.lerpVectors(cameraAnim.startPos, cameraAnim.endPos, ease);
    controls.target.lerpVectors(cameraAnim.startTarget, cameraAnim.endTarget, ease);
    if (t >= 1) cameraAnim = null;
  } else {
    applyKeyboardMovement(dt);
  }

  if (itLayersCtrl) {
    itLayersCtrl.update(dt);
  }

  controls.update();
  clampControlsTarget();
  renderer.render(scene, camera);
}

async function init() {
  setupLights();
  setupControls();
  setupKeyboardAndPointerModes();
  setupSearch();
  setupPicking();
  handleResize();
  window.addEventListener('resize', handleResize);

  try {
    const res = await fetch(SCENE_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    sceneData = await res.json();

    roomById = new Map(sceneData.rooms.map((r) => [r.id, r]));
    desksByRoomId = new Map();
    for (const d of sceneData.desks) {
      if (!desksByRoomId.has(d.roomId)) desksByRoomId.set(d.roomId, []);
      desksByRoomId.get(d.roomId).push(d);
    }

    document.getElementById('statPeople').textContent = String(sceneData.desks.length);
    document.getElementById('statRooms').textContent = String(sceneData.rooms.length);
    document.getElementById('scaleNote').textContent = sceneData.meta.scaleNote;

    const footprint = sceneData.meta.footprint;
    buildGroundAndPlinth(footprint);
    buildCorridors(sceneData.corridors, footprint);
    buildRooms(sceneData.rooms, footprint);
    buildWallsAndOpenings(sceneData.rooms, sceneData.corridors, footprint);
    buildDesks(sceneData.desks, footprint);
    buildFixtures(sceneData.fixtures, footprint);

    itLayersCtrl = createItLayersController(THREE, sceneData);
    scene.add(itLayersCtrl.rootGroup);
    setupItLayerControls();

    const initialPreset = params.get('preset') || 'overview';
    applyPreset(initialPreset, true);
    renderer.render(scene, camera);

    loadOverlay.hidden = true;
    document.body.dataset.sceneReady = 'true';
    requestAnimationFrame(animate);
  } catch (err) {
    loadMessage.textContent = `Sahne yüklenemedi (${err.message}). Klasörü yerel bir HTTP sunucusu ile açın.`;
    console.error(err);
  }
}

init();

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  escapeHtml,
  extractDocSummary,
  resolveDocRequest,
  toDocViewerHref,
} from './markdown.js?v=20261207b';
import { IT_LAYER_DEFS, createItLayersController } from './it-layers.js?v=20261208g';
import {
  HARDWARE_CATALOG,
  FAULT_SCENARIOS,
  PALETTE_GROUPS,
  GUIDED_STEP_META,
  getRoomEngineeringProfile,
  createBuildStudio,
} from './build-studio.js?v=20261208h';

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

const layerLabelsButton = document.getElementById('layerLabels');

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
controls.dampingFactor = 0.06;
controls.screenSpacePanning = false;
controls.rotateSpeed = 0.52;
controls.panSpeed = 0.85;
controls.zoomSpeed = 0.72;
controls.maxPolarAngle = Math.PI / 4;
controls.minPolarAngle = Math.PI / 4;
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
let viewPolarAngle = Math.PI / 4;
let activeDetailSeq = 0;
let itLayersCtrl = null;
let studioCtrl = null;
let studioFloorPlane = null;
let navMode = 'rotate';
let spacePanActive = false;
let altOrbitActive = false;
let studioDockCollapsed = false;
let studioDockTopScroll = 0;
let studioDockToolsScroll = 0;
let lastRenderedStudioTab = null;
let toolsSubTab = 'packet';
let lastFrameTime = performance.now();
const pressedKeys = new Set();
const docCache = new Map();
const guidePhaseByStep = new Map();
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
    sprite.userData = {
      origPos: sprite.position.clone(),
      origScale: sprite.scale.clone(),
    };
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
  const rackMat = new THREE.MeshStandardMaterial({
    color: PALETTE.rackBody,
    roughness: 0.45,
    metalness: 0.25,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
  });
  const rackFrontMat = new THREE.MeshStandardMaterial({
    color: PALETTE.rackPanel,
    roughness: 0.35,
    transparent: true,
    opacity: 0.14,
    depthWrite: false,
  });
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

      const rackEdges = new THREE.LineSegments(
        new THREE.EdgesGeometry(body.geometry),
        new THREE.LineBasicMaterial({ color: 0x3b6360, transparent: true, opacity: 0.65 })
      );
      rackEdges.position.y = rackH / 2;
      g.add(rackEdges);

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
      tag.userData = {
        isRackLabel: true,
        origPos: tag.position.clone(),
        origScale: tag.scale.clone(),
      };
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
  const offset = targetPos.clone().sub(targetLookAt);
  const distance = offset.length();
  const horizontal = Math.hypot(offset.x, offset.z);
  const azimuth = horizontal > 0.001 ? Math.atan2(offset.x, offset.z) : Math.atan2(camera.position.x - controls.target.x, camera.position.z - controls.target.z);
  const adjustedPos = targetLookAt.clone().add(new THREE.Vector3(
    distance * Math.sin(viewPolarAngle) * Math.sin(azimuth),
    distance * Math.cos(viewPolarAngle),
    distance * Math.sin(viewPolarAngle) * Math.cos(azimuth)
  ));
  if (instant) {
    camera.position.copy(adjustedPos);
    controls.target.copy(targetLookAt);
    controls.update();
    cameraAnim = null;
    return;
  }
  cameraAnim = {
    startPos: camera.position.clone(),
    endPos: adjustedPos,
    startTarget: controls.target.clone(),
    endTarget: targetLookAt.clone(),
    startTime: performance.now(),
    duration: 550,
  };
}

function setViewAngle(degrees) {
  viewPolarAngle = degrees === 90 ? 0.005 : Math.PI / 4;
  controls.minPolarAngle = 0;
  controls.maxPolarAngle = Math.PI;
  animateCameraTo(camera.position.clone(), controls.target.clone());
  document.querySelectorAll('[data-view-angle]').forEach((button) => {
    const active = Number(button.dataset.viewAngle) === degrees;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function applyPreset(name, instant = false) {
  if (!sceneData) return;
  const presets = getPresets(sceneData.meta.footprint);
  const preset = presets[name] || presets.overview;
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
          const d = sceneData?.desks.find((x) => x.id === id);
          if (d && studioCtrl) studioCtrl.uiState.selectedRoomId = d.roomId;
        } else {
          selectRoom(id, true);
          if (studioCtrl) studioCtrl.uiState.selectedRoomId = id;
        }
        if (studioCtrl) {
          studioCtrl.setActiveTab('room');
          renderStudioUI();
        }
        searchResults.hidden = true;
      });
    });
  };

  searchInput?.addEventListener('input', () => buildResults(searchInput.value));
  searchInput?.addEventListener('focus', () => {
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
    if (studioCtrl && studioCtrl.studioPickables.length > 0) {
      const sHits = raycaster.intersectObjects(studioCtrl.studioPickables, false);
      if (sHits.length > 0) {
        const activeTool = studioCtrl.uiState.activeTool || '';
        const h = activeTool.startsWith('cable-')
          ? sHits.find((x) => x.object.userData?.studioPick === 'node') || null
          : activeTool !== 'erase'
            ? sHits.find((x) => x.object.userData?.studioPick === 'node') || sHits[0]
            : sHits[0];
        if (h) {
          return {
            pickType: 'studio-obj',
            studioPick: h.object.userData.studioPick,
            studioId: h.object.userData.id,
            roomId: h.object.userData.roomId || null,
            label: h.object.userData.label,
            point: h.point,
          };
        }
      }
    }
    const hits = raycaster.intersectObjects(pickables, false);
    for (const h of hits) {
      if (h.object.userData?.pickType === 'desk' && furnitureGroup.visible) {
        return { ...h.object.userData, point: h.point };
      }
    }
    for (const h of hits) {
      if (h.object.userData?.pickType === 'room' && shellGroup.visible) {
        return { ...h.object.userData, point: h.point };
      }
    }
    if (studioFloorPlane) {
      const fHits = raycaster.intersectObject(studioFloorPlane, false);
      if (fHits.length > 0) {
        return { pickType: 'floor', point: fHits[0].point };
      }
    }
    return null;
  };

  renderer.domElement.addEventListener('pointerdown', (ev) => {
    downPos = { x: ev.clientX, y: ev.clientY };
    if (ev.altKey !== altOrbitActive) {
      altOrbitActive = ev.altKey;
      applyEffectivePointerMode();
    }
  });

  renderer.domElement.addEventListener('pointermove', (ev) => {
    const rect = updatePointer(ev);
    const hit = findHit();
    hoveredEntry = hit;

    if (!hit) {
      hoverTooltip.hidden = true;
      hoverTooltip.classList.remove('is-valid', 'is-invalid');
      if (studioCtrl) studioCtrl.clearGhostPreview();
      renderer.domElement.style.cursor = spacePanActive || navMode === 'pan' ? 'move' : 'grab';
      return;
    }

    hoverTooltip.classList.remove('is-valid', 'is-invalid');
    if (studioCtrl && sceneData) {
      const fp = sceneData.meta.footprint;
      const svgX = hit.point.x + fp.width / 2;
      const svgY = hit.point.z + fp.height / 2;
      const ghost = studioCtrl.updateGhostPreview({
        pickType: hit.pickType,
        deskId: hit.desk?.id || null,
        roomId: hit.room?.id || hit.desk?.roomId || hit.roomId || null,
        svgX,
        svgY,
      });

      if (ghost.show) {
        hoverTooltip.classList.add(ghost.valid ? 'is-valid' : 'is-invalid');
        renderer.domElement.style.cursor = ghost.valid ? 'crosshair' : 'not-allowed';
        hoverTooltip.innerHTML = ghost.valid
          ? `<strong>${escapeHtml(ghost.labelTr)}</strong>`
          : `<strong>Yerleştirilemez</strong><small>${escapeHtml(ghost.reasonTr)}</small>`;
      } else {
        renderer.domElement.style.cursor = studioCtrl.uiState.activeTool === 'select' ? 'pointer' : 'crosshair';
        const toolId = studioCtrl.uiState.activeTool;
        let toolLabel = toolId === 'select' ? 'Seç' : toolId === 'erase' ? 'Sil' : toolId;
        for (const grp of PALETTE_GROUPS) {
          const found = grp.tools.find((t) => t.id === toolId);
          if (found) {
            toolLabel = found.label;
            break;
          }
        }
        let targetLabel = 'Koridor / Zemin';
        if (hit.pickType === 'desk') targetLabel = `${hit.desk.code} - ${hit.desk.name}`;
        else if (hit.pickType === 'room') targetLabel = hit.room.name;
        else if (hit.pickType === 'studio-obj') targetLabel = hit.label;

        const pendingFromUid = studioCtrl.uiState.pendingWireFromUid;
        if (toolId.startsWith('cable-') && hit.pickType === 'studio-obj' && hit.studioPick === 'node') {
          hoverTooltip.classList.add('is-valid');
          if (!pendingFromUid) {
            hoverTooltip.innerHTML = `<strong>${escapeHtml(hit.label)}</strong><small>${escapeHtml(toolLabel)} başlangıcı için tıkla</small>`;
          } else if (hit.studioId !== pendingFromUid) {
            hoverTooltip.innerHTML = `<strong>Hedef: ${escapeHtml(hit.label)}</strong><small>${escapeHtml(toolLabel)} ile bağlamak için tıkla</small>`;
          } else {
            hoverTooltip.innerHTML = `<strong>${escapeHtml(hit.label)}</strong><small>Seçili kaynak cihaz (Hedef seçin)</small>`;
          }
        } else {
          hoverTooltip.innerHTML = `<strong>${escapeHtml(targetLabel)}</strong><small>${toolId === 'select' ? 'Bilgi veya ayar için tıkla' : `Araç: ${escapeHtml(toolLabel)}`}</small>`;
        }
      }
    }

    const left = Math.min(ev.clientX - rect.left + 14, rect.width - 260);
    const top = Math.max(ev.clientY - rect.top - 12, 10);
    hoverTooltip.style.left = `${left}px`;
    hoverTooltip.style.top = `${top}px`;
    hoverTooltip.hidden = false;
  });

  renderer.domElement.addEventListener('pointerleave', () => {
    hoverTooltip.hidden = true;
    hoverTooltip.classList.remove('is-valid', 'is-invalid');
    hoveredEntry = null;
    if (studioCtrl) studioCtrl.clearGhostPreview();
  });

  renderer.domElement.addEventListener('pointerup', (ev) => {
    if (ev.button !== 0) return;
    const moved = Math.hypot(ev.clientX - downPos.x, ev.clientY - downPos.y);
    if (moved > 6) return;
    updatePointer(ev);
    const hit = findHit();
    if (!hit || !studioCtrl || !sceneData) return;

    const fp = sceneData.meta.footprint;
    const svgX = hit.point.x + fp.width / 2;
    const svgY = hit.point.z + fp.height / 2;
    const activeTool = studioCtrl.uiState.activeTool;

    studioCtrl.handleSceneClick({
      pickType: hit.pickType,
      deskId: hit.desk?.id || null,
      roomId: hit.room?.id || hit.desk?.roomId || hit.roomId || null,
      studioPick: hit.studioPick || null,
      studioId: hit.studioId || null,
      svgX,
      svgY,
    });

    if (activeTool === 'select') {
      if (hit.studioPick === 'node' || hit.studioPick === 'link') {
        studioCtrl.setActiveTab('config');
      } else if (hit.pickType === 'desk' && hit.desk) {
        selectDesk(hit.desk.id, false);
        studioCtrl.setActiveTab('room');
      } else if (hit.pickType === 'room' && hit.room) {
        selectRoom(hit.room.id, false);
        studioCtrl.setActiveTab('room');
      }
    }
    renderStudioUI();
  });

  renderer.domElement.addEventListener('dblclick', (ev) => {
    updatePointer(ev);
    const hit = findHit();
    if (!hit || !sceneData) return;
    if (hit.pickType === 'desk' && hit.desk) {
      selectDesk(hit.desk.id, true);
      if (studioCtrl) {
        studioCtrl.uiState.selectedRoomId = hit.desk.roomId;
        renderStudioUI();
      }
    } else if (hit.pickType === 'room' && hit.room) {
      selectRoom(hit.room.id, true);
      if (studioCtrl) {
        studioCtrl.uiState.selectedRoomId = hit.room.id;
        renderStudioUI();
      }
    } else if (hit.point) {
      const fp = sceneData.meta.footprint;
      focusWorldSvgPoint(hit.point.x + fp.width / 2, hit.point.z + fp.height / 2);
    }
  });
}

function applyEffectivePointerMode() {
  const panPrimary = !altOrbitActive && (navMode === 'pan' || spacePanActive);
  controls.mouseButtons.LEFT = panPrimary ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE;
  controls.mouseButtons.RIGHT = panPrimary ? THREE.MOUSE.ROTATE : THREE.MOUSE.PAN;
  controls.touches.ONE = panPrimary ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE;
  if (!hoveredEntry) {
    renderer.domElement.style.cursor = panPrimary ? 'move' : 'grab';
  }
}

function orbitYawBy(deg) {
  const target = controls.target.clone();
  const offset = camera.position.clone().sub(target);
  const rad = THREE.MathUtils.degToRad(deg);
  offset.applyAxisAngle(WORLD_UP, rad);
  animateCameraTo(target.clone().add(offset), target);
}

function zoomByFactor(factor) {
  const target = controls.target.clone();
  const offset = camera.position.clone().sub(target);
  const nextLen = THREE.MathUtils.clamp(offset.length() * factor, controls.minDistance, controls.maxDistance);
  offset.setLength(nextLen);
  animateCameraTo(target.clone().add(offset), target);
}

function focusWorldSvgPoint(svgX, svgY) {
  if (!sceneData) return;
  const pos = toWorld(svgX, svgY, sceneData.meta.footprint);
  animateCameraTo(new THREE.Vector3(pos.x + 150, 290, pos.z + 290), new THREE.Vector3(pos.x, 22, pos.z));
}

function focusRoomById(roomId) {
  const room = roomById.get(roomId);
  if (!room || !sceneData) return;
  focusWorldSvgPoint(room.rect.x + room.rect.w / 2, room.rect.y + room.rect.h / 2);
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
  document.querySelectorAll('[data-view-angle]').forEach((button) => {
    button.addEventListener('click', () => setViewAngle(Number(button.dataset.viewAngle)));
  });
  document.getElementById('hudRotateRight')?.addEventListener('click', () => orbitYawBy(-45));
  document.getElementById('hudZoomIn')?.addEventListener('click', () => zoomByFactor(0.76));
  document.getElementById('hudZoomOut')?.addEventListener('click', () => zoomByFactor(1.32));

  document.querySelectorAll('[data-move-code]').forEach((button) => {
    button.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      cameraAnim = null;
      controls.minPolarAngle = viewPolarAngle;
      controls.maxPolarAngle = viewPolarAngle;
      pressedKeys.add(button.dataset.moveCode);
      button.classList.add('is-pressed');
      applyKeyboardMovement(0.12);
      clampControlsTarget();
      controls.update();
    });
    const release = () => {
      pressedKeys.delete(button.dataset.moveCode);
      button.classList.remove('is-pressed');
    };
    button.addEventListener('pointerup', release);
    button.addEventListener('pointercancel', release);
    button.addEventListener('lostpointercapture', release);
  });

  controls.addEventListener('start', () => {
    cameraAnim = null;
    controls.minPolarAngle = viewPolarAngle;
    controls.maxPolarAngle = viewPolarAngle;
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
    if (ev.key === 'Alt' && !altOrbitActive) {
      altOrbitActive = true;
      applyEffectivePointerMode();
      return;
    }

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

    if (ev.code === 'Escape') {
      if (studioCtrl?.cancelPendingWire()) {
        renderStudioUI();
        return;
      }
    }

    if (ev.code === 'KeyR' && !ev.repeat) {
      applyPreset('overview');
      return;
    }

    if (moveCodes.has(ev.code)) {
      ev.preventDefault();
      cameraAnim = null;
      controls.minPolarAngle = viewPolarAngle;
      controls.maxPolarAngle = viewPolarAngle;
      pressedKeys.add(ev.code);
      document.querySelector(`[data-move-code="${ev.code}"]`)?.classList.add('is-pressed');
    }
  });

  window.addEventListener('keyup', (ev) => {
    if (ev.key === 'Alt' && altOrbitActive) {
      altOrbitActive = false;
      applyEffectivePointerMode();
    }
    if (ev.code === 'Space' && spacePanActive) {
      spacePanActive = false;
      applyEffectivePointerMode();
    }
    pressedKeys.delete(ev.code);
    document.querySelector(`[data-move-code="${ev.code}"]`)?.classList.remove('is-pressed');
  });

  window.addEventListener('blur', () => {
    pressedKeys.clear();
    document.querySelectorAll('[data-move-code]').forEach((button) => button.classList.remove('is-pressed'));
    if (spacePanActive || altOrbitActive) {
      spacePanActive = false;
      altOrbitActive = false;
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
  const syncLabelsButton = () => {
    layerLabelsButton?.setAttribute('aria-pressed', String(labelsGroup.visible));
    layerLabelsButton?.classList.toggle('is-open', labelsGroup.visible);
  };

  const labelMode = params.get('labels');
  if (labelMode === 'none') labelsGroup.visible = false;
  if (labelMode === 'rooms') deskLabelsGroup.visible = false;

  layerLabelsButton?.addEventListener('click', () => {
    labelsGroup.visible = !labelsGroup.visible;
    syncLabelsButton();
  });
  syncLabelsButton();
}

let activeItLayerId = null;
let itDetailLayerId = null;
let itPreviousView = null;
const itMotionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const IT_LAYER_EFFECTS = {
  'it-network': 'Mavi oda rotaları ve Wi-Fi AP işaretleri',
  'it-identity': 'Çalışma odalarından Kabin 2’ye hizmet rotaları',
  'it-workplace': 'Oda rotaları, ortak yazıcı ve CAD/BIM vurgusu',
  'it-apps': 'İlgili iş birimlerinin odalarından Kabin 2’ye rotalar',
  'it-backup': 'Kritik oda rotaları ve kabinler arası köprü',
};

function itLayerSummary(info) {
  const parts = [`${info.servedRooms.length} oda rotası`];
  if (info.extras.wifiAps.length) parts.push(`${info.extras.wifiAps.length} AP işareti`);
  if (info.extras.sharedPrinters.length) parts.push('ortak yazıcı');
  if (info.extras.rackBridge) parts.push('kabinler arası köprü');
  parts.push(info.targetRack.label);
  return parts.join(' · ');
}

function setItPanelOpen(open) {
  const panel = document.getElementById('itLayersPanel');
  const topbar = document.getElementById('itPreviewBtn');
  panel.hidden = !open;
  topbar.setAttribute('aria-expanded', String(open));
  topbar.classList.toggle('is-open', open);
  document.getElementById('studioInspector').hidden = open;
  document.querySelector('.inspector-footer').hidden = open;
  if (open) {
    // Keep the studio tab, selection and its DOM intact underneath this panel.
    document.getElementById('itLayersCloseBtn').focus({ preventScroll: true });
    if (window.innerWidth <= 960) panel.scrollIntoView({ block: 'nearest' });
  } else {
    topbar.focus({ preventScroll: true });
  }
}

function syncItLayerUI() {
  const visible = IT_LAYER_DEFS.filter((d) => itLayersCtrl.isLayerVisible(d.id));
  document.getElementById('itLayersCount').textContent = visible.length ? `${visible.length} katman görünür` : 'Bir katman açın';
  document.querySelectorAll('[data-it-row]').forEach((row) => {
    const id = row.dataset.itRow;
    const on = itLayersCtrl.isLayerVisible(id);
    row.classList.toggle('is-visible', on);
    row.classList.toggle('is-active', id === activeItLayerId);
    row.querySelector('input').checked = on;
    row.querySelector('[data-it-state]').textContent = on ? 'Açık' : 'Gizli';
    row.querySelector('.it-layer-actions').hidden = id !== activeItLayerId;
    row.querySelector('[data-it-focus]').disabled = !on;
  });
  document.getElementById('hideAllItBtn').disabled = !visible.length;
  document.getElementById('toggleAllItBtnDedicated').disabled = visible.length === IT_LAYER_DEFS.length;
  document.getElementById('itRestoreViewBtn').hidden = !itPreviousView;
  const sceneStatus = document.getElementById('itSceneStatus');
  sceneStatus.hidden = !visible.length;
  if (visible.length) {
    const info = itLayersCtrl.getLayerInfo(activeItLayerId && itLayersCtrl.isLayerVisible(activeItLayerId) ? activeItLayerId : visible.at(-1).id);
    document.getElementById('itSceneStatusTitle').textContent = `${info.def.shortName} · ${visible.length} katman görünür`;
    document.getElementById('itSceneStatusSummary').textContent = itLayerSummary(info);
  }
  if (itDetailLayerId) renderItLayerDetail(itDetailLayerId);
}

function announceItLayer(message) {
  document.getElementById('itLayerLiveStatus').textContent = message;
}

function changeItLayerVisibility(id, on) {
  itLayersCtrl.setLayerVisible(id, on);
  activeItLayerId = id;
  if (on) itLayersCtrl.emphasizeLayer(id, itMotionPreference.matches);
  syncItLayerUI();
  const info = itLayersCtrl.getLayerInfo(id);
  announceItLayer(on ? `${info.def.shortName} gösteriliyor. ${itLayerSummary(info)}` : `${info.def.shortName} gizlendi.`);
}

function renderItLayerDetail(id) {
  const info = itLayersCtrl.getLayerInfo(id);
  const el = document.getElementById('itLayerDedicatedDetail');
  itDetailLayerId = id;
  el.hidden = false;
  document.querySelector(`[data-it-row="${id}"]`).appendChild(el);
  const { def } = info;
  const link = (title, href) => `<a class="doc-link is-secondary" href="${escapeHtml(toDocViewerHref(href))}" target="_blank" rel="noopener">${escapeHtml(title)} ↗</a>`;
  el.innerHTML = `<div class="it-detail-heading"><h3>${escapeHtml(def.name)}</h3><button type="button" id="itCloseDetailBtn" aria-label="Katman ayrıntısını kapat">×</button></div>
    <p class="it-detail-visibility">${itLayersCtrl.isLayerVisible(id) ? 'Sahnede gösteriliyor' : 'Sahnede gizli'}</p>
    <p>${escapeHtml(def.description)}</p>
    <h4>Belgeler</h4>${(def.guides || []).map((g) => link(g.title, g.href)).join('')}
    <h4>Sorumlu birimler</h4>${def.responsibleUnits.map((u) => link(`${u.code} - ${u.name}`, u.href)).join('')}
    <details><summary>Kapsamdaki odalar (${info.servedRooms.length})</summary><ul>${info.servedRooms.map((r) => `<li>${escapeHtml(r.name)}</li>`).join('')}</ul></details>`;
  document.getElementById('itCloseDetailBtn').addEventListener('click', () => {
    itDetailLayerId = null;
    el.hidden = true;
    document.querySelector(`[data-it-info="${id}"]`).focus({ preventScroll: true });
  });
}

function focusItLayer(id) {
  const info = itLayersCtrl.getLayerInfo(id);
  if (!info || !itLayersCtrl.isLayerVisible(id)) return;
  if (!itPreviousView) itPreviousView = {
    position: camera.position.clone(), target: controls.target.clone(),
    angle: viewPolarAngle, maxDistance: controls.maxDistance,
  };
  const box = new THREE.Box3().setFromObject(itLayersCtrl.rootGroup.getObjectByName(id));
  const sphere = box.getBoundingSphere(new THREE.Sphere());
  const vertical = THREE.MathUtils.degToRad(camera.fov / 2);
  const horizontal = Math.atan(Math.tan(vertical) * camera.aspect);
  // Fit the projected bounding-box corners rather than a sphere: this keeps
  // a long, flat office readable without clipping at either supported angle.
  const direction = camera.position.clone().sub(controls.target).normalize();
  const right = new THREE.Vector3().crossVectors(camera.up, direction).normalize();
  const up = new THREE.Vector3().crossVectors(direction, right).normalize();
  let fitDistance = 0;
  for (const x of [box.min.x, box.max.x]) {
    for (const y of [box.min.y, box.max.y]) {
      for (const z of [box.min.z, box.max.z]) {
        const corner = new THREE.Vector3(x, y, z).sub(sphere.center);
        fitDistance = Math.max(fitDistance, corner.dot(direction) + Math.max(
          Math.abs(corner.dot(right)) / Math.tan(horizontal),
          Math.abs(corner.dot(up)) / Math.tan(vertical)
        ));
      }
    }
  }
  const distance = Math.max(520, fitDistance * 1.12);
  controls.maxDistance = Math.max(controls.maxDistance, distance * 1.05);
  const center = sphere.center;
  const azimuth = Math.atan2(camera.position.x - controls.target.x, camera.position.z - controls.target.z);
  const position = center.clone().add(new THREE.Vector3(distance * Math.sin(viewPolarAngle) * Math.sin(azimuth), distance * Math.cos(viewPolarAngle), distance * Math.sin(viewPolarAngle) * Math.cos(azimuth)));
  animateCameraTo(position, center, itMotionPreference.matches);
  syncItLayerUI();
  announceItLayer(`${info.def.shortName} kadraja alındı. Önceki bakışa dönebilirsiniz.`);
}

function setupItLayerControls() {
  const list = document.getElementById('itLayerListDedicated');
  list.innerHTML = IT_LAYER_DEFS.map((def) => {
    const info = itLayersCtrl.getLayerInfo(def.id);
    return `<article class="it-layer-row" data-it-row="${def.id}" style="--it-layer-color:${def.color}">
      <label class="it-layer-toggle"><input type="checkbox" data-it-layer="${def.id}" aria-describedby="it-effect-${def.id} it-impact-${def.id}"/><i class="it-dot" style="background:${def.color}" aria-hidden="true"></i><span class="it-layer-name">${escapeHtml(def.shortName)}</span><span class="it-layer-state" data-it-state>Gizli</span></label>
      <p class="it-layer-effect" id="it-effect-${def.id}">${escapeHtml(IT_LAYER_EFFECTS[def.id])}</p>
      <p class="it-layer-impact" id="it-impact-${def.id}">${escapeHtml(itLayerSummary(info))}</p>
      <div class="it-layer-actions" hidden><button type="button" class="it-focus-btn" data-it-focus="${def.id}">Katmanı kadraja al</button><button type="button" class="it-info-btn" data-it-info="${def.id}">Ayrıntılar</button><button type="button" class="it-only-btn" data-it-only="${def.id}">Yalnız bunu göster</button></div>
    </article>`;
  }).join('');
  list.querySelectorAll('[data-it-layer]').forEach((cb) => cb.addEventListener('change', () => changeItLayerVisibility(cb.dataset.itLayer, cb.checked)));
  list.querySelectorAll('[data-it-focus]').forEach((btn) => btn.addEventListener('click', () => focusItLayer(btn.dataset.itFocus)));
  list.querySelectorAll('[data-it-info]').forEach((btn) => btn.addEventListener('click', () => { renderItLayerDetail(btn.dataset.itInfo); document.getElementById('itLayerDedicatedDetail').scrollIntoView({ block: 'nearest' }); }));
  list.querySelectorAll('[data-it-only]').forEach((btn) => btn.addEventListener('click', () => {
    IT_LAYER_DEFS.forEach((d) => itLayersCtrl.setLayerVisible(d.id, d.id === btn.dataset.itOnly));
    activeItLayerId = btn.dataset.itOnly;
    itLayersCtrl.emphasizeLayer(activeItLayerId, itMotionPreference.matches);
    syncItLayerUI();
    announceItLayer('Yalnız seçilen katman gösteriliyor.');
  }));
  document.getElementById('toggleAllItBtnDedicated').addEventListener('click', () => {
    IT_LAYER_DEFS.forEach((d) => itLayersCtrl.setLayerVisible(d.id, true));
    activeItLayerId ||= IT_LAYER_DEFS[0].id;
    syncItLayerUI();
    announceItLayer('5 katman gösteriliyor. Her katman kendi rengini korur.');
  });
  document.getElementById('hideAllItBtn').addEventListener('click', () => {
    IT_LAYER_DEFS.forEach((d) => itLayersCtrl.setLayerVisible(d.id, false));
    syncItLayerUI();
    announceItLayer('Tüm katmanlar gizlendi. Bir katman açın.');
  });
  document.getElementById('itRestoreViewBtn').addEventListener('click', () => {
    if (!itPreviousView) return;
    const previous = itPreviousView;
    itPreviousView = null;
    viewPolarAngle = previous.angle;
    controls.maxDistance = previous.maxDistance;
    controls.minPolarAngle = viewPolarAngle;
    controls.maxPolarAngle = viewPolarAngle;
    document.querySelectorAll('[data-view-angle]').forEach((button) => {
      const active = (Number(button.dataset.viewAngle) === 90) === (viewPolarAngle < 0.01);
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    animateCameraTo(previous.position, previous.target, itMotionPreference.matches);
    syncItLayerUI();
    announceItLayer('Önceki bakış geri getirildi.');
  });
  document.getElementById('itPreviewBtn').addEventListener('click', () => setItPanelOpen(document.getElementById('itLayersPanel').hidden));
  document.getElementById('itLayersCloseBtn').addEventListener('click', () => setItPanelOpen(false));
  document.getElementById('itLayersPanel').addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); setItPanelOpen(false); }
  });
  const itParam = params.get('it');
  const wanted = new Set(itParam === 'all' ? IT_LAYER_DEFS.map((d) => d.id) : (itParam || '').split(','));
  IT_LAYER_DEFS.forEach((d) => {
    if (wanted.has(d.id)) { itLayersCtrl.setLayerVisible(d.id, true); activeItLayerId = d.id; }
  });
  syncItLayerUI();
}

function handleResize() {
  const w = viewportWrap.clientWidth || 1280;
  const h = viewportWrap.clientHeight || 720;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
}

function setDeskLabelsMode(isStudio) {
  for (const sprite of deskLabelsGroup.children) {
    const u = sprite.userData;
    if (!u || !u.origPos || !u.origScale) continue;
    if (u.isRackLabel) {
      if (isStudio) {
        sprite.position.set(u.origPos.x, u.origPos.y + 18, u.origPos.z);
        sprite.scale.copy(u.origScale).multiplyScalar(0.72);
      } else {
        sprite.position.copy(u.origPos);
        sprite.scale.copy(u.origScale);
      }
      continue;
    }
    if (isStudio) {
      sprite.position.set(u.origPos.x, 12, u.origPos.z + 22);
      sprite.scale.copy(u.origScale).multiplyScalar(0.62);
    } else {
      sprite.position.copy(u.origPos);
      sprite.scale.copy(u.origScale);
    }
  }
}

function renderStudioDock(st, ui, ev) {
  const dockEl = document.getElementById('studioDock');
  const wireBannerEl = document.getElementById('studioWireBanner');
  if (!dockEl || !studioCtrl) return;

  const focused = dockEl.contains(document.activeElement) ? document.activeElement : null;
  const focusId = focused?.id;
  const focusData = focused && Array.from(focused.attributes).find((attr) => attr.name.startsWith('data-'));
  if (!dockEl.classList.contains('is-collapsed')) {
    studioDockTopScroll = dockEl.querySelector('.dock-top-row')?.scrollLeft || 0;
    studioDockToolsScroll = dockEl.querySelector('.dock-tools-row')?.scrollLeft || 0;
  }
  const restoreDockState = () => {
    const topRow = dockEl.querySelector('.dock-top-row');
    const toolsRow = dockEl.querySelector('.dock-tools-row');
    if (topRow && !studioDockCollapsed) topRow.scrollLeft = studioDockTopScroll;
    if (toolsRow) toolsRow.scrollLeft = studioDockToolsScroll;
    if (focused) {
      const replacement = focusId
        ? document.getElementById(focusId)
        : focusData && dockEl.querySelector(`[${focusData.name}="${CSS.escape(focusData.value)}"]`);
      replacement?.focus({ preventScroll: true });
    }
  };

  if (wireBannerEl) {
    if (ui.pendingWireFromUid) {
      const src = st.nodes.find((n) => n.uid === ui.pendingWireFromUid);
      wireBannerEl.textContent = `Kaynak: ${src?.label || ui.pendingWireFromUid} -> Hedef cihaza tıkla (İptal: Esc)`;
      wireBannerEl.hidden = false;
    } else {
      wireBannerEl.hidden = true;
    }
  }

  dockEl.classList.toggle('is-collapsed', studioDockCollapsed);
  if (studioDockCollapsed) {
    dockEl.innerHTML = `
      <div class="dock-top-row">
        <button type="button" class="dock-collapse-btn" id="dockCollapseBtn" title="Araç çubuğunu aç" aria-expanded="false">▴ Araçlar</button>
      </div>
    `;
    document.getElementById('dockCollapseBtn')?.addEventListener('click', () => {
      studioDockCollapsed = false;
      renderStudioUI();
    });
    restoreDockState();
    return;
  }

  const stepIdx = studioCtrl.getEffectiveGuidedStepIndex(ev);
  const stepMeta = GUIDED_STEP_META[stepIdx] || GUIDED_STEP_META[0];
  const recommendedGroupId = stepMeta?.groupId || null;

  const activeGrp = PALETTE_GROUPS.find((g) => g.id === ui.activeGroup) || PALETTE_GROUPS[0];
  const groupsHtml = PALETTE_GROUPS.map((g) => {
    const isAct = g.id === activeGrp.id && ui.activeTool !== 'select' && ui.activeTool !== 'erase';
    const isRec = g.id === recommendedGroupId;
    return `<button type="button" class="palette-group-btn ${isAct ? 'is-active' : ''} ${isRec ? 'is-recommended' : ''}" data-pal-group="${escapeHtml(g.id)}" title="${isRec ? 'Aktif adım için önerilen kategori' : ''}">${escapeHtml(g.label)}</button>`;
  }).join('');

  const toolsHtml = activeGrp.tools
    .map(
      (t) => `
      <button type="button" class="palette-tool-chip ${ui.activeTool === t.id ? 'is-active' : ''}" data-studio-tool="${escapeHtml(t.id)}">
        <i class="it-dot" style="background:${escapeHtml(t.color)}"></i>
        <span>${escapeHtml(t.label)}</span>${t.badge ? `<span class="tool-badge">${escapeHtml(t.badge)}</span>` : ''}
      </button>`
    )
    .join('');

  dockEl.innerHTML = `
    <div class="dock-top-row">
      <button type="button" class="dock-collapse-btn" id="dockCollapseBtn" title="Araç çubuğunu gizle" aria-expanded="true">▾</button>
      <button type="button" class="palette-tool-chip ${ui.activeTool === 'select' ? 'is-active' : ''}" data-studio-tool="select">
        <i class="it-dot" style="background:#234c49"></i><span>Seç</span>
      </button>
      <button type="button" class="palette-tool-chip ${ui.activeTool === 'erase' ? 'is-active' : ''}" data-studio-tool="erase">
        <i class="it-dot" style="background:#dc2626"></i><span>Sil</span>
      </button>
      <span class="dock-sep" aria-hidden="true"></span>
      ${groupsHtml}
      <span class="dock-sep" aria-hidden="true"></span>
      <label class="dock-toggle-pill" title="Uç cihazı odadaki tüm masalara yerleştir">
        <input type="checkbox" id="studioApplyRoomCb" ${ui.applyToRoom ? 'checked' : ''} />
        <span>Tüm Oda</span>
      </label>
    </div>
    <div class="dock-tools-row">${toolsHtml}</div>
  `;

  dockEl.querySelectorAll('[data-pal-group]').forEach((btn) => {
    btn.addEventListener('click', () => {
      studioCtrl.setActiveGroup(btn.dataset.palGroup);
      renderStudioUI();
    });
  });

  dockEl.querySelectorAll('[data-studio-tool]').forEach((btn) => {
    btn.addEventListener('click', () => {
      studioCtrl.setActiveTool(btn.dataset.studioTool);
      renderStudioUI();
    });
  });

  document.getElementById('studioApplyRoomCb')?.addEventListener('change', (e) => {
    studioCtrl.setApplyToRoom(e.target.checked);
  });

  document.getElementById('dockCollapseBtn')?.addEventListener('click', () => {
    studioDockCollapsed = true;
    renderStudioUI();
  });
  restoreDockState();
}

function executeGuideAction(action, ev) {
  if (!action || !studioCtrl) return;
  if (action.nextStep) {
    const curIdx = studioCtrl.getEffectiveGuidedStepIndex(ev);
    const nextIdx = Math.min(ev.stages.length - 1, curIdx + 1);
    guidePhaseByStep.set(nextIdx, 'learn');
    studioCtrl.nextGuidedStep(ev);
    renderStudioUI();
    return;
  }
  if (Number.isInteger(action.stepIndex)) {
    studioCtrl.setGuidedStep(action.stepIndex);
    guidePhaseByStep.set(action.stepIndex, 'learn');
    renderStudioUI();
    return;
  }
  if (action.groupId) studioCtrl.setActiveGroup(action.groupId);
  if (action.toolId) studioCtrl.setActiveTool(action.toolId);
  if (action.focusRoomId) {
    studioCtrl.uiState.selectedRoomId = action.focusRoomId;
    focusRoomById(action.focusRoomId);
  }
  if (action.placeInRack) {
    studioCtrl.handleSceneClick({ pickType: 'room', roomId: action.focusRoomId });
    studioCtrl.setActiveTool('select');
  }
  if (action.linkId) studioCtrl.selectLink(action.linkId);
  if (action.tab === 'packet' || action.tab === 'cli') {
    toolsSubTab = action.tab;
    studioCtrl.setActiveTab('tools');
  } else if (action.tab && action.tab !== 'guide') {
    studioCtrl.setActiveTab(action.tab);
  }
  renderStudioUI();
  if (action.linkId) document.getElementById('cfgLinkMode')?.focus();
}

function renderCheckStepsHtml(steps) {
  if (!Array.isArray(steps) || steps.length === 0) return '';
  const itemsHtml = steps
    .map((step) => {
      const cleaned = String(step).replace(/^\s*\d+[.)]\s*/, '');
      return `<li>${escapeHtml(cleaned)}</li>`;
    })
    .join('');
  return `
    <details class="guide-check-steps-details">
      <summary class="guide-check-steps-summary">Nasıl yapılır? (Tıklama adımları)</summary>
      <ol class="guide-check-steps">${itemsHtml}</ol>
    </details>
  `;
}

function renderStudioGuideTab(bodyEl, st, ui, ev) {
  const stepIdx = studioCtrl.getEffectiveGuidedStepIndex(ev);
  const stage = ev.stages[stepIdx] || ev.stages[0];
  const meta = GUIDED_STEP_META[stepIdx] || GUIDED_STEP_META[0];
  const checks = stage.checks || [];
  const doneCount = checks.filter((chk) => chk.ok).length;
  const totalCount = checks.length;
  const taskPct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  if (!guidePhaseByStep.has(stepIdx)) {
    guidePhaseByStep.set(stepIdx, 'learn');
  }
  const phase = guidePhaseByStep.get(stepIdx) || 'learn';

  const nextPendingCheck = checks.find((chk) => !chk.ok) || null;
  let activeAction = nextPendingCheck?.action
    ? nextPendingCheck.action
    : stage.completed && stepIdx < ev.stages.length - 1
      ? { nextStep: true, labelTr: 'Sonraki Adıma Geç →' }
      : {
          groupId: meta.groupId,
          toolId: meta.defaultTool,
          focusRoomId: meta.focusRoomId,
          tab: meta.tab,
          labelTr: meta.ctaLabel,
        };

  const rackPlacement = activeAction === nextPendingCheck?.action && activeAction.focusRoomId === 'room-06'
    ? studioCtrl.getRackPlacement(activeAction.toolId)
    : null;
  if (rackPlacement) {
    activeAction = {
      ...activeAction,
      placeInRack: true,
      labelTr: rackPlacement.available
        ? `${HARDWARE_CATALOG[activeAction.toolId].name} → ${rackPlacement.label} · Yerleştir`
        : 'Rack dolu',
    };
  }

  const stepHeaderHtml = `
    <div class="guide-step-head">
      <span class="guide-step-badge">${stage.completed ? '✓ ' : ''}ADIM ${stepIdx + 1} / ${ev.stages.length}</span>
      <div class="guide-stepper-btns">
        <button type="button" class="guide-nav-btn" id="btnGuidePrev" ${stepIdx <= 0 ? 'disabled' : ''}>‹ Önceki</button>
        <button type="button" class="guide-nav-btn" id="btnGuideNext" ${stepIdx >= ev.stages.length - 1 ? 'disabled' : ''}>Sonraki ›</button>
      </div>
    </div>
    <div class="guide-phase-switch" role="group" aria-label="Adım görünümü">
      <button type="button" class="guide-phase-btn ${phase === 'learn' ? 'is-active' : ''}" data-guide-phase="learn" aria-pressed="${phase === 'learn'}">1. Öğren</button>
      <button type="button" class="guide-phase-btn ${phase === 'practice' ? 'is-active' : ''}" data-guide-phase="practice" aria-pressed="${phase === 'practice'}">2. Uygula</button>
    </div>
  `;

  if (phase === 'learn') {
    const learnText = meta.learnTr || meta.goalTr || meta.whyTr || '';
    const concepts = Array.isArray(meta.conceptsTr) ? meta.conceptsTr : [];
    const conceptsHtml =
      concepts.length > 0
        ? `<div class="guide-concept-list">
             ${concepts
               .map(
                 (c) => `
               <div class="guide-concept-item">
                 <strong class="guide-concept-term">${escapeHtml(c.term || '')}</strong>
                 <span class="guide-concept-desc">${escapeHtml(c.desc || '')}</span>
               </div>`
               )
               .join('')}
           </div>`
        : meta.whyTr && meta.whyTr !== learnText
          ? `<div class="guide-concept-list">
               <div class="guide-concept-item">
                 <strong class="guide-concept-term">Neden Önemli?</strong>
                 <span class="guide-concept-desc">${escapeHtml(meta.whyTr)}</span>
               </div>
             </div>`
          : '';

    bodyEl.innerHTML = `
      <section class="guide-step-card ${stage.completed ? 'is-done' : ''}" aria-label="Öğrenme fazı">
        ${stepHeaderHtml}
        <h3 class="guide-step-title">${escapeHtml(stage.title)}</h3>
        ${learnText ? `<p class="guide-learn-lead">${escapeHtml(learnText)}</p>` : ''}
        ${conceptsHtml}
        <button type="button" class="guide-cta-btn" id="btnGuideStartPractice">Anladım, Uygulamaya Geç →</button>
      </section>
    `;
  } else {
    let focusTaskHtml = '';
    if (nextPendingCheck) {
      const hasAction = Boolean(nextPendingCheck.action) && !rackPlacement;
      const hintHtml = nextPendingCheck.hintTr
        ? `<div class="guide-check-hint">${escapeHtml(rackPlacement?.available ? `Hedef ${rackPlacement.label}. Yerleştirdikten sonra cihaz sahnede seçilir.` : nextPendingCheck.hintTr)}</div>`
        : '';
      const stepsHtml = rackPlacement ? '' : renderCheckStepsHtml(nextPendingCheck.stepsTr);
      const cueHtml = hasAction ? `<span class="guide-check-cue" aria-hidden="true">Uygula ↗</span>` : '';
      const actionAttrs = hasAction
        ? `data-focus-task="1" role="button" tabindex="0" title="${escapeHtml(nextPendingCheck.action.labelTr || 'Aracı seç / Odaklan')}"`
        : '';
      focusTaskHtml = `
        <div class="guide-focus-task ${hasAction ? 'is-actionable' : ''}" ${actionAttrs}>
          <div class="guide-check-head">
            <div class="guide-check-label">${escapeHtml(nextPendingCheck.label)}</div>
            ${cueHtml}
          </div>
          ${hintHtml}
          ${stepsHtml}
        </div>
      `;
    } else {
      focusTaskHtml = `
        <div class="guide-focus-task is-done">
          <div class="guide-check-label">✓ Bu adımdaki tüm görevler tamamlandı (${doneCount}/${totalCount})</div>
        </div>
      `;
    }

    const activeStepHtml = `
      <section class="guide-step-card ${stage.completed ? 'is-done' : ''}" aria-label="Uygulama fazı">
        ${stepHeaderHtml}
        <div class="guide-task-progress-row">
          <span class="guide-task-progress-label">${doneCount} / ${totalCount} tamamlandı</span>
          <span class="guide-task-progress-pct">%${taskPct}</span>
        </div>
        <div class="guide-progress-track" title="Adım görev ilerlemesi: %${taskPct}">
          <div class="guide-progress-fill" style="width:${taskPct}%"></div>
        </div>
        <h3 class="guide-step-title">${escapeHtml(stage.title)}</h3>
        ${focusTaskHtml}
        <button type="button" class="guide-cta-btn" id="btnGuideAction" ${rackPlacement && !rackPlacement.available ? 'disabled' : ''}>${escapeHtml(activeAction.labelTr)}</button>
      </section>
    `;

    const allTasksHtml = checks
      .map((chk, idx) => {
        const isNext = chk === nextPendingCheck;
        const isActionable = !chk.ok && Boolean(chk.action);
        const actionAttrs = isActionable
          ? `data-check-idx="${idx}" role="button" tabindex="0" title="${escapeHtml(chk.action.labelTr || 'Aracı seç / Odaklan')}"`
          : '';
        return `
          <div class="guide-check-row ${chk.ok ? 'is-ok' : ''} ${isNext ? 'is-next' : ''} ${isActionable ? 'is-actionable' : ''}" ${actionAttrs}>
            <span class="guide-check-dot">${chk.ok ? '✓' : isNext ? '→' : '·'}</span>
            <div class="guide-check-content">
              <div class="guide-check-label">${escapeHtml(chk.label)}</div>
            </div>
          </div>`;
      })
      .join('');

    const stepTasksAccordionHtml = `
      <details class="guide-accordion">
        <summary>Bu adımdaki tüm görevler (${doneCount}/${totalCount})</summary>
        <div class="guide-accordion-body">
          <div class="guide-checklist">${allTasksHtml}</div>
        </div>
      </details>
    `;

    const errCount = ev.alerts.filter((a) => a.severity === 'error').length;
    const warnCount = ev.alerts.length - errCount;
    const alertsPillHtml =
      ev.alerts.length === 0
        ? ''
        : `<details class="alerts-pill-details ${errCount === 0 ? 'is-warn' : ''}">
             <summary class="alerts-pill-summary">
               <span>⚠ ${errCount > 0 ? `${errCount} Hata` : ''}${errCount > 0 && warnCount > 0 ? ' · ' : ''}${warnCount > 0 ? `${warnCount} Uyarı` : ''} — Gör</span>
               <span>▾</span>
             </summary>
             <div class="alerts-pill-body">
               ${ev.alerts
                 .slice(0, 6)
                 .map((a, idx) => {
                   const countBadge = (a.count || 1) > 1 ? `<span class="alert-count-badge">×${a.count}</span>` : '';
                   const whyLine = a.detailTr || a.fixTr || '';
                   const actBtn = a.suggestedAction
                     ? `<button type="button" class="alert-action-btn" data-alert-action="${idx}">${escapeHtml(a.suggestedAction.labelTr || 'Çözmek İçin Aracı Seç ->')}</button>`
                     : '';
                   return `
                 <div class="alert-pill ${a.severity === 'warn' || a.severity === 'info' ? 'is-warn' : ''}" data-alert-node="${escapeHtml(a.nodeUid || '')}">
                   <div style="width:100%">
                     <div class="alert-head-row">
                       <strong>${escapeHtml(a.titleTr)}</strong>
                       ${countBadge}
                     </div>
                     <span class="alert-why-line">${escapeHtml(whyLine)}</span>
                     ${actBtn}
                   </div>
                 </div>`;
                 })
                 .join('')}
             </div>
           </details>`;

    const allStagesAccordionHtml = `
      <details class="guide-accordion">
        <summary>Tüm 8 Adım (${ev.metrics.completedStages}/${ev.metrics.totalStages})</summary>
        <div class="guide-accordion-body">
          <div class="quest-list">
            ${ev.stages
              .map(
                (s, idx) => `
              <div class="quest-item ${s.completed ? 'is-done' : ''} ${idx === stepIdx ? 'is-current' : ''}" data-jump-step="${idx}">
                <span>${s.completed ? '✓' : `${s.id}.`}</span>
                <strong>${escapeHtml(s.title)}</strong>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </details>
    `;

    bodyEl.innerHTML = `${activeStepHtml}${stepTasksAccordionHtml}${alertsPillHtml}${allStagesAccordionHtml}`;
  }

  bodyEl.querySelectorAll('[data-guide-phase]').forEach((btn) => {
    btn.addEventListener('click', () => {
      guidePhaseByStep.set(stepIdx, btn.dataset.guidePhase === 'practice' ? 'practice' : 'learn');
      renderStudioUI();
    });
  });
  document.getElementById('btnGuideStartPractice')?.addEventListener('click', () => {
    guidePhaseByStep.set(stepIdx, 'practice');
    renderStudioUI();
  });
  document.getElementById('btnGuidePrev')?.addEventListener('click', () => {
    studioCtrl.prevGuidedStep(ev);
    const nextStepIdx = studioCtrl.getEffectiveGuidedStepIndex(ev);
    if (!ev.stages[nextStepIdx]?.completed && !guidePhaseByStep.has(nextStepIdx)) {
      guidePhaseByStep.set(nextStepIdx, 'learn');
    }
    renderStudioUI();
  });
  document.getElementById('btnGuideNext')?.addEventListener('click', () => {
    studioCtrl.nextGuidedStep(ev);
    const nextStepIdx = studioCtrl.getEffectiveGuidedStepIndex(ev);
    if (!ev.stages[nextStepIdx]?.completed && !guidePhaseByStep.has(nextStepIdx)) {
      guidePhaseByStep.set(nextStepIdx, 'learn');
    }
    renderStudioUI();
  });
  document.getElementById('btnGuideAction')?.addEventListener('click', () => {
    executeGuideAction(activeAction, ev);
  });
  bodyEl.querySelectorAll('.guide-check-steps-details, .guide-check-steps-summary').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  });
  bodyEl.querySelectorAll('[data-focus-task]').forEach((card) => {
    const triggerFocus = () => {
      if (nextPendingCheck?.action) executeGuideAction(nextPendingCheck.action, ev);
    };
    card.addEventListener('click', (e) => {
      if (e.target.closest('.guide-check-steps-details')) return;
      triggerFocus();
    });
    card.addEventListener('keydown', (e) => {
      if (e.target !== card) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerFocus();
      }
    });
  });
  bodyEl.querySelectorAll('[data-check-idx]').forEach((row) => {
    const triggerCheck = () => {
      const idx = Number(row.getAttribute('data-check-idx'));
      const chk = checks[idx];
      if (chk?.action) executeGuideAction(chk.action, ev);
    };
    row.addEventListener('click', (e) => {
      if (e.target.closest('.guide-check-steps-details')) return;
      triggerCheck();
    });
    row.addEventListener('keydown', (e) => {
      if (e.target !== row) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerCheck();
      }
    });
  });
  bodyEl.querySelectorAll('[data-jump-step]').forEach((el) => {
    el.addEventListener('click', () => {
      const targetIdx = Number(el.dataset.jumpStep);
      if (!ev.stages[targetIdx]?.completed) {
        guidePhaseByStep.set(targetIdx, 'learn');
      }
      studioCtrl.setGuidedStep(targetIdx);
      renderStudioUI();
    });
  });

  bodyEl.querySelectorAll('[data-alert-action]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(btn.getAttribute('data-alert-action'));
      const act = ev.alerts[idx]?.suggestedAction;
      if (!act) return;
      const dockMap = { switch: 'switching', switching: 'switching', cable: 'cabling', cabling: 'cabling', endpoint: 'endpoints', endpoints: 'endpoints', security: 'security' };
      if (act.dockTab && dockMap[act.dockTab]) studioCtrl.setActiveGroup(dockMap[act.dockTab]);
      if (act.toolId) studioCtrl.setActiveTool(act.toolId);
      if (act.targetRoomId) {
        studioCtrl.uiState.selectedRoomId = act.targetRoomId;
        focusRoomById(act.targetRoomId);
      }
      if (act.studioTab) studioCtrl.setActiveTab(act.studioTab);
      renderStudioUI();
    });
  });

  bodyEl.querySelectorAll('[data-alert-node]').forEach((el) => {
    el.addEventListener('click', () => {
      const uid = el.getAttribute('data-alert-node');
      if (!uid) return;
      const n = st.nodes.find((x) => x.uid === uid);
      if (n) {
        studioCtrl.selectNode(uid);
        focusWorldSvgPoint(n.x, n.y);
        renderStudioUI();
      }
    });
  });
}

function renderStudioConfigTab(bodyEl, st, ui, ev) {
  let selectionHtml = `<div class="studio-card"><h3>Seçili Cihaz / Kablo</h3><p>Düzenlemek için <strong>Seç</strong> aracıyla bir cihaza veya kabloya tıklayın.</p></div>`;

  if (ui.selectedNodeUid) {
    const node = st.nodes.find((n) => n.uid === ui.selectedNodeUid);
    const ne = node ? ev.nodeEval[node.uid] : null;
    if (node && ne) {
      const isSw = ne.model.category === 'switch' || ne.model.category === 'core';
      const isFw = ne.model.category === 'firewall';
      const vlanOpts = ev.vlans
        .map((v) => `<option value="${v.id}" ${v.id === node.vlanId ? 'selected' : ''}>VLAN ${v.id} - ${escapeHtml(v.name)}</option>`)
        .join('');
      selectionHtml = `
        <div class="studio-card">
          <h3>${escapeHtml(node.label || ne.model.name)}</h3>
          <p><strong>Durum:</strong> ${escapeHtml(ne.statusTr)} ${ne.ip ? `· IP: <code>${escapeHtml(ne.ip)}</code>` : ''}</p>
          ${ne.model.poeBudgetW > 0 ? `<p><strong>PoE:</strong> ${ne.poeUsedW}W / ${ne.poeBudgetW}W</p>` : ''}
          <div class="studio-form-row">
            <select id="cfgNodeVlan" class="studio-select">${vlanOpts}</select>
          </div>
          ${
            isSw
              ? `<div class="studio-form-row">
                   <label style="font-size:11px"><input type="checkbox" id="cfgStp" ${node.config?.stpEnabled !== false ? 'checked' : ''}/> RSTP</label>
                   <label style="font-size:11px"><input type="checkbox" id="cfgLacp" ${node.config?.lacpEnabled ? 'checked' : ''}/> LACP</label>
                   ${ne.model.layer >= 3 ? `<label style="font-size:11px"><input type="checkbox" id="cfgSvis" ${node.config?.svisEnabled !== false ? 'checked' : ''}/> SVI/DHCP</label>` : ''}
                 </div>`
              : ''
          }
          ${
            isFw
              ? `<div class="studio-form-row">
                   <label style="font-size:11px"><input type="checkbox" id="cfgNat" ${node.config?.natEnabled !== false ? 'checked' : ''}/> NAT / PAT</label>
                 </div>`
              : ''
          }
        </div>`;
    }
  } else if (ui.selectedLinkId) {
    const link = st.links.find((l) => l.id === ui.selectedLinkId);
    const le = link ? ev.linkEval[link.id] : null;
    if (link && le) {
      const endpointLabel = (uid) => st.nodes.find((node) => node.uid === uid)?.label || uid;
      const linkLabel = `${endpointLabel(link.fromUid)} ↔ ${endpointLabel(link.toUid)}`;
      const vlanOpts = ev.vlans
        .map((v) => `<option value="${v.id}" ${v.id === link.vlanId ? 'selected' : ''}>VLAN ${v.id} - ${escapeHtml(v.name)}</option>`)
        .join('');
      const voiceOpts = `<option value="">Voice VLAN Yok</option>` + ev.vlans
        .map((v) => `<option value="${v.id}" ${v.id === link.voiceVlan ? 'selected' : ''}>Voice VLAN ${v.id}</option>`)
        .join('');
      selectionHtml = `
        <div class="studio-card">
          <h3>${escapeHtml(linkLabel)}</h3>
          <p>${escapeHtml(link.cableType.toUpperCase())} · ${le.lengthM} m</p>
          <div class="studio-form-row">
            <label for="cfgLinkMode">Port Mode</label>
            <select id="cfgLinkMode" class="studio-select">
              <option value="access" ${link.mode !== 'trunk' ? 'selected' : ''}>Access Port</option>
              <option value="trunk" ${link.mode === 'trunk' ? 'selected' : ''}>802.1Q Trunk</option>
            </select>
            ${link.mode !== 'trunk' ? `<select id="cfgLinkVlan" class="studio-select">${vlanOpts}</select>` : ''}
          </div>
          ${link.mode !== 'trunk' ? `<div class="studio-form-row"><select id="cfgLinkVoiceVlan" class="studio-select">${voiceOpts}</select></div>` : ''}
          <button type="button" class="studio-action-btn is-danger" id="cfgLinkDelete">Kabloyu Sil</button>
        </div>`;
    }
  }

  const vlanRows = ev.vlans
    .map(
      (v) => `
      <tr>
        <td><strong>${v.id}</strong></td>
        <td><input type="text" class="studio-input" style="padding:2px 4px;font-size:10px" data-vlan-subnet="${v.id}" value="${escapeHtml(v.subnet)}" /></td>
        <td><input type="checkbox" data-vlan-dhcp="${v.id}" ${v.dhcp ? 'checked' : ''} /></td>
      </tr>`
    )
    .join('');

  const aclRows = st.acls
    .map(
      (r) => `
      <tr>
        <td><input type="checkbox" data-acl-en="${escapeHtml(r.id)}" ${r.enabled !== false ? 'checked' : ''} /></td>
        <td>${escapeHtml(String(r.srcVlan))}->${escapeHtml(String(r.dstVlan))}</td>
        <td><strong>${r.action === 'deny' ? 'DENY' : 'PERMIT'}</strong></td>
        <td><button type="button" class="studio-action-btn is-danger" style="padding:2px 5px" data-acl-del="${escapeHtml(r.id)}">×</button></td>
      </tr>`
    )
    .join('');

  bodyEl.innerHTML = `
    ${selectionHtml}
    <div class="studio-card">
      <h3>VLAN &amp; DHCP Alt Ağları</h3>
      <table class="studio-table">
        <thead><tr><th>ID</th><th>Subnet (CIDR)</th><th>DHCP</th></tr></thead>
        <tbody>${vlanRows}</tbody>
      </table>
    </div>
    <div class="studio-card">
      <h3>Firewall ACL Kuralları</h3>
      <table class="studio-table">
        <thead><tr><th>Aktif</th><th>Yön</th><th>Kural</th><th></th></tr></thead>
        <tbody>${aclRows}</tbody>
      </table>
      <div class="studio-form-row" style="margin-top:6px">
        <select id="newAclSrc" class="studio-select">
          <option value="99">VLAN 99 (Misafir)</option>
          <option value="any">Any</option>
          ${ev.vlans.map((v) => `<option value="${v.id}">VLAN ${v.id}</option>`).join('')}
        </select>
        <select id="newAclDst" class="studio-select">
          <option value="30">VLAN 30 (Finans)</option>
          <option value="wan">WAN (İnternet)</option>
          <option value="any">Any</option>
        </select>
        <select id="newAclAct" class="studio-select">
          <option value="deny">DENY</option>
          <option value="permit">PERMIT</option>
        </select>
        <button type="button" class="studio-action-btn is-accent" id="btnAddAcl">+ Ekle</button>
      </div>
    </div>
  `;

  document.getElementById('cfgNodeVlan')?.addEventListener('change', (e) => {
    studioCtrl.updateNodeConfig(ui.selectedNodeUid, { vlanId: Number(e.target.value) });
    renderStudioUI();
  });
  document.getElementById('cfgStp')?.addEventListener('change', (e) => {
    studioCtrl.updateNodeConfig(ui.selectedNodeUid, { config: { stpEnabled: e.target.checked } });
    renderStudioUI();
  });
  document.getElementById('cfgLacp')?.addEventListener('change', (e) => {
    studioCtrl.updateNodeConfig(ui.selectedNodeUid, { config: { lacpEnabled: e.target.checked } });
    renderStudioUI();
  });
  document.getElementById('cfgSvis')?.addEventListener('change', (e) => {
    studioCtrl.updateNodeConfig(ui.selectedNodeUid, { config: { svisEnabled: e.target.checked } });
    renderStudioUI();
  });
  document.getElementById('cfgNat')?.addEventListener('change', (e) => {
    studioCtrl.updateNodeConfig(ui.selectedNodeUid, { config: { natEnabled: e.target.checked } });
    renderStudioUI();
  });
  document.getElementById('cfgLinkMode')?.addEventListener('change', (e) => {
    studioCtrl.updateLinkConfig(ui.selectedLinkId, { mode: e.target.value });
    renderStudioUI();
  });
  document.getElementById('cfgLinkVlan')?.addEventListener('change', (e) => {
    studioCtrl.updateLinkConfig(ui.selectedLinkId, { vlanId: Number(e.target.value) });
    renderStudioUI();
  });
  document.getElementById('cfgLinkVoiceVlan')?.addEventListener('change', (e) => {
    studioCtrl.updateLinkConfig(ui.selectedLinkId, { voiceVlan: e.target.value });
    renderStudioUI();
  });
  document.getElementById('cfgLinkDelete')?.addEventListener('click', () => {
    studioCtrl.removeLink(ui.selectedLinkId);
    renderStudioUI();
  });

  bodyEl.querySelectorAll('[data-vlan-subnet]').forEach((inp) => {
    inp.addEventListener('change', () => {
      studioCtrl.updateVlan(Number(inp.dataset.vlanSubnet), { subnet: inp.value.trim() });
      renderStudioUI();
    });
  });
  bodyEl.querySelectorAll('[data-vlan-dhcp]').forEach((cb) => {
    cb.addEventListener('change', () => {
      studioCtrl.updateVlan(Number(cb.dataset.vlanDhcp), { dhcp: cb.checked });
      renderStudioUI();
    });
  });
  bodyEl.querySelectorAll('[data-acl-en]').forEach((cb) => {
    cb.addEventListener('change', () => {
      studioCtrl.updateAcl(cb.dataset.aclEn, { enabled: cb.checked });
      renderStudioUI();
    });
  });
  bodyEl.querySelectorAll('[data-acl-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      studioCtrl.removeAclRule(btn.dataset.aclDel);
      renderStudioUI();
    });
  });
  document.getElementById('btnAddAcl')?.addEventListener('click', () => {
    studioCtrl.addAclRule({
      name: 'Özel ACL',
      srcVlan: document.getElementById('newAclSrc')?.value || '99',
      dstVlan: document.getElementById('newAclDst')?.value || '30',
      protocol: 'any',
      action: document.getElementById('newAclAct')?.value || 'deny',
    });
    renderStudioUI();
  });
}

function renderStudioPacketTab(bodyEl, st, ui, ev) {
  const endpoints = st.nodes.filter((n) => HARDWARE_CATALOG[n.modelId]?.category === 'endpoint');
  const srcOpts = endpoints
    .map((n) => `<option value="${escapeHtml(n.uid)}">${escapeHtml(n.label || n.uid)} (${escapeHtml(ev.nodeEval[n.uid]?.ip || 'IP Yok')})</option>`)
    .join('');
  const dstOpts = `<option value="wan:8.8.8.8">İnternet (8.8.8.8 - WAN)</option><option value="svc:dns">İç DNS (VLAN 100)</option>${srcOpts}`;

  const sim = ui.lastPacketResult;
  const traceHtml = sim
    ? `<div class="studio-card">
         <h3 style="color:${sim.success ? '#0e9f6e' : '#dc2626'}">${sim.success ? '✓ TESLİM BAŞARILI' : '✕ PAKET DÜŞTÜ'}</h3>
         <p>${escapeHtml(sim.summaryTr)}</p>
         ${sim.fixHintTr ? `<p style="color:#991b1b"><strong>Çözüm:</strong> ${escapeHtml(sim.fixHintTr)}</p>` : ''}
         ${sim.hops
           .map(
             (h) => `
           <div class="hop-item ${h.ok ? '' : 'is-fail'}">
             <strong>${h.step}. [${escapeHtml(h.layer)}] ${escapeHtml(h.titleTr)}</strong><br/>
             <small>${escapeHtml(h.detailTr)}</small>
           </div>`
           )
           .join('')}
       </div>`
    : '';

  bodyEl.innerHTML = `
    <div class="studio-card">
      <h3>OSI L1-L7 Canlı Paket Testi</h3>
      ${
        endpoints.length === 0
          ? `<p>Test için önce sahneye uç cihaz ekleyin veya <strong>⚙ Menü -> Örnek Ağ Yükle</strong> kullanın.</p>`
          : `<div class="studio-form-row"><select id="pktSrcUid" class="studio-select">${srcOpts}</select></div>
             <div class="studio-form-row"><select id="pktDstTarget" class="studio-select">${dstOpts}</select></div>
             <div class="studio-form-row">
               <select id="pktProtocol" class="studio-select">
                 <option value="icmp">ICMP Ping</option>
                 <option value="https">HTTPS (TCP 443)</option>
                 <option value="dns">DNS (UDP 53)</option>
               </select>
               <button type="button" class="studio-btn-primary" id="btnFirePacket">Paketi Gönder ▶</button>
             </div>`
      }
    </div>
    ${traceHtml}
  `;

  if (sim) {
    const s = document.getElementById('pktSrcUid');
    const d = document.getElementById('pktDstTarget');
    const p = document.getElementById('pktProtocol');
    if (s && sim.srcUid) s.value = sim.srcUid;
    if (d && sim.dstTarget) d.value = sim.dstTarget;
    if (p && sim.protocol) p.value = sim.protocol;
  }

  document.getElementById('btnFirePacket')?.addEventListener('click', () => {
    const srcUid = document.getElementById('pktSrcUid')?.value;
    const dstTarget = document.getElementById('pktDstTarget')?.value || 'wan:8.8.8.8';
    const protocol = document.getElementById('pktProtocol')?.value || 'icmp';
    if (srcUid) {
      studioCtrl.runPacketTest({ srcUid, dstTarget, protocol });
      renderStudioUI();
    }
  });
}

function renderStudioCliTab(bodyEl, st, ui) {
  const cliDevs = st.nodes.filter((n) => ['switch', 'core', 'firewall'].includes(HARDWARE_CATALOG[n.modelId]?.category));
  const activeUid = ui.cliNodeUid && cliDevs.some((d) => d.uid === ui.cliNodeUid) ? ui.cliNodeUid : cliDevs[0]?.uid || '';
  const devOpts = cliDevs
    .map((n) => `<option value="${escapeHtml(n.uid)}" ${n.uid === activeUid ? 'selected' : ''}>${escapeHtml(n.label || n.uid)}</option>`)
    .join('');

  bodyEl.innerHTML = `
    <div class="studio-card">
      <h3>Cisco IOS-XE Sanal CLI</h3>
      ${
        cliDevs.length === 0
          ? `<p>CLI kullanmak için Kabin 1'e bir Switch, Core veya Firewall takın.</p>`
          : `<div class="studio-form-row"><select id="cliDeviceSelect" class="studio-select">${devOpts}</select></div>
             <div class="studio-form-row">
               <button type="button" class="studio-action-btn" data-cli-cmd="show vlan brief">vlan brief</button>
               <button type="button" class="studio-action-btn" data-cli-cmd="show interfaces status">int status</button>
               <button type="button" class="studio-action-btn" data-cli-cmd="show power inline">power inline</button>
               <button type="button" class="studio-action-btn" data-cli-cmd="show running-config">run-cfg</button>
             </div>
             <div class="studio-form-row">
               <input type="text" id="cliCustomInput" class="studio-input" placeholder="Komut yaz (ör. help)…" />
               <button type="button" class="studio-action-btn is-accent" id="btnRunCli">Çalıştır</button>
             </div>
             <pre class="cli-terminal">${escapeHtml(ui.cliOutput || '# Komut seçin veya yazın.')}</pre>`
      }
    </div>
    <div class="studio-card">
      <h3>Arıza Avı Senaryoları</h3>
      <div class="studio-form-row">
        ${FAULT_SCENARIOS.map(
          (f) => `<button type="button" class="studio-action-btn" data-fault-id="${escapeHtml(f.id)}">${escapeHtml(f.title)}</button>`
        ).join('')}
      </div>
    </div>
  `;

  document.getElementById('cliDeviceSelect')?.addEventListener('change', (e) => {
    studioCtrl.execCli(e.target.value, 'show interfaces status');
    renderStudioUI();
  });
  bodyEl.querySelectorAll('[data-cli-cmd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const uid = document.getElementById('cliDeviceSelect')?.value || activeUid;
      if (uid) {
        studioCtrl.execCli(uid, btn.dataset.cliCmd);
        renderStudioUI();
      }
    });
  });
  document.getElementById('btnRunCli')?.addEventListener('click', () => {
    const uid = document.getElementById('cliDeviceSelect')?.value || activeUid;
    const cmd = document.getElementById('cliCustomInput')?.value.trim();
    if (uid && cmd) {
      studioCtrl.execCli(uid, cmd);
      renderStudioUI();
    }
  });
  bodyEl.querySelectorAll('[data-fault-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      studioCtrl.injectFault(btn.dataset.faultId);
      studioCtrl.setActiveTab('guide');
      renderStudioUI();
    });
  });
}

function renderStudioUI() {
  if (!studioCtrl) return;
  const st = studioCtrl.getState();
  const ui = studioCtrl.uiState;
  const ev = studioCtrl.evaluate();

  document.querySelectorAll('.scale-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.scale === st.scaleMode);
  });
  document.querySelectorAll('.rf-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.rfBand === st.rfBand);
  });

  const metricsEl = document.getElementById('studioMetrics');
  if (metricsEl) {
    const m = ev.metrics;
    metricsEl.innerHTML = `
      <span class="studio-metric-pill"><span class="studio-metric-label">En uzun bakır hat</span><strong>${m.maxCopperLengthM > 0 ? `${m.maxCopperLengthM} m` : '-'}</strong></span>
      <span class="studio-metric-pill"><span class="studio-metric-label">Wi-Fi kapsamı</span><strong>%${m.wifiCoveragePct}</strong></span>
      <span class="studio-metric-pill"><span class="studio-metric-label">IP alan uç cihazlar</span><strong>${m.activeIpCount}/${m.endpointCount}</strong></span>
    `;
  }

  const noticeEl = document.getElementById('studioNotice');
  if (noticeEl) {
    const msg = ui.lastNotice?.text || '';
    if (msg) {
      noticeEl.textContent = msg;
      noticeEl.className = `studio-notice ${ui.lastNotice?.type === 'error' ? 'is-error' : ui.lastNotice?.type === 'warn' ? 'is-warn' : ''}`;
      noticeEl.hidden = false;
    } else {
      noticeEl.hidden = true;
    }
  }

  renderStudioDock(st, ui, ev);

  document.querySelectorAll('#studioTabs [data-studio-tab]').forEach((btn) => {
    const selected = btn.dataset.studioTab === ui.activeTab;
    btn.classList.toggle('is-active', selected);
    btn.setAttribute('aria-selected', String(selected));
    btn.tabIndex = selected ? 0 : -1;
  });

  const bodyEl = document.getElementById('studioTabBody');
  const roomPane = document.getElementById('roomTabPane');
  const tabPane = document.getElementById('studioTabPane');
  const settings = document.getElementById('studioSettings');
  if (!bodyEl || !tabPane) return;
  if (settings) settings.hidden = ui.activeTab !== 'config';
  const tabChanged = lastRenderedStudioTab !== ui.activeTab;
  lastRenderedStudioTab = ui.activeTab;
  tabPane.setAttribute('aria-labelledby', `studioTab-${ui.activeTab}`);
  if (tabChanged) {
    tabPane.scrollTop = 0;
    if (roomPane) roomPane.scrollTop = 0;
  }

  if (ui.activeTab === 'room') {
    tabPane.hidden = true;
    if (roomPane) roomPane.hidden = false;
    renderRoomAdvisorSlot(st, ui, ev);
    return;
  }

  tabPane.hidden = false;
  if (roomPane) roomPane.hidden = true;
  const focused = bodyEl.contains(document.activeElement) ? document.activeElement : null;
  const focusId = focused?.id;
  const focusData = focused && Array.from(focused.attributes).find((attr) => attr.name.startsWith('data-'));
  const scrollTop = tabPane.scrollTop;
  if (ui.activeTab === 'guide') renderStudioGuideTab(bodyEl, st, ui, ev);
  else if (ui.activeTab === 'config') renderStudioConfigTab(bodyEl, st, ui, ev);
  else if (ui.activeTab === 'tools') renderStudioToolsTab(bodyEl, st, ui, ev);
  tabPane.scrollTop = scrollTop;
  if (focused) {
    const replacement = focusId
      ? document.getElementById(focusId)
      : focusData && bodyEl.querySelector(`[${focusData.name}="${CSS.escape(focusData.value)}"]`);
    replacement?.focus({ preventScroll: true });
  }
}

function renderRoomAdvisorSlot(st, ui, ev) {
  const slot = document.getElementById('roomAdvisorSlot');
  if (!slot || !sceneData) return;
  const room = roomById.get(ui.selectedRoomId || 'room-01') || sceneData.rooms[0];
  const rDesks = desksByRoomId.get(room.id) || [];
  const profile = getRoomEngineeringProfile(room, rDesks);
  const switchAndPatchTargets = st.nodes.filter((n) => {
    const m = HARDWARE_CATALOG[n.modelId];
    return m && (m.category === 'switch' || m.category === 'passive');
  });
  const targetOptionsHtml = switchAndPatchTargets
    .map((n) => `<option value="${escapeHtml(n.uid)}">${escapeHtml(n.label || HARDWARE_CATALOG[n.modelId].name)}</option>`)
    .join('');
  const vlanOptionsHtml = ev.vlans
    .map(
      (v) =>
        `<option value="${v.id}" ${v.id === profile.suggestedVlanId ? 'selected' : ''}>VLAN ${v.id} - ${escapeHtml(v.name)}</option>`
    )
    .join('');

  slot.innerHTML = `
    <details class="guide-accordion">
      <summary>Oda Kurulum İşlemleri: ${escapeHtml(room.name)} (${profile.headcount})</summary>
      <div class="guide-accordion-body">
        <p><strong>Öneri:</strong> ${escapeHtml(HARDWARE_CATALOG[profile.recommendedEndpoint]?.name || profile.recommendedEndpoint)} · VLAN ${profile.suggestedVlanId}</p>
        <div class="studio-form-row">
          <button type="button" class="studio-action-btn" id="btnFocusSelectedRoom">Odaklan</button>
          ${rDesks.length > 0 ? `<button type="button" class="studio-action-btn is-accent" id="btnEquipSuggestedRoom">Ana Cihaz Donat</button>` : ''}
        </div>
        <div class="studio-form-row">
          ${rDesks.length > 0 ? `<button type="button" class="studio-action-btn" id="btnAddRoomVoip">+ VoIP Ekle</button>` : ''}
          <button type="button" class="studio-action-btn" id="btnAddRoomDect">+ DECT Ekle</button>
        </div>
        ${
          switchAndPatchTargets.length > 0
            ? `<div class="studio-form-row" style="margin-top:6px">
                 <select id="batchWiringMode" class="studio-select">
                   <option value="dual-drop">Ayrı Hat (Dual-Drop)</option>
                   <option value="voip-daisy-chain">VoIP Daisy-Chain (+Voice 50)</option>
                 </select>
                 <select id="batchCableType" class="studio-select">
                   <option value="cat6">Cat6</option>
                   <option value="cat6a" ${profile.recommendedEndpoint === 'ep-cad' ? 'selected' : ''}>Cat6A (10G)</option>
                 </select>
                 <select id="batchTargetUid" class="studio-select">${targetOptionsHtml}</select>
                 <select id="batchVlanId" class="studio-select">${vlanOptionsHtml}</select>
                 <button type="button" class="studio-btn-primary" id="btnBatchWireRoom">Odayı Kablola</button>
               </div>`
            : `<p style="color:#a45539"><em>Bağlamak için Kabin 1'e Patch Panel veya Switch takın.</em></p>`
        }
      </div>
    </details>
  `;

  document.getElementById('btnFocusSelectedRoom')?.addEventListener('click', () => focusRoomById(room.id));
  document.getElementById('btnEquipSuggestedRoom')?.addEventListener('click', () => {
    const prevTool = ui.activeTool;
    const prevRoom = ui.applyToRoom;
    studioCtrl.setActiveTool(profile.recommendedEndpoint);
    studioCtrl.setApplyToRoom(true);
    studioCtrl.handleSceneClick({
      pickType: 'room',
      roomId: room.id,
      svgX: room.rect.x + room.rect.w / 2,
      svgY: room.rect.y + room.rect.h / 2,
    });
    studioCtrl.setActiveTool(prevTool);
    studioCtrl.setApplyToRoom(prevRoom);
    renderStudioUI();
  });
  document.getElementById('btnAddRoomVoip')?.addEventListener('click', () => {
    studioCtrl.batchAddRoomVoice({ roomId: room.id, phoneModelId: 'ep-voip' });
    renderStudioUI();
  });
  document.getElementById('btnAddRoomDect')?.addEventListener('click', () => {
    studioCtrl.batchAddRoomVoice({ roomId: room.id, phoneModelId: 'ep-dect' });
    renderStudioUI();
  });
  document.getElementById('btnBatchWireRoom')?.addEventListener('click', () => {
    const cableType = document.getElementById('batchCableType')?.value || 'cat6';
    const targetUid = document.getElementById('batchTargetUid')?.value;
    const vlanId = document.getElementById('batchVlanId')?.value || profile.suggestedVlanId;
    const wiringMode = document.getElementById('batchWiringMode')?.value || 'dual-drop';
    if (targetUid) {
      studioCtrl.batchWireRoom({ roomId: room.id, targetUid, cableType, vlanId, wiringMode, voiceVlan: 50 });
      renderStudioUI();
    }
  });
}

function renderStudioToolsTab(bodyEl, st, ui, ev) {
  bodyEl.innerHTML = `
    <div class="tools-subtoggle" role="tablist">
      <button type="button" class="tools-sub-btn ${toolsSubTab === 'packet' ? 'is-active' : ''}" data-tools-sub="packet">Paket Test</button>
      <button type="button" class="tools-sub-btn ${toolsSubTab === 'cli' ? 'is-active' : ''}" data-tools-sub="cli">CLI &amp; Arıza</button>
    </div>
    <div id="toolsSubBody"></div>
  `;

  bodyEl.querySelectorAll('[data-tools-sub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toolsSubTab = btn.dataset.toolsSub;
      renderStudioUI();
    });
  });

  const subBody = document.getElementById('toolsSubBody');
  if (!subBody) return;
  if (toolsSubTab === 'cli') renderStudioCliTab(subBody, st, ui);
  else renderStudioPacketTab(subBody, st, ui, ev);
}

function setupStudioControls() {
  const dock = document.getElementById('studioDock');
  const viewport = document.getElementById('viewportWrap');
  if (dock && viewport) {
    const updateDockHeight = () => viewport.style.setProperty('--dock-height', `${dock.offsetHeight}px`);
    new ResizeObserver(updateDockHeight).observe(dock);
    updateDockHeight();
  }

  document.querySelectorAll('.scale-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!studioCtrl) return;
      studioCtrl.setScaleMode(btn.dataset.scale);
      renderStudioUI();
    });
  });

  document.querySelectorAll('.rf-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!studioCtrl) return;
      studioCtrl.setRfBand(btn.dataset.rfBand);
      renderStudioUI();
    });
  });

  document.querySelectorAll('#studioTabs [data-studio-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!studioCtrl) return;
      studioCtrl.setActiveTab(btn.dataset.studioTab);
      renderStudioUI();
    });
  });

  document.getElementById('studioTabs')?.addEventListener('keydown', (event) => {
    const tabs = Array.from(document.querySelectorAll('#studioTabs [data-studio-tab]'));
    const index = tabs.indexOf(document.activeElement);
    if (index < 0 || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    let next = index;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    tabs[next].click();
    tabs[next].focus();
  });

  document.getElementById('studioDemoBtn')?.addEventListener('click', () => {
    if (!studioCtrl) return;
    guidePhaseByStep.clear();
    studioCtrl.loadPreset('guided-demo');
    renderStudioUI();
  });

  document.getElementById('studioResetBtn')?.addEventListener('click', () => {
    if (!studioCtrl) return;
    guidePhaseByStep.clear();
    studioCtrl.loadPreset('empty');
    renderStudioUI();
  });

  document.getElementById('studioExportBtn')?.addEventListener('click', () => {
    if (!studioCtrl) return;
    const blob = new Blob([studioCtrl.exportJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'syscurecorp-ag-tasarimi.json';
    a.click();
    URL.revokeObjectURL(url);
  });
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
    if (t >= 1) {
      cameraAnim = null;
      controls.minPolarAngle = viewPolarAngle;
      controls.maxPolarAngle = viewPolarAngle;
    }
  } else {
    applyKeyboardMovement(dt);
  }

  if (itLayersCtrl) {
    itLayersCtrl.update(dt);
  }
  if (studioCtrl) {
    studioCtrl.update(dt);
  }

  controls.update();
  clampControlsTarget();
  renderer.render(scene, camera);
}

async function init() {
  try {
    setupLights();
    setupControls();
    setupKeyboardAndPointerModes();
    setupSearch();
    setupPicking();
    handleResize();
    window.addEventListener('resize', handleResize);

    const res = await fetch(SCENE_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    sceneData = await res.json();

    roomById = new Map(sceneData.rooms.map((r) => [r.id, r]));
    desksByRoomId = new Map();
    for (const d of sceneData.desks) {
      if (!desksByRoomId.has(d.roomId)) desksByRoomId.set(d.roomId, []);
      desksByRoomId.get(d.roomId).push(d);
    }

    const statPeopleEl = document.getElementById('statPeople');
    const statRoomsEl = document.getElementById('statRooms');
    if (statPeopleEl) statPeopleEl.textContent = String(sceneData.desks.length);
    if (statRoomsEl) statRoomsEl.textContent = String(sceneData.rooms.length);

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

    studioFloorPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(footprint.width, footprint.height),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    studioFloorPlane.rotation.x = -Math.PI / 2;
    studioFloorPlane.position.y = 0.45;
    scene.add(studioFloorPlane);

    studioCtrl = createBuildStudio(THREE, sceneData);
    scene.add(studioCtrl.rootGroup);
    setupStudioControls();
    setDeskLabelsMode(true);
    studioCtrl.setVisible(true);
    renderStudioUI();

    const initialPreset = params.get('preset') || 'overview';
    applyPreset(initialPreset, true);
    renderer.render(scene, camera);

    if (loadOverlay) loadOverlay.hidden = true;
    document.body.dataset.sceneReady = 'true';
    requestAnimationFrame(animate);
  } catch (err) {
    if (loadMessage) {
      loadMessage.textContent = `Sahne yüklenemedi (${err?.message || err}). Klasörü yerel bir HTTP sunucusu ile açın.`;
    }
    console.error(err);
  }
}

init();

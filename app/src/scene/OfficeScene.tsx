import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import sceneData from './generated/office-scene.json';
import { buildOfficeGeometry, validateOfficeSceneData, type OfficePickEntry } from './office-geometry';

interface OfficeSceneProps {
  onSelect?: (entry: OfficePickEntry) => void;
  onReady?: () => void;
  onError?: (message: string) => void;
  /** Kontrollü seçim: null olunca sahnedeki vurgu temizlenir; kayıt veya rehber durumu değişmez. */
  selectedEntryId?: string | null;
  /** Arama sonucuna odaklanma isteği; nonce aynı öğenin yeniden odaklanmasını sağlar. */
  focusRequest?: { entryId: string; nonce: number } | null;
  /** APP-06.3 dilimi: yerleştirilen cihazlar sahnede işaretle gösterilir (sahne verisi değişmez). */
  sliceDevices?: ReadonlyArray<{ uid: string; x: number; y: number }>;
}

interface CameraRig {
  camera: THREE.PerspectiveCamera;
  controls: OrbitControls;
  host: HTMLDivElement;
}

const OVERVIEW_POSITION = new THREE.Vector3(210, 1220, 1460);
const OVERVIEW_TARGET = new THREE.Vector3(0, 18, -10);
const TOP_POSITION = new THREE.Vector3(0, 2150, 220);
const TOP_TARGET = new THREE.Vector3(0, 0, 0);
const DIAGONAL_POLAR = Math.PI / 4;
const TOP_POLAR = 0.005;

function setCameraPosition(rig: CameraRig, position: THREE.Vector3, target: THREE.Vector3, polar: number) {
  const { camera, controls, host } = rig;
  const offset = position.clone().sub(target);
  const distance = offset.length();
  const azimuth = Math.atan2(offset.x, offset.z);
  controls.target.copy(target);
  controls.minPolarAngle = polar;
  controls.maxPolarAngle = polar;
  camera.position.set(
    target.x + distance * Math.sin(polar) * Math.sin(azimuth),
    target.y + distance * Math.cos(polar),
    target.z + distance * Math.sin(polar) * Math.cos(azimuth),
  );
  controls.update();
  host.dataset.cameraPolar = String(controls.getPolarAngle());
}

function setHighlight(mesh: THREE.Mesh | null, color: number) {
  if (!mesh) return;
  const material = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
  if (material instanceof THREE.MeshStandardMaterial) material.emissive.setHex(color);
}

function disposeScene(root: THREE.Object3D) {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();
  root.traverse(object => {
    if (object instanceof THREE.Mesh || object instanceof THREE.Line) geometries.add(object.geometry);
    if (object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.Sprite) {
      const list = Array.isArray(object.material) ? object.material : [object.material];
      list.forEach(material => materials.add(material));
    }
  });
  for (const material of materials) {
    for (const value of Object.values(material)) if (value instanceof THREE.Texture) textures.add(value);
    material.dispose();
  }
  textures.forEach(texture => texture.dispose());
  geometries.forEach(geometry => geometry.dispose());
}

export function OfficeScene({ onSelect, onReady, onError, selectedEntryId, focusRequest, sliceDevices }: OfficeSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<CameraRig | null>(null);
  const markersRef = useRef<THREE.Group | null>(null);
  const syncSelectionRef = useRef<((entryId: string | null) => void) | null>(null);
  const focusEntryRef = useRef<((entryId: string) => void) | null>(null);
  const callbacks = useRef({ onSelect, onReady, onError });

  useEffect(() => {
    callbacks.current = { onSelect, onReady, onError };
  }, [onSelect, onReady, onError]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-label', 'SyscureCorp 3B sanal ofis görünümü');
    host.appendChild(canvas);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
    } catch {
      callbacks.current.onError?.('WebGL desteklenmiyor veya açılamadı. Tarayıcının 3B desteğini kontrol edip sahneyi yeniden deneyin.');
      canvas.remove();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf3efe4);
    scene.fog = new THREE.Fog(0xf3efe4, 2600, 5200);
    const camera = new THREE.PerspectiveCamera(36, 1, 10, 8000);
    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.screenSpacePanning = false;
    controls.rotateSpeed = 0.52;
    controls.panSpeed = 0.85;
    controls.zoomSpeed = 0.72;
    controls.minDistance = 120;
    controls.maxDistance = 2600;
    const rig = { camera, controls, host };
    rigRef.current = rig;
    setCameraPosition(rig, OVERVIEW_POSITION, OVERVIEW_TARGET, DIAGONAL_POLAR);

    const hemi = new THREE.HemisphereLight(0xfffdf7, 0xd4cec0, 0.98);
    hemi.position.set(0, 900, 0);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xfff8ed, 1.15);
    key.position.set(780, 1250, 920);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.near = 200;
    key.shadow.camera.far = 3600;
    key.shadow.camera.left = -1350;
    key.shadow.camera.right = 1350;
    key.shadow.camera.top = 950;
    key.shadow.camera.bottom = -950;
    key.shadow.bias = -0.0005;
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xd9ebe8, 0.42);
    fill.position.set(-900, 720, -680);
    scene.add(fill);

    const dataErrors = validateOfficeSceneData(sceneData);
    if (dataErrors.length) {
      callbacks.current.onError?.(`Sahne verisi eksik veya bozuk (${dataErrors[0]}) Sahneyi yeniden deneyin.`);
      controls.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
      return;
    }
    let geometry: ReturnType<typeof buildOfficeGeometry>;
    try {
      geometry = buildOfficeGeometry(sceneData);
    } catch {
      callbacks.current.onError?.('Sahne çizimi oluşturulamadı. Sahneyi yeniden deneyin.');
      controls.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
      return;
    }
    scene.add(geometry.root);
    const markers = new THREE.Group();
    markers.name = 'slice-device-markers';
    scene.add(markers);
    markersRef.current = markers;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let down: { x: number; y: number } | null = null;
    let selected: THREE.Mesh | null = null;
    let frame = 0;
    let contextLost = false;

    const hitAt = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      pointer.set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1,
      );
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(geometry.pickables, false);
      return hits.find(hit => geometry.entries.get(hit.object)?.kind === 'desk')
        ?? hits.find(hit => geometry.entries.get(hit.object)?.kind === 'fixture')
        ?? hits.find(hit => geometry.entries.get(hit.object)?.kind === 'room')
        ?? null;
    };

    const applySelection = (entryId: string | null, object?: THREE.Object3D) => {
      setHighlight(selected, 0);
      selected = null;
      if (!entryId) return;
      const target = object ?? geometry.byId.get(entryId);
      selected = geometry.highlightMeshes.get(entryId) ?? (target instanceof THREE.Mesh ? target : null);
      setHighlight(selected, 0xa45539);
    };
    const focusCameraOn = (object: THREE.Object3D, distance: number) => {
      const target = object.getWorldPosition(new THREE.Vector3());
      const currentOffset = camera.position.clone().sub(controls.target);
      const azimuth = Math.atan2(currentOffset.x, currentOffset.z);
      const polar = controls.getPolarAngle();
      const position = new THREE.Vector3(
        target.x + distance * Math.sin(polar) * Math.sin(azimuth),
        target.y + distance * Math.cos(polar),
        target.z + distance * Math.sin(polar) * Math.cos(azimuth),
      );
      setCameraPosition(rig, position, target, polar);
    };
    syncSelectionRef.current = entryId => applySelection(entryId);
    focusEntryRef.current = entryId => {
      const object = geometry.byId.get(entryId);
      if (!object) return;
      applySelection(entryId, object);
      const entry = geometry.entries.get(object);
      focusCameraOn(object, entry?.kind === 'room' ? 900 : 320);
    };

    const handleDown = (event: PointerEvent) => {
      down = { x: event.clientX, y: event.clientY };
    };
    const handleClick = (event: MouseEvent) => {
      if (!down || Math.hypot(event.clientX - down.x, event.clientY - down.y) > 6) return;
      const hit = hitAt(event);
      const entry = hit && geometry.entries.get(hit.object);
      if (!entry) return;
      applySelection(entry.id, hit.object);
      callbacks.current.onSelect?.(entry);
    };
    const handleDoubleClick = (event: MouseEvent) => {
      const hit = hitAt(event);
      if (!hit) return;
      focusCameraOn(hit.object, 320);
    };
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      cancelAnimationFrame(frame);
      callbacks.current.onError?.('3B sahne bağlantısı kesildi. Sahneyi yeniden deneyin.');
    };
    canvas.addEventListener('pointerdown', handleDown);
    canvas.addEventListener('click', handleClick);
    canvas.addEventListener('dblclick', handleDoubleClick);
    canvas.addEventListener('webglcontextlost', handleContextLost);

    const resize = () => {
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      renderer.setSize(rect.width, rect.height, false);
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();
    let firstFrame = true;
    const animate = () => {
      if (contextLost) return;
      try {
        controls.update();
        renderer.render(scene, camera);
      } catch {
        contextLost = true;
        cancelAnimationFrame(frame);
        callbacks.current.onError?.('3B sahne çizimi durdu. Sahneyi yeniden deneyin.');
        return;
      }
      if (firstFrame) {
        firstFrame = false;
        callbacks.current.onReady?.();
      }
      frame = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      contextLost = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener('pointerdown', handleDown);
      canvas.removeEventListener('click', handleClick);
      canvas.removeEventListener('dblclick', handleDoubleClick);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      rigRef.current = null;
      markersRef.current = null;
      syncSelectionRef.current = null;
      focusEntryRef.current = null;
      controls.dispose();
      disposeScene(geometry.root);
      key.shadow.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, []);

  useEffect(() => {
    syncSelectionRef.current?.(selectedEntryId ?? null);
  }, [selectedEntryId]);

  useEffect(() => {
    if (focusRequest) focusEntryRef.current?.(focusRequest.entryId);
  }, [focusRequest]);

  useEffect(() => {
    const markers = markersRef.current;
    if (!markers) return;
    for (const child of [...markers.children]) {
      markers.remove(child);
      if (child instanceof THREE.Mesh) {
        child.geometry.dispose();
        const material = child.material;
        if (!Array.isArray(material)) material.dispose();
      }
    }
    const footprint = sceneData.meta.footprint;
    for (const device of sliceDevices ?? []) {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(26, 14, 20),
        new THREE.MeshStandardMaterial({ color: 0xa45539, roughness: 0.6 }),
      );
      box.position.set(device.x - footprint.width / 2, 32, device.y - footprint.height / 2);
      box.castShadow = true;
      box.name = device.uid;
      markers.add(box);
    }
  }, [sliceDevices]);

  const reset = () => {
    if (rigRef.current) setCameraPosition(rigRef.current, OVERVIEW_POSITION, OVERVIEW_TARGET, DIAGONAL_POLAR);
  };
  const top = () => {
    if (rigRef.current) setCameraPosition(rigRef.current, TOP_POSITION, TOP_TARGET, TOP_POLAR);
  };
  const rotate = () => {
    const rig = rigRef.current;
    if (!rig) return;
    const offset = rig.camera.position.clone().sub(rig.controls.target).applyAxisAngle(THREE.Object3D.DEFAULT_UP, -Math.PI / 4);
    rig.camera.position.copy(rig.controls.target).add(offset);
    rig.controls.update();
  };
  const zoom = (factor: number) => {
    const rig = rigRef.current;
    if (!rig) return;
    const offset = rig.camera.position.clone().sub(rig.controls.target).multiplyScalar(factor);
    rig.camera.position.copy(rig.controls.target).add(offset);
    rig.controls.update();
  };

  return (
    <div className="office-scene" ref={hostRef} data-testid="office-scene" aria-label="SyscureCorp 3B sanal ofis">
      <div className="scene-hud" role="toolbar" aria-label="Kamera">
        <button type="button" onClick={reset}>45° görünüm</button>
        <button type="button" onClick={top}>90° üstten</button>
        <button type="button" onClick={rotate} aria-label="Sağa 45° döndür">⟳</button>
        <button type="button" onClick={() => zoom(0.76)} aria-label="Yakınlaş">＋</button>
        <button type="button" onClick={() => zoom(1.32)} aria-label="Uzaklaş">−</button>
      </div>
    </div>
  );
}

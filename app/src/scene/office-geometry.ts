import * as THREE from 'three';

type Rect = { x: number; y: number; w: number; h: number };
type Footprint = { width: number; height: number; wallHeight?: number; wallThickness?: number };
type Opening = { x1:number; y1:number; x2:number; y2:number; wall?:string; doubleLeaf?:boolean };
type WallSpan = { start: number; end: number; privacy: string; exterior: boolean };
type WallOpening = { start: number; end: number; kind: 'door' | 'window'; data: Opening };
type WallLine = { axis: 'H' | 'V'; coord: number; spans: WallSpan[]; openings: WallOpening[] };
type WallSegment = { axis: 'H' | 'V'; coord: number; start: number; end: number; privacy: string; exterior: boolean; opening?: WallOpening };
type SceneRoom = { id: string; name: string; category?: string; privacy?: string; rect: Rect; units?: Array<{ code: string; name: string }>; doors?: Opening[]; windows?: Opening[] };
type SceneDesk = { id: string; code: string; name: string; roomId: string; unitCode?: string; unitName?: string; rect: Rect };
type SceneFixture = { id: string; type: string; label?: string; name?: string; roomId: string; rect: Rect };
export type OfficeSceneData = { meta: { footprint: Footprint }; corridors: Array<{ rect: Rect; name?: string }>; rooms: SceneRoom[]; desks: SceneDesk[]; fixtures: SceneFixture[] };
export type OfficePickEntry = { kind: 'room' | 'desk' | 'fixture'; id: string; name: string; roomId?: string; personId?: string; unitCode?: string; unitName?: string };
export type OfficeGeometry = { root: THREE.Group; pickables: THREE.Object3D[]; entries: Map<THREE.Object3D, OfficePickEntry>; highlightMeshes: Map<string, THREE.Mesh>; byId: Map<string, THREE.Object3D> };

/** Eksik veya bozuk sahne verisini çizimden önce bildirir; hata sessiz boş ekrana dönüşmez. */
export function validateOfficeSceneData(data: unknown): string[] {
  const errors: string[] = [];
  if (!data || typeof data !== 'object') return ['Sahne verisi bulunamadı.'];
  const record = data as Record<string, unknown>;
  const footprint = (record.meta as Record<string, unknown> | undefined)?.footprint as Record<string, unknown> | undefined;
  if (!footprint || typeof footprint.width !== 'number' || typeof footprint.height !== 'number') errors.push('Sahne ölçüsü (meta.footprint) eksik.');
  const required: Record<string, string[]> = { rooms: ['id', 'name', 'rect'], desks: ['id', 'code', 'name', 'roomId', 'rect'], fixtures: ['id', 'type', 'roomId', 'rect'] };
  for (const [key, fields] of Object.entries(required)) {
    const list = record[key];
    if (!Array.isArray(list) || list.length === 0) { errors.push(`Sahne listesi eksik: ${key}`); continue; }
    list.forEach((entry, index) => {
      if (!entry || typeof entry !== 'object') { errors.push(`${key}[${index}] geçersiz.`); return; }
      const item = entry as Record<string, unknown>;
      for (const field of fields) if (item[field] === undefined || item[field] === null || item[field] === '') errors.push(`${key}[${index}].${field} eksik.`);
    });
  }
  return [...new Set(errors)];
}

const floorColors: Record<string, number> = { open: 0xe2efec, 'semi-open': 0xeaf1ee, closed: 0xebe4d3, restricted: 0xd5dddd };
const palette = { wall: 0x2b4142, wood: 0xc89d6c, edge: 0x8a643b, chair: 0x334e4c, table: 0xd1b088, metal: 0x627370, rack: 0x1e3332, rackPanel: 0x365250, accent: 0xa45539, light: 0xe9e4d7, sample: 0xb0664b };

function world(x: number, y: number, fp: Footprint) { return { x: x - fp.width / 2, z: y - fp.height / 2 }; }
function material(color: number, options: THREE.MeshStandardMaterialParameters = {}) { return new THREE.MeshStandardMaterial({ color, roughness: 0.7, ...options }); }
function addBox(root: THREE.Group, width: number, height: number, depth: number, color: number, position: THREE.Vector3, options?: THREE.MeshStandardMaterialParameters) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material(color, options)); mesh.position.copy(position); mesh.castShadow = true; mesh.receiveShadow = true; root.add(mesh); return mesh;
}
function label(text: string, subtitle: string, color: string, border: string, height = 14) {
  const measureCanvas = document.createElement('canvas'); const measure = measureCanvas.getContext('2d');
  if (!measure) return new THREE.Sprite();
  measure.font = 'bold 24px Arial'; const titleWidth = measure.measureText(text).width;
  measure.font = 'bold 18px Arial'; const subtitleWidth = measure.measureText(subtitle).width;
  const width = Math.max(512, Math.ceil(Math.max(titleWidth, subtitleWidth) + 36));
  const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = 128; const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.Sprite();
  ctx.fillStyle = 'rgba(251,249,243,.94)'; ctx.strokeStyle = border; ctx.lineWidth = 4; ctx.roundRect(2, 2, width - 4, 124, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = color; ctx.font = 'bold 24px Arial'; ctx.fillText(text, 18, 48); if (subtitle) { ctx.fillStyle = '#a45539'; ctx.font = 'bold 18px Arial'; ctx.fillText(subtitle, 18, 84); }
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(canvas), transparent: true })); sprite.scale.set(height * (width / 128), height, 1); return sprite;
}
function wallSegments(data: OfficeSceneData): WallSegment[] {
  const lines = new Map<string, WallLine>();
  const add = (axis: 'H' | 'V', coord: number, start: number, end: number, privacy: string, exterior: boolean) => { const k=`${axis}:${Math.round(coord*100)}`; const l=lines.get(k)??{axis,coord,spans:[],openings:[]}; l.spans.push({start,end,privacy,exterior}); lines.set(k,l); };
  const opening = (axis: 'H' | 'V', coord: number, a: number, b: number, kind: 'door' | 'window', data: Opening) => { const k=`${axis}:${Math.round(coord*100)}`; const l=lines.get(k)??{axis,coord,spans:[],openings:[]}; l.openings.push({start:a,end:b,kind,data}); lines.set(k,l); };
  const segments: WallSegment[] = [];
  for (const room of data.rooms) { const {x,y,w,h}=room.rect; const p=room.privacy??'open'; add('H',y,x,x+w,p,Math.abs(y)<.1||Math.abs(y-data.meta.footprint.height)<.1); add('H',y+h,x,x+w,p,Math.abs(y+h-data.meta.footprint.height)<.1); add('V',x,y,y+h,p,Math.abs(x)<.1); add('V',x+w,y,y+h,p,Math.abs(x+w-data.meta.footprint.width)<.1); for(const d of room.doors??[]){const h=Math.abs(d.y1-d.y2)<.1; opening(h?'H':'V',h?d.y1:d.x1,h?Math.min(d.x1,d.x2):Math.min(d.y1,d.y2),h?Math.max(d.x1,d.x2):Math.max(d.y1,d.y2),'door',d);} for(const w of room.windows??[]){const h=Math.abs(w.y1-w.y2)<.1; opening(h?'H':'V',h?w.y1:w.x1,h?Math.min(w.x1,w.x2):Math.min(w.y1,w.y2),h?Math.max(w.x1,w.x2):Math.max(w.y1,w.y2),'window',w);} }
  const rank: Record<string, number> = { open: 1, 'semi-open': 2, closed: 3, restricted: 4 };
  for (const line of lines.values()) { const cuts = new Set<number>(); for (const s of line.spans) { cuts.add(s.start); cuts.add(s.end); } for (const o of line.openings) { cuts.add(o.start); cuts.add(o.end); } const sorted = [...cuts].sort((a,b)=>a-b); for (let i=0;i<sorted.length-1;i++) { const start=sorted[i], end=sorted[i+1]; if (end-start<.5) continue; const mid=(start+end)/2; const spans=line.spans.filter(s=>mid>=s.start-.01&&mid<=s.end+.01); if (!spans.length) continue; const privacy=spans.reduce((p,s)=>rank[s.privacy]>rank[p]?s.privacy:p,'open'); segments.push({axis:line.axis,coord:line.coord,start,end,privacy,exterior:spans.some(s=>s.exterior),opening:line.openings.find(o=>mid>=o.start-.01&&mid<=o.end+.01)}); } }
  return segments;
}
function buildWalls(root: THREE.Group, data: OfficeSceneData) { const segs=wallSegments(data); const fp=data.meta.footprint; const H=fp.wallHeight??92,T=fp.wallThickness??5; const mats={ext:material(palette.wall),open:material(0xc4d6d2),semi:material(0xd2ddd9),closed:material(0xdfd8c7),glass:new THREE.MeshPhysicalMaterial({color:0x9bc4c0,transparent:true,opacity:.36,depthWrite:false}),cap:material(palette.wall)};
  const wall=(s:WallSegment,b:number,t:number,m:THREE.Material)=>{const len=s.end-s.start,pos=s.axis==='H'?world((s.start+s.end)/2,s.coord,fp):world(s.coord,(s.start+s.end)/2,fp); const q=new THREE.Mesh(s.axis==='H'?new THREE.BoxGeometry(len,t-b,T):new THREE.BoxGeometry(T,t-b,len),m); q.position.set(pos.x,b+(t-b)/2,pos.z);q.castShadow=true;q.receiveShadow=true;root.add(q);};
  for(const s of segs){ if(s.opening?.kind==='window'){wall(s,0,26,mats.ext);wall(s,76,H,mats.ext);wall(s,26,76,mats.glass);continue;} if(s.opening?.kind==='door'){if(s.privacy!=='open')wall(s,72,H,s.privacy==='closed'?mats.closed:mats.cap); const len=Math.min(s.end-s.start,32); const hinge=s.axis==='H'?world(s.start,s.coord,fp):world(s.coord,s.start,fp); const pivot=new THREE.Group(); pivot.position.set(hinge.x,0,hinge.z); const leaf=new THREE.Mesh(new THREE.BoxGeometry(len,70,2.2),material(0xb98c5b)); leaf.position.set(len/2,35,0); pivot.add(leaf); pivot.rotation.y=s.opening.data.wall==='S'?.58:-.58; root.add(pivot); const arc=new THREE.Mesh(new THREE.RingGeometry(len-1.4,len,20,1,0,Math.PI/2),new THREE.MeshBasicMaterial({color:0x4e6460,transparent:true,opacity:.42,side:THREE.DoubleSide})); arc.rotation.x=-Math.PI/2; arc.position.set(hinge.x,.55,hinge.z); root.add(arc); continue;} if(s.exterior||s.privacy==='restricted')wall(s,0,H,mats.ext); else if(s.privacy==='closed')wall(s,0,H,mats.closed); else if(s.privacy==='semi-open'){wall(s,0,36,mats.semi);wall(s,36,80,mats.glass);wall(s,80,84,mats.cap);} else {wall(s,0,44,mats.open);wall(s,44,47,mats.cap);} }
}

export function buildOfficeGeometry(data: OfficeSceneData): OfficeGeometry {
  const root = new THREE.Group(); const pickables: THREE.Object3D[] = []; const entries = new Map<THREE.Object3D, OfficePickEntry>(); const highlightMeshes = new Map<string, THREE.Mesh>(); const byId = new Map<string, THREE.Object3D>(); const fp = data.meta.footprint;
  const ground = addBox(root, 6400, 0.2, 4400, 0xece6d6, new THREE.Vector3(0, -6.2, 0)); ground.receiveShadow = true;
  const plinth = addBox(root, fp.width + 24, 6, fp.height + 24, 0xd8d7cb, new THREE.Vector3(0, -3, 0)); plinth.receiveShadow = true;
  const grid = new THREE.GridHelper(3200, 64, 0xc7c3b4, 0xdcd7c8); grid.position.y = -5.8; grid.material.opacity = 0.45; (grid.material as THREE.Material).transparent = true; root.add(grid);
  for (const corridor of data.corridors) { const p = world(corridor.rect.x + corridor.rect.w / 2, corridor.rect.y + corridor.rect.h / 2, fp); addBox(root, corridor.rect.w, 0.5, corridor.rect.h, 0xf4f0e4, new THREE.Vector3(p.x, 0, p.z)); }
  for (const room of data.rooms) {
    const p = world(room.rect.x + room.rect.w / 2, room.rect.y + room.rect.h / 2, fp); const floor = addBox(root, room.rect.w - 2, 0.6, room.rect.h - 2, floorColors[room.privacy ?? 'open'] ?? floorColors.open, new THREE.Vector3(p.x, 0.3, p.z));
    const entry: OfficePickEntry = { kind: 'room', id: room.id, name: room.name }; floor.userData.entry = entry; pickables.push(floor); entries.set(floor, entry); byId.set(entry.id, floor);
    const sub = room.units?.length === 1 ? `${room.units[0].code} · ${room.category ?? ''}` : room.category ?? ''; const tag = label(room.name, sub, room.privacy === 'restricted' ? '#fbf9f3' : '#1e3332', room.privacy === 'restricted' ? '#a45539' : '#234c49', 25); tag.position.set(p.x, room.privacy === 'open' ? 68 : 102, p.z); root.add(tag);
  }
  buildWalls(root, data);
  const leg = material(palette.wall, { metalness: 0.2 }); const chair = material(palette.chair, { roughness: 0.72 });
  for (const desk of data.desks) {
    const p = world(desk.rect.x + desk.rect.w / 2, desk.rect.y + desk.rect.h / 2, fp); const group = new THREE.Group(); group.position.set(p.x, 0, p.z); const tableW = desk.rect.w * .86; const tableD = desk.rect.h * .5; const tableZ = -desk.rect.h * .19;
    const top = new THREE.Mesh(new THREE.BoxGeometry(tableW, 2.4, tableD), material(palette.wood, { roughness: 0.62 })); top.position.set(0, 22.5, tableZ); top.castShadow = true; group.add(top); highlightMeshes.set(desk.id, top);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const l = new THREE.Mesh(new THREE.BoxGeometry(2, 21.3, 2), leg); l.position.set(sx * (tableW / 2 - 2.5), 10.65, tableZ + sz * (tableD / 2 - 2.5)); group.add(l); }
    const seat = new THREE.Mesh(new THREE.BoxGeometry(15, 2.4, 13), chair); seat.position.set(0, 14, desk.rect.h * .25); group.add(seat); const back = new THREE.Mesh(new THREE.BoxGeometry(14, 15, 2.5), chair); back.position.set(0, 21.5, desk.rect.h * .25 + 5.6); group.add(back);
    const hit = new THREE.Mesh(new THREE.BoxGeometry(desk.rect.w, 34, desk.rect.h), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 17; const entry: OfficePickEntry = { kind: 'desk', id: desk.id, name: desk.name, roomId: desk.roomId, personId: desk.code, unitCode: desk.unitCode, unitName: desk.unitName }; hit.userData.entry = entry; group.add(hit); pickables.push(hit); entries.set(hit, entry); byId.set(entry.id, hit); root.add(group);
    const tag = label(desk.name, desk.code, '#1e3332', '#4e6460', 9); tag.position.set(p.x, 12, p.z - 2); root.add(tag);
  }
  for (const fx of data.fixtures) {
    const p = world(fx.rect.x + fx.rect.w / 2, fx.rect.y + fx.rect.h / 2, fp); const type = fx.type;
    if (type === 'rack-placeholder') {
      const group = new THREE.Group();
      group.position.set(p.x, 0, p.z);
      const body = addBox(group, fx.rect.w, 68, fx.rect.h, palette.rack, new THREE.Vector3(0, 34, 0), { transparent: true, opacity: .22, depthWrite: false });
      addBox(group, fx.rect.w * .82, 55, 1.5, palette.rackPanel, new THREE.Vector3(0, 34, fx.rect.h / 2 + .3), { transparent: true, opacity: .14, depthWrite: false });
      addBox(group, fx.rect.w + .6, 3, fx.rect.h + .6, palette.accent, new THREE.Vector3(0, 65, 0));
      root.add(group);
      const entry: OfficePickEntry = { kind: 'fixture', id: fx.id, name: fx.label ?? 'Kabin (Şematik)', roomId: fx.roomId };
      body.userData.entry = entry;
      pickables.push(body);
      entries.set(body, entry);
      byId.set(entry.id, body);
      highlightMeshes.set(fx.id, body);
      const tag = label(entry.name, '', '#fbf9f3', '#a45539', 13);
      tag.position.set(p.x, 81, p.z);
      root.add(tag);
      continue;
    }
    const entry: OfficePickEntry = { kind: 'fixture', id: fx.id, name: fx.name ?? fx.type, roomId: fx.roomId }; let object: THREE.Mesh;
    if (type === 'meeting-table') object = addBox(root, fx.rect.w, 2.8, fx.rect.h, palette.table, new THREE.Vector3(p.x, 22, p.z));
    else if (type === 'cafe-table') { object = new THREE.Mesh(new THREE.CylinderGeometry(Math.min(fx.rect.w, fx.rect.h) / 2, Math.min(fx.rect.w, fx.rect.h) / 2, 2.4, 24), material(palette.table)); object.position.set(p.x, 22, p.z); root.add(object); }
    else if (type === 'chair') object = addBox(root, fx.rect.w, 2.2, fx.rect.h, palette.chair, new THREE.Vector3(p.x, 13.5, p.z));
    else if (type === 'bench') object = addBox(root, fx.rect.w, 12, fx.rect.h, 0x3b635e, new THREE.Vector3(p.x, 6.5, p.z));
    else if (type === 'kitchen-counter' || type === 'vanity') object = addBox(root, fx.rect.w, type === 'vanity' ? 25 : 27, fx.rect.h, palette.light, new THREE.Vector3(p.x, type === 'vanity' ? 12.5 : 13.5, p.z));
    else if (type === 'wc-stall') object = addBox(root, fx.rect.w, 56, fx.rect.h, palette.light, new THREE.Vector3(p.x, 28, p.z));
    else if (type === 'storage-rack') {
      object = addBox(root, fx.rect.w, 1.8, fx.rect.h, palette.table, new THREE.Vector3(p.x, 8, p.z));
      addBox(root, 2.5, 52, fx.rect.h, palette.metal, new THREE.Vector3(p.x - fx.rect.w / 2 + 2, 26, p.z));
      for (const sy of [22, 36, 50]) addBox(root, fx.rect.w, 1.8, fx.rect.h, palette.table, new THREE.Vector3(p.x, sy, p.z));
    }
    else object = addBox(root, fx.rect.w, 2, fx.rect.h, palette.sample, new THREE.Vector3(p.x, 24.4, p.z));
    object.userData.entry = entry; pickables.push(object); entries.set(object, entry); byId.set(entry.id, object);
  }
  return { root, pickables, entries, highlightMeshes, byId };
}

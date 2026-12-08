import {
  SCALE_MODES,
  HARDWARE_CATALOG,
  DEFAULT_VLANS,
  DEFAULT_ACLS,
  DYNAMIC_STAGES,
  FAULT_SCENARIOS,
  getRoomEngineeringProfile,
  getDeskSlotSpec,
  createInitialStudioState,
  validateLinkCandidate,
  evaluateNetworkState,
  simulatePacket,
  runVirtualCli,
  generateCiscoCli,
  buildReferenceStarterState,
  applyFaultChallenge,
} from './network-engine.js?v=20261208e';

export {
  SCALE_MODES,
  HARDWARE_CATALOG,
  DEFAULT_VLANS,
  DEFAULT_ACLS,
  DYNAMIC_STAGES,
  FAULT_SCENARIOS,
  getRoomEngineeringProfile,
  getDeskSlotSpec,
  simulatePacket,
  runVirtualCli,
  generateCiscoCli,
};

export const STUDIO_STORAGE_KEY = 'syscurecorp_network_studio_v2';

export const PALETTE_GROUPS = [
  {
    id: 'endpoints',
    label: 'Uç Cihaz',
    tools: [
      { id: 'ep-desktop', label: 'Masaüstü PC', badge: '1G', color: '#1d6fa5' },
      { id: 'ep-cad', label: 'CAD', badge: '10G', color: '#234c49' },
      { id: 'ep-laptop', label: 'Laptop', badge: 'Wi-Fi', color: '#0e9f6e' },
      { id: 'ep-voip', label: 'VoIP 8841', badge: 'PoE', color: '#d97706' },
      { id: 'ep-dect', label: 'DECT El Seti', badge: '1.9GHz', color: '#7c3aed' },
      { id: 'ep-mfp', label: 'MFP Yazıcı', badge: '1G', color: '#6d4aff' },
    ],
  },
  {
    id: 'cabling',
    label: 'Kablo',
    tools: [
      { id: 'pas-patch24', label: 'Patch 24P', badge: 'MDF', color: '#365250' },
      { id: 'pas-patch48', label: 'Patch 48P', badge: 'MDF', color: '#234c49' },
      { id: 'pas-idf', label: 'Tali Kabin', badge: 'IDF', color: '#a45539' },
      { id: 'cable-cat6', label: 'Cat6', badge: '1G', color: '#1d6fa5' },
      { id: 'cable-cat6a', label: 'Cat6A', badge: '10G', color: '#0e9f6e' },
      { id: 'cable-om4', label: 'OM4 Fiber', badge: '10G+', color: '#06b6d4' },
    ],
  },
  {
    id: 'switching',
    label: 'Switch/AP',
    tools: [
      { id: 'sw-c1200-24t', label: 'C1200-24T', badge: 'PoE Yok!', color: '#64748b' },
      { id: 'sw-c9200l-24p', label: 'C9200L-24P', badge: '370W', color: '#1d6fa5' },
      { id: 'sw-c9200l-48p', label: 'C9200L-48P', badge: '740W', color: '#0e9f6e' },
      { id: 'sw-c9300-48u', label: 'C9300-48UN', badge: '1100W', color: '#234c49' },
      { id: 'core-c9500-16x', label: 'C9500 Core', badge: 'L3', color: '#1e3332' },
      { id: 'ap-c9120', label: 'AP 9120', badge: 'Wi-Fi 6', color: '#0ea5e9' },
      { id: 'ap-c9166', label: 'AP 9166', badge: 'Wi-Fi 6E', color: '#6d4aff' },
      { id: 'ap-dect-base', label: 'DECT Baz', badge: '45m·7W', color: '#7c3aed' },
    ],
  },
  {
    id: 'security',
    label: 'Güvenlik',
    tools: [
      { id: 'fw-secure-3105', label: 'Firewall 3105', badge: 'NGFW', color: '#dc2626' },
      { id: 'wan-isp-ont', label: 'ISP WAN', badge: 'Fiber', color: '#a45539' },
    ],
  },
];

export const GUIDED_STEP_META = [
  {
    stageId: 1,
    groupId: 'endpoints',
    defaultTool: 'ep-cad',
    focusRoomId: 'room-01',
    tab: 'guide',
    ctaLabel: 'CAD Seç & Mimarlığa Odaklan →',
    goalTr: 'Alttaki Uç Cihaz grubundan Mimarlık ve Tasarım masalarına CAD, Finansa Masaüstü PC, Satışa Laptop, Çağrı Merkezine VoIP 8841 ve ortak alana MFP Yazıcı yerleştirin.',
    learnTr: 'Bir eve elektrik tesisatı çekmeden önce hangi odada fırın, hangi odada televizyon çalışacağını belirlemek gibidir. Mimarlık bilgisayarı ağır çizim taşır, Çağrı Merkezi telefonu prizden güç ister, Satış bilgisayarı ise Wi-Fi ile gezer. Önce masalara doğru cihazı koyarız ki arkasına doğru kablo ve anahtar seçebilelim.',
    conceptsTr: [
      { term: 'CAD (10G)', desc: 'Büyük mimari çizimleri ve 3B modelleri hızlı açmak için yüksek hızlı (10 Gigabit) kablolu bilgisayar.' },
      { term: 'VoIP / DECT', desc: 'İnternet kablosu üzerinden çalışan masa telefonu (VoIP) ve ofis içinde kablosuz taşınan el telefonu (DECT).' },
      { term: 'Wi-Fi İstemci', desc: 'Kablo bağlamadan toplantılara taşınabilen ve havadan bağlanan dizüstü bilgisayar.' },
    ],
    whyTr: 'Önce uç kullanıcı ihtiyacını belirlemek (10G CAD, VoIP 8841, Masaüstü PC, Laptop) doğru port, kablo sınıfı ve PoE bütçesi hesabının temelidir.',
  },
  {
    stageId: 2,
    groupId: 'cabling',
    defaultTool: 'pas-patch48',
    focusRoomId: 'room-06',
    tab: 'guide',
    ctaLabel: "Patch 48P Seç & Kabin 1'e Git →",
    goalTr: 'Kablo grubundan Sistem odası (Kabin 1) içine Patch 48P takın; kablolu cihazları 90m sınırını aşmadan Cat6/Cat6A ile bağlayıp Switch’e ulaştırın.',
    learnTr: 'Masalardaki cihazları doğrudan anahtara karmakarışık bağlamak yerine, tüm bina kablolarını önce Sistem odasındaki düzenli bir priz panosunda topluyoruz. Tıpkı apartmandaki sigorta kutusu gibi; mesafe 90 metreyi aşarsa sinyal zayıfladığı için araya kat panosu ve fiber omurga ekleriz.',
    conceptsTr: [
      { term: 'Patch Panel (MDF)', desc: 'Tüm odalardan gelen duvar kablolarının Sistem odasında düzenli biçimde toplandığı priz panosu.' },
      { term: 'ANSI/TIA-568 (90m)', desc: 'Bakır internet kablosunun sinyal kaybetmeden gidebileceği en uzun mesafe sınırı (90 metre).' },
      { term: 'Tali Kabin (IDF)', desc: '90 metreden uzak odalara bakır kabloyu kısaltmak için koridora kurulan ara dağıtım panosu.' },
    ],
    whyTr: 'TIA-568 standardında bakır kalıcı hat 90m (toplam 100m) ile sınırlıdır; aşılırsa batı koridoruna Tali Kabin (IDF) + OM4 Fiber gerekir.',
  },
  {
    stageId: 3,
    groupId: 'switching',
    defaultTool: 'ap-c9120',
    focusRoomId: 'room-23',
    tab: 'guide',
    ctaLabel: 'AP 9120 Seç & Toplantıya Git →',
    goalTr: 'Switch/AP grubundan PoE+ destekli C9200L-48P ile AP 9120 ve VoIP 8841 cihazlarını besleyin; Toplantı ve Karşılama alanlarında >= %85 Wi-Fi kapsama sağlayın.',
    learnTr: 'Tavana takılan Wi-Fi antenleri ve masadaki IP telefonlar için her noktaya ayrı elektrik prizi çekmek zahmetlidir. PoE özellikli bir anahtar, aynı internet kablosunun içinden hem veriyi hem elektriği birlikte gönderir. Duvarlar sinyali kestiği için ortak alanlara yeterli Wi-Fi noktası yerleştiririz.',
    conceptsTr: [
      { term: 'PoE / PoE+', desc: 'Aynı ağ kablosu içinden hem internet verisini hem de cihazın elektriğini birlikte taşıyan teknoloji.' },
      { term: 'Wi-Fi AP (Erişim Noktası)', desc: 'Kablolu ağı kablosuza çevirip odalara Wi-Fi sinyali dağıtan tavan anteni.' },
      { term: 'dBm Kapsama', desc: 'Wi-Fi sinyalinin odadaki gücü (-60 dBm çok iyi, -72 dBm altı zayıf kabul edilir).' },
    ],
    whyTr: 'IEEE 802.3af/at PoE sayesinde AP 9120 ve VoIP 8841 tek Cat6/Cat6A kablosundan güç alır; C1200-24T PoE vermez.',
  },
  {
    stageId: 4,
    groupId: 'switching',
    defaultTool: 'core-c9500-16x',
    focusRoomId: 'room-06',
    tab: 'guide',
    ctaLabel: "C9500 Core Seç & Kabin 1'e Git →",
    goalTr: "Switch/AP grubundan Kabin 1'e C9500 Core kurup OM4 Fiber ile C9200L-48P Switch'e bağlayın; yedek hat varsa Seç -> Ayar sekmesinden RSTP veya LACP açın.",
    learnTr: 'Ofisteki tüm trafiği tek bir merkez beyinde topluyor ve oda anahtarlarını ona hızlı fiber hatla bağlıyoruz. İki kavşak arasına yedek yol açınca araçların sonsuz döngüye girmesini önleyen trafik ışıkları gibi, RSTP ve LACP yedek kablolarda trafiğin kilitlenmesini engeller.',
    conceptsTr: [
      { term: 'Access vs Core Switch', desc: 'Access Switch odalardaki cihazları toplar; Core Switch tüm trafiği yöneten ana merkez anahtardır.' },
      { term: 'RSTP (Döngü Koruması)', desc: 'İki anahtar arasında yedek kablo varken verilerin sonsuz döngüye girip ağı kilitlemesini önleyen koruma.' },
      { term: 'LACP', desc: 'İki yedek kabloyu tek bir kalın ve daha hızlı yolmuş gibi birleştiren bağlantı tekniği.' },
    ],
    whyTr: 'Katman 3 Collapsed Core mimarisi VLAN’lar arası yönlendirmeyi üstlenir; RSTP ve LACP yedekli linklerde yayın fırtınasını (loop) engeller.',
  },
  {
    stageId: 5,
    groupId: 'switching',
    defaultTool: 'select',
    focusRoomId: 'room-06',
    tab: 'config',
    ctaLabel: 'Seç & Ayar Sekmesine Git (Trunk) →',
    goalTr: "Seç aracıyla Kabin 1'deki C9200L-48P <-> C9500 Core uplink kablosuna tıklayın; üstten Ayar sekmesindeki Seçili Cihaz / Kablo kartından modu 802.1Q Trunk yapın.",
    learnTr: 'Finans bilgisayarı Access Port üzerinden kendi VLAN’ına girer. Trafik Core Switch’e giderken diğer VLAN’larla aynı uplink’i paylaşır. Uplink’i Trunk yaptığınızda 802.1Q etiketleri her trafiğin hangi VLAN’a ait olduğunu korur.',
    conceptsTr: [
      { term: 'VLAN', desc: 'Aynı kablo altyapısı üzerinde Finans, Teknik ve Misafir gibi birimleri birbirinden sanal olarak ayıran ağ bölümü.' },
      { term: '802.1Q Trunk', desc: 'Birden fazla bölümün (VLAN) trafiğini etiketleyerek tek uplink üzerinden switch’ler arasında taşıyan port modu.' },
      { term: 'Access Port', desc: 'Bilgisayar veya yazıcı gibi tek bir cihazın bağlandığı ve yalnızca tek bir VLAN taşıyan uç port.' },
    ],
    whyTr: '802.1Q Trunk portları birden fazla VLAN’ı tek OM4 Fiber omurgada taşır; Access modda bırakılan uplink VLAN trafiğini keser.',
  },
  {
    stageId: 6,
    groupId: 'switching',
    defaultTool: 'select',
    focusRoomId: 'room-06',
    tab: 'config',
    ctaLabel: 'Seç & SVI / DHCP Ayarlarını Aç →',
    goalTr: "Seç aracıyla Kabin 1'deki C9500 Core'da SVI/DHCP anahtarını açın; Ayar -> VLAN & DHCP Alt Ağları tablosundan CIDR ve DHCP kutularını doğrulayıp 169.254.x.x (APIPA) hatalarını giderin.",
    learnTr: 'Finans bilgisayarı ağa bağlandığında bir IP adresine ihtiyaç duyar. DHCP ona uygun bir adres ve ağ geçidinin adresini verir. Bilgisayar başka bir ağa ulaşmak istediğinde paketi bu ağ geçidine gönderir.',
    conceptsTr: [
      { term: 'DHCP ve SVI', desc: 'DHCP adresleri dağıtır. SVI, bu örnekte bilgisayarın başka ağlara giderken kullandığı sanal ağ geçididir.' },
      { term: 'Alt ağ ve /28', desc: 'Alt ağ, adreslerin ayrıldığı aralıktır. Örneğin /28 toplam 16 adres içerir; bunların 14’ü cihazlar ve ağ geçidi için kullanılabilir.' },
      { term: '169.254 ile başlayan adres', desc: 'DHCP’ye ulaşılamazsa bilgisayar kendine böyle bir adres verebilir. Aynı bağlantıdaki bazı cihazlarla iletişim kurulabilir; normal ağ geçidi üzerinden diğer ağlara erişim beklenmez.' },
    ],
    whyTr: 'Her VLAN kendi VLSM alt ağına (/28, /27 vb.) sahiptir; SVI kapalıysa, DHCP kutusu boşsa veya havuz (/30) dolarsa istemciler 169.254.x.x (APIPA) alır.',
  },
  {
    stageId: 7,
    groupId: 'security',
    defaultTool: 'fw-secure-3105',
    focusRoomId: 'room-06',
    tab: 'config',
    ctaLabel: "Firewall 3105 Seç & Kabin 1'e Git →",
    goalTr: "Güvenlik grubundan Firewall 3105 ve ISP WAN'ı Kabin 1'e yerleştirip OM4 Fiber ile bağlayın; Ayar sekmesinden NAT / PAT ve Misafir (VLAN 99) -> Finans DENY ACL kuralını aktif edin.",
    learnTr: 'Finans bilgisayarı internete çıkarken trafiği Core Switch’ten Firewall’a gelir. Firewall, ACL kurallarına göre trafiğe izin verir veya trafiği engeller. İzin verilen internet trafiğinde NAT, iç IP adresini WAN tarafında kullanılan adrese çevirir.',
    conceptsTr: [
      { term: 'Firewall', desc: 'Şirket ağı ile internet arasındaki kapıda durup zararlı veya yetkisiz trafiği durduran güvenlik duvarı.' },
      { term: 'NAT', desc: 'İçerideki özel ofis IP adreslerini dış internette geçerli tek bir çıkış adresine çeviren mekanizma.' },
      { term: 'ACL · Permit / Deny', desc: 'Hangi bölümün nereye erişebileceğini (izin veya engel) belirleyen güvenlik listesi.' },
    ],
    whyTr: 'Sınır güvenliği (NGFW + NAT / PAT + ACL) Misafir VLAN 99 trafiğini Finans/Sunucu ağlarından izole ederken iç ağa güvenli WAN çıkışı sağlar.',
  },
  {
    stageId: 8,
    groupId: 'endpoints',
    defaultTool: 'select',
    focusRoomId: 'room-09',
    tab: 'packet',
    ctaLabel: 'Paket/CLI -> Canlı Paket Testini Başlat →',
    goalTr: 'Üstten Paket/CLI sekmesine geçip Paket Test alt sekmesinden bir uç cihazdan İnternet (8.8.8.8 - WAN) hedefine Paketi Gönder ▶ yapın; CLI & Arıza alt sekmesinden show komutlarını deneyin.',
    learnTr: 'Tesisatı kurduktan sonra musluğu açıp suyun gerçekten aktığını test etmek gibi, bir bilgisayardan internete gerçek bir test paketi gönderiyoruz. Paket tüm cihazlardan sorunsuz geçiyorsa ağımız kullanıma hazırdır; CLI ekranından da cihazların iç durumunu okuyabiliriz.',
    conceptsTr: [
      { term: 'OSI L1-L7 Paket Testi', desc: 'Bir cihazdan hedefe sanal paket yollayıp kablodan güvenlik duvarına kadar her adımı canlı kontrol eden test.' },
      { term: 'Cisco IOS-XE CLI', desc: 'Ağ cihazlarının iç durumunu komut yazarak doğrudan inceleyebildiğiniz metin yönetim ekranı.' },
    ],
    whyTr: 'Gerçek kurulumun son kapısı uçtan uca OSI L1-L7 doğrulamasıdır; paket Switch, Core, Firewall ve WAN adımlarını hatasız geçmelidir.',
  },
];

function toWorld(x, y, elev, footprint) {
  return {
    x: x - footprint.width / 2,
    y: elev,
    z: y - footprint.height / 2,
  };
}

function findRoomAtSvgPoint(rooms, x, y) {
  for (const r of rooms) {
    if (x >= r.rect.x && x <= r.rect.x + r.rect.w && y >= r.rect.y && y <= r.rect.y + r.rect.h) {
      return r;
    }
  }
  return null;
}

export function createBuildStudio(THREE, sceneData, options = {}) {
  const footprint = sceneData.meta.footprint;
  const roomById = new Map(sceneData.rooms.map((r) => [r.id, r]));
  const deskById = new Map(sceneData.desks.map((d) => [d.id, d]));
  const desksByRoomId = new Map();
  for (const d of sceneData.desks) {
    if (!desksByRoomId.has(d.roomId)) desksByRoomId.set(d.roomId, []);
    desksByRoomId.get(d.roomId).push(d);
  }

  const rootGroup = new THREE.Group();
  rootGroup.name = 'dynamic-network-studio';
  rootGroup.visible = false;

  const nodesGroup = new THREE.Group();
  const linksGroup = new THREE.Group();
  const rfGroup = new THREE.Group();
  const highlightGroup = new THREE.Group();
  const packetGroup = new THREE.Group();
  const ghostGroup = new THREE.Group();
  rootGroup.add(nodesGroup, linksGroup, rfGroup, highlightGroup, packetGroup, ghostGroup);

  const rackFixtures = (sceneData.fixtures || []).filter((f) => f.type === 'rack-placeholder');
  const rackCabinets =
    rackFixtures.length > 0
      ? rackFixtures.map((f, idx) => ({
          id: f.id || `kabin-${idx + 1}`,
          label: idx === 0 ? 'Kabin 1' : `Kabin ${idx + 1}`,
          x: Number((f.rect.x + f.rect.w / 2).toFixed(2)),
          y: Number((f.rect.y + f.rect.h / 2).toFixed(2)),
          w: f.rect.w,
          h: f.rect.h,
        }))
      : [
          { id: 'kabin-1', label: 'Kabin 1', x: 1874.5, y: 153.82, w: 24, h: 45 },
          { id: 'kabin-2', label: 'Kabin 2', x: 1931.5, y: 153.82, w: 24, h: 45 },
        ];
  const RACK_SLOTS_PER_CABINET = 6;

  const studioPickables = [];
  const pulsingMeshes = [];
  let state = createInitialStudioState();
  let lastEval = null;
  let idSeq = 1;

  const uiState = {
    activeGroup: 'endpoints',
    activeTool: 'ep-desktop',
    activeTab: 'guide',
    applyToRoom: false,
    selectedNodeUid: null,
    selectedLinkId: null,
    selectedRoomId: null,
    pendingWireFromUid: null,
    lastNotice: null,
    lastPacketResult: null,
    cliNodeUid: null,
    cliOutput: '',
    guidedStepIndex: 0,
    guidedStepManual: false,
  };

  let packetAnim = null;

  const storage =
    options.storage !== undefined
      ? options.storage
      : typeof localStorage !== 'undefined'
        ? localStorage
        : null;

  function nextId(prefix) {
    idSeq += 1;
    return `${prefix}-${Date.now().toString(36)}-${idSeq}`;
  }

  function saveState() {
    if (!storage) return;
    try {
      storage.setItem(STUDIO_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadState() {
    if (!storage) return false;
    try {
      const raw = storage.getItem(STUDIO_STORAGE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.version !== 2) return false;
      state = {
        ...createInitialStudioState(),
        ...parsed,
        nodes: Array.isArray(parsed.nodes) ? parsed.nodes : [],
        links: Array.isArray(parsed.links) ? parsed.links : [],
        vlans:
          Array.isArray(parsed.vlans) && parsed.vlans.length > 0
            ? parsed.vlans
            : DEFAULT_VLANS.map((v) => ({ ...v })),
        acls: Array.isArray(parsed.acls) ? parsed.acls : DEFAULT_ACLS.map((a) => ({ ...a })),
      };
      return true;
    } catch {
      return false;
    }
  }

  function clearGroup(grp) {
    while (grp.children.length > 0) {
      grp.remove(grp.children[grp.children.length - 1]);
    }
  }

  function isDeskSlotModel(model) {
    return model && model.category === 'endpoint' && model.id !== 'ep-mfp';
  }

  function isRackMountableModel(model) {
    if (!model || model.isIdf) return false;
    return (
      model.category === 'passive' ||
      model.category === 'switch' ||
      model.category === 'core' ||
      model.category === 'firewall' ||
      model.category === 'wan'
    );
  }

  function getNextRackSlot() {
    const rackNodes = state.nodes.filter(
      (n) => n.roomId === 'room-06' && isRackMountableModel(HARDWARE_CATALOG[n.modelId])
    );
    const totalIdx = rackNodes.length;
    if (totalIdx >= rackCabinets.length * RACK_SLOTS_PER_CABINET) return null;
    const rackIndex = Math.min(rackCabinets.length - 1, Math.floor(totalIdx / RACK_SLOTS_PER_CABINET));
    const rackSlot = totalIdx % RACK_SLOTS_PER_CABINET;
    const cab = rackCabinets[rackIndex] || rackCabinets[0];
    return {
      rackIndex,
      rackSlot,
      cabinetLabel: cab.label,
      x: cab.x,
      y: cab.y,
      elev: 14 + rackSlot * 10,
    };
  }

  function normalizeRackNodesInRoom06() {
    let idx = 0;
    for (const node of state.nodes) {
      const m = HARDWARE_CATALOG[node.modelId];
      if (node.roomId === 'room-06' && isRackMountableModel(m)) {
        const rackIndex = Math.min(rackCabinets.length - 1, Math.floor(idx / RACK_SLOTS_PER_CABINET));
        const rackSlot = idx % RACK_SLOTS_PER_CABINET;
        const cab = rackCabinets[rackIndex] || rackCabinets[0];
        node.x = cab.x;
        node.y = cab.y;
        node.rackIndex = rackIndex;
        node.rackSlot = rackSlot;
        idx += 1;
      }
    }
  }

  function getNodeBaseElevation(model, node, nodeIndexInRoom = 0) {
    if (model.category === 'endpoint') {
      return model.id === 'ep-mfp' ? 0 : 23.8;
    }
    if (model.category === 'ap') return 84;
    if (model.isIdf) return 0;
    if (node && node.roomId === 'room-06' && isRackMountableModel(model)) {
      const slot = Number.isFinite(node.rackSlot) ? node.rackSlot : nodeIndexInRoom % RACK_SLOTS_PER_CABINET;
      return 14 + slot * 10;
    }
    if (model.category === 'passive') return 56;
    if (model.category === 'switch') return 36 + (nodeIndexInRoom % 3) * 10;
    if (model.category === 'core') return 66;
    if (model.category === 'firewall') return 26;
    if (model.category === 'wan') return 22;
    return 18;
  }

  function evaluate() {
    lastEval = evaluateNetworkState(state, sceneData);
    return lastEval;
  }

  function buildNodeMesh(node, ne, elev) {
    const model = ne.model;
    const pos = toWorld(node.x, node.y, elev, footprint);
    const g = new THREE.Group();
    g.position.set(pos.x, pos.y, pos.z);

    const pickData = {
      studioPick: 'node',
      id: node.uid,
      roomId: node.roomId || null,
      deskId: node.deskId || null,
      label: node.label || model.name,
    };

    const addBox = (w, h, d, color, ox = 0, oy = 0, oz = 0, emissive = 0x000000, emissiveIntensity = 0) => {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshStandardMaterial({ color, roughness: 0.45, emissive, emissiveIntensity })
      );
      m.position.set(ox, oy, oz);
      m.userData = pickData;
      g.add(m);
      studioPickables.push(m);
      return m;
    };

    let ledPos = [5, 8, 4];
    let isSmallDeskSlot = false;

    if (model.id === 'ep-cad') {
      isSmallDeskSlot = true;
      addBox(9.5, 6.2, 1.1, 0x1d6fa5, -4.4, 3.6, -2.5, 0x0f3b58, 0.35).rotation.y = 0.22;
      addBox(9.5, 6.2, 1.1, 0x1d6fa5, 4.4, 3.6, -2.5, 0x0f3b58, 0.35).rotation.y = -0.22;
      addBox(7.2, 0.5, 2.8, 0x2b4142, -0.8, 0.25, 2.2);
      addBox(3.4, 6.8, 6.8, 0x234c49, 7.6, 3.4, -0.5);
      ledPos = [7.6, 7.2, 2.6];
    } else if (model.id === 'ep-desktop') {
      isSmallDeskSlot = true;
      addBox(11, 6.4, 1.1, 0x1d6fa5, -1.5, 3.8, -2.2, 0x0f3b58, 0.3);
      addBox(7.5, 0.5, 2.8, 0x2b4142, -1.5, 0.25, 2.1);
      addBox(3.2, 6.2, 6.4, 0x1e3332, 6.2, 3.1, -0.5);
      ledPos = [6.2, 6.6, 2.4];
    } else if (model.id === 'ep-laptop') {
      isSmallDeskSlot = true;
      addBox(9.2, 0.7, 6.6, 0x94a3b8, 0, 0.35, 1.0);
      addBox(9.2, 5.8, 0.8, 0x0e9f6e, 0, 3.2, -2.2, 0x064e3b, 0.25).rotation.x = -0.24;
      ledPos = [4.0, 1.2, 3.6];
    } else if (model.id === 'ep-voip') {
      isSmallDeskSlot = true;
      addBox(7.2, 2.4, 5.6, 0xd97706, 0.5, 1.2, 0);
      addBox(2.2, 1.5, 6.0, 0x1e3332, -2.1, 2.8, 0);
      ledPos = [3.6, 2.8, 2.4];
    } else if (model.id === 'ep-dect') {
      isSmallDeskSlot = true;
      addBox(5.2, 1.8, 5.0, 0x365250, 0, 0.9, 0);
      const handset = addBox(2.8, 6.8, 1.9, 0x7c3aed, 0, 4.4, -0.4, 0x4c1d95, 0.25);
      handset.rotation.x = -0.15;
      ledPos = [2.2, 2.2, 2.2];
    } else if (model.id === 'ep-mfp') {
      addBox(20, 22, 16, 0x6d4aff, 0, 11, 0);
      addBox(18, 2.5, 14, 0x1e3332, 0, 23.2, 0);
      ledPos = [8, 24.8, 6];
    } else if (model.isIdf) {
      addBox(22, 50, 22, 0xa45539, 0, 25, 0);
      ledPos = [9, 50.8, 9];
    } else if (model.category === 'passive') {
      addBox(22, 6.5, 40, 0x365250, 0, 0, 0);
      addBox(1.4, 2.2, 36, 0x94a3b8, -11.2, 0, 0);
      ledPos = [-11.5, 2.2, 16];
    } else if (model.category === 'switch') {
      const col = model.poeBudgetW === 0 ? 0x64748b : model.poeBudgetW >= 1000 ? 0x234c49 : 0x1d6fa5;
      addBox(23, 6.8, 41, col, 0, 0, 0);
      addBox(1.5, 2.8, 37, 0x0f172a, -11.8, 0, 0);
      ledPos = [-12.0, 2.2, 16];
    } else if (model.category === 'core') {
      addBox(24, 7.6, 42, 0x1e3332, 0, 0, 0, 0x0b2524, 0.35);
      addBox(1.6, 3.2, 38, 0x06b6d4, -12.2, 0, 0, 0x06b6d4, 0.45);
      ledPos = [-12.5, 2.4, 17];
    } else if (model.category === 'firewall') {
      addBox(23, 7.2, 40, 0x991b1b, 0, 0, 0, 0x7f1d1d, 0.25);
      addBox(1.5, 2.6, 36, 0xfca5a5, -11.8, 0, 0, 0xdc2626, 0.35);
      ledPos = [-12.0, 2.2, 16];
    } else if (model.category === 'wan') {
      addBox(20, 6.4, 34, 0xa45539, 0, 0, 0);
      addBox(1.4, 2.2, 28, 0xfde68a, -10.2, 0, 0, 0xd97706, 0.3);
      ledPos = [-10.5, 2.0, 12];
    } else if (model.category === 'ap') {
      const isDect = Boolean(model.isDectBase);
      const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(isDect ? 8.5 : 10, isDect ? 8.5 : 10, 3.6, 24),
        new THREE.MeshStandardMaterial({
          color: isDect ? 0xf8fafc : model.id === 'ap-c9166' ? 0x6d4aff : 0x0ea5e9,
          emissive: isDect ? 0x5b21b6 : 0x0369a1,
          emissiveIntensity: ne.powered ? 0.3 : 0.04,
          roughness: 0.3,
        })
      );
      disc.userData = pickData;
      g.add(disc);
      studioPickables.push(disc);
      if (isDect) {
        addBox(1.4, 7, 1.4, 0x7c3aed, -4, 4.5, 0);
        addBox(1.4, 7, 1.4, 0x7c3aed, 4, 4.5, 0);
      }
      ledPos = [5, 2.5, 5];
    }

    if (isSmallDeskSlot) {
      const slotHit = new THREE.Mesh(
        new THREE.BoxGeometry(13, 12, 13),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      slotHit.position.set(0, 5, 0);
      slotHit.userData = pickData;
      g.add(slotHit);
      studioPickables.push(slotHit);
    } else if (node.roomId === 'room-06' && isRackMountableModel(model)) {
      const rackHit = new THREE.Mesh(
        new THREE.BoxGeometry(28, 9.6, 47),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      rackHit.position.set(0, 0, 0);
      rackHit.userData = pickData;
      g.add(rackHit);
      studioPickables.push(rackHit);
    }

    const hasProblem =
      !ne.powered ||
      ne.apipa ||
      (model.category === 'endpoint' && !ne.linkUp) ||
      (model.category === 'ap' && !ne.linkUp);
    const ledColor = hasProblem ? 0xdc2626 : ne.degraded ? 0xd97706 : 0x10b981;
    const led = new THREE.Mesh(
      new THREE.SphereGeometry(1.4, 10, 10),
      new THREE.MeshBasicMaterial({ color: ledColor })
    );
    led.position.set(ledPos[0], ledPos[1], ledPos[2]);
    g.add(led);

    const isSelected = node.uid === uiState.selectedNodeUid;
    const isPending = node.uid === uiState.pendingWireFromUid;
    if (hasProblem || ne.degraded || isSelected || isPending) {
      const padColor = isPending ? 0x06b6d4 : isSelected ? 0xa45539 : ledColor;
      const rIn = isSmallDeskSlot ? 4.2 : 10.5;
      const rOut = isSmallDeskSlot ? 5.5 : 13.5;
      const pad = new THREE.Mesh(
        new THREE.RingGeometry(rIn, rOut, 24),
        new THREE.MeshBasicMaterial({
          color: padColor,
          transparent: true,
          opacity: isSelected || isPending ? 0.92 : 0.72,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      pad.rotation.x = -Math.PI / 2;
      pad.position.set(0, 0.35, 0);
      g.add(pad);
      if (hasProblem || isPending) pulsingMeshes.push(pad);
    }

    nodesGroup.add(g);
  }

  function buildLinkMesh(le, evalRes) {
    if (!le.points2D || le.points2D.length < 2) return;
    const uNe = evalRes.nodeEval[le.fromUid];
    const vNe = evalRes.nodeEval[le.toUid];
    const isFiber = le.cableType === 'om4';
    const isCat6A = le.cableType === 'cat6a';
    const elevBase = isFiber ? 78 : isCat6A ? 74 : 70;

    let color = isFiber ? 0x06b6d4 : isCat6A ? 0x0e9f6e : 0x1d6fa5;
    let radius = isFiber ? 1.8 : 1.45;
    let emissiveInt = 0.2;

    if (le.tiaViolation || le.loopStorm) {
      color = 0xdc2626;
      emissiveInt = 0.55;
      radius = 2.2;
    } else if (le.blockedStp) {
      color = 0xd97706;
      emissiveInt = 0.4;
    } else if (le.lacpBundled) {
      color = 0x06b6d4;
      radius = 2.6;
      emissiveInt = 0.5;
    }

    if (le.id === uiState.selectedLinkId) {
      color = 0xa45539;
      radius += 0.65;
      emissiveInt = 0.55;
    }

    const mat = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: emissiveInt,
      roughness: 0.35,
    });

    const pickData = {
      studioPick: 'link',
      id: le.id,
      label: `${le.cableType.toUpperCase()} (${le.lengthM}m)`,
    };

    if (le.blockedStp) {
      for (let i = 0; i < le.points2D.length - 1; i++) {
        const wa = toWorld(le.points2D[i].x, le.points2D[i].y, elevBase + 4, footprint);
        const wb = toWorld(le.points2D[i + 1].x, le.points2D[i + 1].y, elevBase + 4, footprint);
        const a = new THREE.Vector3(wa.x, wa.y, wa.z);
        const b = new THREE.Vector3(wb.x, wb.y, wb.z);
        const len = a.distanceTo(b);
        if (len < 1) continue;
        const steps = Math.max(2, Math.floor(len / 28));
        for (let s = 0; s < steps; s += 2) {
          const p1 = new THREE.Vector3().lerpVectors(a, b, s / steps);
          const p2 = new THREE.Vector3().lerpVectors(a, b, Math.min(1, (s + 1) / steps));
          const curve = new THREE.LineCurve3(p1, p2);
          const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 2, radius, 6, false), mat);
          tube.userData = pickData;
          studioPickables.push(tube);
          linksGroup.add(tube);
        }
      }
      return;
    }

    const curvePath = new THREE.CurvePath();
    const wPts = le.points2D.map((pt, idx) => {
      const yOff =
        idx === 0 && uNe?.model.category === 'ap'
          ? 80
          : idx === le.points2D.length - 1 && vNe?.model.category === 'ap'
            ? 80
            : elevBase;
      const w = toWorld(pt.x, pt.y, yOff, footprint);
      return new THREE.Vector3(w.x, w.y, w.z);
    });

    for (let i = 0; i < wPts.length - 1; i++) {
      if (wPts[i].distanceTo(wPts[i + 1]) > 0.1) {
        curvePath.add(new THREE.LineCurve3(wPts[i], wPts[i + 1]));
      }
    }
    if (curvePath.curves.length === 0) return;

    const segs = Math.max(12, Math.min(72, Math.round(curvePath.getLength() / 35)));
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curvePath, segs, radius, 8, false), mat);
    mesh.userData = pickData;
    studioPickables.push(mesh);
    if (le.tiaViolation || le.loopStorm) pulsingMeshes.push(mesh);
    linksGroup.add(mesh);
  }

  function buildRfRings(evalRes) {
    const mpu = evalRes.scaleCfg.metersPerUnit;
    const is24 = evalRes.rfBand === '24ghz';
    const baseRadiusMeters = is24 ? 19 : 14;

    for (const node of state.nodes) {
      const ne = evalRes.nodeEval[node.uid];
      if (!ne || ne.model.category !== 'ap' || !ne.powered) continue;

      const isDect = Boolean(ne.model.isDectBase);
      if (isDect) {
        const showDectRing =
          uiState.selectedNodeUid === node.uid ||
          uiState.activeTool === 'ap-dect-base' ||
          uiState.activeTool === 'ep-dect';
        if (!showDectRing) continue;
        const dectR = (ne.model.dectRangeM || 45) / mpu;
        const pos = toWorld(node.x, node.y, 1.5, footprint);
        const rim = new THREE.Mesh(
          new THREE.RingGeometry(dectR - 3, dectR, 56),
          new THREE.MeshBasicMaterial({
            color: 0x7c3aed,
            transparent: true,
            opacity: 0.42,
            side: THREE.DoubleSide,
            depthWrite: false,
          })
        );
        rim.rotation.x = -Math.PI / 2;
        rim.position.set(pos.x, 1.8, pos.z);
        rfGroup.add(rim);
        continue;
      }

      const outerR = (ne.degraded ? baseRadiusMeters * 0.65 : baseRadiusMeters) / mpu;
      const innerR = outerR * 0.52;
      const pos = toWorld(node.x, node.y, 1.4, footprint);
      const outerColor = ne.degraded ? 0xd97706 : 0x0ea5e9;

      const outerDisc = new THREE.Mesh(
        new THREE.CircleGeometry(outerR, 48),
        new THREE.MeshBasicMaterial({
          color: outerColor,
          transparent: true,
          opacity: 0.09,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      outerDisc.rotation.x = -Math.PI / 2;
      outerDisc.position.set(pos.x, 1.4, pos.z);
      rfGroup.add(outerDisc);

      const innerDisc = new THREE.Mesh(
        new THREE.CircleGeometry(innerR, 36),
        new THREE.MeshBasicMaterial({
          color: 0x10b981,
          transparent: true,
          opacity: 0.12,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      innerDisc.rotation.x = -Math.PI / 2;
      innerDisc.position.set(pos.x, 1.6, pos.z);
      rfGroup.add(innerDisc);

      const rim = new THREE.Mesh(
        new THREE.RingGeometry(outerR - 2.5, outerR, 48),
        new THREE.MeshBasicMaterial({
          color: outerColor,
          transparent: true,
          opacity: 0.5,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      rim.rotation.x = -Math.PI / 2;
      rim.position.set(pos.x, 1.7, pos.z);
      rfGroup.add(rim);
    }
  }

  function evaluatePlacementHover({ pickType, deskId = null, roomId = null, svgX, svgY }) {
    const tool = uiState.activeTool;
    if (!tool || tool === 'select' || tool === 'erase' || tool.startsWith('cable-')) {
      return { show: false, valid: false };
    }
    const model = HARDWARE_CATALOG[tool];
    if (!model) return { show: false, valid: false };

    const resolvedRoom = roomId ? roomById.get(roomId) : findRoomAtSvgPoint(sceneData.rooms, svgX, svgY);
    const resolvedRoomId = resolvedRoom ? resolvedRoom.id : null;

    if (isDeskSlotModel(model)) {
      if (pickType === 'desk' && deskId) {
        const d = deskById.get(deskId);
        if (d) {
          const spec = getDeskSlotSpec(tool);
          return {
            show: true,
            valid: true,
            modelId: tool,
            x: Number((d.rect.x + d.rect.w / 2 + spec.dx).toFixed(1)),
            y: Number((d.rect.y + d.rect.h / 2 + spec.dy).toFixed(1)),
            elev: 23.8,
            labelTr: uiState.applyToRoom && resolvedRoom
              ? `Tıkla -> ${resolvedRoom.name} Tüm Masalar`
              : `Tıkla -> ${d.code} Masasına Koy`,
          };
        }
      }
      if (resolvedRoomId && uiState.applyToRoom) {
        const rDesks = desksByRoomId.get(resolvedRoomId) || [];
        if (rDesks.length > 0) {
          return {
            show: true,
            valid: true,
            modelId: tool,
            x: svgX,
            y: svgY,
            elev: 23.8,
            labelTr: `Tıkla -> ${resolvedRoom.name} (${rDesks.length} masa)`,
          };
        }
      }
      if (tool === 'ep-dect' && resolvedRoomId) {
        const rDesks = desksByRoomId.get(resolvedRoomId) || [];
        if (rDesks.length === 0) {
          return {
            show: true,
            valid: true,
            modelId: tool,
            x: svgX,
            y: svgY,
            elev: 23.8,
            labelTr: `Tıkla -> ${resolvedRoom.name} Odasına Koy`,
          };
        }
      }
      return {
        show: true,
        valid: false,
        modelId: tool,
        x: svgX,
        y: svgY,
        elev: 10,
        reasonTr: 'Bu cihaz bir çalışma masasına yerleştirilir',
      };
    }

    if (isRackMountableModel(model)) {
      const mustBeRoom06 =
        (model.category === 'passive' && !model.isIdf) ||
        model.category === 'core' ||
        model.category === 'firewall' ||
        model.category === 'wan';
      if (resolvedRoomId === 'room-06') {
        const slot = getNextRackSlot();
        if (!slot) return { show: true, valid: false, modelId: tool, x: svgX, y: svgY, elev: 16, reasonTr: 'Rack dolu.' };
        return {
          show: true,
          valid: true,
          modelId: tool,
          x: slot.x,
          y: slot.y,
          elev: slot.elev,
          labelTr: `Tıkla -> ${slot.cabinetLabel} (${slot.rackSlot + 1}U) Tak`,
        };
      }
      if (mustBeRoom06) {
        return {
          show: true,
          valid: false,
          modelId: tool,
          x: svgX,
          y: svgY,
          elev: 16,
          reasonTr: `${model.name} yalnızca Sistem Odası (Kabin 1) içine takılır`,
        };
      }
      return {
        show: true,
        valid: true,
        modelId: tool,
        x: svgX,
        y: svgY,
        elev: 34,
        labelTr: `Tıkla -> ${model.name} Yerleştir`,
      };
    }

    if (model.isIdf) {
      if (resolvedRoomId === 'room-06') {
        return {
          show: true,
          valid: false,
          modelId: tool,
          x: svgX,
          y: svgY,
          elev: 0,
          reasonTr: 'Tali Kabin (IDF) koridora veya batı kanadına konur',
        };
      }
      return {
        show: true,
        valid: true,
        modelId: tool,
        x: svgX,
        y: svgY,
        elev: 0,
        labelTr: 'Tıkla -> Tali Kabin (IDF) Yerleştir',
      };
    }

    if (model.category === 'ap') {
      return {
        show: true,
        valid: true,
        modelId: tool,
        x: svgX,
        y: svgY,
        elev: 84,
        labelTr: `Tıkla -> Tavana ${model.name} Tak`,
      };
    }

    return {
      show: true,
      valid: true,
      modelId: tool,
      x: svgX,
      y: svgY,
      elev: 0,
      labelTr: `Tıkla -> ${model.name} Yerleştir`,
    };
  }

  function clearGhostPreview() {
    clearGroup(ghostGroup);
  }

  function updateGhostPreview(hitInfo) {
    clearGroup(ghostGroup);
    if (!hitInfo) return { show: false, valid: false };
    const info = evaluatePlacementHover(hitInfo);
    if (!info.show) return info;

    const color = info.valid ? 0x10b981 : 0xdc2626;
    const pos = toWorld(info.x, info.y, info.elev, footprint);
    const model = HARDWARE_CATALOG[info.modelId];

    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: info.valid ? 0.42 : 0.48,
      depthWrite: false,
    });

    let mesh;
    if (model?.category === 'ap') {
      mesh = new THREE.Mesh(new THREE.CylinderGeometry(9.5, 9.5, 4, 24), mat);
      mesh.position.set(pos.x, pos.y, pos.z);
    } else if (model && isRackMountableModel(model)) {
      mesh = new THREE.Mesh(new THREE.BoxGeometry(24, 7.2, 41), mat);
      mesh.position.set(pos.x, pos.y, pos.z);
    } else if (model?.isIdf) {
      mesh = new THREE.Mesh(new THREE.BoxGeometry(22, 48, 22), mat);
      mesh.position.set(pos.x, pos.y + 24, pos.z);
    } else if (model && isDeskSlotModel(model)) {
      mesh = new THREE.Mesh(new THREE.BoxGeometry(11, 7, 10), mat);
      mesh.position.set(pos.x, pos.y + 3.5, pos.z);
    } else {
      mesh = new THREE.Mesh(new THREE.BoxGeometry(18, 18, 16), mat);
      mesh.position.set(pos.x, pos.y + 9, pos.z);
    }
    ghostGroup.add(mesh);

    const ringR = model && isDeskSlotModel(model) ? 6.5 : 15;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(ringR - 2.2, ringR, 28),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(pos.x, Math.max(1.5, pos.y - 1), pos.z);
    ghostGroup.add(ring);

    return info;
  }

  function rebuildMeshes() {
    clearGroup(nodesGroup);
    clearGroup(linksGroup);
    clearGroup(rfGroup);
    clearGroup(highlightGroup);
    studioPickables.length = 0;
    pulsingMeshes.length = 0;

    normalizeRackNodesInRoom06();
    const evalRes = evaluate();
    const roomCountMap = new Map();

    for (const node of state.nodes) {
      const ne = evalRes.nodeEval[node.uid];
      if (!ne) continue;
      const rKey = node.roomId || 'corridor';
      const idx = roomCountMap.get(rKey) || 0;
      roomCountMap.set(rKey, idx + 1);
      const elev = getNodeBaseElevation(ne.model, node, idx);
      buildNodeMesh(node, ne, elev);
    }

    for (const le of Object.values(evalRes.linkEval)) {
      buildLinkMesh(le, evalRes);
    }

    buildRfRings(evalRes);
    return evalRes;
  }

  function startPacketAnimation(simResult) {
    clearGroup(packetGroup);
    packetAnim = null;
    if (!simResult || !simResult.hops || simResult.hops.length === 0) return;

    const pts3 = simResult.hops.map((h) => {
      const w = toWorld(h.pos2D.x, h.pos2D.y, 48, footprint);
      return new THREE.Vector3(w.x, w.y, w.z);
    });

    const ballColor = simResult.success ? 0x10b981 : 0xf59e0b;
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(6.5, 16, 16),
      new THREE.MeshBasicMaterial({ color: ballColor })
    );
    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(10.5, 16, 16),
      new THREE.MeshBasicMaterial({ color: ballColor, transparent: true, opacity: 0.35 })
    );
    const carrier = new THREE.Group();
    carrier.add(halo, sphere);
    carrier.position.copy(pts3[0]);
    packetGroup.add(carrier);

    packetAnim = {
      carrier,
      pts3,
      segIndex: 0,
      segT: 0,
      speed: 1.6,
      success: simResult.success,
      doneHold: 0,
    };
  }

  function update(dt) {
    const t = performance.now() * 0.004;
    for (const m of pulsingMeshes) {
      if (m.material && m.material.opacity !== undefined) {
        m.material.opacity = 0.45 + 0.42 * (0.5 + 0.5 * Math.sin(t * 1.4));
      }
    }

    if (packetAnim && packetAnim.pts3.length >= 2) {
      if (packetAnim.segIndex < packetAnim.pts3.length - 1) {
        packetAnim.segT += dt * packetAnim.speed;
        if (packetAnim.segT >= 1) {
          packetAnim.segT = 0;
          packetAnim.segIndex += 1;
        }
        const i = Math.min(packetAnim.segIndex, packetAnim.pts3.length - 2);
        const pA = packetAnim.pts3[i];
        const pB = packetAnim.pts3[i + 1];
        packetAnim.carrier.position.lerpVectors(pA, pB, Math.min(1, packetAnim.segT));
        packetAnim.carrier.position.y += Math.sin(Math.min(1, packetAnim.segT) * Math.PI) * 14;
      } else {
        packetAnim.doneHold += dt;
        if (packetAnim.doneHold > 1.8) {
          packetAnim.segIndex = 0;
          packetAnim.segT = 0;
          packetAnim.doneHold = 0;
        }
      }
    }
  }

  function removeNodeByUid(uid) {
    state.nodes = state.nodes.filter((n) => n.uid !== uid);
    state.links = state.links.filter((l) => l.fromUid !== uid && l.toUid !== uid);
    if (uiState.selectedNodeUid === uid) uiState.selectedNodeUid = null;
    if (uiState.pendingWireFromUid === uid) uiState.pendingWireFromUid = null;
    if (uiState.cliNodeUid === uid) uiState.cliNodeUid = null;
  }

  function staggerFreeCoords(x, y, room) {
    let px = Number(x.toFixed(1));
    let py = Number(y.toFixed(1));
    for (let step = 0; step < 8; step++) {
      const clash = state.nodes.some((n) => !n.deskId && Math.hypot(n.x - px, n.y - py) < 14);
      if (!clash) break;
      const angle = (step * Math.PI) / 4;
      px = Number((x + Math.cos(angle) * 20).toFixed(1));
      py = Number((y + Math.sin(angle) * 20).toFixed(1));
      if (room) {
        px = Math.max(room.rect.x + 16, Math.min(room.rect.x + room.rect.w - 16, px));
        py = Math.max(room.rect.y + 16, Math.min(room.rect.y + room.rect.h - 16, py));
      }
    }
    return { x: px, y: py };
  }

  function addNodeInstance(modelId, roomId, x, y, labelOverride = null, extra = {}) {
    const model = HARDWARE_CATALOG[modelId];
    if (!model) return null;
    const room = roomId ? roomById.get(roomId) : null;
    const profile = room ? getRoomEngineeringProfile(room, desksByRoomId.get(room.id) || []) : null;
    const defaultVlan =
      modelId === 'ep-voip' || modelId === 'ep-dect' || modelId === 'ap-dect-base'
        ? 50
        : profile
          ? profile.suggestedVlanId
          : 40;
    const uid = nextId(model.category === 'endpoint' ? 'ep' : model.category);
    const node = {
      uid,
      modelId,
      roomId: roomId || null,
      deskId: extra.deskId || null,
      slot: extra.slot || 'free',
      rackIndex: extra.rackIndex ?? null,
      rackSlot: extra.rackSlot ?? null,
      x: Number(x.toFixed(1)),
      y: Number(y.toFixed(1)),
      label: labelOverride || `${model.name} #${state.nodes.filter((n) => n.modelId === modelId).length + 1}`,
      vlanId: defaultVlan,
      config: {
        stpEnabled: true,
        lacpEnabled: false,
        svisEnabled: model.layer >= 3,
        natEnabled: model.category === 'firewall',
      },
    };
    state.nodes.push(node);
    return node;
  }

  function placeDeskEndpoint(desk, modelId) {
    const spec = getDeskSlotSpec(modelId);
    const px = desk.rect.x + desk.rect.w / 2 + spec.dx;
    const py = desk.rect.y + desk.rect.h / 2 + spec.dy;
    const existing = state.nodes.find((n) => {
      if (n.deskId !== desk.id) return false;
      const nSlot = n.slot || getDeskSlotSpec(n.modelId).slot;
      return nSlot === spec.slot;
    });
    const label =
      spec.slot === 'voip'
        ? `${desk.code} ${desk.name} (${modelId === 'ep-dect' ? 'DECT' : 'VoIP'})`
        : `${desk.code} ${desk.name}`;
    if (existing) {
      existing.modelId = modelId;
      existing.slot = spec.slot;
      existing.x = Number(px.toFixed(1));
      existing.y = Number(py.toFixed(1));
      existing.label = label;
      if (modelId === 'ep-voip' || modelId === 'ep-dect') existing.vlanId = 50;
      return existing;
    }
    return addNodeInstance(modelId, desk.roomId, px, py, label, {
      deskId: desk.id,
      slot: spec.slot,
    });
  }

  function handleSceneClick({ pickType, deskId = null, roomId = null, studioPick = null, studioId = null, svgX, svgY }) {
    uiState.lastNotice = null;
    const tool = uiState.activeTool;
    const resolvedRoom = roomId ? roomById.get(roomId) : findRoomAtSvgPoint(sceneData.rooms, svgX, svgY);
    const resolvedRoomId = resolvedRoom ? resolvedRoom.id : null;

    if (resolvedRoomId) {
      uiState.selectedRoomId = resolvedRoomId;
    }

    if (tool === 'select') {
      if (studioPick === 'node' && studioId) {
        uiState.selectedNodeUid = studioId;
        uiState.selectedLinkId = null;
        const n = state.nodes.find((x) => x.uid === studioId);
        const cat = n ? HARDWARE_CATALOG[n.modelId]?.category : null;
        if (cat === 'switch' || cat === 'core' || cat === 'firewall') {
          uiState.cliNodeUid = studioId;
        }
      } else if (studioPick === 'link' && studioId) {
        uiState.selectedLinkId = studioId;
        uiState.selectedNodeUid = null;
      } else if (pickType === 'desk' && deskId) {
        const existing = state.nodes.find((n) => n.deskId === deskId);
        uiState.selectedNodeUid = existing ? existing.uid : null;
        uiState.selectedLinkId = null;
      } else {
        uiState.selectedNodeUid = null;
        uiState.selectedLinkId = null;
      }
      return { changed: false, evalRes: lastEval || evaluate() };
    }

    if (tool === 'erase') {
      if (studioPick === 'node' && studioId) {
        removeNodeByUid(studioId);
        saveState();
        return { changed: true, evalRes: rebuildMeshes() };
      }
      if (studioPick === 'link' && studioId) {
        state.links = state.links.filter((l) => l.id !== studioId);
        if (uiState.selectedLinkId === studioId) uiState.selectedLinkId = null;
        saveState();
        return { changed: true, evalRes: rebuildMeshes() };
      }
      if (pickType === 'desk' && deskId) {
        const existing = state.nodes.find((n) => n.deskId === deskId);
        if (existing) {
          removeNodeByUid(existing.uid);
          saveState();
          return { changed: true, evalRes: rebuildMeshes() };
        }
      }
      return { changed: false, evalRes: lastEval || evaluate() };
    }

    if (tool.startsWith('cable-')) {
      const cableType = tool.replace('cable-', '');
      let clickedUid = studioPick === 'node' ? studioId : null;
      if (!clickedUid && pickType === 'desk' && deskId) {
        clickedUid = state.nodes.find((n) => n.deskId === deskId)?.uid || null;
      }
      if (!clickedUid && resolvedRoomId === 'room-06') {
        const roomRackNodes = state.nodes.filter(
          (n) => n.roomId === 'room-06' && isRackMountableModel(HARDWARE_CATALOG[n.modelId])
        );
        if (roomRackNodes.length > 0) {
          let nearCabIndex = -1;
          let bestDist = Infinity;
          rackCabinets.forEach((cab, idx) => {
            const d = Math.hypot((svgX ?? cab.x) - cab.x, (svgY ?? cab.y) - cab.y);
            if (d <= 45 && d < bestDist) {
              bestDist = d;
              nearCabIndex = idx;
            }
          });
          const cabNodes =
            nearCabIndex >= 0
              ? roomRackNodes.filter((n) => (n.rackIndex ?? 0) === nearCabIndex)
              : [];
          const candidates = cabNodes.length > 0 ? cabNodes : roomRackNodes;

          if (uiState.pendingWireFromUid) {
            const srcNode = state.nodes.find((n) => n.uid === uiState.pendingWireFromUid);
            const srcCat = srcNode ? HARDWARE_CATALOG[srcNode.modelId]?.category : null;
            if (srcCat === 'endpoint') {
              const target =
                candidates.find((n) => HARDWARE_CATALOG[n.modelId]?.category === 'passive') ||
                candidates.find((n) => HARDWARE_CATALOG[n.modelId]?.category === 'switch') ||
                roomRackNodes.find((n) => HARDWARE_CATALOG[n.modelId]?.category === 'passive') ||
                roomRackNodes.find((n) => HARDWARE_CATALOG[n.modelId]?.category === 'switch');
              if (target) clickedUid = target.uid;
            } else if (srcCat === 'passive' || srcCat === 'switch') {
              const target =
                candidates.find(
                  (n) =>
                    n.uid !== uiState.pendingWireFromUid &&
                    ['switch', 'core', 'passive'].includes(HARDWARE_CATALOG[n.modelId]?.category)
                ) ||
                roomRackNodes.find(
                  (n) =>
                    n.uid !== uiState.pendingWireFromUid &&
                    ['switch', 'core', 'passive'].includes(HARDWARE_CATALOG[n.modelId]?.category)
                );
              if (target) clickedUid = target.uid;
            }
          } else if (candidates.length === 1) {
            clickedUid = candidates[0].uid;
          }
        }
      }
      if (!clickedUid) {
        if (uiState.pendingWireFromUid) {
          uiState.pendingWireFromUid = null;
          uiState.lastNotice = { type: 'info', text: 'Kablolama seçimi iptal edildi.' };
        } else {
          uiState.lastNotice = { type: 'warn', text: 'Kablolamak için önce sahnedeki bir cihazın üzerine tıklayın.' };
        }
        return { changed: false, evalRes: rebuildMeshes() };
      }

      if (!uiState.pendingWireFromUid) {
        const src = state.nodes.find((n) => n.uid === clickedUid);
        uiState.pendingWireFromUid = clickedUid;
        uiState.lastNotice = {
          type: 'info',
          text: `Kaynak: ${src?.label || clickedUid} — Şimdi hedef cihaza tıklayın (İptal: Esc).`,
        };
        return { changed: false, evalRes: rebuildMeshes() };
      }

      const fromUid = uiState.pendingWireFromUid;
      const toUid = clickedUid;
      const check = validateLinkCandidate(state, sceneData, fromUid, toUid, cableType);
      uiState.pendingWireFromUid = null;

      if (!check.ok) {
        uiState.lastNotice = { type: 'error', text: check.reasonTr };
        return { changed: false, evalRes: rebuildMeshes() };
      }

      const fromNode = state.nodes.find((n) => n.uid === fromUid);
      const toNode = state.nodes.find((n) => n.uid === toUid);
      const fromCat = HARDWARE_CATALOG[fromNode.modelId]?.category;
      const toCat = HARDWARE_CATALOG[toNode.modelId]?.category;
      const isTransit =
        (fromCat === 'switch' || fromCat === 'core' || fromCat === 'firewall' || fromCat === 'ap' || HARDWARE_CATALOG[fromNode.modelId]?.isIdf) &&
        (toCat === 'switch' || toCat === 'core' || toCat === 'firewall' || toCat === 'ap' || HARDWARE_CATALOG[toNode.modelId]?.isIdf);

      const hasVoip = fromNode.modelId === 'ep-voip' || toNode.modelId === 'ep-voip';
      const hasSwitchOrPanel =
        ['switch', 'passive', 'core'].includes(fromCat) || ['switch', 'passive', 'core'].includes(toCat);

      const leafNode = fromCat === 'endpoint' ? fromNode : toCat === 'endpoint' ? toNode : fromNode;
      const mode = isTransit ? 'trunk' : 'access';
      let vlanId = leafNode.vlanId || 40;
      let voiceVlan = null;

      if (hasVoip && hasSwitchOrPanel) {
        const room = leafNode.roomId ? roomById.get(leafNode.roomId) : null;
        vlanId = room
          ? getRoomEngineeringProfile(room, desksByRoomId.get(room.id) || []).suggestedVlanId
          : 40;
        voiceVlan = 50;
      }

      const link = {
        id: nextId('lnk'),
        fromUid,
        toUid,
        cableType,
        mode,
        vlanId,
        voiceVlan,
        allowedVlans: mode === 'trunk' ? state.vlans.map((v) => v.id) : null,
        lacpGroup: 0,
      };
      state.links.push(link);
      uiState.selectedLinkId = link.id;
      uiState.lastNotice = {
        type: 'ok',
        text: `Kablo bağlandı (${cableType.toUpperCase()} · ${check.lengthM}m · ${
          mode === 'trunk' ? '802.1Q Trunk' : voiceVlan ? `VLAN ${vlanId} + Voice ${voiceVlan}` : `VLAN ${vlanId}`
        }).`,
      };
      saveState();
      return { changed: true, evalRes: rebuildMeshes() };
    }

    const model = HARDWARE_CATALOG[tool];
    if (!model) return { changed: false, evalRes: lastEval || evaluate() };

    if (isDeskSlotModel(model)) {
      if (pickType === 'desk' && deskId) {
        if (uiState.applyToRoom && resolvedRoomId) {
          const rDesks = desksByRoomId.get(resolvedRoomId) || [];
          for (const d of rDesks) placeDeskEndpoint(d, tool);
          uiState.lastNotice = {
            type: 'ok',
            text: `${resolvedRoom.name} odasındaki ${rDesks.length} masaya ${model.name} eklendi.`,
          };
        } else {
          const d = deskById.get(deskId);
          const placed = placeDeskEndpoint(d, tool);
          uiState.selectedNodeUid = placed?.uid || null;
          uiState.lastNotice = { type: 'ok', text: `${placed.label} masaya eklendi.` };
        }
        saveState();
        return { changed: true, evalRes: rebuildMeshes() };
      }

      if (resolvedRoomId && uiState.applyToRoom) {
        const rDesks = desksByRoomId.get(resolvedRoomId) || [];
        if (rDesks.length > 0) {
          for (const d of rDesks) placeDeskEndpoint(d, tool);
          uiState.lastNotice = {
            type: 'ok',
            text: `${resolvedRoom.name} odasındaki ${rDesks.length} masaya ${model.name} eklendi.`,
          };
          saveState();
          return { changed: true, evalRes: rebuildMeshes() };
        }
      }

      if (tool === 'ep-dect' && resolvedRoomId) {
        const rDesks = desksByRoomId.get(resolvedRoomId) || [];
        if (rDesks.length === 0) {
          const pt = staggerFreeCoords(svgX, svgY, resolvedRoom);
          const placed = addNodeInstance(tool, resolvedRoomId, pt.x, pt.y, `${resolvedRoom.name} DECT`, {
            slot: 'free',
          });
          uiState.selectedNodeUid = placed?.uid || null;
          uiState.lastNotice = { type: 'ok', text: `${placed.label} odaya yerleştirildi.` };
          saveState();
          return { changed: true, evalRes: rebuildMeshes() };
        }
      }

      uiState.lastNotice = {
        type: 'warn',
        text: 'Bu cihazı yerleştirmek için bir çalışma masasına tıklayın (veya "Tüm Oda"yı açın).',
      };
      return { changed: false, evalRes: evaluate() };
    }

    if ((model.category === 'passive' && !model.isIdf) || model.category === 'core' || model.category === 'firewall' || model.category === 'wan') {
      if (resolvedRoomId !== 'room-06') {
        uiState.lastNotice = { type: 'error', text: `${model.name} yalnızca Sistem odası (Kabin 1) içine takılabilir.` };
        return { changed: false, evalRes: evaluate() };
      }
    }
    if (model.isIdf && resolvedRoomId === 'room-06') {
      uiState.lastNotice = { type: 'warn', text: 'Sistem odası zaten MDF alanıdır; Tali Kabini (IDF) batı/koridor tarafına koyun.' };
      return { changed: false, evalRes: evaluate() };
    }

    if (resolvedRoomId === 'room-06' && isRackMountableModel(model)) {
      const slot = getNextRackSlot();
      if (!slot) {
        uiState.lastNotice = { type: 'warn', text: 'Rack dolu. Yerleştirmek için bir U konumu boşaltın.' };
        return { changed: false, evalRes: lastEval || evaluate() };
      }
      const placed = addNodeInstance(tool, 'room-06', slot.x, slot.y, null, {
        slot: 'rack',
        rackIndex: slot.rackIndex,
        rackSlot: slot.rackSlot,
      });
      if (placed) {
        uiState.selectedNodeUid = placed.uid;
        uiState.selectedLinkId = null;
        if (['switch', 'core', 'firewall'].includes(model.category)) {
          uiState.cliNodeUid = placed.uid;
        }
        uiState.lastNotice = {
          type: 'ok',
          text: `${placed.label} → Rack ${slot.rackIndex + 1} · U${slot.rackSlot + 1} konumuna yerleştirildi.`,
        };
        saveState();
        return { changed: true, evalRes: rebuildMeshes() };
      }
    }

    const pt = staggerFreeCoords(svgX, svgY, resolvedRoom);
    const placed = addNodeInstance(tool, resolvedRoomId, pt.x, pt.y, null, { slot: 'free' });
    if (placed) {
      uiState.selectedNodeUid = placed.uid;
      if (['switch', 'core', 'firewall'].includes(model.category)) {
        uiState.cliNodeUid = placed.uid;
      }
      uiState.lastNotice = { type: 'ok', text: `${placed.label} yerleştirildi.` };
      saveState();
      return { changed: true, evalRes: rebuildMeshes() };
    }

    return { changed: false, evalRes: lastEval || evaluate() };
  }

  function batchAddRoomVoice({ roomId, phoneModelId = 'ep-voip' }) {
    const rDesks = desksByRoomId.get(roomId) || [];
    const room = roomById.get(roomId);
    if (!room) return { addedCount: 0, evalRes: rebuildMeshes() };

    if (rDesks.length === 0 && phoneModelId === 'ep-dect') {
      const pt = staggerFreeCoords(room.rect.x + room.rect.w / 2, room.rect.y + room.rect.h / 2, room);
      addNodeInstance('ep-dect', roomId, pt.x, pt.y, `${room.name} DECT`, { slot: 'free' });
      saveState();
      uiState.lastNotice = { type: 'ok', text: `${room.name} odasına DECT Telefon eklendi.` };
      return { addedCount: 1, evalRes: rebuildMeshes() };
    }

    for (const d of rDesks) {
      placeDeskEndpoint(d, phoneModelId);
    }
    saveState();
    uiState.lastNotice = {
      type: 'ok',
      text: `${room.name} odasındaki ${rDesks.length} masaya ${HARDWARE_CATALOG[phoneModelId]?.name || phoneModelId} eklendi.`,
    };
    return { addedCount: rDesks.length, evalRes: rebuildMeshes() };
  }

  function batchWireRoom({
    roomId,
    targetUid,
    cableType = 'cat6',
    vlanId = 40,
    wiringMode = 'dual-drop',
    voiceVlan = 50,
  }) {
    const roomEndpoints = state.nodes.filter(
      (n) => n.roomId === roomId && HARDWARE_CATALOG[n.modelId]?.category === 'endpoint'
    );
    if (roomEndpoints.length === 0) {
      uiState.lastNotice = { type: 'warn', text: 'Bu odada kablolanacak cihaz yok.' };
      return { wiredCount: 0, evalRes: rebuildMeshes() };
    }

    let wiredCount = 0;
    let firstErr = '';

    const wirePair = (aUid, bUid, cType, vId, vVlan = null) => {
      const check = validateLinkCandidate(state, sceneData, aUid, bUid, cType);
      if (!check.ok) {
        if (!firstErr) firstErr = check.reasonTr;
        return false;
      }
      state.links.push({
        id: nextId('lnk'),
        fromUid: aUid,
        toUid: bUid,
        cableType: cType,
        mode: 'access',
        vlanId: Number(vId),
        voiceVlan: vVlan ? Number(vVlan) : null,
        allowedVlans: null,
        lacpGroup: 0,
      });
      wiredCount += 1;
      return true;
    };

    if (wiringMode === 'voip-daisy-chain') {
      const byDesk = new Map();
      const freeNodes = [];
      for (const ep of roomEndpoints) {
        if (ep.deskId) {
          if (!byDesk.has(ep.deskId)) byDesk.set(ep.deskId, []);
          byDesk.get(ep.deskId).push(ep);
        } else {
          freeNodes.push(ep);
        }
      }

      for (const deskEps of byDesk.values()) {
        const voip = deskEps.find((x) => x.modelId === 'ep-voip');
        const pcs = deskEps.filter((x) => ['ep-desktop', 'ep-cad', 'ep-laptop'].includes(x.modelId));
        if (voip) {
          voip.vlanId = Number(voiceVlan);
          wirePair(voip.uid, targetUid, cableType, vlanId, voiceVlan);
          for (const pc of pcs) {
            pc.vlanId = Number(vlanId);
            wirePair(voip.uid, pc.uid, cableType, vlanId, null);
          }
        } else {
          for (const pc of pcs) {
            if (pc.modelId === 'ep-laptop') continue;
            pc.vlanId = Number(vlanId);
            wirePair(pc.uid, targetUid, cableType, vlanId, null);
          }
        }
      }
      for (const fn of freeNodes) {
        if (fn.modelId === 'ep-dect') continue;
        fn.vlanId = Number(vlanId);
        wirePair(fn.uid, targetUid, cableType, vlanId, null);
      }
    } else {
      for (const ep of roomEndpoints) {
        if (ep.modelId === 'ep-dect') continue;
        const isVoip = ep.modelId === 'ep-voip';
        ep.vlanId = isVoip ? Number(voiceVlan) : Number(vlanId);
        wirePair(ep.uid, targetUid, cableType, isVoip ? voiceVlan : vlanId, isVoip ? voiceVlan : null);
      }
    }

    if (wiredCount > 0) saveState();
    uiState.lastNotice = firstErr
      ? { type: wiredCount > 0 ? 'warn' : 'error', text: `${wiredCount} bağlantı kuruldu. Uyarı: ${firstErr}` }
      : {
          type: 'ok',
          text: `${wiredCount} bağlantı (${wiringMode === 'voip-daisy-chain' ? 'VoIP Daisy-Chain + Voice VLAN ' + voiceVlan : 'Ayrı Hat'}) kuruldu.`,
        };
    return { wiredCount, evalRes: rebuildMeshes() };
  }

  loadState();

  return {
    rootGroup,
    ghostGroup,
    studioPickables,
    uiState,
    setVisible(visible) {
      rootGroup.visible = Boolean(visible);
      if (!visible) clearGhostPreview();
      if (visible) rebuildMeshes();
    },
    getState() {
      return state;
    },
    getLastEval() {
      return lastEval || evaluate();
    },
    setActiveGroup(groupId) {
      const grp = PALETTE_GROUPS.find((g) => g.id === groupId);
      if (!grp) return;
      uiState.activeGroup = groupId;
      uiState.activeTool = grp.tools[0].id;
      uiState.pendingWireFromUid = null;
      clearGhostPreview();
      rebuildMeshes();
    },
    setActiveTool(toolId) {
      uiState.activeTool = toolId;
      uiState.pendingWireFromUid = null;
      clearGhostPreview();
      for (const g of PALETTE_GROUPS) {
        if (g.tools.some((t) => t.id === toolId)) {
          uiState.activeGroup = g.id;
          break;
        }
      }
      rebuildMeshes();
    },
    cancelPendingWire() {
      if (!uiState.pendingWireFromUid) return false;
      uiState.pendingWireFromUid = null;
      uiState.lastNotice = { type: 'info', text: 'Kablolama iptal edildi.' };
      rebuildMeshes();
      return true;
    },
    setActiveTab(tabId) {
      uiState.activeTab = tabId;
    },
    setGuidedStep(index) {
      const clamped = Math.max(0, Math.min(GUIDED_STEP_META.length - 1, Number(index) || 0));
      uiState.guidedStepIndex = clamped;
      uiState.guidedStepManual = true;
    },
    nextGuidedStep(evalRes) {
      const cur = this.getEffectiveGuidedStepIndex(evalRes);
      this.setGuidedStep(cur + 1);
    },
    prevGuidedStep(evalRes) {
      const cur = this.getEffectiveGuidedStepIndex(evalRes);
      this.setGuidedStep(cur - 1);
    },
    getEffectiveGuidedStepIndex(evalRes) {
      const ev = evalRes || lastEval || evaluate();
      if (uiState.guidedStepManual) {
        return Math.max(0, Math.min(GUIDED_STEP_META.length - 1, uiState.guidedStepIndex));
      }
      const firstIncomplete = ev.stages.findIndex((s) => !s.completed);
      return firstIncomplete >= 0 ? firstIncomplete : ev.stages.length - 1;
    },
    setApplyToRoom(v) {
      uiState.applyToRoom = Boolean(v);
    },
    setScaleMode(scaleMode) {
      if (!SCALE_MODES[scaleMode]) return evaluate();
      state.scaleMode = scaleMode;
      saveState();
      return rebuildMeshes();
    },
    setRfBand(rfBand) {
      if (rfBand !== '5ghz' && rfBand !== '24ghz') return evaluate();
      state.rfBand = rfBand;
      saveState();
      return rebuildMeshes();
    },
    loadPreset(kind) {
      state = buildReferenceStarterState(sceneData, kind);
      uiState.selectedNodeUid = null;
      uiState.selectedLinkId = null;
      uiState.pendingWireFromUid = null;
      uiState.lastPacketResult = null;
      uiState.guidedStepManual = false;
      uiState.guidedStepIndex = 0;
      clearGroup(packetGroup);
      clearGhostPreview();
      packetAnim = null;
      const firstCli = state.nodes.find((n) =>
        ['switch', 'core', 'firewall'].includes(HARDWARE_CATALOG[n.modelId]?.category)
      );
      uiState.cliNodeUid = firstCli ? firstCli.uid : null;
      uiState.cliOutput = firstCli
        ? runVirtualCli(state, sceneData, evaluateNetworkState(state, sceneData), firstCli.uid, 'show vlan brief')
        : '';
      uiState.lastNotice = {
        type: 'info',
        text:
          kind === 'guided-demo'
            ? 'Örnek kurumsal ağ yüklendi (Kabin 1 rack dizilimi, VoIP daisy-chain & DECT dahil).'
            : 'Boş bina moduna sıfırlandı.',
      };
      saveState();
      return rebuildMeshes();
    },
    injectFault(faultId) {
      state = applyFaultChallenge(state, sceneData, faultId);
      state.packetTestCount = 0;
      state.lastPacketTestOk = false;
      const f = FAULT_SCENARIOS.find((x) => x.id === faultId);
      uiState.lastPacketResult = null;
      clearGroup(packetGroup);
      packetAnim = null;
      uiState.lastNotice = f ? { type: 'error', text: `${f.title} — ${f.symptomTr}` } : null;
      const firstCli = state.nodes.find((n) =>
        ['switch', 'core', 'firewall'].includes(HARDWARE_CATALOG[n.modelId]?.category)
      );
      uiState.cliNodeUid = firstCli ? firstCli.uid : null;
      saveState();
      return rebuildMeshes();
    },
    getRackPlacement(modelId) {
      if (!isRackMountableModel(HARDWARE_CATALOG[modelId])) return null;
      const slot = getNextRackSlot();
      return { label: slot ? `Rack ${slot.rackIndex + 1} · U${slot.rackSlot + 1}` : 'Rack dolu', available: Boolean(slot) };
    },
    selectLink(linkId) {
      if (!state.links.some((link) => link.id === linkId)) return;
      uiState.selectedLinkId = linkId;
      uiState.selectedNodeUid = null;
      rebuildMeshes();
    },
    selectNode(uid) {
      uiState.selectedNodeUid = uid;
      uiState.selectedLinkId = null;
      const n = state.nodes.find((x) => x.uid === uid);
      if (n && ['switch', 'core', 'firewall'].includes(HARDWARE_CATALOG[n.modelId]?.category)) {
        uiState.cliNodeUid = uid;
      }
      return rebuildMeshes();
    },
    updateNodeConfig(uid, patch) {
      const node = state.nodes.find((n) => n.uid === uid);
      if (!node) return evaluate();
      if (patch.vlanId !== undefined) node.vlanId = Number(patch.vlanId);
      if (patch.modelId && HARDWARE_CATALOG[patch.modelId]) {
        node.modelId = patch.modelId;
        node.label = `${HARDWARE_CATALOG[patch.modelId].name}`;
      }
      if (patch.config) {
        node.config = { ...(node.config || {}), ...patch.config };
      }
      saveState();
      return rebuildMeshes();
    },
    updateLinkConfig(linkId, patch) {
      const link = state.links.find((l) => l.id === linkId);
      if (!link) return evaluate();
      if (patch.mode) {
        link.mode = patch.mode;
        link.allowedVlans = patch.mode === 'trunk' ? state.vlans.map((v) => v.id) : null;
        if (patch.mode === 'trunk') link.voiceVlan = null;
      }
      if (patch.vlanId !== undefined) link.vlanId = Number(patch.vlanId);
      if (patch.voiceVlan !== undefined) {
        link.voiceVlan = patch.voiceVlan === '' || patch.voiceVlan === null ? null : Number(patch.voiceVlan);
      }
      if (patch.lacpGroup !== undefined) link.lacpGroup = Number(patch.lacpGroup);
      if (patch.cableType) link.cableType = patch.cableType;
      saveState();
      return rebuildMeshes();
    },
    removeLink(linkId) {
      state.links = state.links.filter((l) => l.id !== linkId);
      if (uiState.selectedLinkId === linkId) uiState.selectedLinkId = null;
      saveState();
      return rebuildMeshes();
    },
    updateVlan(vlanId, patch) {
      const v = state.vlans.find((x) => x.id === Number(vlanId));
      if (!v) return evaluate();
      Object.assign(v, patch);
      saveState();
      return rebuildMeshes();
    },
    addVlan({ id, name, subnet }) {
      const numId = Number(id);
      if (!numId || state.vlans.some((v) => v.id === numId)) return evaluate();
      state.vlans.push({
        id: numId,
        name: name || `VLAN ${numId}`,
        subnet: subnet || `10.10.${numId}.0/28`,
        gateway: '',
        dhcp: true,
        color: '#234c49',
      });
      saveState();
      return rebuildMeshes();
    },
    updateAcl(ruleId, patch) {
      const r = state.acls.find((x) => x.id === ruleId);
      if (!r) return evaluate();
      Object.assign(r, patch);
      saveState();
      return rebuildMeshes();
    },
    addAclRule({ name, srcVlan, dstVlan, protocol, action }) {
      state.acls.unshift({
        id: nextId('acl'),
        name: name || 'Özel Kural',
        srcVlan: srcVlan === 'any' ? 'any' : Number(srcVlan),
        dstVlan: dstVlan === 'wan' || dstVlan === 'any' ? dstVlan : Number(dstVlan),
        protocol: protocol || 'any',
        action: action === 'deny' ? 'deny' : 'permit',
        enabled: true,
      });
      saveState();
      return rebuildMeshes();
    },
    removeAclRule(ruleId) {
      state.acls = state.acls.filter((x) => x.id !== ruleId);
      saveState();
      return rebuildMeshes();
    },
    runPacketTest({ srcUid, dstTarget, protocol }) {
      const evalRes = lastEval || evaluate();
      const sim = simulatePacket(state, sceneData, evalRes, { srcUid, dstTarget, protocol });
      state.packetTestCount = (Number(state.packetTestCount) || 0) + 1;
      state.lastPacketTestOk = Boolean(sim.ok ?? sim.success);
      uiState.lastPacketResult = sim;
      saveState();
      evaluate();
      startPacketAnimation(sim);
      return sim;
    },
    execCli(nodeUid, cmd) {
      const evalRes = lastEval || evaluate();
      uiState.cliNodeUid = nodeUid;
      uiState.cliOutput = runVirtualCli(state, sceneData, evalRes, nodeUid, cmd);
      return uiState.cliOutput;
    },
    exportJson() {
      return JSON.stringify(
        {
          exportedAt: new Date().toISOString(),
          studio: state,
          evaluation: lastEval || evaluate(),
        },
        null,
        2
      );
    },
    handleSceneClick,
    evaluatePlacementHover,
    updateGhostPreview,
    clearGhostPreview,
    batchAddRoomVoice,
    batchWireRoom,
    evaluate,
    rebuildMeshes,
    update,
  };
}

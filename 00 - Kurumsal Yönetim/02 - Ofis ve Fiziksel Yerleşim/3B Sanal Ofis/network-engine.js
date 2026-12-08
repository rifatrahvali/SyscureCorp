/**
 * SyscureCorp Tam Dinamik 3B Ag Muhendisligi Simulator Motoru (Network 101 -> CCNP).
 * Sifir DOM bagimliligi icerir; hem tarayici 3B goruntuleyicide hem Node testlerinde calisir.
 */

export const SCALE_MODES = {
  standard: {
    id: 'standard',
    label: 'Standart Ofis (44m x 20m)',
    shortLabel: '44m x 20m',
    metersPerUnit: 0.022,
  },
  campus: {
    id: 'campus',
    label: 'Genis Kampus (85m x 39m)',
    shortLabel: '85m x 39m',
    metersPerUnit: 0.0425,
  },
};

export const HARDWARE_CATALOG = {
  'ep-desktop': {
    id: 'ep-desktop',
    category: 'endpoint',
    name: 'Masaüstü PC (1GbE)',
    vendor: 'Kurumsal İş İstemcisi',
    tier: 'Temel Kablolu İstemci',
    ports: 1,
    uplinkPorts: 0,
    media: ['rj45'],
    poeBudgetW: 0,
    maxPoePerPortW: 0,
    poeDrawW: 0,
    poeRequired: false,
    wifi: false,
    layer: 1,
    summaryTr: 'Sabit ofis masaları için 1 Gbps kablolu Ethernet masaüstü bilgisayar.',
    whyTr: 'Finans, İK ve satın alma gibi sabit noktalarda kararlı kablolu erişim ve kolay fiziksel güvenlik sağlar.',
    peersTr: 'Dell OptiPlex / HP ProDesk / Lenovo ThinkCentre',
  },
  'ep-cad': {
    id: 'ep-cad',
    category: 'endpoint',
    name: 'CAD/BIM İş İstasyonu (10GbE)',
    vendor: 'Teknik İş İstasyonu',
    tier: 'Yüksek Bant Genişliği',
    ports: 1,
    uplinkPorts: 0,
    media: ['rj45'],
    poeBudgetW: 0,
    maxPoePerPortW: 0,
    poeDrawW: 0,
    poeRequired: false,
    wifi: false,
    minRecommendedCable: 'cat6a',
    layer: 1,
    summaryTr: 'Büyük çizim ve BIM modelleri için 10GbE destekli yüksek performanslı iş istasyonu.',
    whyTr: 'Mimarlık, mühendislik ve proje ekiplerinde büyük SMB dosya aktarımları için Cat6A (10G) kablo ile kullanılmalıdır.',
    peersTr: 'Dell Precision / HP Z-Series / Lenovo ThinkStation',
  },
  'ep-laptop': {
    id: 'ep-laptop',
    category: 'endpoint',
    name: 'Kurumsal Laptop (Wi-Fi 6E)',
    vendor: 'Mobil İş İstemcisi',
    tier: 'Kablosuz / Hibrit İstemci',
    ports: 1,
    uplinkPorts: 0,
    media: ['rj45'],
    poeBudgetW: 0,
    maxPoePerPortW: 0,
    poeDrawW: 0,
    poeRequired: false,
    wifi: true,
    layer: 1,
    summaryTr: 'Toplantı ve saha arasında taşınabilen Wi-Fi 6E + RJ45 destekli kurumsal dizüstü.',
    whyTr: 'Yöneticiler, satış ekibi ve toplantı odaları için hareket özgürlüğü sunar; güçlü Wi-Fi kapsama gerektirir.',
    peersTr: 'Lenovo ThinkPad / Dell Latitude / Apple MacBook Pro',
  },
  'ep-voip': {
    id: 'ep-voip',
    category: 'endpoint',
    name: 'Cisco IP Phone 8841',
    vendor: 'Cisco',
    tier: 'IEEE 802.3af PoE Ses',
    ports: 2,
    uplinkPorts: 0,
    media: ['rj45'],
    poeBudgetW: 0,
    maxPoePerPortW: 0,
    poeDrawW: 15.4,
    poeRequired: true,
    poeStandard: '802.3af',
    wifi: false,
    layer: 2,
    summaryTr: 'Enerji ve sesi tek Ethernet kablosundan (15.4W 802.3af PoE) alan masa telefonu.',
    whyTr: 'Çağrı merkezi ve görüşme noktalarında ayrı adaptör gerektirmez; Switch PoE bütçesi yoksa çalışmaz!',
    peersTr: 'Yealink T54W / Poly CCX 400 / Grandstream GRP2615',
  },
  'ep-dect': {
    id: 'ep-dect',
    category: 'endpoint',
    name: 'Kablosuz DECT IP El Terminali',
    vendor: 'Cisco / Yealink / Gigaset',
    tier: '1.9 GHz Kablosuz DECT Ses',
    ports: 0,
    uplinkPorts: 0,
    media: [],
    dectClient: true,
    poeBudgetW: 0,
    maxPoePerPortW: 0,
    poeDrawW: 0,
    poeRequired: false,
    wifi: false,
    layer: 2,
    summaryTr: '1.9 GHz DECT radyo üzerinden DECT Baz İstasyonuna kablosuz bağlanan kurumsal el telefonu (şarj standlı, kablo gerektirmez).',
    whyTr: 'İdari işler, depo, şantiye/teknik ekip ve ofis içinde dolaşan personel için Wi-Fi kopması olmadan kesintisiz ses (VoIP VLAN 50) sağlar.',
    peersTr: 'Cisco IP DECT 6825 · Yealink W73H · Gigaset S700H PRO',
  },
  'ep-mfp': {
    id: 'ep-mfp',
    category: 'endpoint',
    name: 'Kurumsal Ağ Yazıcısı (MFP)',
    vendor: 'Ortak Çevre Birimi',
    tier: 'Paylaşımlı Tarayıcı / Yazıcı',
    ports: 1,
    uplinkPorts: 0,
    media: ['rj45'],
    poeBudgetW: 0,
    maxPoePerPortW: 0,
    poeDrawW: 0,
    poeRequired: false,
    wifi: false,
    layer: 1,
    summaryTr: 'Koridor veya ortak alana konulan çok fonksiyonlu ağ yazıcısı.',
    whyTr: 'Tüm ofisin tek noktadan yazdırma/tarama yapmasını sağlar; kablolu statik veya rezerve IP tercih edilir.',
    peersTr: 'Xerox VersaLink / HP LaserJet Enterprise / Canon imageRUNNER',
  },
  'pas-patch24': {
    id: 'pas-patch24',
    category: 'passive',
    name: 'Patch Panel 24-Port',
    vendor: 'ANSI/TIA-568 Yapısal',
    tier: 'Pasif Sonlandırma (1U)',
    ports: 24,
    uplinkPorts: 0,
    media: ['rj45'],
    poeBudgetW: 0,
    maxPoePerPortW: 0,
    poeDrawW: 0,
    poeRequired: false,
    passive: true,
    layer: 1,
    summaryTr: 'Duvar prizlerinden gelen 24 adet sabit yapısal bakır hattı kabin içinde sonlandırır.',
    whyTr: 'Kabloları doğrudan Switch portuna sokmak yerine düzenli etiketleme ve TIA-568 uyumu sağlar.',
    peersTr: 'Panduit 24P Cat6A / CommScope / Schneider Actassi',
  },
  'pas-patch48': {
    id: 'pas-patch48',
    category: 'passive',
    name: 'Patch Panel 48-Port',
    vendor: 'ANSI/TIA-568 Yapısal',
    tier: 'Ana Dağıtım MDF (2U)',
    ports: 48,
    uplinkPorts: 0,
    media: ['rj45'],
    poeBudgetW: 0,
    maxPoePerPortW: 0,
    poeDrawW: 0,
    poeRequired: false,
    passive: true,
    layer: 1,
    summaryTr: '44 kişilik ofisin tüm kablolu prizlerini Sistem Odası içinde karşılayan 48 portlu panel.',
    whyTr: 'MDF (Ana Dağıtım Çerçevesi) omurgasının düzenli kalmasını ve hat arızalarının hızla test edilmesini sağlar.',
    peersTr: 'Panduit 48P / Belden / Legrand LCS3',
  },
  'pas-idf': {
    id: 'pas-idf',
    category: 'passive',
    name: 'Tali Kabin / IDF (12U)',
    vendor: 'ANSI/TIA-568 Ara Dağıtım',
    tier: 'Kat / Kanat Ara Dağıtım',
    ports: 48,
    uplinkPorts: 4,
    media: ['rj45', 'sfp+'],
    poeBudgetW: 0,
    maxPoePerPortW: 0,
    poeDrawW: 0,
    poeRequired: false,
    passive: true,
    isIdf: true,
    layer: 1,
    summaryTr: '90m bakır sınırını aşan uzak odalar için kanat/koridor ara dağıtım kabini.',
    whyTr: 'Geniş Kampüs ölçeğinde batı kanadındaki bakır hatları kısaltır ve OM4 Fiber ile Sistem Odası MDF kabinine taşır.',
    peersTr: 'APC NetShelter Wall-Mount / Rittal / Estap 12U',
  },
  'sw-c1200-24t': {
    id: 'sw-c1200-24t',
    category: 'switch',
    name: 'Cisco Catalyst 1200-24T-4G (PoE Yok!)',
    vendor: 'Cisco',
    tier: 'Giriş L2 (Non-PoE Tuzak Modeli)',
    ports: 24,
    uplinkPorts: 4,
    media: ['rj45', 'sfp'],
    poeBudgetW: 0,
    maxPoePerPortW: 0,
    poeDrawW: 0,
    poeRequired: false,
    layer: 2,
    summaryTr: '24 portlu PoE desteksiz giriş seviyesi L2 anahtar.',
    whyTr: 'Bilgisayara ve yazıcıya veri taşır fakat PoE bütçesi 0W olduğu için Wi-Fi AP ve VoIP telefonları BESLEYEMEZ.',
    peersTr: 'Aruba Instant On 1930 Non-PoE / Ubiquiti USW-24 / TP-Link SG2428',
  },
  'sw-c9200l-24p': {
    id: 'sw-c9200l-24p',
    category: 'switch',
    name: 'Cisco Catalyst 9200L-24P-4X (370W PoE+)',
    vendor: 'Cisco',
    tier: 'Kurumsal Access L2 PoE+',
    ports: 24,
    uplinkPorts: 4,
    media: ['rj45', 'sfp+'],
    poeBudgetW: 370,
    maxPoePerPortW: 30,
    poeDrawW: 0,
    poeRequired: false,
    layer: 2,
    summaryTr: '24 adet 1G PoE+ (port başı 30W, toplam 370W) erişim portu ve 4x 10G SFP+ uplink.',
    whyTr: 'Küçük/orta katlar veya Tali Kabin (IDF) içinde VoIP ve standart Wi-Fi 6 AP beslemesi için idealdir.',
    peersTr: 'Aruba CX 6200F-24G-PoE+ / Meraki MS130-24P / FortiSwitch 124F-FPOE',
  },
  'sw-c9200l-48p': {
    id: 'sw-c9200l-48p',
    category: 'switch',
    name: 'Cisco Catalyst 9200L-48P-4X (740W PoE+)',
    vendor: 'Cisco',
    tier: 'Kurumsal Access L2 PoE+',
    ports: 48,
    uplinkPorts: 4,
    media: ['rj45', 'sfp+'],
    poeBudgetW: 740,
    maxPoePerPortW: 30,
    poeDrawW: 0,
    poeRequired: false,
    layer: 2,
    summaryTr: '48 adet 1G PoE+ (port başı 30W, toplam 740W) erişim portu ve 4x 10G SFP+ uplink.',
    whyTr: '44 kişilik SyscureCorp ofisinin tüm kablolu prizlerini ve AP/VoIP yükünü tek anahtarda karşılayabilen standart kenar switch.',
    peersTr: 'Aruba CX 6200F-48G-PoE+ / Meraki MS225-48LP / FortiSwitch 248E-POE',
  },
  'sw-c9300-48u': {
    id: 'sw-c9300-48u',
    category: 'switch',
    name: 'Cisco Catalyst 9300-48UN (1100W UPOE 60W)',
    vendor: 'Cisco',
    tier: 'Yüksek Güç Multigig & L3',
    ports: 48,
    uplinkPorts: 4,
    media: ['rj45', 'sfp+'],
    poeBudgetW: 1100,
    maxPoePerPortW: 60,
    poeDrawW: 0,
    poeRequired: false,
    layer: 3,
    summaryTr: '48 port 5G Multigigabit, port başı 60W UPOE (802.3bt), 1100W bütçe ve L3 yönlendirme.',
    whyTr: '60W isteyen Wi-Fi 6E AP (Catalyst 9166I) cihazlarını tam güçte çalıştırır ve CAD/BIM trafiğini dar boğazsız taşır.',
    peersTr: 'Aruba CX 6300M-48SR5 / Meraki MS355-48X / FortiSwitch 448E-FPOE',
  },
  'core-c9500-16x': {
    id: 'core-c9500-16x',
    category: 'core',
    name: 'Cisco Catalyst 9500-16X (Collapsed Core L3)',
    vendor: 'Cisco',
    tier: 'Çekirdek L3 SVI / 10G-25G Fiber',
    ports: 16,
    uplinkPorts: 4,
    media: ['sfp+', 'rj45'],
    poeBudgetW: 0,
    maxPoePerPortW: 0,
    poeDrawW: 0,
    poeRequired: false,
    layer: 3,
    summaryTr: '16x 10G SFP+ fiber portlu Cisco CVD Two-Tier Collapsed Core L3 çekirdek anahtarı.',
    whyTr: 'Tüm VLAN SVI ağ geçitlerini (Inter-VLAN routing), LACP omurgasını ve Firewall çıkışını tek çekirdekte toplar.',
    peersTr: 'Aruba CX 8325 / FortiSwitch 1024E / Ubiquiti Pro Aggregation',
  },
  'ap-c9120': {
    id: 'ap-c9120',
    category: 'ap',
    name: 'Cisco Catalyst 9120AXI (Wi-Fi 6 · 30W PoE+)',
    vendor: 'Cisco',
    tier: 'Kurumsal Wi-Fi 6 (802.11ax)',
    ports: 1,
    uplinkPorts: 0,
    media: ['rj45'],
    poeBudgetW: 0,
    maxPoePerPortW: 0,
    poeDrawW: 30,
    poeRequired: true,
    poeStandard: '802.3at',
    txDbm: 20,
    layer: 2,
    summaryTr: '30W 802.3at PoE+ ile tam performans çalışan kurumsal iç mekan Wi-Fi 6 erişim noktası.',
    whyTr: '9200L PoE+ switch portlarıyla tam uyumludur; ofis yoğunluğu ve toplantı odaları için dengeli kapsama verir.',
    peersTr: 'Aruba AP-515 / Meraki MR46 / UniFi U6-Pro',
  },
  'ap-c9166': {
    id: 'ap-c9166',
    category: 'ap',
    name: 'Cisco Catalyst 9166I (Wi-Fi 6E · 60W UPOE)',
    vendor: 'Cisco',
    tier: 'Yüksek Yoğunluk Wi-Fi 6E (6 GHz)',
    ports: 1,
    uplinkPorts: 0,
    media: ['rj45'],
    poeBudgetW: 0,
    maxPoePerPortW: 0,
    poeDrawW: 60,
    minDegradedPoeW: 30,
    poeRequired: true,
    poeStandard: '802.3bt',
    txDbm: 22,
    layer: 2,
    summaryTr: 'Tam güç için 60W 802.3bt UPOE isteyen üç bantlı (2.4/5/6 GHz) Wi-Fi 6E AP.',
    whyTr: '30W PoE+ porta takılırsa düşük güç modunda (kısıtlı RF menzili) çalışır; tam güç için C9300 UPOE gerekir.',
    peersTr: 'Aruba AP-635 / Meraki MR57 / UniFi U6-Enterprise',
  },
  'ap-dect-base': {
    id: 'ap-dect-base',
    category: 'ap',
    isDectBase: true,
    name: 'IP DECT Baz İstasyonu (PoE)',
    vendor: 'Cisco / Yealink / Gigaset',
    tier: '1.9 GHz DECT Baz · 7W PoE',
    ports: 1,
    uplinkPorts: 0,
    media: ['rj45'],
    poeBudgetW: 0,
    maxPoePerPortW: 0,
    poeDrawW: 7,
    poeRequired: true,
    poeStandard: '802.3af',
    dectRangeM: 45,
    layer: 2,
    summaryTr: 'Cat6 PoE (7W 802.3af) ile switch portuna (Voice VLAN 50) bağlanır; 45m yarıçapındaki tüm kablosuz DECT ahizeleri SIP/VoIP ağına taşır.',
    whyTr: '1.9 GHz DECT sinyali duvarları Wi-Fi’dan daha iyi aşar; tek baz istasyonuyla depo, mutfak ve koridor dahil ses kapsaması verir.',
    peersTr: 'Cisco IP DECT 210 · Yealink W70B · Gigaset N670 IP PRO',
  },
  'fw-secure-3105': {
    id: 'fw-secure-3105',
    category: 'firewall',
    name: 'Cisco Secure Firewall 3105 (NGFW)',
    vendor: 'Cisco',
    tier: 'Sınır Güvenliği L4-L7 & NAT',
    ports: 8,
    uplinkPorts: 2,
    media: ['rj45', 'sfp+'],
    poeBudgetW: 0,
    maxPoePerPortW: 0,
    poeDrawW: 0,
    poeRequired: false,
    layer: 4,
    summaryTr: 'VLAN güvenlik kuralları (ACL), derin paket denetimi ve internet NAT çıkışını yöneten yeni nesil güvenlik duvarı.',
    whyTr: 'Misafir Wi-Fi ile Finans/İK ağlarını ayırır, DNS/HTTPS izin kurallarını uygular ve iç ağı ISP hattına bağlar.',
    peersTr: 'Fortinet FortiGate 100F / Palo Alto PA-440 / Check Point 1590',
  },
  'wan-isp-ont': {
    id: 'wan-isp-ont',
    category: 'wan',
    name: 'ISP Metro Fiber Router / ONT (WAN)',
    vendor: 'Servis Sağlayıcı',
    tier: 'Dış İnternet Çıkışı',
    ports: 2,
    uplinkPorts: 0,
    media: ['rj45', 'sfp+'],
    poeBudgetW: 0,
    maxPoePerPortW: 0,
    poeDrawW: 0,
    poeRequired: false,
    layer: 3,
    summaryTr: 'Şirketin dış internet ve Metro Ethernet bağlantısını Firewall WAN arayüzüne teslim eden uç cihaz.',
    whyTr: 'Firewall olmadan doğrudan Switch üzerine bağlanmamalıdır; dış internet erişimi (8.8.8.8) testleri buradan çıkar.',
    peersTr: 'Türk Telekom Metro Ethernet ONT / Turkcell Superonline / Cisco ISR',
  },
};

export const DEFAULT_VLANS = [
  { id: 10, name: 'BT ve Yönetim', subnet: '10.10.10.0/28', gateway: '10.10.10.1', dhcp: true, color: '#34677a' },
  { id: 20, name: 'Teknik CAD-BIM', subnet: '10.10.20.0/27', gateway: '10.10.20.1', dhcp: true, color: '#21655e' },
  { id: 30, name: 'Finans ve İK', subnet: '10.10.30.0/28', gateway: '10.10.30.1', dhcp: true, color: '#77643c' },
  { id: 40, name: 'Ticari ve Genel Ofis', subnet: '10.10.40.0/27', gateway: '10.10.40.1', dhcp: true, color: '#45627c' },
  { id: 50, name: 'VoIP Ses', subnet: '10.10.50.0/28', gateway: '10.10.50.1', dhcp: true, color: '#d97706' },
  { id: 99, name: 'Misafir Wi-Fi', subnet: '10.10.99.0/26', gateway: '10.10.99.1', dhcp: true, color: '#6d4aff' },
  { id: 100, name: 'Sistem Odası Sunucular', subnet: '10.10.100.0/28', gateway: '10.10.100.1', dhcp: true, color: '#a45539' },
];

export const DEFAULT_ACLS = [
  { id: 'acl-10', name: 'Misafir -> Kurumsal Ic Ag Engeli', srcVlan: 99, dstVlan: 30, protocol: 'any', action: 'deny', enabled: true },
  { id: 'acl-20', name: 'Misafir -> Sunucular Engeli', srcVlan: 99, dstVlan: 100, protocol: 'any', action: 'deny', enabled: true },
  { id: 'acl-30', name: 'Ic DNS Sorgu Izni (UDP 53)', srcVlan: 'any', dstVlan: 100, protocol: 'udp/53', action: 'permit', enabled: true },
  { id: 'acl-40', name: 'Kurumsal -> Sunucular HTTPS/SMB', srcVlan: 'any', dstVlan: 100, protocol: 'any', action: 'permit', enabled: true },
  { id: 'acl-50', name: 'Tum VLAN -> Internet (WAN) Cikis', srcVlan: 'any', dstVlan: 'wan', protocol: 'any', action: 'permit', enabled: true },
];

export const DYNAMIC_STAGES = [
  { id: 1, code: 'L1', title: 'Uç Cihazlar & Rol Seçimi', hintTr: 'Mimarlık/Mühendislik için CAD, Finans için Desktop, Satış için Laptop, Çağrı Merkezi için VoIP ve koridora MFP yerleştirin.' },
  { id: 2, code: 'L1', title: 'Yapısal Kablolama & ANSI/TIA-568', hintTr: 'Sistem odasına Patch Panel koyup kablolu cihazları Cat6/Cat6A ile bağlayın; 90m aşılırsa Tali Kabin (IDF) + OM4 Fiber kullanın.' },
  { id: 3, code: 'L1/L2', title: 'Wi-Fi 6/6E Kapsama & PoE Güç Bütçesi', hintTr: 'PoE+ destekli Switch ile Wi-Fi AP ve VoIP cihazlarını besleyin; kritik çalışma ve toplantı alanlarında >= %85 kapsama sağlayın.' },
  { id: 4, code: 'L2', title: 'Switch Topolojisi, RSTP & LACP', hintTr: 'Access Switch(ler)i L3 Core Switch veya Firewall omurgasına bağlayın; yedek hatlarda STP aktif kalsın veya LACP ile birleştirin.' },
  { id: 5, code: 'L2', title: 'VLAN Bölümlendirme & 802.1Q Trunk', hintTr: 'Switchler arası uplinkleri 802.1Q Trunk yapın; birimleri doğru Access VLAN (10/20/30/40/50/99) portlarına atayın.' },
  { id: 6, code: 'L3', title: 'VLSM Alt Ağlar, SVI & DHCP', hintTr: 'Çakışmayan CIDR alt ağlarında L3 SVI yönlendirmesi ve DHCP açık olsun; hiçbir cihaz 169.254.x.x (APIPA) almasın.' },
  { id: 7, code: 'L4/L7', title: 'Firewall ACL Kuralları & WAN NAT', hintTr: 'L3 Core -> Secure Firewall 3105 -> ISP WAN bağlantısını kurun ve Misafir -> Finans/Sunucu engellemesini doğrulayın.' },
  { id: 8, code: 'CLI', title: 'Uçtan Uca Doğrulama & Cisco CLI', hintTr: 'En az bir dahili + WAN paket testini başarıyla geçirin ve Cisco IOS-XE show komutlarıyla topolojiyi denetleyin.' },
];

export const FAULT_SCENARIOS = [
  {
    id: 'poe-overload',
    title: 'Arıza 1: IP Telefonlar ve Wi-Fi AP Enerji Almıyor',
    difficulty: 'Başlangıç (L1/L2 PoE)',
    symptomTr: 'Çağrı merkezi VoIP telefonları ve tavandaki Wi-Fi erişim noktaları açılmıyor. Bilgisayarlar ise çalışıyor.',
    hintTr: 'Erişim anahtarının PoE desteğini (Catalyst 1200-24T PoE=0W!) veya PoE Watt bütçesini kontrol edin; gerekirse 9200L PoE+ / 9300 UPOE kullanın.',
    targetLayer: 3,
    checkFixed: (evalRes) =>
      evalRes.alerts.every((a) => a.code !== 'ERR_NO_POE' && a.code !== 'ERR_POE_BUDGET_EXCEEDED' && a.code !== 'ERR_POE_STANDARD') &&
      evalRes.metrics.unpoweredCount === 0,
  },
  {
    id: 'missing-trunk',
    title: 'Arıza 2: Farklı Odalar DHCP Alamıyor (APIPA 169.254.x.x)',
    difficulty: 'Orta (L2 802.1Q Trunk)',
    symptomTr: 'Access Switch ile Core Switch arasındaki kablo yeşil görünüyor ama VLAN 20/30/40 istemcileri 169.254.x.x adresi alıyor.',
    hintTr: 'Access <-> Core arasındaki uplink bağlantısını seçip modunu "Access" yerine "802.1Q Trunk" yapın.',
    targetLayer: 5,
    checkFixed: (evalRes) =>
      evalRes.alerts.every((a) => a.code !== 'ERR_MISSING_TRUNK') &&
      evalRes.metrics.apipaCount === 0,
  },
  {
    id: 'subnet-exhausted',
    title: 'Arıza 3: Finans Odasında 2. Bilgisayar IP Alamıyor',
    difficulty: 'Orta (L3 VLSM Alt Ağ)',
    symptomTr: 'Finans ve Muhasebe odasındaki ilk masaüstü IP aldı ancak aynı odadaki diğer masalar 169.254.x.x APIPA hatasına düştü.',
    hintTr: 'VLAN 30 (Finans ve İK) alt ağ maskesini (/30 yalnız 1 istemci taşır!) en az /28 veya /27 olacak şekilde genişletin.',
    targetLayer: 6,
    checkFixed: (evalRes) =>
      evalRes.alerts.every((a) => a.code !== 'ERR_SUBNET_EXHAUSTED') &&
      evalRes.metrics.apipaCount === 0,
  },
  {
    id: 'acl-blocks-dns',
    title: 'Arıza 4: Ping Çalışıyor Ama Web / İsim Çözümleme Açılmıyor',
    difficulty: 'İleri (L4/L7 Firewall ACL)',
    symptomTr: 'Kullanıcılar IP adresine Ping atabiliyor ancak alan adları çözülmüyor (UDP 53 DNS trafiği kesiliyor).',
    hintTr: 'Ayarlar sekmesindeki Firewall ACL kurallarında UDP/53 DNS trafiğini engelleyen DENY kuralını kaldırın veya PERMIT yapın.',
    targetLayer: 7,
    checkFixed: (evalRes, state) => {
      const dnsBlocked = (state.acls || []).some(
        (r) => r.enabled && r.action === 'deny' && (r.protocol === 'udp/53' || (r.dstVlan === 100 && r.protocol === 'any' && r.srcVlan === 'any'))
      );
      return !dnsBlocked;
    },
  },
  {
    id: 'stp-loop-or-cut',
    title: 'Arıza 5: Yedek Kablo Çekildikten Sonra Ağ Kilitlendi (Broadcast Fırtınası)',
    difficulty: 'Uzman (L2 RSTP / LACP)',
    symptomTr: 'Access ile Core arasına ikinci bir kablo bağlandı ve tüm trafik aşırı yükle kilitlendi.',
    hintTr: 'Yedek L2 bağlantısında RSTP (802.1w) protokolünü açın veya iki portu LACP EtherChannel olarak birleştirin.',
    targetLayer: 4,
    checkFixed: (evalRes) => evalRes.alerts.every((a) => a.code !== 'ERR_L2_LOOP_STORM'),
  },
];

// ---- Geometry & Corridor Routing ----

function findRoomAtSvgPoint(rooms, x, y) {
  for (const r of rooms) {
    if (x >= r.rect.x && x <= r.rect.x + r.rect.w && y >= r.rect.y && y <= r.rect.y + r.rect.h) {
      return r;
    }
  }
  return null;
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

export function computeCorridorRoute(sceneData, start, end) {
  const rooms = sceneData.rooms;
  const { northCorridorY, crossX, southCorridorY } = getCorridorCenters(sceneData);

  const startRoom = start.roomId
    ? rooms.find((r) => r.id === start.roomId)
    : findRoomAtSvgPoint(rooms, start.x, start.y);
  const endRoom = end.roomId
    ? rooms.find((r) => r.id === end.roomId)
    : findRoomAtSvgPoint(rooms, end.x, end.y);

  const pts = [{ x: start.x, y: start.y }];

  if (startRoom && endRoom && startRoom.id === endRoom.id) {
    pts.push({ x: end.x, y: start.y });
    pts.push({ x: end.x, y: end.y });
  } else {
    let startBand = 'north';
    if (startRoom && startRoom.doors && startRoom.doors.length > 0) {
      const d = startRoom.doors[0];
      const dx = (d.x1 + d.x2) / 2;
      const dy = (d.y1 + d.y2) / 2;
      const isNorth = Math.abs(dy - 252) < 2 || Math.abs(dy - 314) < 2;
      startBand = isNorth ? 'north' : 'south';
      const corridorY = isNorth ? northCorridorY : southCorridorY;
      pts.push({ x: dx, y: start.y });
      pts.push({ x: dx, y: dy });
      pts.push({ x: dx, y: corridorY });
    } else {
      const nearSouth = Math.abs(start.y - southCorridorY) < Math.abs(start.y - northCorridorY);
      startBand = nearSouth ? 'south' : 'north';
      const corridorY = nearSouth ? southCorridorY : northCorridorY;
      pts.push({ x: start.x, y: corridorY });
    }

    let endBand = 'north';
    let endPre = { x: end.x, y: northCorridorY };
    const endDoorPts = [];

    if (endRoom && endRoom.doors && endRoom.doors.length > 0) {
      const d = endRoom.doors[0];
      const dx = (d.x1 + d.x2) / 2;
      const dy = (d.y1 + d.y2) / 2;
      const isNorth = Math.abs(dy - 252) < 2 || Math.abs(dy - 314) < 2;
      endBand = isNorth ? 'north' : 'south';
      const corridorY = isNorth ? northCorridorY : southCorridorY;
      endPre = { x: dx, y: corridorY };
      endDoorPts.push({ x: dx, y: dy });
      endDoorPts.push({ x: dx, y: end.y });
      endDoorPts.push({ x: end.x, y: end.y });
    } else {
      const nearSouth = Math.abs(end.y - southCorridorY) < Math.abs(end.y - northCorridorY);
      endBand = nearSouth ? 'south' : 'north';
      const corridorY = nearSouth ? southCorridorY : northCorridorY;
      endPre = { x: end.x, y: corridorY };
      endDoorPts.push({ x: end.x, y: end.y });
    }

    if (startBand !== endBand) {
      const startCorridorY = startBand === 'north' ? northCorridorY : southCorridorY;
      const endCorridorY = endBand === 'north' ? northCorridorY : southCorridorY;
      pts.push({ x: crossX, y: startCorridorY });
      pts.push({ x: crossX, y: endCorridorY });
    }

    pts.push(endPre);
    for (const p of endDoorPts) pts.push(p);
  }

  const clean = [];
  for (const p of pts) {
    const prev = clean[clean.length - 1];
    if (!prev || Math.abs(prev.x - p.x) > 0.1 || Math.abs(prev.y - p.y) > 0.1) {
      clean.push(p);
    }
  }

  let svgLength = 0;
  for (let i = 0; i < clean.length - 1; i++) {
    svgLength += Math.hypot(clean[i + 1].x - clean[i].x, clean[i + 1].y - clean[i].y);
  }

  return { svgPoints: clean, svgLength };
}

function segmentsIntersect(ax, ay, bx, by, cx, cy, dx, dy) {
  const ccw = (p1x, p1y, p2x, p2y, p3x, p3y) =>
    (p3y - p1y) * (p2x - p1x) > (p2y - p1y) * (p3x - p1x);
  return (
    ccw(ax, ay, cx, cy, dx, dy) !== ccw(bx, by, cx, cy, dx, dy) &&
    ccw(ax, ay, bx, by, cx, cy) !== ccw(ax, ay, bx, by, dx, dy)
  );
}

// ---- IPv4 CIDR / VLSM Utilities ----

export function intToIp(num) {
  return [
    (num >>> 24) & 255,
    (num >>> 16) & 255,
    (num >>> 8) & 255,
    num & 255,
  ].join('.');
}

export function parseCidr(cidrStr) {
  if (typeof cidrStr !== 'string') return null;
  const m = cidrStr.trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/);
  if (!m) return null;
  const octets = [Number(m[1]), Number(m[2]), Number(m[3]), Number(m[4])];
  const prefix = Number(m[5]);
  if (octets.some((o) => o < 0 || o > 255) || prefix < 8 || prefix > 30) {
    return null;
  }
  const ipInt =
    (((octets[0] << 24) | (octets[1] << 16) | (octets[2] << 8) | octets[3]) >>> 0);
  const maskInt = prefix === 0 ? 0 : ((0xffffffff << (32 - prefix)) >>> 0);
  const networkInt = (ipInt & maskInt) >>> 0;
  const broadcastInt = (networkInt | (~maskInt >>> 0)) >>> 0;
  const totalAddrs = 2 ** (32 - prefix);
  const usableHosts = Math.max(0, totalAddrs - 2);
  return {
    cidr: `${intToIp(networkInt)}/${prefix}`,
    prefix,
    maskInt,
    maskStr: intToIp(maskInt),
    networkInt,
    broadcastInt,
    networkStr: intToIp(networkInt),
    broadcastStr: intToIp(broadcastInt),
    gatewayInt: (networkInt + 1) >>> 0,
    gatewayStr: intToIp((networkInt + 1) >>> 0),
    usableHosts,
    maxClientHosts: Math.max(0, usableHosts - 1), // .1 reserved for SVI gateway
  };
}

// ---- Room Engineering Advisor ----

export function getRoomEngineeringProfile(room, desksInRoom = []) {
  const headcount = desksInRoom.length;
  const privacyLabel =
    room.privacy === 'closed'
      ? 'Kapalı / Yüksek Mahremiyet'
      : room.privacy === 'restricted'
        ? 'Kısıtlı Teknik Hacim'
        : room.privacy === 'semi-open'
          ? 'Yarı Açık (Cam Bölmeli)'
          : 'Açık Çalışma Alanı';

  if (room.id === 'room-06') {
    return {
      roomId: room.id,
      headcount: 0,
      privacyLabel,
      workStyleTr: 'Sürekli personel masası bulunmayan, tüm yapısal kabloların ve sunucu/ağ çekirdeğinin toplandığı teknik oda.',
      recommendedEndpoint: null,
      alternativesTr: 'Bu odaya uç istemci konulmaz; Patch Panel 48P, L2/L3 Switch ve Firewall burada barındırılır.',
      wifiNeedTr: 'Penceresiz kapalı oda; AP yerleştirmek yerine kabin içindeki kablolu omurgaya odaklanılır.',
      securityNoteTr: 'Fiziksel erişimi kısıtlıdır; tüm VLAN ağlarının çekirdek yönlendirme ve Firewall denetim noktasıdır.',
      suggestedVlanId: 100,
    };
  }
  if (['room-01', 'room-02', 'room-03'].includes(room.id)) {
    return {
      roomId: room.id,
      headcount,
      privacyLabel,
      workStyleTr: 'Büyük boyutlu AutoCAD, Revit/BIM ve şantiye çizim dosyaları üzerinde eşzamanlı çalışma.',
      recommendedEndpoint: 'ep-cad',
      alternativesTr: 'Proje ve Şantiye odasında saha kontrolü için hibrit Laptop (Wi-Fi) eklenebilir ancak ana istasyonlar kablolu olmalıdır.',
      wifiNeedTr: 'Tamamlayıcı Wi-Fi kapsama yararlıdır; ancak 10G/1G kablolu Cat6A hat zorunludur.',
      securityNoteTr: 'Büyük dosya trafiğinin diğer ofis birimlerini yavaşlatmaması için ayrı VLAN 20 (Teknik CAD-BIM) önerilir.',
      suggestedVlanId: 20,
    };
  }
  if (room.id === 'room-05' || room.id === 'room-15') {
    return {
      roomId: room.id,
      headcount,
      privacyLabel,
      workStyleTr: 'Ağ, sistem, güvenlik ve yazılım yönetimi yapan BT ekibi çalışma alanı.',
      recommendedEndpoint: 'ep-desktop',
      alternativesTr: 'Yönetim ve test esnekliği için Laptop veya çift ekranlı Desktop PC tercih edilebilir.',
      wifiNeedTr: 'Test ve mobil yönetim için Wi-Fi kapsaması önerilir; çekirdek yönetim kablolu yapılmalıdır.',
      securityNoteTr: 'Switch/Firewall yönetim arayüzlerine yalnızca VLAN 10 (BT ve Yönetim) erişebilmelidir.',
      suggestedVlanId: 10,
    };
  }
  if (['room-08', 'room-09', 'room-12', 'room-13'].includes(room.id)) {
    return {
      roomId: room.id,
      headcount,
      privacyLabel,
      workStyleTr: 'Bordro, özlük, fatura ve gizli mali kayıtlar üzerinde sabit çalışma.',
      recommendedEndpoint: 'ep-desktop',
      alternativesTr: 'Güvenlik ve veri sızıntısını azaltmak için taşınabilir Laptop yerine sabit kablolu Desktop PC önerilir.',
      wifiNeedTr: 'Kapalı duvarlar Wi-Fi sinyalini ~10 dB zayıflatır; kablolu bağlantı hem hızlı hem daha güvenlidir.',
      securityNoteTr: 'VLAN 30 (Finans ve İK) içinde izole edilmeli ve Misafir Wi-Fi (VLAN 99) erişimi Firewall ile engellenmelidir.',
      suggestedVlanId: 30,
    };
  }
  if (room.id === 'room-20') {
    return {
      roomId: room.id,
      headcount,
      privacyLabel,
      workStyleTr: 'Yoğun müşteri telefon trafiği ve sesli görüşme odası (Kapalı Çağrı Odası).',
      recommendedEndpoint: 'ep-voip',
      alternativesTr: 'Bilgisayar + Cisco IP Phone 8841 (PoE) birlikte kullanılabilir; ses kalitesi için ayrı VLAN gerekir.',
      wifiNeedTr: 'Ses trafiği gecikmeye duyarlıdır; kablolu PoE + VLAN 50 (VoIP Ses) tercih edilir.',
      securityNoteTr: 'VoIP telefonlar 15.4W 802.3af PoE ister; Switch PoE bütçesi yeterli değilse telefon açılmaz.',
      suggestedVlanId: 50,
    };
  }
  if (['room-04', 'room-07', 'room-10', 'room-16', 'room-17', 'room-18'].includes(room.id)) {
    return {
      roomId: room.id,
      headcount,
      privacyLabel,
      workStyleTr: 'Yönetim, müşteri sunumu ve saha/ofis arası hareketli ticari çalışma.',
      recommendedEndpoint: 'ep-laptop',
      alternativesTr: 'Sabit masa istasyonu yerine toplantılara taşınabilen Kurumsal Laptop (+ opsiyonel kablolu dock) uygundur.',
      wifiNeedTr: 'Kesintisiz 5 GHz / 6 GHz Wi-Fi kapsama (>= -72 dBm) kritiktir.',
      securityNoteTr: 'Kurumsal Wi-Fi SSID üzerinden VLAN 40 (Ticari ve Genel Ofis) ağına bağlanır.',
      suggestedVlanId: 40,
    };
  }
  if (['room-23', 'room-24', 'room-25', 'room-26', 'room-27'].includes(room.id)) {
    return {
      roomId: room.id,
      headcount: 0,
      privacyLabel,
      workStyleTr: 'Ziyaretçi karşılama, toplantı ve dinlenme amaçlı ortak kullanım alanı.',
      recommendedEndpoint: room.id === 'room-26' ? 'ep-voip' : null,
      alternativesTr: 'Masaüstü PC yerine misafir ve toplantı katılımcıları için güçlü Wi-Fi 6/6E kapsaması gerekir.',
      wifiNeedTr: 'Yüksek öncelikli Wi-Fi alanı (>= -72 dBm); misafirler VLAN 99 üzerinden yalnız internete çıkmalıdır.',
      securityNoteTr: 'Misafir ağı (VLAN 99) asla Finans, İK veya Sistem Odası sunucularına ulaşmamalıdır.',
      suggestedVlanId: 99,
    };
  }
  if (['room-22', 'room-28', 'room-29'].includes(room.id)) {
    return {
      roomId: room.id,
      headcount: 0,
      privacyLabel,
      workStyleTr: 'WC, depo ve temizlik gibi teknik olmayan servis hacmi.',
      recommendedEndpoint: null,
      alternativesTr: 'Aktif ağ ucu gerekmez; depo/temizlik için kablosuz DECT el telefonu verilebilir.',
      wifiNeedTr: 'Kapsama zorunlu değildir; kapalı duvarları diğer odaların RF hesabında zayıflatıcı olarak etki eder.',
      securityNoteTr: 'Kablolama ve AP montajından muaf servis alanıdır.',
      suggestedVlanId: 40,
    };
  }
  return {
    roomId: room.id,
    headcount,
    privacyLabel,
    workStyleTr: 'Standart ofis idari ve iletişim çalışma alanı.',
    recommendedEndpoint: 'ep-desktop',
    alternativesTr: 'İş ihtiyacına göre Desktop PC, Laptop veya kablosuz DECT el telefonu seçilebilir.',
    wifiNeedTr: 'Orta öncelikli Wi-Fi desteği; sabit masalarda kablolu Cat6 bağlantı önerilir.',
    securityNoteTr: 'VLAN 40 (Ticari ve Genel Ofis) üzerinden kurumsal kaynaklara erişir.',
    suggestedVlanId: 40,
  };
}

// ---- Multi-Slot Desk Positioning & Initial State ----

export function getDeskSlotSpec(modelId) {
  if (modelId === 'ep-desktop' || modelId === 'ep-cad') {
    return { slot: 'primary', dx: -15, dy: -3 };
  }
  if (modelId === 'ep-laptop') {
    return { slot: 'secondary', dx: 2, dy: -3 };
  }
  if (modelId === 'ep-voip' || modelId === 'ep-dect') {
    return { slot: 'voip', dx: 18, dy: 2 };
  }
  return { slot: 'free', dx: 0, dy: 0 };
}

export function createInitialStudioState() {
  return {
    version: 2,
    scaleMode: 'standard',
    rfBand: '5ghz',
    nodes: [],
    links: [],
    vlans: DEFAULT_VLANS.map((v) => ({ ...v })),
    acls: DEFAULT_ACLS.map((a) => ({ ...a })),
    activeFault: null,
    packetTestCount: 0,
    lastPacketTestOk: false,
  };
}

// ---- Link Validation ----

function countLogicalPortsUsed(state, nodeUid) {
  return state.links.filter((l) => l.fromUid === nodeUid || l.toUid === nodeUid).length;
}

export function validateLinkCandidate(state, sceneData, fromUid, toUid, cableType) {
  if (!fromUid || !toUid) {
    return { ok: false, reasonTr: 'Başlangıç ve hedef cihaz seçilmelidir.' };
  }
  if (fromUid === toUid) {
    return { ok: false, reasonTr: 'Bir cihaz kendi kendine bağlanamaz.' };
  }

  const fromNode = state.nodes.find((n) => n.uid === fromUid);
  const toNode = state.nodes.find((n) => n.uid === toUid);
  if (!fromNode || !toNode) {
    return { ok: false, reasonTr: 'Seçilen cihazlardan biri sahnede bulunamadı.' };
  }

  const fromModel = HARDWARE_CATALOG[fromNode.modelId];
  const toModel = HARDWARE_CATALOG[toNode.modelId];
  if (!fromModel || !toModel) {
    return { ok: false, reasonTr: 'Cihaz katalog bilgisi bulunamadı.' };
  }

  if (fromModel.dectClient || toModel.dectClient) {
    return {
      ok: false,
      reasonTr:
        'Kablosuz DECT El Terminali kablo gerektirmez; 1.9 GHz radyo ile en yakın PoE beslemeli IP DECT Baz İstasyonuna otomatik bağlanır.',
    };
  }

  const isSwitchLike = (m) => m.category === 'switch' || m.category === 'core' || m.isIdf;
  const bothSwitchLike = isSwitchLike(fromModel) && isSwitchLike(toModel);
  const daisyPcModels = new Set(['ep-desktop', 'ep-cad', 'ep-laptop']);

  if (fromModel.category === 'endpoint' && toModel.category === 'endpoint') {
    const validDaisy =
      (fromModel.id === 'ep-voip' && daisyPcModels.has(toModel.id)) ||
      (toModel.id === 'ep-voip' && daisyPcModels.has(fromModel.id));
    if (!validDaisy) {
      return {
        ok: false,
        reasonTr:
          'İki uç cihaz doğrudan birbirine bağlanamaz. Yalnızca Cisco IP Phone 8841 üzerinden PC (Masaüstü / CAD / Laptop) geçişi yapılabilir.',
      };
    }
  }

  for (const [voipNode, voipModel, peerModel] of [
    [fromNode, fromModel, toModel],
    [toNode, toModel, fromModel],
  ]) {
    if (voipModel.id !== 'ep-voip') continue;
    const voipLinks = state.links.filter(
      (l) => l.fromUid === voipNode.uid || l.toUid === voipNode.uid
    );
    let upstreamCount = 0;
    let downstreamPcCount = 0;
    for (const l of voipLinks) {
      const otherUid = l.fromUid === voipNode.uid ? l.toUid : l.fromUid;
      const otherNode = state.nodes.find((n) => n.uid === otherUid);
      const otherModel = otherNode ? HARDWARE_CATALOG[otherNode.modelId] : null;
      if (otherModel && daisyPcModels.has(otherModel.id)) downstreamPcCount += 1;
      else upstreamCount += 1;
    }
    if (daisyPcModels.has(peerModel.id) && downstreamPcCount >= 1) {
      return {
        ok: false,
        reasonTr:
          'VoIP PC Portu Dolu: Cisco IP Phone 8841 arkasındaki 1GbE PC portuna en fazla 1 bilgisayar bağlanabilir.',
      };
    }
    if (!daisyPcModels.has(peerModel.id) && upstreamCount >= 1) {
      return {
        ok: false,
        reasonTr:
          'VoIP Uplink Portu Dolu: Cisco IP Phone 8841 yalnızca 1 adet Switch/Patch Panel bağlantısı alabilir.',
      };
    }
  }

  const existingDirect = state.links.some(
    (l) =>
      (l.fromUid === fromUid && l.toUid === toUid) ||
      (l.fromUid === toUid && l.toUid === fromUid)
  );
  if (existingDirect && !bothSwitchLike) {
    return {
      ok: false,
      reasonTr: 'Bu iki cihaz arasında zaten bir kablo var. Yedek/LACP çoklu hat yalnızca Switch/Core arasında eklenebilir.',
    };
  }

  if (cableType === 'om4') {
    const canFiber = (m) => m.media.includes('sfp+') || m.media.includes('sfp');
    if (!canFiber(fromModel) || !canFiber(toModel)) {
      const badName = !canFiber(fromModel) ? fromModel.name : toModel.name;
      return {
        ok: false,
        reasonTr: `Katman 1 Uyumsuzluğu: OM4 Fiber yalnızca SFP/SFP+ optik portlu cihazlar (IDF, Switch, Core, Firewall, WAN) arasına çekilir. "${badName}" yalnızca RJ45 bakır port taşır!`,
      };
    }
  } else if (cableType === 'cat6' || cableType === 'cat6a') {
    if (!fromModel.media.includes('rj45') || !toModel.media.includes('rj45')) {
      return {
        ok: false,
        reasonTr: 'Katman 1 Uyumsuzluğu: Seçilen cihazlardan biri bakır RJ45 portu desteklemiyor.',
      };
    }
  } else {
    return { ok: false, reasonTr: `Geçersiz kablo türü: ${cableType}` };
  }

  for (const [node, model] of [
    [fromNode, fromModel],
    [toNode, toModel],
  ]) {
    const cap = (model.ports || 0) + (model.uplinkPorts || 0);
    const used = countLogicalPortsUsed(state, node.uid);
    if (used >= cap) {
      return {
        ok: false,
        reasonTr: `Port Dolu: "${node.label || model.name}" üzerindeki tüm portlar (${used}/${cap}) kullanımda.`,
      };
    }
  }

  const route = computeCorridorRoute(
    sceneData,
    { x: fromNode.x, y: fromNode.y, roomId: fromNode.roomId },
    { x: toNode.x, y: toNode.y, roomId: toNode.roomId }
  );
  const scaleCfg = SCALE_MODES[state.scaleMode] || SCALE_MODES.standard;
  const lengthM = Number((route.svgLength * scaleCfg.metersPerUnit + 4).toFixed(1));

  return { ok: true, reasonTr: 'Bağlantı Katman 1 açısından geçerli.', lengthM };
}

// ---- Main Network State Evaluator ----

export function evaluateNetworkState(state, sceneData) {
  const scaleCfg = SCALE_MODES[state.scaleMode] || SCALE_MODES.standard;
  const rfBand = state.rfBand === '24ghz' ? '24ghz' : '5ghz';
  const roomById = new Map(sceneData.rooms.map((r) => [r.id, r]));
  const desksByRoomId = new Map();
  for (const d of sceneData.desks) {
    if (!desksByRoomId.has(d.roomId)) desksByRoomId.set(d.roomId, []);
    desksByRoomId.get(d.roomId).push(d);
  }

  const nodeByUid = new Map();
  const nodeEval = {};
  for (const n of state.nodes) {
    const model = HARDWARE_CATALOG[n.modelId];
    if (!model) continue;
    nodeByUid.set(n.uid, n);
    nodeEval[n.uid] = {
      uid: n.uid,
      modelId: n.modelId,
      model,
      roomId: n.roomId || null,
      powered: !model.poeRequired,
      degraded: false,
      powerReason: null,
      linkUp: false,
      ip: null,
      subnet: null,
      gateway: null,
      apipa: false,
      apipaReason: null,
      vlanId: n.vlanId ?? null,
      voiceVlan: null,
      viaVoipUid: null,
      wirelessApUid: null,
      dectBaseUid: null,
      dectDistM: null,
      rfDbm: null,
      usedPorts: 0,
      totalPorts: (model.ports || 0) + (model.uplinkPorts || 0),
      poeUsedW: 0,
      poeBudgetW: model.poeBudgetW || 0,
      status: 'ok',
      statusCode: 'OK',
      statusTr: 'Çalışıyor',
    };
  }

  const alertGroups = new Map();
  const pushAlert = (
    severity,
    code,
    titleTr,
    detailTr,
    fixTr,
    nodeUid = null,
    linkId = null,
    opts = {}
  ) => {
    const groupKey = `${code}:${opts.groupId || nodeUid || 'global'}`;
    const affectedLabel = opts.affectedLabel || null;
    if (alertGroups.has(groupKey)) {
      const existing = alertGroups.get(groupKey);
      existing.count += 1;
      if (affectedLabel && !existing.affectedLabels.includes(affectedLabel)) {
        existing.affectedLabels.push(affectedLabel);
      }
      return;
    }
    alertGroups.set(groupKey, {
      severity,
      code,
      baseTitleTr: titleTr,
      titleTr,
      detailTr,
      fixTr,
      nodeUid,
      linkId,
      count: 1,
      affectedLabels: affectedLabel ? [affectedLabel] : [],
      affectedSummaryTr: '',
      suggestedAction: opts.suggestedAction || null,
    });
  };

  // 1. Evaluate physical cables
  const linkEval = {};
  const portCountByNode = new Map();
  let maxCopperLengthM = 0;
  let tiaViolations = 0;
  let hasDirectNonPanelEndpoint = false;

  for (const link of state.links) {
    const u = nodeByUid.get(link.fromUid);
    const v = nodeByUid.get(link.toUid);
    if (!u || !v) continue;
    const mu = HARDWARE_CATALOG[u.modelId];
    const mv = HARDWARE_CATALOG[v.modelId];
    if (!mu || !mv) continue;

    const route = computeCorridorRoute(
      sceneData,
      { x: u.x, y: u.y, roomId: u.roomId },
      { x: v.x, y: v.y, roomId: v.roomId }
    );
    const lengthM = Number((route.svgLength * scaleCfg.metersPerUnit + 4).toFixed(1));

    const uCount = (portCountByNode.get(u.uid) || 0) + 1;
    const vCount = (portCountByNode.get(v.uid) || 0) + 1;
    portCountByNode.set(u.uid, uCount);
    portCountByNode.set(v.uid, vCount);

    const portOverflow =
      uCount > (mu.ports + (mu.uplinkPorts || 0)) ||
      vCount > (mv.ports + (mv.uplinkPorts || 0));

    const isCopper = link.cableType === 'cat6' || link.cableType === 'cat6a';
    const isFiber = link.cableType === 'om4';
    if (isCopper && lengthM > maxCopperLengthM) maxCopperLengthM = lengthM;

    const tiaViolation = (isCopper && lengthM > 90) || (isFiber && lengthM > 400);
    if (tiaViolation) {
      tiaViolations += 1;
      pushAlert(
        'error',
        'ERR_TIA568_90M',
        `Kablo mesafe sınırı aşıldı (${isCopper ? '> 90m bakır' : '> 400m fiber'})`,
        `Bakır Ethernet kabloları en fazla 90m taşır (en uzun hat: ${lengthM}m). Sinyal zayıfladığı için bağlantı kapandı.`,
        'Uzak kanada Tali Kabin (IDF) + Switch koyup Sistem Odası ile OM4 Fiber omurga çek.',
        u.uid,
        link.id,
        {
          groupId: isCopper ? 'copper-90m' : 'fiber-400m',
          affectedLabel: `${u.label || mu.name} (${lengthM}m)`,
          suggestedAction: { labelTr: 'Tali Kabin (IDF) Seç', toolId: 'pas-idf', dockTab: 'cabling' },
        }
      );
    }

    if (portOverflow) {
      pushAlert(
        'error',
        'ERR_PORT_FULL',
        'Switch / Patch Panel portları doldu',
        'Seçili cihazda boş port kalmadığı için yeni kablolar çalışmıyor.',
        '48 portlu daha büyük bir Switch veya Patch Panel ekleyip kabloları böl.',
        u.uid,
        link.id,
        {
          groupId: v.uid,
          affectedLabel: u.label || mu.name,
          suggestedAction: { labelTr: '48P Switch Seç', toolId: 'sw-c9200l-48p', dockTab: 'switching', targetRoomId: 'room-06' },
        }
      );
    }

    if (
      (mu.minRecommendedCable === 'cat6a' || mv.minRecommendedCable === 'cat6a') &&
      link.cableType === 'cat6'
    ) {
      pushAlert(
        'warn',
        'WARN_CAD_CAT6A',
        'CAD istasyonu 1G Cat6 kabloda çalışıyor',
        '10GbE CAD/BIM iş istasyonları büyük çizim dosyaları için Cat6A (10G) kablo ister.',
        'Mimarlık/Mühendislik hatlarını Cat6A bakır kablo ile bağla.',
        u.uid,
        link.id,
        {
          groupId: 'cad-cat6a',
          affectedLabel: u.label || mu.name,
          suggestedAction: { labelTr: 'Cat6A Kablo Seç', toolId: 'cable-cat6a', dockTab: 'cabling' },
        }
      );
    }

    if (
      (mu.category === 'endpoint' && mv.category === 'switch') ||
      (mv.category === 'endpoint' && mu.category === 'switch')
    ) {
      hasDirectNonPanelEndpoint = true;
    }

    linkEval[link.id] = {
      id: link.id,
      fromUid: link.fromUid,
      toUid: link.toUid,
      cableType: link.cableType,
      mode: link.mode || 'access',
      vlanId: link.vlanId ?? null,
      voiceVlan: link.voiceVlan ?? null,
      allowedVlans: link.allowedVlans || null,
      lacpGroup: link.lacpGroup || 0,
      points2D: route.svgPoints,
      lengthM,
      tiaViolation,
      portOverflow,
      blockedStp: false,
      lacpBundled: false,
      loopStorm: false,
      up: !tiaViolation && !portOverflow,
    };
  }

  for (const [uid, cnt] of portCountByNode.entries()) {
    if (nodeEval[uid]) nodeEval[uid].usedPorts = cnt;
  }

  if (hasDirectNonPanelEndpoint) {
    pushAlert(
      'info',
      'TIP_USE_PATCH_PANEL',
      'İpucu: Kablolar doğrudan Switch’e bağlı',
      'Bu şekilde çalışır ancak TIA-568 standardında masa kabloları önce Sistem Odası Patch Panel’de sonlandırılır.',
      'Sistem Odası kabinine Patch Panel 48P ekleyip düzenli sonlandırma yapabilirsin.',
      null,
      null,
      {
        groupId: 'tip-patch',
        suggestedAction: { labelTr: 'Patch Panel 48P Seç', toolId: 'pas-patch48', dockTab: 'cabling', targetRoomId: 'room-06' },
      }
    );
  }

  // 2. Passive Patch Panel pass-through
  const activeGraphAdj = new Map();
  const addAdj = (a, b, edge) => {
    if (!activeGraphAdj.has(a)) activeGraphAdj.set(a, []);
    activeGraphAdj.get(a).push({ ...edge, peerUid: b });
  };

  const linksByNode = new Map();
  for (const le of Object.values(linkEval)) {
    if (!linksByNode.has(le.fromUid)) linksByNode.set(le.fromUid, []);
    if (!linksByNode.has(le.toUid)) linksByNode.set(le.toUid, []);
    linksByNode.get(le.fromUid).push(le);
    linksByNode.get(le.toUid).push(le);
  }

  const isPassive = (uid) => Boolean(nodeEval[uid]?.model.passive);
  const visitedLogicalPairs = new Set();

  for (const startUid of nodeByUid.keys()) {
    if (isPassive(startUid)) continue;
    const queue = [{ uid: startUid, linkChain: [], passiveChain: [], up: true }];
    const seenPassive = new Set();

    while (queue.length > 0) {
      const cur = queue.shift();
      for (const le of linksByNode.get(cur.uid) || []) {
        const nextUid = le.fromUid === cur.uid ? le.toUid : le.fromUid;
        if (le.fromUid !== startUid && cur.linkChain.some((x) => x.id === le.id)) continue;
        const nextChain = [...cur.linkChain, le];
        const nextUp = cur.up && le.up;

        if (isPassive(nextUid)) {
          if (seenPassive.has(nextUid)) continue;
          seenPassive.add(nextUid);
          queue.push({ uid: nextUid, linkChain: nextChain, passiveChain: [...cur.passiveChain, nextUid], up: nextUp });
        } else if (nextUid !== startUid) {
          const startCat = nodeEval[startUid]?.model.category;
          const nextCat = nodeEval[nextUid]?.model.category;
          const startIsLeaf = startCat === 'endpoint' || startCat === 'ap';
          const nextIsLeaf = nextCat === 'endpoint' || nextCat === 'ap';
          if (cur.passiveChain.length > 0 && startIsLeaf && nextIsLeaf) continue;

          const key = `${[startUid, nextUid].sort().join('|')}::${nextChain.map((x) => x.id).sort().join(',')}`;
          if (visitedLogicalPairs.has(key)) continue;
          visitedLogicalPairs.add(key);

          const firstLink = nextChain[0];
          const lastLink = nextChain[nextChain.length - 1];
          const leafLink = startIsLeaf ? firstLink : nextIsLeaf ? lastLink : firstLink;
          const isLeafEdge = startIsLeaf || nextIsLeaf;
          const isTrunk = isLeafEdge
            ? (startCat === 'ap' || nextCat === 'ap') && leafLink.mode === 'trunk'
            : nextChain.some((x) => x.mode === 'trunk');
          const roomSuggested =
            (nodeEval[startUid].roomId && getRoomEngineeringProfile(roomById.get(nodeEval[startUid].roomId), []).suggestedVlanId) ||
            (nodeEval[nextUid].roomId && getRoomEngineeringProfile(roomById.get(nodeEval[nextUid].roomId), []).suggestedVlanId) ||
            40;
          const vlanId = leafLink.vlanId ?? firstLink.vlanId ?? lastLink.vlanId ?? roomSuggested;
          const voiceVlan =
            leafLink.voiceVlan ??
            nextChain.find((x) => x.voiceVlan != null)?.voiceVlan ??
            null;
          const allowedVlans =
            leafLink.allowedVlans || firstLink.allowedVlans || lastLink.allowedVlans || state.vlans.map((v) => v.id);
          const lacpGroup = nextChain.reduce((acc, x) => Math.max(acc, x.lacpGroup || 0), 0);

          const edgeData = {
            linkIds: nextChain.map((x) => x.id),
            viaPassiveUids: cur.passiveChain,
            mode: isTrunk ? 'trunk' : 'access',
            vlanId,
            voiceVlan,
            allowedVlans,
            lacpGroup,
            up: nextUp,
          };
          addAdj(startUid, nextUid, edgeData);
          addAdj(nextUid, startUid, edgeData);
        }
      }
    }
  }

  for (const [uid, ne] of Object.entries(nodeEval)) {
    if (ne.model.passive) continue;
    const rawLinks = linksByNode.get(uid) || [];
    const activeNeighbors = activeGraphAdj.get(uid) || [];
    if (rawLinks.length > 0 && activeNeighbors.length === 0) {
      const firstLink = rawLinks[0];
      const patchUid = firstLink.fromUid === uid ? firstLink.toUid : firstLink.fromUid;
      pushAlert(
        'warn',
        'WARN_NO_SWITCH_PATCH',
        "Patch Panel henüz bir Switch'e bağlı değil",
        'Patch Panel sadece kabloların toplandığı pasif bir priz kutusudur; tek başına ağ vermez.',
        "1) Sistem Odası'na bir PoE+ Switch koy. 2) Cat6A ile Patch Panel'den Switch'e tek bir bağlantı çek.",
        patchUid || uid,
        firstLink.id,
        {
          groupId: 'patch-no-sw',
          affectedLabel: nodeByUid.get(uid)?.label || ne.model.name,
          suggestedAction: {
            labelTr: 'Switch Seç & Sistem Odasına Git',
            toolId: 'sw-c9200l-48p',
            dockTab: 'switching',
            targetRoomId: 'room-06',
          },
        }
      );
    }
  }

  // 3. RSTP & LACP
  const isSwitchCore = (uid) => {
    const cat = nodeEval[uid]?.model.category;
    return cat === 'switch' || cat === 'core';
  };

  const swPairMap = new Map();
  for (const [uUid, edges] of activeGraphAdj.entries()) {
    if (!isSwitchCore(uUid)) continue;
    for (const edge of edges) {
      if (!isSwitchCore(edge.peerUid)) continue;
      if (uUid > edge.peerUid) continue;
      const pairKey = `${uUid}|${edge.peerUid}`;
      if (!swPairMap.has(pairKey)) swPairMap.set(pairKey, []);
      swPairMap.get(pairKey).push({ uUid, vUid: edge.peerUid, edge });
    }
  }

  let stpBlockedCount = 0;
  let lacpBundledCount = 0;
  let hasLoopStorm = false;

  for (const entries of swPairMap.values()) {
    if (entries.length < 2) continue;
    const uNode = nodeByUid.get(entries[0].uUid);
    const vNode = nodeByUid.get(entries[0].vUid);
    const stpOn = uNode?.config?.stpEnabled !== false && vNode?.config?.stpEnabled !== false;
    const lacpOn =
      (uNode?.config?.lacpEnabled && vNode?.config?.lacpEnabled) ||
      entries.some((e) => e.edge.lacpGroup > 0);

    if (lacpOn) {
      lacpBundledCount += 1;
      for (const item of entries) {
        item.edge.lacpBundled = true;
        for (const lid of item.edge.linkIds) if (linkEval[lid]) linkEval[lid].lacpBundled = true;
      }
    } else if (stpOn) {
      let keptFirst = false;
      for (const item of entries) {
        if (!keptFirst && item.edge.up) {
          keptFirst = true;
          continue;
        }
        stpBlockedCount += 1;
        item.edge.blockedStp = true;
        item.edge.up = false;
        for (const lid of item.edge.linkIds) {
          if (linkEval[lid]) {
            linkEval[lid].blockedStp = true;
            linkEval[lid].up = false;
          }
        }
      }
    } else {
      hasLoopStorm = true;
      for (const item of entries) {
        item.edge.loopStorm = true;
        for (const lid of item.edge.linkIds) if (linkEval[lid]) linkEval[lid].loopStorm = true;
      }
      pushAlert(
        'error',
        'ERR_L2_LOOP_STORM',
        'Yedek kabloda döngü oluştu (RSTP kapalı)',
        'İki Switch arasında yedek kablo var; RSTP veya LACP kapalı olduğu için paketler sonsuz döngüye giriyor.',
        'Ayarlar sekmesinden Switch üzerinde RSTP (802.1w) aç veya iki hattı LACP EtherChannel yap.',
        uNode?.uid,
        null,
        {
          groupId: 'l2-loop',
          affectedLabel: `${uNode?.label || uNode?.modelId} <-> ${vNode?.label || vNode?.modelId}`,
          suggestedAction: { labelTr: 'Ayarlar Sekmesini Aç', studioTab: 'config' },
        }
      );
    }
  }

  const swUids = [...nodeByUid.keys()].filter(isSwitchCore);
  const visitedSw = new Set();
  for (const rootSw of swUids) {
    if (visitedSw.has(rootSw)) continue;
    const parent = new Map([[rootSw, null]]);
    const q = [rootSw];
    visitedSw.add(rootSw);
    while (q.length > 0) {
      const cur = q.shift();
      for (const edge of activeGraphAdj.get(cur) || []) {
        if (!isSwitchCore(edge.peerUid) || !edge.up || edge.blockedStp) continue;
        if (edge.peerUid === parent.get(cur)) continue;
        if (!visitedSw.has(edge.peerUid)) {
          visitedSw.add(edge.peerUid);
          parent.set(edge.peerUid, cur);
          q.push(edge.peerUid);
        } else {
          const curNode = nodeByUid.get(cur);
          const peerNode = nodeByUid.get(edge.peerUid);
          const stpOn = curNode?.config?.stpEnabled !== false && peerNode?.config?.stpEnabled !== false;
          if (stpOn) {
            stpBlockedCount += 1;
            edge.blockedStp = true;
            edge.up = false;
            for (const lid of edge.linkIds) {
              if (linkEval[lid]) {
                linkEval[lid].blockedStp = true;
                linkEval[lid].up = false;
              }
            }
          } else {
            hasLoopStorm = true;
            edge.loopStorm = true;
            for (const lid of edge.linkIds) if (linkEval[lid]) linkEval[lid].loopStorm = true;
            pushAlert(
              'error',
              'ERR_L2_LOOP_STORM',
              'Çoklu Switch halkasında RSTP kapalı',
              'Anahtarlar arasında döngü var ve RSTP kapalı olduğu için ağ broadcast fırtınasına girdi.',
              'Ayarlar sekmesinden Switch üzerinde RSTP (802.1w) aç.',
              cur,
              null,
              { groupId: 'l2-loop', suggestedAction: { labelTr: 'Ayarlar Sekmesini Aç', studioTab: 'config' } }
            );
          }
        }
      }
    }
  }

  // 4. PoE Negotiation & Wired LinkUp
  const isInfraPeer = (peerUid) => {
    const cat = nodeEval[peerUid]?.model.category;
    return cat === 'switch' || cat === 'core' || cat === 'firewall';
  };
  const voipUpstreamEdgeByUid = new Map();

  for (const [uid, ne] of Object.entries(nodeEval)) {
    if (ne.model.category !== 'ap' && ne.modelId !== 'ep-voip') continue;
    const infraEdges = (activeGraphAdj.get(uid) || []).filter((e) => isInfraPeer(e.peerUid));
    const activeEdge = infraEdges.find((e) => e.up);
    if (!activeEdge) {
      ne.linkUp = false;
      ne.powered = false;
      ne.powerReason = infraEdges.length > 0 ? 'ERR_LINK_DOWN' : 'ERR_UNCONNECTED';
      ne.statusCode = ne.powerReason;
      ne.statusTr = infraEdges.length > 0 ? 'Kablo / Hat Kapalı' : 'Switch Bağlantısı Yok';
      continue;
    }

    ne.linkUp = true;
    if (ne.modelId === 'ep-voip') {
      voipUpstreamEdgeByUid.set(uid, activeEdge);
      if (activeEdge.voiceVlan != null) {
        ne.voiceVlan = activeEdge.voiceVlan;
        ne.vlanId = activeEdge.voiceVlan;
      } else {
        ne.vlanId = activeEdge.vlanId;
      }
    } else if (ne.model.isDectBase) {
      ne.voiceVlan = activeEdge.voiceVlan ?? activeEdge.vlanId ?? 50;
      ne.vlanId = ne.voiceVlan;
    } else if (ne.vlanId == null) {
      ne.vlanId = activeEdge.vlanId;
    }

    const swNe = nodeEval[activeEdge.peerUid];
    if (!ne.model.poeRequired) continue;

    if (!swNe || swNe.poeBudgetW <= 0) {
      ne.powered = false;
      ne.powerReason = 'ERR_NO_POE';
      ne.statusCode = 'ERR_NO_POE';
      ne.statusTr = 'PoE Gücü Yok';
      pushAlert(
        'error',
        'ERR_NO_POE',
        'Cihaz elektrik alamıyor - PoE yok',
        'Wi-Fi AP, IP Telefon ve DECT Baz İstasyonu gücünü Ethernet kablosundan (PoE) alır; bağlı Switch PoE vermiyor.',
        "Sistem Odası'na Cisco Catalyst 9200L PoE+ (30W) veya Catalyst 9300 UPOE (60W) koy.",
        swNe ? swNe.uid : uid,
        null,
        {
          groupId: swNe ? swNe.uid : 'no-poe',
          affectedLabel: nodeByUid.get(uid)?.label || ne.model.name,
          suggestedAction: { labelTr: 'PoE+ Switch Seç', toolId: 'sw-c9200l-48p', dockTab: 'switching', targetRoomId: 'room-06' },
        }
      );
      continue;
    }

    let draw = ne.model.poeDrawW;
    let degraded = false;
    if (draw > swNe.model.maxPoePerPortW) {
      if (ne.model.minDegradedPoeW && swNe.model.maxPoePerPortW >= ne.model.minDegradedPoeW) {
        draw = swNe.model.maxPoePerPortW;
        degraded = true;
        ne.statusCode = 'WARN_POE_DEGRADED';
        ne.statusTr = `Düşük PoE (${draw}W)`;
        pushAlert(
          'warn',
          'WARN_POE_DEGRADED',
          `AP düşük güçte çalışıyor (${draw}W PoE+)`,
          '60W UPOE isteyen Catalyst 9166I, 30W PoE+ portta kısıtlı Wi-Fi menziliyle çalışır.',
          'Tam Wi-Fi 6E gücü için Catalyst 9300-48UN (60W UPOE) anahtar kullan.',
          uid,
          null,
          {
            groupId: swNe.uid,
            affectedLabel: nodeByUid.get(uid)?.label || ne.model.name,
            suggestedAction: { labelTr: '60W UPOE Switch Seç', toolId: 'sw-c9300-48u', dockTab: 'switching', targetRoomId: 'room-06' },
          }
        );
      } else {
        ne.powered = false;
        ne.powerReason = 'ERR_POE_STANDARD';
        ne.statusCode = 'ERR_POE_STANDARD';
        ne.statusTr = 'Yetersiz PoE Standardı';
        pushAlert(
          'error',
          'ERR_POE_STANDARD',
          `Yetersiz Port PoE Standardı (${ne.model.poeStandard})`,
          `${ne.model.name} en az ${ne.model.poeDrawW}W ister ancak Switch portu en fazla ${swNe.model.maxPoePerPortW}W verebiliyor.`,
          'Daha yüksek PoE sınıfına sahip Switch portuna taşı.',
          uid,
          null,
          {
            groupId: swNe.uid,
            affectedLabel: nodeByUid.get(uid)?.label || ne.model.name,
            suggestedAction: { labelTr: '60W UPOE Switch Seç', toolId: 'sw-c9300-48u', dockTab: 'switching', targetRoomId: 'room-06' },
          }
        );
        continue;
      }
    }

    if (swNe.poeUsedW + draw > swNe.poeBudgetW) {
      ne.powered = false;
      ne.powerReason = 'ERR_POE_BUDGET_EXCEEDED';
      ne.statusCode = 'ERR_POE_BUDGET_EXCEEDED';
      ne.statusTr = 'PoE Bütçesi Aşıldı';
      pushAlert(
        'error',
        'ERR_POE_BUDGET_EXCEEDED',
        `Switch PoE güç bütçesi doldu (${swNe.poeUsedW}W / ${swNe.poeBudgetW}W)`,
        'Switch üzerindeki toplam PoE Watt kapasitesi aşıldığı için yeni takılan AP/Telefon enerji alamıyor.',
        'Daha yüksek PoE bütçeli (740W / 1100W) bir Switch koy veya yükü ikinci Switch’e böl.',
        swNe.uid,
        null,
        {
          groupId: swNe.uid,
          affectedLabel: nodeByUid.get(uid)?.label || ne.model.name,
          suggestedAction: { labelTr: '740W/1100W Switch Seç', toolId: 'sw-c9300-48u', dockTab: 'switching', targetRoomId: 'room-06' },
        }
      );
      continue;
    }

    swNe.poeUsedW = Number((swNe.poeUsedW + draw).toFixed(1));
    ne.powered = true;
    ne.degraded = degraded;
    ne.powerReason = null;

    if (ne.modelId === 'ep-voip' && activeEdge.mode === 'access' && activeEdge.voiceVlan == null) {
      pushAlert(
        'warn',
        'WARN_VOICE_VLAN_MISSING',
        'IP Telefon veri VLAN’ında çalışıyor (Voice VLAN yok)',
        'Ses trafiğini veriden ayırmak için Cisco standardında Switch portuna Voice VLAN (VLAN 50) tanımlanır.',
        'Ayarlar sekmesinden bu bağlantının Voice VLAN ayarını VLAN 50 seç.',
        uid,
        activeEdge.linkIds[0],
        {
          groupId: 'voice-vlan-missing',
          affectedLabel: nodeByUid.get(uid)?.label || ne.model.name,
          suggestedAction: { labelTr: 'Ayarlar Sekmesini Aç', studioTab: 'config' },
        }
      );
    }
  }

  for (const [uid, ne] of Object.entries(nodeEval)) {
    if (ne.model.category !== 'endpoint' || ne.modelId === 'ep-voip' || ne.model.dectClient) continue;
    const edges = activeGraphAdj.get(uid) || [];
    const directInfraEdge = edges.find((e) => e.up && isInfraPeer(e.peerUid));
    if (directInfraEdge) {
      ne.linkUp = true;
      if (ne.vlanId == null) ne.vlanId = directInfraEdge.vlanId;
      continue;
    }

    const daisyEdge = edges.find((e) => nodeEval[e.peerUid]?.modelId === 'ep-voip');
    if (!daisyEdge) {
      ne.linkUp = false;
      continue;
    }

    const voipNe = nodeEval[daisyEdge.peerUid];
    const voipUpEdge = voipUpstreamEdgeByUid.get(daisyEdge.peerUid);
    ne.viaVoipUid = daisyEdge.peerUid;

    if (!daisyEdge.up) {
      ne.linkUp = false;
      ne.statusCode = 'ERR_LINK_DOWN';
      ne.statusTr = 'Kablo / Mesafe Hatası';
      continue;
    }

    if (!voipNe || !voipNe.powered || !voipNe.linkUp || !voipUpEdge) {
      ne.linkUp = false;
      ne.statusCode = 'ERR_VOIP_PASSTHROUGH_DOWN';
      ne.statusTr = 'VoIP Güçsüz (Geçiş Kapalı)';
      pushAlert(
        'error',
        'ERR_VOIP_PASSTHROUGH_DOWN',
        'VoIP telefon güçsüz olduğu için arkasındaki PC de kesildi',
        'Papatya diziliminde (Switch -> VoIP -> PC) telefon PoE almazsa dahili PC portu da kapanır.',
        'IP Telefonu PoE+ destekli bir Switch portuna bağla.',
        voipNe ? voipNe.uid : uid,
        daisyEdge.linkIds[0],
        {
          groupId: voipNe ? voipNe.uid : 'voip-pass-down',
          affectedLabel: nodeByUid.get(uid)?.label || ne.model.name,
          suggestedAction: { labelTr: 'PoE+ Switch Seç', toolId: 'sw-c9200l-48p', dockTab: 'switching', targetRoomId: 'room-06' },
        }
      );
      continue;
    }

    ne.linkUp = true;
    ne.vlanId = voipUpEdge.vlanId;
    if (ne.modelId === 'ep-cad') {
      ne.degraded = true;
      ne.statusCode = 'WARN_CAD_1G_BOTTLENECK';
      ne.statusTr = '1G Darboğazı (VoIP PC Portu)';
      pushAlert(
        'warn',
        'WARN_CAD_1G_BOTTLENECK',
        '10G CAD istasyonu VoIP telefonun 1G portunda yavaşlıyor',
        'Cisco IP Phone 8841 PC portu 1 Gbps sınırlıdır; 10GbE CAD iş istasyonuna ayrı Cat6A kablo çekilmelidir.',
        'CAD istasyonunu telefondan ayırıp masaya ayrı Cat6A Dual-Drop hat çek.',
        uid,
        daisyEdge.linkIds[0],
        {
          groupId: 'cad-1g-bottleneck',
          affectedLabel: nodeByUid.get(uid)?.label || ne.model.name,
          suggestedAction: { labelTr: 'Cat6A Kablo Seç', toolId: 'cable-cat6a', dockTab: 'cabling' },
        }
      );
    }
  }

  // 5. RF dBm & DECT 1.9 GHz
  const closedWallSegs = [];
  const openWallSegs = [];
  for (const r of sceneData.rooms) {
    const { x, y, w, h } = r.rect;
    const target = r.privacy === 'closed' || r.privacy === 'restricted' ? closedWallSegs : openWallSegs;
    target.push([x, y, x + w, y], [x, y + h, x + w, y + h], [x, y, x, y + h], [x + w, y, x + w, y + h]);
  }

  const poweredAps = Object.values(nodeEval).filter(
    (ne) => ne.model.category === 'ap' && !ne.model.isDectBase && ne.powered && ne.linkUp
  );
  const poweredDectBases = Object.values(nodeEval).filter(
    (ne) => ne.model.category === 'ap' && ne.model.isDectBase && ne.powered && ne.linkUp
  );

  const countCrossedWalls = (x1, y1, x2, y2, segs) => {
    const seen = new Set();
    let count = 0;
    for (const [ax, ay, bx, by] of segs) {
      const key = [Math.min(ax, bx), Math.min(ay, by), Math.max(ax, bx), Math.max(ay, by)].join(',');
      if (seen.has(key)) continue;
      if (segmentsIntersect(x1, y1, x2, y2, ax, ay, bx, by)) {
        seen.add(key);
        count += 1;
      }
    }
    return count;
  };

  const roomRf = {};
  const rfParams =
    rfBand === '24ghz'
      ? { refLoss: 34, exp: 22, heavyLoss: 6, lightLoss: 2 }
      : { refLoss: 40, exp: 26, heavyLoss: 10, lightLoss: 3 };

  const computeDbmAtPoint = (apNode, apEval, px, py) => {
    const distM = Math.max(1, Math.hypot(px - apNode.x, py - apNode.y) * scaleCfg.metersPerUnit);
    const pathLoss = rfParams.refLoss + rfParams.exp * Math.log10(distM);
    const heavy = countCrossedWalls(apNode.x, apNode.y, px, py, closedWallSegs);
    const light = countCrossedWalls(apNode.x, apNode.y, px, py, openWallSegs);
    const tx = (apEval.model.txDbm || 20) - (apEval.degraded ? 6 : 0);
    return Number((tx - pathLoss - heavy * rfParams.heavyLoss - light * rfParams.lightLoss).toFixed(1));
  };

  for (const r of sceneData.rooms) {
    const cx = r.rect.x + r.rect.w / 2;
    const cy = r.rect.y + r.rect.h / 2;
    let bestDbm = -120;
    let bestApUid = null;
    for (const apEval of poweredAps) {
      const dbm = computeDbmAtPoint(nodeByUid.get(apEval.uid), apEval, cx, cy);
      if (dbm > bestDbm) {
        bestDbm = dbm;
        bestApUid = apEval.uid;
      }
    }
    const quality = bestApUid == null ? 'none' : bestDbm >= -60 ? 'excellent' : bestDbm >= -72 ? 'good' : 'weak';
    roomRf[r.id] = { bestDbm: bestApUid ? bestDbm : null, bestApUid, quality };
  }

  for (const [uid, ne] of Object.entries(nodeEval)) {
    if (ne.model.category !== 'endpoint' || !ne.model.wifi || ne.linkUp) continue;
    if ((linksByNode.get(uid) || []).length > 0) continue;
    const n = nodeByUid.get(uid);
    let bestDbm = -120;
    let bestAp = null;
    for (const apEval of poweredAps) {
      const dbm = computeDbmAtPoint(nodeByUid.get(apEval.uid), apEval, n.x, n.y);
      if (dbm > bestDbm) {
        bestDbm = dbm;
        bestAp = apEval;
      }
    }
    if (bestAp && bestDbm >= -72) {
      ne.linkUp = true;
      ne.powered = true;
      ne.wirelessApUid = bestAp.uid;
      ne.rfDbm = bestDbm;
      if (ne.vlanId == null) {
        const room = n.roomId ? roomById.get(n.roomId) : null;
        ne.vlanId =
          bestAp.vlanId ||
          (room ? getRoomEngineeringProfile(room, desksByRoomId.get(room.id) || []).suggestedVlanId : 40);
      }
    } else {
      ne.rfDbm = bestAp ? bestDbm : null;
      ne.statusCode = 'WARN_WIFI_WEAK';
      ne.statusTr = 'Wi-Fi Sinyali Zayıf';
      pushAlert(
        'warn',
        'WARN_WIFI_WEAK',
        'Wi-Fi sinyali zayıf veya AP yok',
        'Laptoplar kablosuz bağlanmak için PoE destekli bir Wi-Fi erişim noktasına (AP) ihtiyaç duyar.',
        'Koridora Wi-Fi 6 / 6E AP yerleştirip PoE+ Switch’e bağla.',
        uid,
        null,
        {
          groupId: 'wifi-weak',
          affectedLabel: n.label || ne.model.name,
          suggestedAction: { labelTr: 'Wi-Fi AP Seç', toolId: 'ap-c9120', dockTab: 'switching' },
        }
      );
    }
  }

  for (const [uid, ne] of Object.entries(nodeEval)) {
    if (!ne.model.dectClient) continue;
    const n = nodeByUid.get(uid);
    let bestBase = null;
    let bestDistM = Infinity;
    for (const baseEval of poweredDectBases) {
      const baseNode = nodeByUid.get(baseEval.uid);
      const distM = Math.hypot(n.x - baseNode.x, n.y - baseNode.y) * scaleCfg.metersPerUnit;
      if (distM <= (baseEval.model.dectRangeM || 45) && distM < bestDistM) {
        bestDistM = distM;
        bestBase = baseEval;
      }
    }
    if (bestBase) {
      ne.powered = true;
      ne.linkUp = true;
      ne.dectBaseUid = bestBase.uid;
      ne.dectDistM = Number(bestDistM.toFixed(1));
      ne.vlanId = bestBase.voiceVlan || bestBase.vlanId || 50;
      ne.statusCode = 'OK';
      ne.statusTr = `DECT Bağlı (${ne.dectDistM}m)`;
    } else {
      ne.powered = true;
      ne.linkUp = false;
      ne.statusCode = 'ERR_NO_DECT_BASE';
      ne.statusTr = 'DECT Baz Yok (Sinyal Yok)';
      pushAlert(
        'error',
        'ERR_NO_DECT_BASE',
        'DECT telefon baz istasyonu bulamıyor',
        'Kablosuz DECT el terminalleri 45m içinde enerji alan bir IP DECT Baz İstasyonuna bağlanmalıdır.',
        'Koridora IP DECT Baz İstasyonu yerleştirip PoE+ Switch portuna (VLAN 50) Cat6 ile bağla.',
        uid,
        null,
        {
          groupId: 'dect-no-base',
          affectedLabel: n.label || ne.model.name,
          suggestedAction: { labelTr: 'DECT Baz İstasyonu Seç', toolId: 'ap-dect-base', dockTab: 'switching' },
        }
      );
    }
  }

  // 6. CIDR / VLSM & Sequential DHCP
  const vlanInfoById = new Map();
  const parsedVlans = [];
  for (const v of state.vlans) {
    const parsed = parseCidr(v.subnet);
    const info = {
      ...v,
      parsed,
      validCidr: Boolean(parsed),
      overlapWith: [],
      assignedCount: 0,
      exhausted: false,
      usableHosts: parsed ? parsed.usableHosts : 0,
      maxClientHosts: parsed ? parsed.maxClientHosts : 0,
    };
    vlanInfoById.set(v.id, info);
    parsedVlans.push(info);
    if (!parsed) {
      pushAlert(
        'error',
        'ERR_INVALID_CIDR',
        `Geçersiz Alt Ağ CIDR (VLAN ${v.id})`,
        `VLAN ${v.id} (${v.name}) için girilen "${v.subnet}" geçerli bir IPv4/CIDR (/8–/30) değil.`,
        'Ayarlar sekmesinden geçerli bir IPv4 CIDR yazın (ör. 10.10.30.0/28).',
        null,
        null,
        { groupId: `cidr-${v.id}`, suggestedAction: { labelTr: 'Ayarlar Sekmesini Aç', studioTab: 'config' } }
      );
    }
  }

  for (let i = 0; i < parsedVlans.length; i++) {
    for (let j = i + 1; j < parsedVlans.length; j++) {
      const a = parsedVlans[i].parsed;
      const b = parsedVlans[j].parsed;
      if (!a || !b) continue;
      if (a.networkInt <= b.broadcastInt && b.networkInt <= a.broadcastInt) {
        parsedVlans[i].overlapWith.push(parsedVlans[j].id);
        parsedVlans[j].overlapWith.push(parsedVlans[i].id);
        pushAlert(
          'error',
          'ERR_VLAN_OVERLAP',
          `IP Alt Ağ Çakışması (VLAN ${parsedVlans[i].id} ↔ VLAN ${parsedVlans[j].id})`,
          `${a.cidr} ve ${b.cidr} adres aralıkları çakışıyor!`,
          'Ayarlar sekmesinden iki VLAN için ayrık alt ağ blokları belirleyin.',
          null,
          null,
          { groupId: `overlap-${parsedVlans[i].id}-${parsedVlans[j].id}`, suggestedAction: { labelTr: 'Ayarlar Sekmesini Aç', studioTab: 'config' } }
        );
      }
    }
  }

  const canEdgeCarryVlan = (uNe, vNe, edge, vlanId) => {
    if (!edge.up || edge.blockedStp) return { ok: false, blockedTrunk: false };
    if (
      (uNe.modelId === 'ep-voip' && vNe.model.category === 'endpoint') ||
      (vNe.modelId === 'ep-voip' && uNe.model.category === 'endpoint')
    ) {
      const voipNe = uNe.modelId === 'ep-voip' ? uNe : vNe;
      const upEdge = voipUpstreamEdgeByUid.get(voipNe.uid);
      if (!voipNe.powered || !voipNe.linkUp || !upEdge) return { ok: false, blockedTrunk: false };
      return { ok: upEdge.vlanId === vlanId, blockedTrunk: false };
    }
    if (
      (uNe.modelId === 'ep-voip' && isInfraPeer(vNe.uid)) ||
      (vNe.modelId === 'ep-voip' && isInfraPeer(uNe.uid))
    ) {
      if (edge.mode === 'trunk') {
        const allowed = !edge.allowedVlans || edge.allowedVlans.includes(vlanId);
        return { ok: allowed, blockedTrunk: !allowed };
      }
      return { ok: edge.vlanId === vlanId || edge.voiceVlan === vlanId, blockedTrunk: false };
    }
    if (uNe.model.isDectBase || vNe.model.isDectBase) {
      if (edge.mode === 'trunk') {
        const allowed = !edge.allowedVlans || edge.allowedVlans.includes(vlanId);
        return { ok: allowed, blockedTrunk: !allowed };
      }
      return { ok: (edge.voiceVlan ?? edge.vlanId) === vlanId || edge.vlanId === vlanId, blockedTrunk: false };
    }
    const isTransitEdge =
      (uNe.model.category !== 'endpoint' && vNe.model.category !== 'endpoint') ||
      uNe.model.category === 'ap' ||
      vNe.model.category === 'ap';
    if (isTransitEdge) {
      if (edge.mode === 'trunk') {
        if (edge.allowedVlans && !edge.allowedVlans.includes(vlanId)) return { ok: false, blockedTrunk: true };
        return { ok: true, blockedTrunk: false };
      }
      if (edge.vlanId !== vlanId) return { ok: false, blockedTrunk: true };
      return { ok: true, blockedTrunk: false };
    }
    return { ok: edge.vlanId === vlanId, blockedTrunk: false };
  };

  const findVlanReachableGateway = (startUid, vlanId) => {
    const visited = new Set([startUid]);
    const queue = [{ uid: startUid }];
    let sawBlockedTrunk = null;
    while (queue.length > 0) {
      const { uid } = queue.shift();
      const ne = nodeEval[uid];
      if (ne && uid !== startUid) {
        const nodeObj = nodeByUid.get(uid);
        const canRouteL3 =
          ne.model.category === 'core' ||
          (ne.model.layer >= 3 && ne.model.category === 'switch' && nodeObj?.config?.svisEnabled !== false) ||
          ne.model.category === 'firewall';
        if (canRouteL3 && nodeObj?.config?.svisEnabled !== false) return { ok: true, gatewayUid: uid };
      }
      for (const edge of activeGraphAdj.get(uid) || []) {
        if (!edge.up || edge.blockedStp) continue;
        const peerNe = nodeEval[edge.peerUid];
        if (!peerNe) continue;
        const chk = canEdgeCarryVlan(ne, peerNe, edge, vlanId);
        if (!chk.ok) {
          if (chk.blockedTrunk) sawBlockedTrunk = edge.linkIds[0];
          continue;
        }
        if (!visited.has(edge.peerUid)) {
          visited.add(edge.peerUid);
          queue.push({ uid: edge.peerUid });
        }
      }
    }
    return { ok: false, sawBlockedTrunk };
  };

  let apipaCounter = 1;
  const endpointNodes = Object.values(nodeEval)
    .filter((ne) => ne.model.category === 'endpoint')
    .sort((a, b) => a.uid.localeCompare(b.uid));

  for (const ne of endpointNodes) {
    if (!ne.powered || !ne.linkUp) continue;
    const entryUid = ne.wirelessApUid || ne.dectBaseUid || ne.uid;
    const vlanId = ne.vlanId || 40;
    const vlanInfo = vlanInfoById.get(vlanId);

    const gwRes = findVlanReachableGateway(entryUid, vlanId);
    if (!gwRes.ok) {
      ne.apipa = true;
      ne.ip = `169.254.1.${apipaCounter++}`;
      if (gwRes.sawBlockedTrunk) {
        ne.apipaReason = 'ERR_MISSING_TRUNK';
        pushAlert(
          'error',
          'ERR_MISSING_TRUNK',
          `802.1Q Trunk eksik - VLAN ${vlanId} geçemiyor`,
          'Access Switch ile Core Switch arasındaki kablo Trunk olmadığı için bu VLAN IP alamıyor (APIPA 169.254.x.x).',
          'Ayarlar sekmesinden Switch <-> Core bağlantısını "802.1Q Trunk" moduna al.',
          ne.uid,
          gwRes.sawBlockedTrunk,
          {
            groupId: `trunk-${gwRes.sawBlockedTrunk}`,
            affectedLabel: nodeByUid.get(ne.uid)?.label || ne.model.name,
            suggestedAction: { labelTr: 'Ayarlar Sekmesini Aç', studioTab: 'config' },
          }
        );
      } else {
        ne.apipaReason = 'ERR_NO_SVI';
        pushAlert(
          'warn',
          'ERR_NO_SVI',
          'Ağda IP dağıtan L3 Core Switch yok (APIPA)',
          'Cihazlar Switch’e bağlı ama VLAN ağ geçidi (SVI) ve DHCP dağıtacak L3 Core Switch eksik.',
          "Sistem Odası kabinine L3 Core Switch (C9500) koyup Access Switch'ten OM4 Fiber çek.",
          ne.uid,
          null,
          {
            groupId: 'no-svi',
            affectedLabel: nodeByUid.get(ne.uid)?.label || ne.model.name,
            suggestedAction: { labelTr: 'L3 Core Switch Seç', toolId: 'core-c9500-16x', dockTab: 'switching', targetRoomId: 'room-06' },
          }
        );
      }
      continue;
    }

    if (!vlanInfo || !vlanInfo.validCidr) {
      ne.apipa = true;
      ne.ip = `169.254.1.${apipaCounter++}`;
      ne.apipaReason = 'ERR_INVALID_CIDR';
      continue;
    }

    if (!vlanInfo.dhcp) {
      ne.apipa = true;
      ne.ip = `169.254.1.${apipaCounter++}`;
      ne.apipaReason = 'ERR_DHCP_OFF';
      pushAlert(
        'warn',
        'ERR_DHCP_OFF',
        `VLAN ${vlanId} için DHCP kapalı`,
        'Otomatik IP dağıtımı kapalı olduğu için cihazlar APIPA (169.254.x.x) adresine düştü.',
        `Ayarlar sekmesinden VLAN ${vlanId} için DHCP seçeneğini aç.`,
        ne.uid,
        null,
        {
          groupId: `dhcp-off-${vlanId}`,
          affectedLabel: nodeByUid.get(ne.uid)?.label || ne.model.name,
          suggestedAction: { labelTr: 'Ayarlar Sekmesini Aç', studioTab: 'config' },
        }
      );
      continue;
    }

    const nextIpInt = (vlanInfo.parsed.networkInt + 2 + vlanInfo.assignedCount) >>> 0;
    if (vlanInfo.assignedCount >= vlanInfo.maxClientHosts || nextIpInt >= vlanInfo.parsed.broadcastInt) {
      vlanInfo.exhausted = true;
      ne.apipa = true;
      ne.ip = `169.254.1.${apipaCounter++}`;
      ne.apipaReason = 'ERR_SUBNET_EXHAUSTED';
      pushAlert(
        'error',
        'ERR_SUBNET_EXHAUSTED',
        `VLAN ${vlanId} IP havuzu doldu (${vlanInfo.subnet})`,
        `Bu alt ağda en fazla ${vlanInfo.maxClientHosts} cihaz IP alabilir; fazladan eklenenler APIPA (169.254.x.x) oldu.`,
        `Ayarlar sekmesinden VLAN ${vlanId} alt ağını genişlet (ör. /28 veya /27).`,
        ne.uid,
        null,
        {
          groupId: `subnet-full-${vlanId}`,
          affectedLabel: nodeByUid.get(ne.uid)?.label || ne.model.name,
          suggestedAction: { labelTr: 'Ayarlar Sekmesini Aç', studioTab: 'config' },
        }
      );
      continue;
    }

    vlanInfo.assignedCount += 1;
    ne.apipa = false;
    ne.apipaReason = null;
    ne.ip = intToIp(nextIpInt);
    ne.subnet = vlanInfo.subnet;
    ne.gateway = vlanInfo.parsed.gatewayStr;
  }

  for (const apNe of [...poweredAps, ...poweredDectBases]) {
    const vId = apNe.vlanId || 10;
    const vlanInfo = vlanInfoById.get(vId);
    const gwRes = findVlanReachableGateway(apNe.uid, vId);
    if (gwRes.ok && vlanInfo && vlanInfo.validCidr && vlanInfo.assignedCount < vlanInfo.maxClientHosts) {
      const nextIpInt = (vlanInfo.parsed.networkInt + 2 + vlanInfo.assignedCount) >>> 0;
      if (nextIpInt < vlanInfo.parsed.broadcastInt) {
        vlanInfo.assignedCount += 1;
        apNe.ip = intToIp(nextIpInt);
        apNe.gateway = vlanInfo.parsed.gatewayStr;
      }
    }
  }

  const firewalls = Object.values(nodeEval).filter((ne) => ne.model.category === 'firewall');
  const wans = Object.values(nodeEval).filter((ne) => ne.model.category === 'wan');
  const cores = Object.values(nodeEval).filter((ne) => ne.model.category === 'core');

  const fwConnectedToCore = firewalls.some((fw) =>
    (activeGraphAdj.get(fw.uid) || []).some(
      (e) => e.up && (nodeEval[e.peerUid]?.model.category === 'core' || nodeEval[e.peerUid]?.model.category === 'switch')
    )
  );
  const fwConnectedToWan = firewalls.some((fw) =>
    (activeGraphAdj.get(fw.uid) || []).some((e) => e.up && nodeEval[e.peerUid]?.model.category === 'wan')
  );

  for (const ne of Object.values(nodeEval)) {
    if (ne.statusCode === 'ERR_VOIP_PASSTHROUGH_DOWN' || ne.statusCode === 'ERR_NO_DECT_BASE') {
      ne.status = 'error';
    } else if (!ne.powered || ne.apipa) {
      ne.status = 'error';
      if (ne.statusCode === 'OK') {
        ne.statusCode = ne.apipaReason || ne.powerReason || 'ERR';
        ne.statusTr = ne.apipa ? `APIPA (${ne.ip})` : ne.statusTr;
      }
    } else if (ne.degraded || (ne.model.category === 'endpoint' && !ne.linkUp)) {
      ne.status = 'warn';
      if (ne.statusCode === 'OK' && !ne.linkUp) {
        ne.statusCode = 'ERR_UNCONNECTED';
        ne.statusTr = 'Bağlantı Yok';
      }
    } else {
      ne.status = 'ok';
    }
  }

  const alerts = [...alertGroups.values()].map((item) => {
    const { baseTitleTr, ...rest } = item;
    if (rest.count > 1) {
      rest.titleTr = `${baseTitleTr} (${rest.count} cihaz)`;
      const preview = rest.affectedLabels.slice(0, 3).join(', ');
      const more = rest.affectedLabels.length > 3 ? ` (+${rest.affectedLabels.length - 3})` : '';
      rest.affectedSummaryTr = preview
        ? `${rest.count} cihaz etkileniyor: ${preview}${more}`
        : `${rest.count} öğe etkileniyor`;
    } else if (rest.affectedLabels.length === 1) {
      rest.affectedSummaryTr = `Etkilenen: ${rest.affectedLabels[0]}`;
    }
    return rest;
  });

  // 7. Metrics & 8-Stage Checklist
  const allEndpoints = Object.values(nodeEval).filter((ne) => ne.model.category === 'endpoint');
  const hasCadInTech = allEndpoints.some((ne) => ne.modelId === 'ep-cad' && ['room-01', 'room-02', 'room-03'].includes(ne.roomId));
  const hasDesktopInFinance = allEndpoints.some((ne) => ne.modelId === 'ep-desktop' && ['room-08', 'room-09'].includes(ne.roomId));
  const hasLaptop = allEndpoints.some((ne) => ne.modelId === 'ep-laptop');
  const hasVoip = allEndpoints.some((ne) => ne.modelId === 'ep-voip' || ne.modelId === 'ep-dect');
  const hasMfp = allEndpoints.some((ne) => ne.modelId === 'ep-mfp');

  const wiredEndpoints = allEndpoints.filter((ne) => !ne.model.dectClient && (!ne.model.wifi || (linksByNode.get(ne.uid) || []).length > 0));
  const wiredCabledCount = wiredEndpoints.filter((ne) => (linksByNode.get(ne.uid) || []).length > 0).length;
  const wiredUpCount = wiredEndpoints.filter((ne) => ne.linkUp && ne.powered).length;
  const wiredAllUp = wiredEndpoints.length > 0 && wiredUpCount === wiredEndpoints.length;

  const wifiTargetRooms = [
    ...new Set(['room-23', 'room-26', ...allEndpoints.filter((ne) => ne.model.wifi && ne.roomId).map((ne) => ne.roomId)]),
  ];
  const coveredWifiRooms = wifiTargetRooms.filter((rid) => {
    const q = roomRf[rid]?.quality;
    return q === 'excellent' || q === 'good';
  });
  const wifiCoveragePct = wifiTargetRooms.length ? Math.round((coveredWifiRooms.length / wifiTargetRooms.length) * 100) : 0;

  const accessSwitches = Object.values(nodeEval).filter((ne) => ne.model.category === 'switch');
  const patchPanels = Object.values(nodeEval).filter((ne) => ne.model.passive);
  const unpoweredCount = Object.values(nodeEval).filter((ne) => !ne.powered).length;
  const apipaCount = allEndpoints.filter((ne) => ne.apipa).length;
  const activeIpCount = allEndpoints.filter((ne) => ne.ip && !ne.apipa).length;

  const switchUplinks = Object.values(linkEval).filter((link) => {
    const categories = [link.fromUid, link.toUid].map((uid) => nodeEval[uid]?.model.category);
    return categories.includes('switch') && categories.includes('core');
  });
  const hasTrunkLink = switchUplinks.some((link) => link.mode === 'trunk' && link.up);
  const missingTrunkAlert = alerts.find((alert) => alert.code === 'ERR_MISSING_TRUNK');
  const uplinkToConfigure = switchUplinks.find((link) => link.up && link.mode !== 'trunk');
  const openLinkSettings = (linkId) => ({
    toolId: 'select', tab: 'config', focusRoomId: 'room-06', linkId,
    labelTr: 'Uplink Port Mode ayarını aç →',
  });
  const hasValidCidrs = parsedVlans.every((v) => v.validCidr && v.overlapWith.length === 0 && !v.exhausted);
  const fwNatEnabled = firewalls.some((fw) => nodeByUid.get(fw.uid)?.config?.natEnabled !== false);
  const hasGuestDenyAcl = (state.acls || []).some(
    (r) => r.enabled && r.srcVlan === 99 && (r.dstVlan === 30 || r.dstVlan === 100 || r.dstVlan === 'any') && r.action === 'deny'
  );
  const hasWanPermitAcl = (state.acls || []).some(
    (r) => r.enabled && (r.dstVlan === 'wan' || r.dstVlan === 'any') && r.action === 'permit'
  );
  const packetTestPassed = (state.packetTestCount || 0) > 0 && state.lastPacketTestOk === true;

  let wiredStepHint = '';
  let wiredStepSteps = [];
  let wiredStepAction = null;
  if (wiredEndpoints.length === 0) {
    wiredStepHint = 'Uç Cihaz grubundan Masaüstü PC veya CAD seçip Finans ve Muhasebe ya da Mimarlık ve Tasarım masasına tıklayın.';
    wiredStepSteps = [
      '1. Alttaki Uç Cihaz grubundan Masaüstü PC veya CAD aracını seç',
      '2. 3B sahnede Finans ve Muhasebe veya Mimarlık ve Tasarım odasındaki bir masaya tıkla',
    ];
    wiredStepAction = { groupId: 'endpoints', toolId: 'ep-desktop', focusRoomId: 'room-09', labelTr: 'Masaüstü PC Seç & Finansa Git →' };
  } else if (patchPanels.length === 0) {
    wiredStepHint = "Önce Kablo grubundan Patch 48P seçip Sistem odası içindeki Kabin 1'e yerleştirin.";
    wiredStepSteps = [
      '1. Alttaki Kablo grubundan Patch 48P aracını seç',
      "2. 3B sahnede Sistem odası içindeki Kabin 1 üzerine tıkla",
    ];
    wiredStepAction = { groupId: 'cabling', toolId: 'pas-patch48', focusRoomId: 'room-06', labelTr: "Patch 48P Seç & Kabin 1'e Git →" };
  } else if (wiredCabledCount < wiredEndpoints.length) {
    const missingWireCount = wiredEndpoints.length - wiredCabledCount;
    wiredStepHint = `${missingWireCount} kablolu cihazın kablosu yok. Kablo grubundan Cat6/Cat6A seçip önce cihaza, sonra Kabin 1'deki Patch 48P'ye tıklayın (veya Oda sekmesinden toplu kablolayın).`;
    wiredStepSteps = [
      '1. Alttaki Kablo grubundan Cat6 (10G CAD için Cat6A) aracını seç',
      "2. Önce kablolanmamış uç cihaza, sonra Kabin 1'deki Patch 48P'ye tıkla",
      '3. Toplu bağlantı için üstten Oda sekmesi -> Oda Kurulum İşlemleri -> Odayı Kablola butonunu kullanabilirsin',
    ];
    wiredStepAction = { groupId: 'cabling', toolId: 'cable-cat6', labelTr: 'Cat6 Seç (Cihaz → Patch) →' };
  } else if (accessSwitches.length === 0) {
    wiredStepHint = "Patch 48P pasiftir; tek başına ağ vermez. Switch/AP grubundan C9200L-48P seçip Kabin 1'e koyun ve Patch 48P'ye Cat6A ile bağlayın.";
    wiredStepSteps = [
      '1. Alttaki Switch/AP grubundan C9200L-48P aracını seç',
      "2. Sistem odası içindeki Kabin 1'e tıklayarak Switch'i yerleştir",
      "3. Kablo -> Cat6A seçip Kabin 1'deki Patch 48P ile C9200L-48P cihazını birbirine bağla",
    ];
    wiredStepAction = { groupId: 'switching', toolId: 'sw-c9200l-48p', focusRoomId: 'room-06', labelTr: "C9200L-48P Seç & Kabin 1'e Git →" };
  } else if (!wiredAllUp) {
    wiredStepHint = "Kablo grubundan Cat6A/Cat6 seçip Kabin 1'deki Patch 48P ile C9200L-48P Switch'i bağlayın; VoIP cihazlarının PoE+ Switch'ten güç aldığını doğrulayın.";
    wiredStepSteps = [
      '1. Alttaki Kablo grubundan Cat6A (veya Cat6) aracını seç',
      "2. Kabin 1'deki Patch 48P'ye, ardından C9200L-48P Switch'e tıklayarak uplink çek",
      '3. Hâlâ kapalı cihaz kalırsa Rehber sekmesindeki uyarılar kutusundan PoE/kablo durumunu kontrol et',
    ];
    wiredStepAction = { groupId: 'cabling', toolId: 'cable-cat6a', focusRoomId: 'room-06', labelTr: "Cat6A Seç & Kabin 1'e Git →" };
  } else {
    wiredStepHint = "Kablolu cihazlar Patch 48P üzerinden C9200L-48P Switch'e bağlı.";
    wiredStepSteps = [
      '1. Alttaki Kablo grubundan Cat6/Cat6A seçip uç cihazları Patch 48P paneline bağla',
      "2. Kabin 1'deki Patch 48P ile C9200L-48P Switch arasını Cat6A ile birleştir",
    ];
    wiredStepAction = { groupId: 'cabling', toolId: 'cable-cat6', focusRoomId: 'room-06', labelTr: "Cat6 Seç & Kabin 1'e Git →" };
  }

  const allCoresSviDisabled =
    cores.length > 0 &&
    cores.every((c) => {
      const cfg = nodeByUid.get(c.uid)?.config;
      return cfg?.svisEnabled === false || cfg?.sviEnabled === false;
    });

  let stage6ApipaHint = '';
  let stage6ApipaSteps = [];
  let stage6ApipaAction = { toolId: 'select', tab: 'config', focusRoomId: 'room-06', labelTr: 'Seç & SVI / DHCP Ayarlarını Aç →' };

  if (allEndpoints.length === 0) {
    stage6ApipaHint = 'Önce bir bilgisayar yerleştirin. Bu cihazın IP adresi almasını birlikte kontrol edeceğiz.';
    stage6ApipaSteps = [
      '1. Alttaki Uç Cihaz grubundan Masaüstü PC aracını seç',
      '2. Finans ve Muhasebe odasındaki bir masaya tıkla',
    ];
    stage6ApipaAction = { groupId: 'endpoints', toolId: 'ep-desktop', focusRoomId: 'room-09', labelTr: 'Masaüstü PC Seç & Finansa Git →' };
  } else if (apipaCount > 0) {
    if (alerts.some((a) => a.code === 'ERR_DHCP_OFF')) {
      stage6ApipaHint = `${apipaCount} cihaz 169.254.x.x (APIPA) aldı çünkü ilgili VLAN'ın DHCP hizmeti kapalı. Ayar sekmesinden DHCP kutusunu açın.`;
      stage6ApipaSteps = [
        '1. Sağ panelde üstten Ayar sekmesine geç',
        '2. VLAN & DHCP Alt Ağları tablosunda APIPA alan birimin VLAN satırını bul',
        '3. Sağdaki DHCP onay kutusunu işaretle ve APIPA uyarısının kalktığını doğrula',
      ];
      stage6ApipaAction = { tab: 'config', focusRoomId: 'room-06', labelTr: 'Ayar -> DHCP Kutusunu Aç →' };
    } else if (alerts.some((a) => a.code === 'ERR_SUBNET_EXHAUSTED')) {
      stage6ApipaHint = `${apipaCount} cihaz IP havuzu dolduğu için APIPA (169.254.x.x) aldı. Ayar sekmesinden VLAN Subnet (CIDR) maskesini /28 veya /27 olarak genişletin.`;
      stage6ApipaSteps = [
        '1. Sağ panelde üstten Ayar sekmesine geç',
        '2. VLAN & DHCP Alt Ağları tablosunda kapasitesi dolmuş Subnet (CIDR) kutusuna tıkla',
        '3. Alt ağ maskesini genişlet (ör. /30 yerine /28 veya /27) ve Enter bas',
      ];
      stage6ApipaAction = { tab: 'config', focusRoomId: 'room-06', labelTr: 'Ayar -> Subnet (CIDR) Genişlet →' };
    } else if (alerts.some((a) => a.code === 'ERR_MISSING_TRUNK')) {
      stage6ApipaHint = `${apipaCount} cihaz 802.1Q Trunk eksikliği yüzünden Core DHCP sunucusuna ulaşamıyor (APIPA 169.254.x.x). Kabin 1'deki uplink kablosunu 802.1Q Trunk yapın.`;
      stage6ApipaSteps = [
        '1. Alttaki araç çubuğundan Seç aracına tıkla',
        "2. Sistem odası (Kabin 1) içindeki C9200L-48P <-> C9500 Core uplink kablosuna tıkla",
        '3. Üstten Ayar sekmesine geçip Seçili Cihaz / Kablo kartında 802.1Q Trunk seç',
      ];
      stage6ApipaAction = { toolId: 'select', tab: 'config', focusRoomId: 'room-06', labelTr: 'Seç & Trunk Modunu Aç →' };
    } else if (cores.length === 0) {
      stage6ApipaHint = `${apipaCount} cihaz 169.254.x.x (APIPA) aldı çünkü Kabin 1'de IP dağıtan C9500 Core yok. Switch/AP grubundan C9500 Core ekleyip OM4 Fiber ile bağlayın.`;
      stage6ApipaSteps = [
        '1. Alttaki Switch/AP grubundan C9500 Core aracını seç',
        "2. 3B sahnede Sistem odası içindeki Kabin 1 üzerine tıkla",
        "3. Kablo -> OM4 Fiber seçip C9200L-48P Switch ile C9500 Core cihazını birbirine bağla",
      ];
      stage6ApipaAction = { groupId: 'switching', toolId: 'core-c9500-16x', focusRoomId: 'room-06', labelTr: "C9500 Core Seç & Kabin 1'e Git →" };
    } else if (allCoresSviDisabled) {
      stage6ApipaHint = `${apipaCount} cihaz 169.254.x.x (APIPA) aldı çünkü C9500 Core üzerindeki SVI/DHCP anahtarı kapalı. Seç aracıyla Kabin 1'deki C9500 Core'a tıklayıp Ayar sekmesinden SVI/DHCP'yi açın.`;
      stage6ApipaSteps = [
        "1. Alttaki Seç aracına tıkla ve Sistem odası (Kabin 1) içindeki C9500 Core cihazını seç",
        '2. Sağ panelde üstten Ayar sekmesine geç',
        '3. Seçili Cihaz / Kablo kartında SVI/DHCP onay kutusunu işaretle',
      ];
      stage6ApipaAction = { toolId: 'select', tab: 'config', focusRoomId: 'room-06', labelTr: 'Seç & SVI / DHCP Ayarlarını Aç →' };
    } else {
      stage6ApipaHint = `${apipaCount} cihaz 169.254.x.x (APIPA) aldı. C9500 Core üzerinde SVI/DHCP zaten açık; sorun Access Switch ↔ C9500 Core arasında aktif kablo / 802.1Q Trunk yolu olmaması. Kabin 1'de OM4 Fiber ile bağlayın.`;
      stage6ApipaSteps = [
        '1. Alttaki Kablo grubundan OM4 Fiber aracını seç',
        "2. Sistem odası (Kabin 1) içindeki C9200L-48P Switch'e, ardından C9500 Core cihazına tıkla",
        '3. Bağlantı kurulduktan sonra modun 802.1Q Trunk olduğunu doğrula',
      ];
      stage6ApipaAction = { groupId: 'cabling', toolId: 'cable-om4', focusRoomId: 'room-06', labelTr: 'OM4 Fiber Seç (Switch ↔ Core Bağla) →' };
    }
  } else if (cores.length === 0) {
    stage6ApipaHint = "Henüz IP dağıtan L3 çekirdek cihazı yok. Switch/AP grubundan C9500 Core seçip Kabin 1'e yerleştirin ve OM4 Fiber ile bağlayın.";
    stage6ApipaSteps = [
      '1. Alttaki Switch/AP grubundan C9500 Core aracını seç',
      "2. Sistem odası içindeki Kabin 1 üzerine tıkla",
      "3. Kablo -> OM4 Fiber ile C9200L-48P Switch'i C9500 Core'a bağla",
    ];
    stage6ApipaAction = { groupId: 'switching', toolId: 'core-c9500-16x', focusRoomId: 'room-06', labelTr: "C9500 Core Seç & Kabin 1'e Git →" };
  } else if (allCoresSviDisabled) {
    stage6ApipaHint = "C9500 Core üzerinde SVI/DHCP anahtarı kapalı. Seç aracıyla Kabin 1'deki C9500 Core cihazına tıklayıp Ayar sekmesinden SVI/DHCP kutusunu açın.";
    stage6ApipaSteps = [
      "1. Alttaki Seç aracıyla Kabin 1'deki C9500 Core cihazına tıkla",
      '2. Üstten Ayar sekmesine geçip Seçili Cihaz / Kablo kartında SVI/DHCP kutusunu işaretle',
      '3. VLAN & DHCP Alt Ağları tablosunda DHCP kutularının işaretli olduğunu doğrula',
    ];
    stage6ApipaAction = { toolId: 'select', tab: 'config', focusRoomId: 'room-06', labelTr: 'Seç & SVI / DHCP Ayarlarını Aç →' };
  } else {
    stage6ApipaHint = "C9500 Core üzerinde SVI/DHCP zaten açık. Uç cihazların IP alabilmesi için Access Switch ↔ C9500 Core arasında aktif OM4 Fiber (802.1Q Trunk) yolu ve bağlı uç cihaz olduğundan emin olun.";
    stage6ApipaSteps = [
      "1. Kabin 1'deki C9200L-48P ile C9500 Core arasında OM4 Fiber kablo olduğunu doğrula (yoksa Kablo -> OM4 Fiber ile bağla)",
      '2. Bağlı uç cihazların Switch üzerinden erişilebilir olduğunu ve Ayar sekmesinde DHCP kutularının açık kaldığını kontrol et',
    ];
    stage6ApipaAction = { groupId: 'cabling', toolId: 'cable-om4', focusRoomId: 'room-06', labelTr: 'OM4 Fiber Seç (Switch ↔ Core Bağla) →' };
  }

  let stage7InfraLabel = 'Firewall NAT ayarını aç';
  let stage7InfraHint = '';
  let stage7InfraSteps = [];
  let stage7InfraAction = null;
  if (firewalls.length === 0) {
    stage7InfraLabel = 'Firewall 3105’i rack’e yerleştir';
    stage7InfraHint = "Firewall 3105’i görev kartında gösterilen rack konumuna yerleştirin.";
    stage7InfraSteps = [
      '1. Alttaki araç çubuğundan Güvenlik grubuna tıkla',
      '2. Firewall 3105 aracını seç',
      "3. 3B sahnede Sistem odası içindeki Kabin 1 üzerine tıkla",
    ];
    stage7InfraAction = { groupId: 'security', toolId: 'fw-secure-3105', focusRoomId: 'room-06', labelTr: "Firewall 3105 Seç & Kabin 1'e Git →" };
  } else if (wans.length === 0) {
    stage7InfraLabel = 'ISP WAN cihazını rack’e yerleştir';
    stage7InfraHint = "ISP WAN cihazını görev kartında gösterilen rack konumuna yerleştirin.";
    stage7InfraSteps = [
      '1. Alttaki araç çubuğundan Güvenlik grubuna tıkla',
      '2. ISP WAN aracını seç',
      "3. 3B sahnede Sistem odası içindeki Kabin 1 üzerine tıkla",
    ];
    stage7InfraAction = { groupId: 'security', toolId: 'wan-isp-ont', focusRoomId: 'room-06', labelTr: "ISP WAN Seç & Kabin 1'e Git →" };
  } else if (!fwConnectedToCore || !fwConnectedToWan) {
    stage7InfraLabel = 'Core Switch, Firewall ve ISP WAN bağlantılarını kur';
    stage7InfraHint = "Kablo grubundan OM4 Fiber (veya Cat6A) seçip Kabin 1'de C9500 Core <-> Firewall 3105 ve Firewall 3105 <-> ISP WAN kablolarını bağlayın.";
    stage7InfraSteps = [
      '1. Alttaki Kablo grubundan OM4 Fiber (veya Cat6A) aracını seç',
      "2. Kabin 1'de önce C9500 Core, sonra Firewall 3105 cihazına tıkla",
      "3. Ardından önce Firewall 3105, sonra ISP WAN cihazına tıklayarak dış hattı bağla",
    ];
    stage7InfraAction = { groupId: 'cabling', toolId: 'cable-om4', focusRoomId: 'room-06', labelTr: 'OM4 Fiber ile Core-FW-WAN Bağla →' };
  } else {
    stage7InfraHint = "Seç aracıyla Kabin 1'deki Firewall 3105 cihazına tıklayıp Ayar sekmesinden NAT / PAT kutucuğunu açın.";
    stage7InfraSteps = [
      '1. Alttaki araç çubuğundan Seç aracına tıkla',
      "2. Sistem odası (Kabin 1) içindeki Firewall 3105 cihazına tıkla",
      '3. Üstten Ayar sekmesine geç ve Seçili Cihaz / Kablo kartında NAT / PAT kutucuğunu işaretle',
    ];
    stage7InfraAction = { toolId: 'select', tab: 'config', focusRoomId: 'room-06', labelTr: 'Seç & Firewall NAT / PAT Aç →' };
  }

  const stages = [
    {
      ...DYNAMIC_STAGES[0],
      completed: hasCadInTech && hasDesktopInFinance && hasLaptop && hasVoip && hasMfp,
      checks: [
        {
          label: 'Teknik odaya CAD İş İstasyonu (DEP-001/002/003)',
          ok: hasCadInTech,
          hintTr: 'Uç Cihaz grubundan CAD seçip Mimarlık ve Tasarım odasındaki bir masaya tıklayın.',
          stepsTr: [
            '1. Alttaki araç çubuğundan Uç Cihaz grubuna tıkla',
            '2. CAD aracını seç (tüm oda için Tüm Oda kutusunu açabilirsin)',
            '3. 3B sahnede Mimarlık ve Tasarım odasındaki bir çalışma masasına tıkla',
          ],
          action: { groupId: 'endpoints', toolId: 'ep-cad', focusRoomId: 'room-01', labelTr: 'CAD Seç & Mimarlığa Odaklan →' },
        },
        {
          label: 'Finans odasına sabit Desktop PC (DEP-007/DIR-004)',
          ok: hasDesktopInFinance,
          hintTr: 'Uç Cihaz grubundan Masaüstü PC seçip Finans ve Muhasebe odasındaki bir masaya tıklayın.',
          stepsTr: [
            '1. Alttaki Uç Cihaz grubundan Masaüstü PC aracını seç',
            '2. 3B sahnede Finans ve Muhasebe odasına odaklan',
            '3. Odadaki boş bir masaya tıklayarak Masaüstü PC yerleştir',
          ],
          action: { groupId: 'endpoints', toolId: 'ep-desktop', focusRoomId: 'room-09', labelTr: 'Masaüstü PC Seç & Finansa Git →' },
        },
        {
          label: 'Satış/Yönetim birimine Laptop (Wi-Fi 6E)',
          ok: hasLaptop,
          hintTr: 'Uç Cihaz grubundan Laptop seçip Satış ve Gayrimenkul odasındaki bir masaya tıklayın.',
          stepsTr: [
            '1. Alttaki Uç Cihaz grubundan Laptop aracını seç',
            '2. 3B sahnede Satış ve Gayrimenkul odasına odaklan',
            '3. Bir çalışma masasına tıklayarak Laptop ekle',
          ],
          action: { groupId: 'endpoints', toolId: 'ep-laptop', focusRoomId: 'room-17', labelTr: 'Laptop Seç & Satışa Git →' },
        },
        {
          label: 'Çağrı veya görüşme noktasına Cisco IP / DECT Telefon',
          ok: hasVoip,
          hintTr: 'Uç Cihaz grubundan VoIP 8841 veya DECT El Seti seçip Müşteri İlişkileri ve Çağrı Merkezi masasına tıklayın.',
          stepsTr: [
            '1. Alttaki Uç Cihaz grubundan VoIP 8841 (veya DECT El Seti) aracını seç',
            '2. 3B sahnede Müşteri İlişkileri ve Çağrı Merkezi odasına git',
            '3. Bir masanın üzerine tıklayarak telefonu yerleştir',
          ],
          action: { groupId: 'endpoints', toolId: 'ep-voip', focusRoomId: 'room-20', labelTr: 'VoIP 8841 Seç & Çağrı Merkezine Git →' },
        },
        {
          label: 'Koridor/ortak alana Ağ Yazıcısı (MFP)',
          ok: hasMfp,
          hintTr: 'Uç Cihaz grubundan MFP Yazıcı seçip Toplantı odası önündeki koridor veya ortak alan zeminine tıklayın.',
          stepsTr: [
            '1. Alttaki Uç Cihaz grubundan MFP Yazıcı aracını seç',
            '2. Toplantı odası önündeki koridora veya ortak alan zeminine tıkla',
          ],
          action: { groupId: 'endpoints', toolId: 'ep-mfp', focusRoomId: 'room-23', labelTr: 'MFP Yazıcı Seç & Ortak Alana Git →' },
        },
      ],
    },
    {
      ...DYNAMIC_STAGES[1],
      completed: patchPanels.length > 0 && wiredAllUp && tiaViolations === 0,
      checks: [
        {
          label: 'En az 1 Patch Panel / Tali Kabin (IDF)',
          ok: patchPanels.length > 0,
          hintTr: "Kablo grubundan Patch 48P seçip Sistem odası içindeki Kabin 1'e tıklayın.",
          stepsTr: [
            '1. Alttaki araç çubuğundan Kablo grubuna tıkla',
            '2. Patch 48P aracını seç',
            "3. 3B sahnede Sistem odası içindeki Kabin 1 üzerine tıkla",
          ],
          action: { groupId: 'cabling', toolId: 'pas-patch48', focusRoomId: 'room-06', labelTr: "Patch 48P Seç & Kabin 1'e Git →" },
        },
        {
          label: `Tüm kablolu cihazlar bağlı ve erişilebilir (${wiredUpCount}/${wiredEndpoints.length})`,
          ok: wiredAllUp,
          hintTr: wiredStepHint,
          stepsTr: wiredStepSteps,
          action: wiredStepAction,
        },
        {
          label: '0 adet ANSI/TIA-568 (>90m) mesafe ihlali',
          ok: tiaViolations === 0,
          hintTr: `${tiaViolations} hatta 90m sınırı aşılıyor. Kablo grubundan Tali Kabin seçip batı koridoruna koyun ve Kabin 1'e OM4 Fiber ile bağlayın.`,
          stepsTr: [
            '1. Alttaki Kablo grubundan Tali Kabin aracını seç',
            '2. 90m sınırını aşan odalara yakın batı koridoruna tıklayarak IDF yerleştir',
            "3. Kablo -> OM4 Fiber seçip Tali Kabin ile Kabin 1'deki Switch/Core cihazını bağla",
            '4. Uzun bakır kabloyu Sil aracıyla kaldırıp cihazı Tali Kabin üzerinden bağla',
          ],
          action: { groupId: 'cabling', toolId: 'pas-idf', labelTr: 'Tali Kabin (IDF) Seç →' },
        },
      ],
    },
    {
      ...DYNAMIC_STAGES[2],
      completed: poweredAps.length > 0 && wifiCoveragePct >= 85 && unpoweredCount === 0,
      checks: [
        {
          label: 'En az 1 PoE beslemeli Wi-Fi AP aktif',
          ok: poweredAps.length > 0,
          hintTr: "Switch/AP grubundan AP 9120 seçip Toplantı odası veya koridora koyun ve Kablo -> Cat6/Cat6A ile Kabin 1'deki C9200L-48P Switch'e bağlayın.",
          stepsTr: [
            '1. Alttaki Switch/AP grubundan AP 9120 aracını seç',
            '2. 3B sahnede Toplantı odası (veya orta koridor) alanına tıkla',
            "3. Kablo -> Cat6 (veya Cat6A) seçip önce AP 9120'ye, sonra Kabin 1'deki C9200L-48P'ye tıkla",
          ],
          action: { groupId: 'switching', toolId: 'ap-c9120', focusRoomId: 'room-23', labelTr: 'AP 9120 Seç & Toplantıya Git →' },
        },
        {
          label: `Hedef alanlarda Wi-Fi kapsaması >= %85 (%${wifiCoveragePct})`,
          ok: wifiCoveragePct >= 85,
          hintTr: "Kapsaması zayıf odaların (Karşılama ve bekleme, Toplantı odası, Satış ve Gayrimenkul) yakınına ek AP 9120 yerleştirip Cat6A ile C9200L-48P Switch'e bağlayın.",
          stepsTr: [
            '1. Alttaki Switch/AP grubundan AP 9120 (veya 60W UPOE varsa AP 9166) seç',
            '2. Karşılama ve bekleme veya doğu/batı koridoruna ek AP yerleştir',
            "3. Kablo -> Cat6A seçip yeni AP'yi Kabin 1'deki C9200L-48P Switch'e bağla",
          ],
          action: { groupId: 'switching', toolId: 'ap-c9120', focusRoomId: 'room-26', labelTr: 'AP 9120 Seç & Karşılamaya Git →' },
        },
        {
          label: 'Tüm PoE cihazları (AP + VoIP) enerji alıyor',
          ok: unpoweredCount === 0,
          hintTr: `${unpoweredCount} cihaz PoE gücü alamıyor. C1200-24T (PoE Yok!) yerine Switch/AP grubundan C9200L-48P veya C9300-48UN koyun; DECT El Seti varsa DECT Baz bağlayın.`,
          stepsTr: [
            "1. Alttaki Switch/AP grubundan C9200L-48P aracını seç ve Kabin 1'e yerleştir",
            '2. Kabin 1’de PoE desteksiz C1200-24T varsa Sil aracıyla kaldır veya AP/VoIP kablosunu C9200L-48P’ye çek',
            "3. DECT El Seti varsa Switch/AP -> DECT Baz ekleyip Cat6 ile C9200L-48P'ye bağla",
          ],
          action: { groupId: 'switching', toolId: 'sw-c9200l-48p', focusRoomId: 'room-06', labelTr: "C9200L-48P Seç & Kabin 1'e Git →" },
        },
      ],
    },
    {
      ...DYNAMIC_STAGES[3],
      completed: switchUplinks.some((link) => link.up) && !hasLoopStorm,
      checks: [
        {
          label: 'Access Switch + L3 Collapsed Core Switch kurulu',
          ok: accessSwitches.length > 0 && cores.length > 0,
          hintTr:
            cores.length === 0
              ? "Switch/AP grubundan C9500 Core seçip Kabin 1'e yerleştirin ve Kablo -> OM4 Fiber ile C9200L-48P Switch'e bağlayın."
              : "Switch/AP grubundan C9200L-48P seçip Kabin 1'e yerleştirin ve Kablo -> OM4 Fiber ile C9500 Core'a bağlayın.",
          stepsTr:
            cores.length === 0
              ? [
                  '1. Alttaki Switch/AP grubundan C9500 Core aracını seç',
                  "2. Sistem odası içindeki Kabin 1 üzerine tıkla",
                  "3. Alttaki Kablo grubundan OM4 Fiber seçip C9200L-48P ile C9500 Core'u bağla",
                ]
              : [
                  '1. Alttaki Switch/AP grubundan C9200L-48P aracını seç',
                  "2. Sistem odası içindeki Kabin 1 üzerine tıkla",
                  "3. Kablo -> OM4 Fiber seçip C9200L-48P ile C9500 Core cihazını birbirine bağla",
                ],
          action:
            cores.length === 0
              ? { groupId: 'switching', toolId: 'core-c9500-16x', focusRoomId: 'room-06', labelTr: "C9500 Core Seç & Kabin 1'e Git →" }
              : { groupId: 'switching', toolId: 'sw-c9200l-48p', focusRoomId: 'room-06', labelTr: "C9200L-48P Seç & Kabin 1'e Git →" },
        },
        {
          label: 'Access Switch ile Core Switch arasında uplink kur',
          ok: switchUplinks.some((link) => link.up),
          hintTr: 'OM4 Fiber ile önce Access Switch’i, sonra Core Switch’i seçin.',
          action: { groupId: 'cabling', toolId: 'cable-om4', focusRoomId: 'room-06', labelTr: 'OM4 Fiber aracını seç →' },
        },
        {
          label: '0 adet L2 Broadcast Fırtınası (RSTP / LACP)',
          ok: !hasLoopStorm,
          hintTr: "Yedekli switch bağlantısında RSTP kapalı. Seç aracıyla Kabin 1'deki Switch veya C9500 Core'a tıklayıp Ayar sekmesinden RSTP veya LACP kutusunu açın.",
          stepsTr: [
            '1. Alttaki araç çubuğundan Seç aracına tıkla',
            "2. Sistem odası (Kabin 1) içindeki C9200L-48P veya C9500 Core cihazına tıkla",
            '3. Üstten Ayar sekmesine geçip Seçili Cihaz / Kablo kartında RSTP (veya LACP) kutusunu işaretle',
          ],
          action: { toolId: 'select', tab: 'config', focusRoomId: 'room-06', labelTr: 'Seç & Ayar Sekmesine Git (RSTP/LACP) →' },
        },
      ],
    },
    {
      ...DYNAMIC_STAGES[4],
      completed: hasTrunkLink && !missingTrunkAlert,
      checks: [
        {
          label: 'Access Switch ↔ Core Switch uplink’ini Trunk yap',
          ok: hasTrunkLink,
          hintTr: uplinkToConfigure
            ? 'Uplink ayarını açın ve Port Mode alanında 802.1Q Trunk seçin.'
            : 'Önce 4. adımda Access Switch ile Core Switch arasında çalışan bir uplink kurun.',
          action: uplinkToConfigure
            ? openLinkSettings(uplinkToConfigure.id)
            : { stepIndex: 3, labelTr: '4. adıma git · Switch uplink →' },
        },
        {
          label: 'VLAN trafiğini kesen Trunk uyarılarını kontrol et',
          ok: hasTrunkLink && !missingTrunkAlert,
          hintTr: 'VLAN trafiğini kesen bağlantının Port Mode ayarını kontrol edin.',
          action: missingTrunkAlert?.linkId ? openLinkSettings(missingTrunkAlert.linkId) : null,
        },
      ],
    },
    {
      ...DYNAMIC_STAGES[5],
      completed: activeIpCount > 0 && apipaCount === 0 && hasValidCidrs,
      checks: [
        {
          label: 'Bir cihazın IP almasını sağla ve adresleri kontrol et',
          ok: activeIpCount > 0 && apipaCount === 0,
          hintTr: stage6ApipaHint,
          stepsTr: stage6ApipaSteps,
          action: stage6ApipaAction,
        },
        {
          label: 'Adres alan cihazla alt ağları doğrula',
          ok: activeIpCount > 0 && hasValidCidrs,
          hintTr: 'Üstten Ayar sekmesindeki VLAN & DHCP Alt Ağları tablosunda geçersiz, çakışan veya kapasitesi dolmuş (/30 gibi) Subnet (CIDR) alanını /28 veya /27 yapın.',
          stepsTr: [
            '1. Sağ panelde üstten Ayar sekmesine geç',
            '2. VLAN & DHCP Alt Ağları tablosunda hatalı/dolmuş VLAN satırını bul (ör. VLAN 30 Finans ve İK)',
            '3. Subnet (CIDR) kutusunu geçerli ve yeterli bir bloğa genişlet (ör. 10.10.30.0/28) ve Enter bas',
          ],
          action: { tab: 'config', focusRoomId: 'room-06', labelTr: 'Ayar -> VLAN & DHCP Tablosunu Aç →' },
        },
      ],
    },
    {
      ...DYNAMIC_STAGES[6],
      completed: firewalls.length > 0 && wans.length > 0 && fwConnectedToCore && fwConnectedToWan && fwNatEnabled && hasGuestDenyAcl && hasWanPermitAcl,
      checks: [
        {
          label: stage7InfraLabel,
          ok: fwConnectedToCore && fwConnectedToWan && fwNatEnabled,
          hintTr: stage7InfraHint,
          stepsTr: stage7InfraSteps,
          action: stage7InfraAction,
        },
        {
          label: 'Misafir -> Kurumsal/Finans (VLAN 99 -> 30) engelleme ACL aktif',
          ok: fwConnectedToCore && fwConnectedToWan && hasGuestDenyAcl,
          hintTr: 'Üstten Ayar sekmesindeki Firewall ACL Kuralları tablosunda 99->30 DENY kuralının Aktif kutusunu işaretleyin (yoksa alttan VLAN 99 -> VLAN 30 -> DENY + Ekle yapın).',
          stepsTr: [
            '1. Sağ panelde üstten Ayar sekmesine geç ve Firewall ACL Kuralları kartına kaydır',
            '2. 99->30 (veya 99->100) DENY satırının solundaki Aktif kutucuğunu işaretle',
            '3. Kural listede yoksa alttaki menüden VLAN 99 -> VLAN 30 -> DENY seçip + Ekle butonuna tıkla',
          ],
          action: { tab: 'config', focusRoomId: 'room-06', labelTr: 'Ayar -> Firewall ACL Kurallarını Aç →' },
        },
        {
          label: 'İç ağ -> İnternet (WAN) çıkış izin kuralı (PERMIT) aktif',
          ok: fwConnectedToCore && fwConnectedToWan && hasWanPermitAcl,
          hintTr: 'Üstten Ayar sekmesindeki Firewall ACL Kuralları tablosunda any->wan PERMIT kuralının Aktif kutusunu işaretleyin (yoksa Any -> WAN -> PERMIT + Ekle yapın).',
          stepsTr: [
            '1. Sağ panelde üstten Ayar sekmesine geç ve Firewall ACL Kuralları kartına kaydır',
            '2. any->wan PERMIT satırının solundaki Aktif kutucuğunu işaretle',
            '3. Kural yoksa alttan Any -> WAN (İnternet) -> PERMIT seçip + Ekle butonuna tıkla',
          ],
          action: { tab: 'config', focusRoomId: 'room-06', labelTr: 'Ayar -> WAN PERMIT Kuralını Aç →' },
        },
      ],
    },
    {
      ...DYNAMIC_STAGES[7],
      completed:
        hasCadInTech &&
        tiaViolations === 0 &&
        unpoweredCount === 0 &&
        !hasLoopStorm &&
        activeIpCount > 0 &&
        apipaCount === 0 &&
        hasValidCidrs &&
        fwConnectedToCore &&
        fwConnectedToWan &&
        fwNatEnabled &&
        hasGuestDenyAcl &&
        hasWanPermitAcl &&
        packetTestPassed,
      checks: [
        {
          label: 'L1-L7 tüm ağ omurgası sağlıklı ve güvenlik politikaları aktif',
          ok: activeIpCount > 0 && apipaCount === 0 && fwConnectedToWan && hasGuestDenyAcl && hasWanPermitAcl && !hasLoopStorm,
          hintTr: 'Rehber sekmesindeki uyarılar kutusundan veya Ayar sekmesinden eksik Trunk, DHCP, NAT / PAT ve ACL ayarlarını tamamlayın.',
          stepsTr: [
            '1. Rehber sekmesindeki Uyarılar kutusunu açıp kalan hata veya uyarıları kontrol et',
            '2. Gerekirse üstten Ayar sekmesine geçip Trunk, DHCP, NAT / PAT ve ACL kurallarını doğrula',
          ],
          action: { tab: 'config', focusRoomId: 'room-06', labelTr: 'Ayar & Topolojiyi Gözden Geçir →' },
        },
        {
          label: `En az 1 uçtan uca Paket Testi başarıyla tamamlandı (${state.packetTestCount || 0} test)`,
          ok: packetTestPassed,
          hintTr: 'Üstten Paket/CLI sekmesine geçip Paket Test alt sekmesinde bir kaynak cihaz ve İnternet (8.8.8.8 - WAN) hedefi seçerek Paketi Gönder ▶ butonuna basın.',
          stepsTr: [
            '1. Sağ panelde üstten Paket/CLI sekmesine geç (Paket Test alt sekmesi açılır)',
            '2. Kaynak olarak Finans ve Muhasebe (veya Mimarlık) cihazını, hedef olarak İnternet (8.8.8.8 - WAN) seç',
            '3. Paketi Gönder ▶ butonuna tıkla ve 3B sahnede paketin Switch -> Core -> Firewall -> WAN geçişini izle',
            '4. İsteğe bağlı: CLI & Arıza alt sekmesinden vlan brief veya int status ile Cisco IOS-XE çıktısını incele',
          ],
          action: { tab: 'packet', focusRoomId: 'room-09', labelTr: 'Paket/CLI -> Canlı Paket Testini Başlat →' },
        },
      ],
    },
  ];

  return {
    scaleCfg,
    rfBand,
    nodeEval,
    linkEval,
    activeGraphAdj,
    canEdgeCarryVlan,
    roomRf,
    vlans: parsedVlans,
    alerts,
    stages,
    metrics: {
      totalNodes: state.nodes.length,
      totalLinks: state.links.length,
      endpointCount: allEndpoints.length,
      activeIpCount,
      apipaCount,
      unpoweredCount,
      tiaViolations,
      maxCopperLengthM,
      wifiCoveragePct,
      stpBlockedCount,
      lacpBundledCount,
      hasLoopStorm,
      fwReady: fwConnectedToCore && fwConnectedToWan,
      completedStages: stages.filter((s) => s.completed).length,
      totalStages: stages.length,
    },
  };
}

// ---- Hop-by-Hop OSI L1-L7 Packet Simulator ----

function findAnyActivePath(adj, linkEval, startUid, targetUid, vlanId, checkVlan = false, nodeEval = null, canEdgeCarryVlan = null) {
  const visited = new Set([startUid]);
  const queue = [{ uid: startUid, path: [{ uid: startUid, viaEdge: null }] }];
  while (queue.length > 0) {
    const { uid, path } = queue.shift();
    if (uid === targetUid) return path;
    for (const edge of adj.get(uid) || []) {
      if (!edge.up || edge.blockedStp) continue;
      if (checkVlan && nodeEval && canEdgeCarryVlan) {
        const chk = canEdgeCarryVlan(nodeEval[uid], nodeEval[edge.peerUid], edge, vlanId);
        if (!chk.ok) continue;
      }
      if (!visited.has(edge.peerUid)) {
        visited.add(edge.peerUid);
        queue.push({ uid: edge.peerUid, path: [...path, { uid: edge.peerUid, viaEdge: edge }] });
      }
    }
  }
  return null;
}

export function simulatePacket(state, sceneData, evalResult, opts) {
  const res = simulatePacketImpl(state, sceneData, evalResult, opts);
  return { ...res, ok: Boolean(res.success) };
}

function simulatePacketImpl(state, sceneData, evalResult, { srcUid, dstTarget, protocol = 'icmp' }) {
  const hops = [];
  const srcNode = state.nodes.find((n) => n.uid === srcUid);
  const srcNe = evalResult.nodeEval[srcUid];

  if (!srcNode || !srcNe) {
    return {
      success: false, protocol, srcUid, dstTarget, hops: [], failedHopIndex: -1,
      summaryTr: 'Kaynak cihaz bulunamadı.',
      explanationTr: 'Lütfen sahneye yerleştirilmiş bir kaynak cihaz seçin.',
      fixHintTr: 'Önce bir istemci cihaz seçip tekrar deneyin.',
    };
  }

  const pushHop = (layer, titleTr, detailTr, nodeUid, pos2D, ok) => {
    hops.push({ step: hops.length + 1, layer, titleTr, detailTr, nodeUid, pos2D: { x: pos2D.x, y: pos2D.y }, ok });
  };

  if (!srcNe.powered) {
    pushHop('L1/L2', `Kaynak Enerji Hatası (${srcNode.label || srcNe.model.name})`, `Cihaz PoE gücü alamadığı için (${srcNe.powerReason}) ağ kartı kapalı.`, srcUid, srcNode, false);
    return { success: false, protocol, srcUid, dstTarget, hops, failedHopIndex: 0, summaryTr: 'Paket Kaynakta Kaldı (PoE Enerji Yok)', explanationTr: 'PoE gereken cihaz enerji almadan Ethernet/Wi-Fi çerçevesi gönderemez.', fixHintTr: 'Cihazı PoE+ (30W) veya UPOE (60W) destekli uygun bir Switch portuna bağlayın.' };
  }

  if (!srcNe.linkUp) {
    const isVoipPassDown = srcNe.statusCode === 'ERR_VOIP_PASSTHROUGH_DOWN';
    const isNoDect = srcNe.statusCode === 'ERR_NO_DECT_BASE';
    pushHop(
      'L1',
      isVoipPassDown ? `VoIP Geçişi Kapalı (${srcNode.label || srcNe.model.name})` : isNoDect ? `DECT Baz İstasyonu Yok (${srcNode.label || srcNe.model.name})` : `Kaynak Bağlantı Yok (${srcNode.label || srcNe.model.name})`,
      isVoipPassDown ? 'Bilgisayarın bağlı olduğu Cisco IP Phone 8841 PoE gücü almadığı için dahili PC portu kapalı.' : isNoDect ? 'Kablosuz DECT el terminali 45m içinde çalışan bir IP DECT Baz İstasyonu bulamadı.' : srcNe.model.wifi ? 'Kablosuz istemci yeterli Wi-Fi sinyali (>= -72 dBm) bulamadı.' : 'Fiziksel kablo bağlı değil veya TIA-568 mesafe/port hatası nedeniyle hat kapalı.',
      srcUid,
      srcNode,
      false
    );
    return {
      success: false, protocol, srcUid, dstTarget, hops, failedHopIndex: 0,
      summaryTr: isVoipPassDown ? 'Paket Kaynakta Düştü (VoIP Güçsüz - Geçiş Kapalı)' : isNoDect ? 'Paket Kaynakta Düştü (DECT Baz İstasyonu Yok)' : 'Paket Kaynakta Düştü (Katman 1 Hat Kapalı)',
      explanationTr: isVoipPassDown ? 'Daisy-chain bağlantıda IP Telefon enerji almazsa arkasındaki bilgisayar da ağdan kopar.' : isNoDect ? '1.9 GHz DECT el terminalleri enerji alan bir DECT Baz İstasyonu olmadan SIP/VoIP ağına giremez.' : 'Katman 1 fiziksel veya kablosuz bağlantı kurulmadan veri gönderilemez.',
      fixHintTr: isVoipPassDown ? 'IP Telefonu PoE+ destekli Switch portuna bağlayın.' : isNoDect ? 'Koridora IP DECT Baz İstasyonu yerleştirip PoE switch portuna (VLAN 50) Cat6 ile bağla.' : srcNe.model.wifi ? 'Yakına çalışan bir Wi-Fi 6/6E AP yerleştirin.' : 'Cihazı Cat6/Cat6A kablo ile Switch veya Patch Panel portuna bağlayın (<=90m).',
    };
  }

  const srcVlan = srcNe.vlanId || 40;
  pushHop(
    'L1/L2',
    `Kaynak Çerçeve Oluşturuldu (${srcNode.label || srcNe.model.name})`,
    srcNe.dectBaseUid ? `1.9 GHz DECT radyo (${srcNe.dectDistM}m) üzerinden DECT Baz İstasyonuna (VLAN ${srcVlan}) iletildi.` : srcNe.wirelessApUid ? `Wi-Fi 6/6E (${srcNe.rfDbm} dBm) üzerinden VLAN ${srcVlan} ağına iletildi.` : srcNe.viaVoipUid ? `Masaüstü PC -> Cisco IP Phone PC Portu yönüne untagged (VLAN ${srcVlan}) çıkış yaptı.` : `Kablolu hat üzerinden VLAN ${srcVlan} etiketiyle çıkış yaptı.`,
    srcUid,
    srcNode,
    true
  );

  if (evalResult.metrics.hasLoopStorm) {
    pushHop('L2', 'L2 Broadcast Fırtınası Nedeniyle Paket Kayboldu!', 'Yedek Switch bağlantısında RSTP kapalı ve LACP kurulmadığı için ağ kilitlendi.', srcUid, srcNode, false);
    return { success: false, protocol, srcUid, dstTarget, hops, failedHopIndex: hops.length - 1, summaryTr: 'Paket L2 Döngüsünde Kayboldu (STP/LACP Eksik)', explanationTr: 'Anahtarlar arasındaki döngü MAC tablolarını bozup bant genişliğini tüketti.', fixHintTr: 'Switch üzerinde RSTP (802.1w) özelliğini açın veya yedek hatları LACP ile birleştirin.' };
  }

  const entryUid = srcNe.wirelessApUid || srcNe.dectBaseUid || srcUid;
  if (srcNe.wirelessApUid) {
    const apNode = state.nodes.find((n) => n.uid === srcNe.wirelessApUid);
    if (apNode) pushHop('L2', `Wi-Fi AP (${apNode.label || HARDWARE_CATALOG[apNode.modelId].name})`, `802.11 çerçevesi Ethernet (802.3) çerçevesine dönüştürüldü (VLAN ${srcVlan}).`, apNode.uid, apNode, true);
  } else if (srcNe.dectBaseUid) {
    const baseNode = state.nodes.find((n) => n.uid === srcNe.dectBaseUid);
    if (baseNode) pushHop('L2', `IP DECT Baz İstasyonu (${baseNode.label || HARDWARE_CATALOG[baseNode.modelId].name})`, `1.9 GHz DECT ses akışı SIP/RTP Ethernet çerçevesine dönüştürüldü (VLAN ${srcVlan}).`, baseNode.uid, baseNode, true);
  }

  if (srcNe.apipa || !srcNe.ip) {
    const firstSwEdge = (evalResult.activeGraphAdj.get(entryUid) || []).find((e) => e.up);
    const swNode = firstSwEdge ? state.nodes.find((n) => n.uid === firstSwEdge.peerUid) : srcNode;
    pushHop('L3', `IP Adresi Hatası (${srcNe.ip || 'IP Yok'} - ${srcNe.apipaReason || 'DHCP Yok'})`, 'Kaynak cihaz geçerli bir kurumsal IP alamadığı (APIPA) için ağ dışına paket yönlendiremiyor.', swNode ? swNode.uid : srcUid, swNode || srcNode, false);
    return {
      success: false, protocol, srcUid, dstTarget, hops, failedHopIndex: hops.length - 1,
      summaryTr: `Paket L3 Başlatılamadı (${srcNe.apipaReason || 'APIPA'})`,
      explanationTr: 'Geçerli bir L3 IP ve Varsayılan Ağ Geçidi olmadan yalnızca aynı alt ağda kalınır.',
      fixHintTr: srcNe.apipaReason === 'ERR_MISSING_TRUNK' ? 'Switch <-> Core arasındaki hattı 802.1Q Trunk yapın.' : srcNe.apipaReason === 'ERR_SUBNET_EXHAUSTED' ? `VLAN ${srcVlan} alt ağ maskesini büyütün (ör. /28 veya /27).` : 'L3 Core Switch (SVI) bağlayın ve ilgili VLAN için DHCP açık olsun.',
    };
  }

  const isWan = dstTarget === 'wan:8.8.8.8';
  const isInternalDns = dstTarget === 'svc:dns';
  const dstNode = !isWan && !isInternalDns ? state.nodes.find((n) => n.uid === dstTarget) : null;
  const dstNe = dstNode ? evalResult.nodeEval[dstNode.uid] : null;
  const dstVlan = isWan ? 'wan' : isInternalDns ? 100 : (dstNe?.vlanId || 40);

  const gateways = state.nodes.filter((n) => {
    const ne = evalResult.nodeEval[n.uid];
    return ne && (ne.model.category === 'core' || (ne.model.layer >= 3 && ne.model.category === 'switch' && n.config?.svisEnabled !== false) || ne.model.category === 'firewall');
  });

  if (dstNode && dstNe && dstVlan === srcVlan) {
    if (!dstNe.powered || !dstNe.linkUp || dstNe.apipa) {
      pushHop('L2/L3', `Hedef Cihaz Erişilemez (${dstNode.label || dstNe.model.name})`, 'Hedef cihaz kapalı, bağlantısız veya APIPA durumunda.', dstNode.uid, dstNode, false);
      return { success: false, protocol, srcUid, dstTarget, hops, failedHopIndex: hops.length - 1, summaryTr: 'Hedef Cihaza Ulaşılamadı', explanationTr: 'Aynı VLAN içindeki hedef cihazın fiziksel veya IP durumu hatalı.', fixHintTr: 'Hedef cihazın kablo, PoE ve IP durumunu kontrol edin.' };
    }
    const dstEntry = dstNe.wirelessApUid || dstNe.dectBaseUid || dstNode.uid;
    const l2Path = findAnyActivePath(evalResult.activeGraphAdj, evalResult.linkEval, entryUid, dstEntry, srcVlan, true, evalResult.nodeEval, evalResult.canEdgeCarryVlan);
    if (l2Path) {
      for (let i = 1; i < l2Path.length; i++) {
        const nObj = state.nodes.find((x) => x.uid === l2Path[i].uid);
        if (!nObj) continue;
        const isVoipPass = nObj.modelId === 'ep-voip' && nObj.uid !== dstNode.uid;
        pushHop('L2', isVoipPass ? `Cisco IP Phone 8841 Dahili PC Portu (${nObj.label || 'VoIP'})` : `Switch İletimi (${nObj.label || HARDWARE_CATALOG[nObj.modelId].name})`, isVoipPass ? `Untagged VLAN ${srcVlan} PC trafiği telefonun dahili 1GbE anahtarından geçirildi.` : `Aynı VLAN (${srcVlan}) içinde MAC tablosuyla doğrudan iletildi.`, nObj.uid, nObj, true);
      }
      if (dstNe.wirelessApUid || dstNe.dectBaseUid) {
        pushHop('L7', `Hedefe Teslim (${dstNode.label || dstNe.model.name} · ${dstNe.ip})`, `${protocol.toUpperCase()} paketi aynı VLAN üzerinden kablosuz ulaştı.`, dstNode.uid, dstNode, true);
      }
      return { success: true, protocol, srcUid, dstTarget, hops, failedHopIndex: -1, summaryTr: `Başarılı: ${srcNe.ip} -> ${dstNe.ip} (Aynı VLAN ${srcVlan})`, explanationTr: 'Aynı VLAN içindeki trafik L3 yönlendirmeye gerek duymadan Katman 2 Switch üzerinden ulaştı.', fixHintTr: '' };
    }
  }

  let l3Path = null;
  let gwNode = null;
  for (const g of gateways) {
    const p = findAnyActivePath(evalResult.activeGraphAdj, evalResult.linkEval, entryUid, g.uid, srcVlan, true, evalResult.nodeEval, evalResult.canEdgeCarryVlan);
    if (p) {
      l3Path = p;
      gwNode = g;
      break;
    }
  }
  if (!l3Path || !gwNode) {
    pushHop('L3', 'L3 Ağ Geçidine (SVI) Rota Bulunamadı', `VLAN ${srcVlan} trafiği 802.1Q Trunk veya kablo eksikliği nedeniyle L3 Core Switch’e ulaşamadı.`, srcUid, srcNode, false);
    return { success: false, protocol, srcUid, dstTarget, hops, failedHopIndex: hops.length - 1, summaryTr: 'L3 Ağ Geçidine Ulaşılamadı', explanationTr: 'Farklı VLAN veya internet trafiği için L3 SVI ağ geçidine geçerli bir Trunk yolu gerekir.', fixHintTr: 'Access Switch <-> Core Switch bağlantısını 802.1Q Trunk yapın.' };
  }

  for (let i = 1; i < l3Path.length; i++) {
    const stepNode = state.nodes.find((x) => x.uid === l3Path[i].uid);
    if (!stepNode) continue;
    const isGw = stepNode.uid === gwNode.uid;
    const isVoipPass = stepNode.modelId === 'ep-voip';
    pushHop(
      isGw ? 'L3 SVI' : isVoipPass ? 'L2' : 'L2 802.1Q',
      isGw ? `L3 SVI Yönlendirme (${stepNode.label || HARDWARE_CATALOG[stepNode.modelId].name})` : isVoipPass ? `Cisco IP Phone 8841 Dahili PC Portu (${stepNode.label || 'VoIP'})` : `802.1Q Trunk (${stepNode.label || HARDWARE_CATALOG[stepNode.modelId].name})`,
      isGw ? `Kaynak ${srcNe.ip} (VLAN ${srcVlan}) -> Hedef VLAN ${dstVlan} için SVI yönlendirmesi yapıldı.` : isVoipPass ? `Untagged VLAN ${srcVlan} PC trafiği telefonun dahili 1GbE anahtarından uplink portuna aktarıldı.` : `VLAN ${srcVlan} etiketli çerçeve 802.1Q Trunk üzerinden taşındı.`,
      stepNode.uid,
      stepNode,
      true
    );
  }

  const fwNode = state.nodes.find((n) => HARDWARE_CATALOG[n.modelId]?.category === 'firewall') || null;
  const fwPath = fwNode ? findAnyActivePath(evalResult.activeGraphAdj, evalResult.linkEval, gwNode.uid, fwNode.uid, srcVlan, false, evalResult.nodeEval) : null;
  const protoMatches = (ruleProto, pktProto) => {
    if (ruleProto === 'any') return true;
    if (pktProto === 'dns') return ruleProto === 'udp/53';
    if (pktProto === 'https') return ruleProto === 'tcp/443';
    if (pktProto === 'smb') return ruleProto === 'tcp/445';
    return ruleProto === pktProto;
  };

  if (fwNode && fwPath) {
    for (const rule of state.acls || []) {
      if (!rule.enabled) continue;
      const srcMatch = rule.srcVlan === 'any' || rule.srcVlan === srcVlan;
      const dstMatch = rule.dstVlan === 'any' || rule.dstVlan === dstVlan;
      if (srcMatch && dstMatch && protoMatches(rule.protocol, protocol)) {
        if (rule.action === 'deny') {
          pushHop('L4/L7 ACL', `Firewall Engelledi (${rule.name})`, `Kural: VLAN ${rule.srcVlan} -> ${rule.dstVlan} (${rule.protocol}) = DENY.`, fwNode.uid, fwNode, false);
          return { success: false, protocol, srcUid, dstTarget, hops, failedHopIndex: hops.length - 1, summaryTr: `Firewall ACL Tarafından Engellendi (${rule.name})`, explanationTr: `Güvenlik politikası gereği VLAN ${srcVlan} -> ${dstVlan} (${protocol.toUpperCase()}) trafiği reddedildi.`, fixHintTr: 'Bu engelleme istenmeyen bir arıza ise Ayarlar > Firewall ACL sekmesinden kuralı düzenleyin.' };
        }
        break;
      }
    }
    pushHop('L4/L7 NGFW', `Firewall Onayladı (${fwNode.label || HARDWARE_CATALOG[fwNode.modelId].name})`, `Güvenlik duvarı ACL denetiminden geçti${isWan ? ' (Source NAT uygulandı)' : ''}.`, fwNode.uid, fwNode, true);
  }

  if (isWan) {
    const wanNode = state.nodes.find((n) => HARDWARE_CATALOG[n.modelId]?.category === 'wan') || null;
    if (!fwNode || !fwPath) {
      pushHop('L4/L7', 'Güvenlik Duvarı (Firewall) Eksik veya Bağlı Değil', 'İnternet çıkışı için L3 Core -> Cisco Secure Firewall 3105 bağlantısı kurulmalıdır.', gwNode.uid, gwNode, false);
      return { success: false, protocol, srcUid, dstTarget, hops, failedHopIndex: hops.length - 1, summaryTr: 'WAN Çıkışı Başarısız (Firewall Bağlı Değil)', explanationTr: 'Kurumsal ağ internet çıkışı için Firewall NAT katmanına ihtiyaç duyar.', fixHintTr: 'Sistem Odası içine Cisco Secure Firewall 3105 koyup L3 Core Switch ile bağlayın.' };
    }
    const wanPath = wanNode ? findAnyActivePath(evalResult.activeGraphAdj, evalResult.linkEval, fwNode.uid, wanNode.uid, 100, false, evalResult.nodeEval) : null;
    if (!wanNode || !wanPath) {
      pushHop('L3 WAN', 'ISP WAN Hattı Bağlı Değil', 'Firewall dış internet (ISP Metro Fiber Router / ONT) cihazına bağlı değil.', fwNode.uid, fwNode, false);
      return { success: false, protocol, srcUid, dstTarget, hops, failedHopIndex: hops.length - 1, summaryTr: 'İnternet Erişimi Yok (ISP WAN Bağlı Değil)', explanationTr: 'Firewall WAN arayüzü dış hat sonlandırma cihazına ulaşamıyor.', fixHintTr: 'ISP Metro Fiber Router / ONT yerleştirip Firewall ile Cat6A/OM4 bağlayın.' };
    }
    pushHop('L7 WAN', 'İnternet Hedefine Ulaşıldı (8.8.8.8)', `${srcNe.ip} -> NAT -> ISP WAN üzerinden ${protocol.toUpperCase()} yanıtı başarıyla döndü.`, wanNode.uid, wanNode, true);
    return { success: true, protocol, srcUid, dstTarget, hops, failedHopIndex: -1, summaryTr: `Başarılı: ${srcNe.ip} -> NAT -> İnternet (8.8.8.8)`, explanationTr: 'İstemci tüm L1-L7 katmanlarını, SVI yönlendirmesini ve Firewall NAT denetimini geçerek internete ulaştı.', fixHintTr: '' };
  }

  if (isInternalDns) {
    pushHop('L7 DNS', 'İç DNS Sunucusu Yanıt Verdi (10.10.100.10)', 'Sistem Odası VLAN 100 içindeki iç DNS servisi sorguyu çözümledi.', gwNode.uid, gwNode, true);
    return { success: true, protocol, srcUid, dstTarget, hops, failedHopIndex: -1, summaryTr: `Başarılı: ${srcNe.ip} -> İç DNS (10.10.100.10)`, explanationTr: 'DNS sorgusu VLANlar arası yönlendirme ve Firewall ACL kurallarını geçerek yanıt aldı.', fixHintTr: '' };
  }

  if (!dstNode || !dstNe || !dstNe.powered || !dstNe.linkUp || dstNe.apipa) {
    pushHop('L3/L7', `Hedef Cihaz Ulaşılamaz (${dstNode ? dstNode.label : dstTarget})`, 'Hedef cihaz enerji almıyor, kablosu kopuk veya APIPA adresinde.', dstNode ? dstNode.uid : gwNode.uid, dstNode || gwNode, false);
    return { success: false, protocol, srcUid, dstTarget, hops, failedHopIndex: hops.length - 1, summaryTr: 'Hedef Cihaza Teslim Edilemedi', explanationTr: 'Kaynak paket yönlendirildi ancak hedef cihazın L1/L2/L3 durumu sorunlu.', fixHintTr: 'Hedef cihazın PoE, kablo ve DHCP IP durumunu düzeltin.' };
  }

  const dstEntry = dstNe.wirelessApUid || dstNe.dectBaseUid || dstNode.uid;
  const downPath = findAnyActivePath(evalResult.activeGraphAdj, evalResult.linkEval, gwNode.uid, dstEntry, dstVlan, true, evalResult.nodeEval, evalResult.canEdgeCarryVlan);
  if (!downPath) {
    pushHop('L2/L3', `Hedef VLAN (${dstVlan}) Yolu Kapalı`, `L3 Core Switch'ten ${dstNode.label || dstNe.model.name} (VLAN ${dstVlan}) yönüne giden Trunk/kablo yolu eksik.`, gwNode.uid, gwNode, false);
    return { success: false, protocol, srcUid, dstTarget, hops, failedHopIndex: hops.length - 1, summaryTr: `Hedef VLAN ${dstVlan} Yolunda Kopukluk`, explanationTr: 'Hedef cihazın bağlı olduğu anahtar ile çekirdek arasında 802.1Q Trunk veya kablo yok.', fixHintTr: 'Hedef tarafındaki Switch <-> Core uplink hattını 802.1Q Trunk yapın.' };
  }

  for (let i = 1; i < downPath.length; i++) {
    const nObj = state.nodes.find((x) => x.uid === downPath[i].uid);
    if (!nObj) continue;
    const isVoipPass = nObj.modelId === 'ep-voip' && nObj.uid !== dstNode.uid;
    pushHop(
      nObj.uid === dstNode.uid ? 'L7' : 'L2',
      nObj.uid === dstNode.uid ? `Hedefe Teslim (${nObj.label || dstNe.model.name} · ${dstNe.ip})` : isVoipPass ? `Cisco IP Phone 8841 Dahili PC Portu (${nObj.label || 'VoIP'})` : `Dağıtım (${nObj.label || HARDWARE_CATALOG[nObj.modelId].name})`,
      nObj.uid === dstNode.uid ? `${protocol.toUpperCase()} paketi VLAN ${srcVlan} -> VLAN ${dstVlan} üzerinden başarıyla teslim edildi.` : isVoipPass ? `Untagged VLAN ${dstVlan} paketi telefonun PC portuna iletildi.` : `Paket hedef VLAN ${dstVlan} alt ağına iletildi.`,
      nObj.uid,
      nObj,
      true
    );
  }
  if (dstNe.wirelessApUid || dstNe.dectBaseUid) {
    pushHop('L7', `Kablosuz Teslim (${dstNode.label || dstNe.model.name} · ${dstNe.ip})`, `${protocol.toUpperCase()} paketi ${dstNe.dectBaseUid ? '1.9 GHz DECT' : 'Wi-Fi'} üzerinden teslim edildi.`, dstNode.uid, dstNode, true);
  }
  return { success: true, protocol, srcUid, dstTarget, hops, failedHopIndex: -1, summaryTr: `Başarılı: ${srcNe.ip} (VLAN ${srcVlan}) -> ${dstNe.ip} (VLAN ${dstVlan})`, explanationTr: 'Paket L2 erişim, 802.1Q Trunk, L3 SVI yönlendirme ve Firewall denetiminden başarıyla geçti.', fixHintTr: '' };
}

// ---- Virtual Cisco IOS-XE CLI ----

export function generateCiscoCli(state, sceneData, evalResult, nodeUid) {
  const node = state.nodes.find((n) => n.uid === nodeUid);
  if (!node) return '! Secili ag cihazi bulunamadi.';
  const ne = evalResult.nodeEval[nodeUid];
  const hostname = (node.label || ne.model.name).replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-|-$/g, '').slice(0, 24);
  const lines = [
    `! SyscureCorp Dinamik Konfigurasyon - ${ne.model.name}`,
    `hostname ${hostname || 'SYSCURE-NODE'}`,
    `spanning-tree mode ${node.config?.stpEnabled === false ? 'disabled ! UYARI: L2 Dongu Riski' : 'rapid-pvst'}`,
    '!',
  ];
  for (const v of evalResult.vlans) {
    lines.push(`vlan ${v.id}`, ` name ${v.name}`, '!');
  }
  if (ne.model.layer >= 3 && node.config?.svisEnabled !== false) {
    lines.push('ip routing');
    for (const v of evalResult.vlans) {
      if (!v.parsed) continue;
      lines.push(`interface Vlan${v.id}`, ` description ${v.name}`, ` ip address ${v.parsed.gatewayStr} ${v.parsed.maskStr}`, ' no shutdown', '!');
    }
  }
  let gi = 1;
  for (const edge of evalResult.activeGraphAdj.get(nodeUid) || []) {
    const peer = state.nodes.find((x) => x.uid === edge.peerUid);
    const ifName = edge.linkIds.some((id) => evalResult.linkEval[id]?.cableType === 'om4') ? `TenGigabitEthernet1/1/${gi}` : `GigabitEthernet1/0/${gi}`;
    gi += 1;
    lines.push(`interface ${ifName}`, ` description Link -> ${peer ? peer.label || peer.modelId : edge.peerUid}`);
    if (edge.mode === 'trunk') {
      lines.push(' switchport mode trunk', ` switchport trunk allowed vlan ${(edge.allowedVlans || []).join(',')}`);
    } else {
      lines.push(' switchport mode access', ` switchport access vlan ${edge.vlanId || 40}`);
      if (edge.voiceVlan != null) {
        lines.push(` switchport voice vlan ${edge.voiceVlan}`, ' mls qos trust cos');
      }
    }
    if (edge.lacpBundled) lines.push(' channel-group 1 mode active');
    lines.push('!');
  }
  if (ne.model.category === 'firewall') {
    for (const acl of state.acls || []) {
      if (!acl.enabled) continue;
      lines.push(`access-list OUTSIDE_IN extended ${acl.action} ${acl.protocol} vlan${acl.srcVlan} vlan${acl.dstVlan} ! ${acl.name}`);
    }
  }
  lines.push('end');
  return lines.join('\n');
}

export function runVirtualCli(state, sceneData, evalResult, nodeUid, commandStr) {
  const cmd = String(commandStr || '').trim().toLowerCase();
  const node = state.nodes.find((n) => n.uid === nodeUid);
  const ne = node ? evalResult.nodeEval[nodeUid] : null;
  if (!node || !ne) return '% Hata: Lütfen önce bir Switch, Core Switch veya Firewall seçin.';
  if (cmd === 'help' || cmd === '?') {
    return ['Desteklenen Cisco IOS-XE Komutları:', '  show vlan brief', '  show interfaces status', '  show interfaces trunk', '  show power inline', '  show spanning-tree', '  show etherchannel summary', '  show ip interface brief', '  show ip route', '  show access-lists', '  show running-config'].join('\n');
  }
  if (cmd === 'show running-config') return generateCiscoCli(state, sceneData, evalResult, nodeUid);
  if (cmd === 'show vlan brief') {
    const out = ['VLAN Name                             Status    Ports', '---- -------------------------------- --------- -------------------------------'];
    for (const v of evalResult.vlans) out.push(`${String(v.id).padEnd(4, ' ')} ${v.name.slice(0, 32).padEnd(32, ' ')} active    (${v.assignedCount}/${v.maxClientHosts} IP)`);
    return out.join('\n');
  }
  if (cmd === 'show interfaces status') {
    const out = ['Port       Name               Status       Vlan       Duplex  Speed Type'];
    const adj = evalResult.activeGraphAdj.get(nodeUid) || [];
    if (adj.length === 0) out.push('(Bagli aktif port yok)');
    let idx = 1;
    for (const e of adj) {
      const peer = state.nodes.find((x) => x.uid === e.peerUid);
      const le = evalResult.linkEval[e.linkIds[0]];
      const port = le?.cableType === 'om4' ? `Te1/1/${idx}` : `Gi1/0/${idx}`;
      const status = e.loopStorm ? 'err-loop' : e.blockedStp ? 'stp-blk' : e.up ? 'connected' : 'notconnect';
      const vlanCol = e.mode === 'trunk' ? 'trunk' : e.voiceVlan != null ? `${e.vlanId || 40},${e.voiceVlan}` : String(e.vlanId || 40);
      const speed = le?.cableType === 'om4' || le?.cableType === 'cat6a' ? 'a-10G' : 'a-1000';
      out.push(`${port.padEnd(10, ' ')} ${(peer?.label || peer?.modelId || '').slice(0, 18).padEnd(18, ' ')} ${status.padEnd(12, ' ')} ${vlanCol.padEnd(10, ' ')} a-full  ${speed} ${le?.cableType || 'rj45'}`);
      idx += 1;
    }
    return out.join('\n');
  }
  if (cmd === 'show interfaces trunk') {
    const trunks = (evalResult.activeGraphAdj.get(nodeUid) || []).filter((e) => e.mode === 'trunk');
    if (trunks.length === 0) return '% Uyari: Bu cihazda yapilandirilmis hicbir 802.1Q Trunk portu yok!';
    const out = ['Port        Mode             Encapsulation  Status        Native vlan', 'Port        Vlans allowed on trunk'];
    trunks.forEach((e, idx) => {
      const port = `Te1/1/${idx + 1}`;
      out.push(`${port.padEnd(11, ' ')} on               802.1q         ${e.up ? 'trunking' : 'down'}      1`);
      out.push(`${port.padEnd(11, ' ')} ${(e.allowedVlans || []).join(',')}`);
    });
    return out.join('\n');
  }
  if (cmd === 'show power inline') {
    if (ne.poeBudgetW <= 0) return `Available:0.0(w)  Used:0.0(w)  Remaining:0.0(w)\n% UYARI: ${ne.model.name} PoE donanimina sahip degil!`;
    const rem = Math.max(0, ne.poeBudgetW - ne.poeUsedW).toFixed(1);
    const out = [`Available:${ne.poeBudgetW.toFixed(1)}(w)  Used:${ne.poeUsedW.toFixed(1)}(w)  Remaining:${rem}(w)`, 'Interface Admin  Oper       Power   Device              Class Max', '--------- ------ ---------- ------- ------------------- ----- ----'];
    let idx = 1;
    for (const e of evalResult.activeGraphAdj.get(nodeUid) || []) {
      const pNe = evalResult.nodeEval[e.peerUid];
      if (!pNe?.model.poeRequired) continue;
      const oper = pNe.powered ? (pNe.degraded ? 'degraded' : 'on') : 'power-deny';
      const draw = pNe.powered ? (pNe.degraded ? ne.model.maxPoePerPortW : pNe.model.poeDrawW) : 0;
      out.push(`${('Gi1/0/' + idx).padEnd(9, ' ')} auto   ${oper.padEnd(10, ' ')} ${draw.toFixed(1).padEnd(7, ' ')} ${pNe.model.name.slice(0, 19).padEnd(19, ' ')} 4     ${ne.model.maxPoePerPortW.toFixed(1)}`);
      idx += 1;
    }
    return out.join('\n');
  }
  if (cmd === 'show spanning-tree') {
    if (node.config?.stpEnabled === false) return '% Spanning tree protocol is DISABLED (L2 Loop Danger!).';
    const out = ['VLAN0010', '  Spanning tree enabled protocol rstp', 'Interface        Role Sts Cost      Prio.Nbr Type', '---------------- ---- --- --------- -------- --------------------------------'];
    let idx = 1;
    for (const e of evalResult.activeGraphAdj.get(nodeUid) || []) {
      out.push(`${('Te1/1/' + idx).padEnd(16, ' ')} ${e.blockedStp ? 'Altn' : 'Desg'} ${e.blockedStp ? 'BLK' : e.up ? 'FWD' : 'DWN'} 2         128.${idx}    P2p ${e.lacpBundled ? '(LACP Po1)' : ''}`);
      idx += 1;
    }
    return out.join('\n');
  }
  if (cmd === 'show etherchannel summary') {
    const bundled = (evalResult.activeGraphAdj.get(nodeUid) || []).filter((e) => e.lacpBundled);
    if (bundled.length === 0) return 'Number of channel-groups in use: 0\n(LACP Port-Channel olusturulmamis)';
    return ['Group  Port-channel  Protocol    Ports', '------+-------------+-----------+-----------------------------------------------', `1      Po1(SU)         LACP      ${bundled.map((_, i) => `Te1/1/${i + 1}(P)`).join(' ')}`].join('\n');
  }
  if (cmd === 'show ip interface brief') {
    const out = ['Interface              IP-Address      OK? Method Status                Protocol'];
    if (ne.model.layer >= 3 && node.config?.svisEnabled !== false) {
      for (const v of evalResult.vlans) if (v.parsed) out.push(`${('Vlan' + v.id).padEnd(22, ' ')} ${v.parsed.gatewayStr.padEnd(15, ' ')} YES manual up                    up`);
    } else {
      out.push('Vlan1                  unassigned      YES unset  up                    up');
    }
    return out.join('\n');
  }
  if (cmd === 'show ip route') {
    if (ne.model.layer < 3 || node.config?.svisEnabled === false) return '% IP routing is disabled on this L2 device.';
    const out = ['Codes: C - connected, S - static, * - candidate default', ''];
    for (const v of evalResult.vlans) if (v.parsed) out.push(`C        ${v.parsed.cidr} is directly connected, Vlan${v.id}`);
    if (evalResult.metrics.fwReady) out.push('S*       0.0.0.0/0 [1/0] via Firewall-3105 (WAN NAT)');
    return out.join('\n');
  }
  if (cmd === 'show access-lists') {
    const out = ['Extended IP access list SYSCURE_POLICY'];
    (state.acls || []).forEach((r, i) => out.push(`    ${(i + 1) * 10} ${r.action} ${r.protocol} vlan${r.srcVlan} vlan${r.dstVlan} (${r.enabled ? 'active' : 'disabled'} - ${r.name})`));
    return out.join('\n');
  }
  return `% Bilinmeyen komut: "${commandStr}". Desteklenen komutlar için "help" yazın.`;
}

// ---- Starter Presets & Fault Injection ----

export function buildReferenceStarterState(sceneData, presetKind = 'guided-demo') {
  const base = createInitialStudioState();
  if (presetKind === 'empty') return base;

  const deskById = new Map(sceneData.desks.map((d) => [d.id, d]));
  const roomById = new Map(sceneData.rooms.map((r) => [r.id, r]));
  const addNode = (uid, modelId, roomId, x, y, label, extra = {}) => {
    base.nodes.push({
      uid,
      modelId,
      roomId,
      x,
      y,
      label,
      config: {
        stpEnabled: true,
        lacpEnabled: false,
        svisEnabled: HARDWARE_CATALOG[modelId]?.layer >= 3,
        natEnabled: HARDWARE_CATALOG[modelId]?.category === 'firewall',
        ...(extra.config || {}),
      },
      ...extra,
    });
  };
  const addLink = (id, fromUid, toUid, cableType, mode = 'access', vlanId = 40, extra = {}) => {
    base.links.push({
      id,
      fromUid,
      toUid,
      cableType,
      mode,
      vlanId,
      allowedVlans: mode === 'trunk' ? base.vlans.map((v) => v.id) : null,
      lacpGroup: 0,
      ...extra,
    });
  };

  addNode('mdf-patch', 'pas-patch48', 'room-06', 1874.5, 153.82, 'MDF Patch Panel 48P');
  addNode('sw-access-1', 'sw-c9200l-48p', 'room-06', 1874.5, 153.82, 'Access-SW-01 (9200L-48P)');
  addNode('core-1', 'core-c9500-16x', 'room-06', 1874.5, 153.82, 'Core-SW-01 (9500-16X)');
  addNode('fw-1', 'fw-secure-3105', 'room-06', 1874.5, 153.82, 'NGFW-3105');
  addNode('wan-1', 'wan-isp-ont', 'room-06', 1874.5, 153.82, 'ISP-Metro-WAN');

  addLink('lnk-patch-sw', 'mdf-patch', 'sw-access-1', 'cat6a', 'trunk', 10);
  addLink('lnk-sw-core', 'sw-access-1', 'core-1', 'om4', 'trunk', 10);
  addLink('lnk-core-fw', 'core-1', 'fw-1', 'om4', 'trunk', 100);
  addLink('lnk-fw-wan', 'fw-1', 'wan-1', 'cat6a', 'access', 100);

  const placeDeskEndpoint = (uid, modelId, deskId, vlanId, cableType = 'cat6', extraLink = {}) => {
    const d = deskById.get(deskId);
    if (!d) return;
    const spec = getDeskSlotSpec(modelId);
    const cx = d.rect.x + d.rect.w / 2 + spec.dx;
    const cy = d.rect.y + d.rect.h / 2 + spec.dy;
    addNode(uid, modelId, d.roomId, cx, cy, `${d.code} ${d.name}`, { deskId: d.id, slot: spec.slot, vlanId });
    if (cableType) addLink(`lnk-${uid}`, uid, 'mdf-patch', cableType, 'access', vlanId, extraLink);
  };

  placeDeskEndpoint('ep-p004', 'ep-cad', 'P004', 20, 'cat6a');
  placeDeskEndpoint('ep-p005', 'ep-cad', 'P005', 20, 'cat6a');

  placeDeskEndpoint('ep-p026-voip', 'ep-voip', 'P026', 50, 'cat6', { vlanId: 30, voiceVlan: 50 });
  placeDeskEndpoint('ep-p026', 'ep-desktop', 'P026', 30, null);
  addLink('lnk-p026-daisy', 'ep-p026', 'ep-p026-voip', 'cat6', 'access', 30);

  placeDeskEndpoint('ep-p027', 'ep-desktop', 'P027', 30, 'cat6');
  placeDeskEndpoint('ep-p028', 'ep-desktop', 'P028', 30, 'cat6');
  placeDeskEndpoint('ep-p032', 'ep-voip', 'P032', 50, 'cat6', { vlanId: 50, voiceVlan: 50 });
  placeDeskEndpoint('ep-p022', 'ep-laptop', 'P022', 40, null);
  placeDeskEndpoint('ep-p041', 'ep-desktop', 'P041', 10, 'cat6');
  placeDeskEndpoint('ep-p039-dect', 'ep-dect', 'P039', 50, null);

  addNode('ap-dect-1', 'ap-dect-base', null, 1180, 283, 'DECT-Baz-01 (1.9 GHz)', { vlanId: 50 });
  addLink('lnk-dect-1', 'ap-dect-1', 'sw-access-1', 'cat6', 'access', 50, { voiceVlan: 50 });

  addNode('ep-mfp-1', 'ep-mfp', null, 1005, 283, 'Koridor Ortak MFP', { vlanId: 40 });
  addLink('lnk-mfp-1', 'ep-mfp-1', 'mdf-patch', 'cat6', 'access', 40);

  addNode('ap-west', 'ap-c9120', null, 520, 495, 'AP-Bati (9120AXI)', { vlanId: 40 });
  addLink('lnk-ap-west', 'ap-west', 'sw-access-1', 'cat6a', 'trunk', 40);
  addNode('ap-east', 'ap-c9120', null, 1320, 495, 'AP-Dogu (9120AXI)', { vlanId: 40 });
  addLink('lnk-ap-east', 'ap-east', 'sw-access-1', 'cat6a', 'trunk', 40);

  if (roomById.get('room-23')) {
    addNode('ap-lobby', 'ap-c9120', null, 600, 707, 'AP-Giris-Toplanti (9120AXI)', { vlanId: 99 });
    addLink('lnk-ap-lobby', 'ap-lobby', 'sw-access-1', 'cat6a', 'trunk', 99);
  }

  return base;
}

export function applyFaultChallenge(currentState, sceneData, faultId) {
  const hasCore = (currentState?.nodes || []).some((n) => HARDWARE_CATALOG[n.modelId]?.category === 'core');
  const hasEndpoints = (currentState?.nodes || []).some((n) => HARDWARE_CATALOG[n.modelId]?.category === 'endpoint');
  const next =
    hasCore && hasEndpoints
      ? JSON.parse(JSON.stringify(currentState))
      : buildReferenceStarterState(sceneData, 'guided-demo');

  next.activeFault = faultId;
  next.packetTestCount = 0;
  next.lastPacketTestOk = false;

  if (faultId === 'poe-overload') {
    for (const n of next.nodes) {
      if (HARDWARE_CATALOG[n.modelId]?.category === 'switch') {
        n.modelId = 'sw-c1200-24t';
        n.label = 'Access-SW-01 (C1200 Non-PoE!)';
      }
    }
  } else if (faultId === 'missing-trunk') {
    for (const l of next.links) {
      const uCat = HARDWARE_CATALOG[next.nodes.find((n) => n.uid === l.fromUid)?.modelId]?.category;
      const vCat = HARDWARE_CATALOG[next.nodes.find((n) => n.uid === l.toUid)?.modelId]?.category;
      if ((uCat === 'switch' && vCat === 'core') || (uCat === 'core' && vCat === 'switch')) {
        l.mode = 'access';
        l.vlanId = 1;
        l.allowedVlans = null;
      }
    }
  } else if (faultId === 'subnet-exhausted') {
    const v30 = next.vlans.find((v) => v.id === 30);
    if (v30) v30.subnet = '10.10.30.0/30';
  } else if (faultId === 'acl-blocks-dns') {
    next.acls.unshift({
      id: 'acl-fault-dns',
      name: 'HATALI KURAL: Tum DNS (UDP 53) Engeli',
      srcVlan: 'any',
      dstVlan: 'any',
      protocol: 'udp/53',
      action: 'deny',
      enabled: true,
    });
  } else if (faultId === 'stp-loop-or-cut') {
    const sw = next.nodes.find((n) => HARDWARE_CATALOG[n.modelId]?.category === 'switch');
    const core = next.nodes.find((n) => HARDWARE_CATALOG[n.modelId]?.category === 'core');
    if (sw && core) {
      sw.config = { ...(sw.config || {}), stpEnabled: false, lacpEnabled: false };
      core.config = { ...(core.config || {}), stpEnabled: false, lacpEnabled: false };
      next.links.push({
        id: `lnk-loop-${Date.now()}`,
        fromUid: sw.uid,
        toUid: core.uid,
        cableType: 'om4',
        mode: 'trunk',
        vlanId: 10,
        allowedVlans: next.vlans.map((v) => v.id),
        lacpGroup: 0,
      });
    }
  }
  return next;
}

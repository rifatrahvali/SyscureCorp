import type { GuideCatalog } from './guide-contract';

/**
 * Rehber kataloğu: oryantasyon + APP-06.3 dilimi + APP-07.2 ağ adımları.
 *
 * Oryantasyon bir BT dersi değildir ve BT tasarım kararı içermez; arama, seçim
 * ve kart davranışlarını öğretir. Ağ adımları onaylı BT planındaki değerleri
 * (VLAN/IP/ACL) kullanır ve motor değerlendirmesiyle doğrulanır. Katalog
 * revizyonu değiştiğinde eski kayıtlar uyumsuz sayılır ve sessizce taşınmaz.
 */
export const guideCatalog: GuideCatalog = {
  revision: 'network-1',
  steps: [
    {
      id: 'workspace-orientation-1',
      title: 'Çalışma alanını tanı',
      module: 'diagnostics',
      goal: 'Ofiste kişi, birim ve oda aramayı ve seçim kartını kullanmayı öğren.',
      prerequisites: [],
      explanation:
        'Bu çalışma alanındaki herkes aynı ofisi paylaşır. Dersler ilerledikçe bu ofise cihazlar, bağlantılar ve hizmetler eklenir; önce kişileri ve odaları bulmayı öğren.',
      instruction: 'Üstteki arama kutusuna bir kişinin adını yazın, sonucu seçin ve kartı inceleyin.',
      expectedResult: 'Seçilen kişinin kartı görünür ve masası sahnede vurgulanır.',
      help: 'Sonuç çıkmazsa kişinin tam adını, birim kodunu veya oda adını deneyin.',
      successCriterion: { checkId: 'orientation-person-selected' },
    },
    {
      id: 'network-slice-1',
      title: 'İlk cihazı yerleştir ve bağla',
      module: 'network',
      goal: 'Bir masaya masaüstü cihazı yerleştirip erişim anahtarına bağla.',
      prerequisites: ['workspace-orientation-1'],
      explanation:
        'Bu ilk uygulama dilimidir: tek masaüstü cihaz ve tek erişim anahtarı (Access-SW-01) kullanılır. Tam topoloji, oda anahtarları ve adresleme APP-07\'de adım adım kurulacaktır.',
      instruction: 'Önce bir kişi/masayı seçin, Yapılandır alanındaki yerleştirme eylemiyle cihazı o masaya yerleştirin; ardından anahtara bağlayın.',
      expectedResult: 'Seçilen masadaki cihaz görünür, cihaz Access-SW-01\'e bağlıdır ve bağlantı motor doğrulamasından geçer.',
      help: 'Cihaz yerleştirmek için önce sahneden bir masa seçin. Bağlantı hatası alırsanız hata metnindeki ilk eylemi izleyin.',
      successCriterion: { checkId: 'network-slice-device-linked' },
    },
    {
      id: 'network-endpoints-44',
      title: '44 masaya uç cihazları yerleştir',
      module: 'network',
      goal: 'Şirketin tüm masalarına masaüstü uç cihazı yerleştir.',
      prerequisites: ['network-slice-1'],
      explanation:
        'İlk dilimde tek masaya cihaz yerleştirdin. Şimdi aynı uç cihazı 44 masanın tamamına yerleştir: her masada çalışan kişi, o masadan ağa bağlanacaktır.',
      instruction: 'Yapılandır alanındaki tüm masalara yerleştirme eylemini kullanın ya da seçili masaya tek tek cihaz yerleştirin.',
      expectedResult: '44 masanın tamamında masaüstü uç cihazı vardır.',
      help: 'Eksik masa varsa arama ile masayı seçip seçili masaya yerleştirme yapın ya da tümünü toplu yerleştirin.',
      successCriterion: { checkId: 'network-endpoints-44-placed' },
    },
    {
      id: 'network-cabling',
      title: 'Kablolama: oda anahtarlarına bağla',
      module: 'network',
      goal: 'Her oda için erişim anahtarı ekleyip uç cihazları odalarının anahtarına bağla.',
      prerequisites: ['network-endpoints-44'],
      explanation:
        'Uç cihazlar doğrudan birbirine değil, odanın erişim anahtarına bağlanır. Anahtarlar sistem odasındaki çekirdeğe uplink ile toplanacaktır.',
      instruction: 'Önce oda anahtarlarını ekleyin, ardından uçları oda anahtarlarına bağlayın.',
      expectedResult: 'Her uç cihaz, kendi odasının anahtarına bakır kabloyla bağlı ve hattı çalışır durumdadır.',
      help: 'Bağlantı hatası alırsanız hata metnindeki ilk eylemi izleyin; iki uç cihazı doğrudan birbirine bağlamayın.',
      successCriterion: { checkId: 'network-cabling-linked' },
    },
    {
      id: 'network-poe-wifi',
      title: 'PoE, telefon ve kablosuz erişim',
      module: 'network',
      goal: 'Erişim noktalarını yerleştir ve bir masaya PoE\'lu IP telefon kur.',
      prerequisites: ['network-cabling'],
      explanation:
        'Bazı cihazlar enerjisini de kablodan alır (PoE): IP telefonlar ve kablosuz erişim noktaları anahtarın PoE bütçesinden beslenir. PoE vermeyen anahtara bağlı telefon çalışmaz.',
      instruction: 'Erişim noktalarını odalara yerleştirip bağlayın; seçili masaya bir IP telefon yerleştirip bağlayın.',
      expectedResult: 'Her çalışma odasında erişim noktası vardır; yerleştirilen telefon enerjili ve bağlıdır.',
      help: 'Telefon enerjisiz görünüyorsa PoE destekli oda anahtarına bağlı olduğundan emin olun.',
      successCriterion: { checkId: 'network-poe-wifi-powered' },
    },
    {
      id: 'network-uplink-vlan',
      title: 'Uplink ve VLAN atama',
      module: 'network',
      goal: 'Oda anahtarlarını çekirdeğe bağla ve uçlara onaylı plandaki VLAN\'ları ata.',
      prerequisites: ['network-poe-wifi'],
      explanation:
        'Oda anahtarları trunk uplinklerle çekirdeğe toplanır. Uçlar, birimlerinin onaylı planındaki VLAN’a atanır: BT/Yönetim 10, CAD-BIM 20, Finans ve İK 30, Ticari ve Genel 40, ses 50.',
      instruction: 'Çekirdek ve uplinkleri kurun, ardından VLAN atamasını uygulayın.',
      expectedResult: 'Her oda anahtarının çekirdeğe uplinki vardır; her ucun VLAN’ı onaylı plandaki gibidir.',
      help: 'Atama sonrası panelde eksik bilgisi verilen ilk eylemi izleyin.',
      successCriterion: { checkId: 'network-uplink-vlan-assigned' },
    },
    {
      id: 'network-ip-dhcp',
      title: 'IP, maske ve ağ geçidi doğrulama',
      module: 'network',
      goal: 'Her ucun onaylı plandaki alt ağdan IP, doğru maske ve ağ geçidi aldığını doğrula.',
      prerequisites: ['network-uplink-vlan'],
      explanation:
        'VLAN ataması sonrası uçlar DHCP ile adres alır. Beklenen aralık, maske ve ağ geçidi panelde gösterilir; sonuç ayar kutusunun durumu değil, uçtaki gerçek değerdir.',
      instruction: 'Sonucu dene ile tüm uçların IP, maske ve ağ geçidi değerlerini onaylı plana göre doğrulayın.',
      expectedResult: '44 ucun tamamı kendi VLAN’ı alt ağından adresli ve doğru ağ geçitlidir.',
      help: 'Adres alamayan uç varsa uplink ve VLAN atamalarını kontrol edin; motor değerlendirmesindeki nedeni izleyin.',
      successCriterion: { checkId: 'network-ip-dhcp-verified' },
    },
    {
      id: 'network-packet',
      title: 'Paket akışı: uçtan çekirdeğe',
      module: 'network',
      goal: 'Bir uç cihazdan çekirdeğe çalışır paket yolunu göster.',
      prerequisites: ['network-ip-dhcp'],
      explanation:
        'Paket; uçtan oda anahtarına, oradan trunk uplink ile çekirdeğe ilerler. Yol, enerji ve hat durumu da dahil motor değerlendirmesiyle doğrulanır; simülasyon sonucu gerçek ölçüm değildir.',
      instruction: 'Sonucu dene ile ilk uçtan çekirdeğe çalışır yolu doğrulayın.',
      expectedResult: 'Uçtan çekirdeğe enerjili, hattı çalışır bağlantılar üzerinden erişilebilir yol vardır.',
      help: 'Yol bulunamazsa kablolama ve uplink adımlarındaki hata yardımını izleyin.',
      successCriterion: { checkId: 'network-packet-path-verified' },
    },
  ],
};

/** Eski adıyla anılan oryantasyon kataloğu; artık dilim adımını da taşır. */
export const orientationCatalog = guideCatalog;

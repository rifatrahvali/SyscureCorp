import type { GuideCatalog } from './guide-contract';

/**
 * Rehber kataloğu: oryantasyon adımı + APP-06.3 sınırlı ağ dilimi adımı.
 *
 * Oryantasyon bir BT dersi değildir ve BT tasarım kararı içermez; arama, seçim
 * ve kart davranışlarını öğretir. Dilim adımı mevcut ağ motorunu sınırlı
 * adaptörle kullanır (tek masaüstü cihaz + tek erişim anahtarı); tam ağ rehberi
 * ve katalog genişletmesi APP-07'dedir. Katalog revizyonu değiştiğinde eski
 * kayıtlar uyumsuz sayılır ve sessizce taşınmaz.
 */
export const guideCatalog: GuideCatalog = {
  revision: 'slice-1',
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
  ],
};

/** Eski adıyla anılan oryantasyon kataloğu; artık dilim adımını da taşır. */
export const orientationCatalog = guideCatalog;

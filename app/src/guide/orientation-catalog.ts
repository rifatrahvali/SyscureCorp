import type { GuideCatalog } from './guide-contract';

/**
 * Çalışma alanı oryantasyon adımı (yer tutucu katalog).
 *
 * Bu adım bir BT dersi değildir ve BT tasarım kararı içermez; APP-04'ün arama,
 * seçim ve kart davranışlarını öğretir. Gerçek BT dersleri ilgili modül
 * görevlerinde (APP-07 ve sonrası) bu kataloğu genişletecek/değiştirecektir.
 * `module` alanı sözleşme gereğidir; APP-05.2 kanıt adaptörü bu adımın
 * seçim kanıtını bu modülün değerlendirmesi olarak üretir. Gerçek BT
 * adımları kendi modül kanıtlarını ilgili görevlerde üretecektir.
 */
export const orientationCatalog: GuideCatalog = {
  revision: 'orientation-1',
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
  ],
};

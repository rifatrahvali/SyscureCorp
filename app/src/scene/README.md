# 3B ofis aktarımı

[Yetkili sahne JSON'u](<../../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/ofis-sahnesi.json>) oda, masa, kişi kimliği, koridor ve donatı yerleşiminin kaynağıdır. [Referans üreticisi](<../../scripts/company-reference.mjs>) bu dosyayı organizasyon belgeleriyle doğrular ve derleme öncesinde `generated/office-scene.json` çıktısını üretir. Çıktı Git dışında tutulur; ikinci bir elle düzenlenen yerleşim veya personel listesi değildir.

[Geometri modülü](<office-geometry.ts>) doğrulanmış sahne verisinden çizim ve seçilebilir nesneleri oluşturur. [Sahne bileşeni](<OfficeScene.tsx>) kamera, seçim ve WebGL yaşam döngüsünü yönetir; seçilen öğe React arayüzüne kimliğiyle döner. Ağ stüdyosu, rehber ve kayıt bu çizim modülünün içinde değildir.

Mevcut [Three.js MIT bildirimi](<../../public/licenses/three-MIT.txt>) statik pakette korunur. Orijinal prototip dosyaları geçiş tamamlanana kadar yerlerinde kalır.

APP-04.1 doğrulaması kaynak kimliklerinin eşleşmesini, masa/oda seçimini, kamera bakışlarını, açıp kapatınca kaynak temizliğini ve eski sahneyle görsel karşılaştırmayı kapsar.

APP-04.2 ile [arama dizini](<office-search.ts>) kişi/birim/oda için etiketlerin yanına arama ekler: sonuç seçilince kamera öğeye odaklanır ve seçim kartı açılır; aktif rehber adımına veya kayda dokunulmaz (rehber arayüzü ve kalıcı kayıt APP-05/APP-06'dadır). Karttaki **Göreve dön** kartı kapatıp odağı sahne alanına döndürürken vurguyu korur; **Kapat** vurguyu da temizler ve hiçbir kayda yazmaz. Yükleniyor göstergesi, eksik/bozuk sahne verisi ([doğrulama](<office-geometry.ts>)), desteklenmeyen WebGL ve sahne bağlantısı kaybı (`webglcontextlost`) anlaşılır hata metni ve **Sahneyi yeniden dene** eylemiyle gösterilir; sessiz boş ekran oluşmaz. Rehber, cihaz yerleştirme ve kalıcı kayıt sonraki görevlerdedir.

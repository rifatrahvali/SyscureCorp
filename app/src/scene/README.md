# 3B ofis aktarımı

[Yetkili sahne JSON'u](<../../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/ofis-sahnesi.json>) oda, masa, kişi kimliği, koridor ve donatı yerleşiminin kaynağıdır. [Referans üreticisi](<../../scripts/company-reference.mjs>) bu dosyayı organizasyon belgeleriyle doğrular ve derleme öncesinde `generated/office-scene.json` çıktısını üretir. Çıktı Git dışında tutulur; ikinci bir elle düzenlenen yerleşim veya personel listesi değildir.

[Geometri modülü](<office-geometry.ts>) doğrulanmış sahne verisinden çizim ve seçilebilir nesneleri oluşturur. [Sahne bileşeni](<OfficeScene.tsx>) kamera, seçim ve WebGL yaşam döngüsünü yönetir; seçilen öğe React arayüzüne kimliğiyle döner. Ağ stüdyosu, rehber ve kayıt bu çizim modülünün içinde değildir.

Mevcut [Three.js MIT bildirimi](<../../public/licenses/three-MIT.txt>) statik pakette korunur. Orijinal prototip dosyaları geçiş tamamlanana kadar yerlerinde kalır.

APP-04.1 doğrulaması kaynak kimliklerinin eşleşmesini, masa/oda seçimini, kamera bakışlarını, açıp kapatınca kaynak temizliğini ve eski sahneyle görsel karşılaştırmayı kapsar. Arama, rehber, cihaz yerleştirme ve kalıcı kayıt sonraki görevlerdedir.

# Ağ modülü (APP-07.1 ayrımı)

Bu klasör, prototip ağ motorunun kurallarını yeni uygulamanın uzman modülü sınırına taşır. Korunan motor dosyası değiştirilmez; uygulama motoru yalnız [adaptörden](<engine-adapter.ts>) çağırır.

| Katman | Dosya | Sorumluluk |
| --- | --- | --- |
| Motor sınırı | [engine-adapter.ts](<engine-adapter.ts>) | Korunan motorun tek giriş noktası; ham çıktılar üst katmana sızmaz |
| Donanım | [hardware.ts](<hardware.ts>) | Cihaz/port/PoE/kapsama alanlarının yapısal görünümü; ders metni taşımaz |
| Topoloji | [topology.ts](<topology.ts>) | Stüdyo durumu kurma, bağlantı doğrulama, değerlendirme özeti |
| Ortak sözleşme | [network-contract.ts](<network-contract.ts>) | Bağlantı özeti, IP atama, ağ geçidi erişimi, paket yolu |
| Dilim adaptörü | [network-slice.ts](<network-slice.ts>) | APP-06.3 tek cihaz + tek anahtar dilimi |

Sahne çizimi [sahne modülündedir](<../../scene/README.md>), ders metinleri rehber kataloğu ve BT belgelerindedir; motorun `*Tr` metin alanları sözleşme çıktılarına girmez. Onaylı VLAN/IP ve ACL senaryo değerleri [BT hizmet kapsamında](<../../../../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md>) tutulur; sözleşme fonksiyonları değerleri parametre alır, senaryo seçmez. Karşılaştırma testleri yeni modülün motor davranışını katalog, bağlantı ve topoloji düzeyinde birebir koruduğunu sınar.

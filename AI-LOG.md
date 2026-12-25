# Yapay zeka kullanım günlüğü

Araç: Claude Code (Claude Opus 5.6)

## 1. Gereksinimlerin çıkarılması (23.12.2026)
- **İstem:** Ödev belgesini oku, gerekleri özetle, plan öner.
- **Çıktı:** Asgari sayılar, puanlama ve beş aşamalı plan.
- **Değerlendirme / düzeltme:** Ajan önce özgün bir mağaza önermişti; öğrenci hedefi Gratis klonu olarak düzeltti.

## 2. Proje iskeleti (23.12.2026)
- **İstem:** Hazırlıkları yap; görselleri tek tek indirmemek için betik yaz.
- **Çıktı:** Nuxt ayarları, dört layout, tipler, Express başlangıcı, sayfa envanteri, görsel ayıklama betiği.
- **Değerlendirme / düzeltme:** Belge siteye otomatik istek atmayı yasakladığı için betik yalnızca elle kaydedilen sayfaları işler. Öğrenci incelemesi: _doldurulacak_

## 3. Örnek katalog verisi (24.12.2026)
- **İstem:** Kaydedilen kategori sayfalarından ürün görsellerini ve örnek ürünleri çıkar.
- **Çıktı:** `scripts/import-catalog.ts`; önce 275, son halinde 1.563 ürün, 14 kategori, 237 marka.
- **Değerlendirme / düzeltme:** İlk betik çok yavaştı ve 7 klasörde hiç görsel bulamadı. Chrome kaydı bitmeden sayfa değiştirildiği için klasörler ile içerik karışmıştı; betik artık sayfanın gerçek adresine bakıyor. Öğrenci ürün sayısının beklediğinden az olduğunu fark etti; ajanın koyduğu kategori başına 30 ürün sınırı yükseltildi. Öğrenci incelemesi: _doldurulacak_

## 4. Ürün API'si ve temel bileşenler (24.12.2026)
- **İstem:** 2. aşamayı yap: bileşenler, Express uçları, örnek ürünler.
- **Çıktı:** 15 Express ucu, 16 atom, 14 molecule, 6 organism.
- **Değerlendirme / düzeltme:** `vue` paket listesinde olmadığı için otomatik içe aktarılan işlevler sessizce `any` tipine düşüyordu; paket eklenerek düzeltildi. Öğrenci incelemesi: _doldurulacak_

## 5. Mağaza sayfaları (24.12.2026)
- **İstem:** 3. aşamaya başla: ana sayfa, kategori, arama, marka ve kampanya sayfaları.
- **Çıktı:** 7 sayfa; filtre, sıralama ve sayfa numarası adres çubuğunda tutuluyor, bu yüzden geri düğmesi ve bağlantı paylaşımı çalışıyor.
- **Değerlendirme / düzeltme:** Filtredeki ana kategori seçeneğinin sayısı yanıltıcıydı (alt kategorileri saymıyordu); listeden çıkarıldı. Öğrenci incelemesi: _doldurulacak_

## 6. Ürün detayı, mini sepet ve favoriler (24.12.2026)
- **İstem:** Aynı aşamada ürün sayfasını ve alışveriş pencerelerini ekle.
- **Çıktı:** Ürün detay sayfası, hızlı önizleme, mini sepet, bildirimler; catalog, cart, favorites ve ui store'ları.
- **Değerlendirme / düzeltme:** Tarayıcı denemesinde iki hata çıktı. Kayıtlı sepet hidrasyon bitmeden okunduğu için konsol uyarı veriyordu; okuma `onNuxtReady` sonrasına alındı. Ürün sayfası telefonda 65 piksel taşıyordu; ızgara sütunu `minmax(0, 1fr)` yapıldı. Öğrenci incelemesi: _doldurulacak_

## 7. Üyelik ve Firestore (25.12.2026)
- **İstem:** Firebase projesi açıldı; 4. aşamaya başla.
- **Çıktı:** Giriş, kayıt, şifre sıfırlama; auth store'u; üç middleware; altı koleksiyon ve güvenlik kuralları; misafir sepetinin hesapla birleşmesi.
- **Değerlendirme / düzeltme:** Öğrenci kayıttan sonra "eşitlenemedi" uyarısını bildirdi: kurallar yanlış Firebase projesinde yayımlanmıştı. İnceleme sırasında, ad kaydedilemediğinde uyarı çıkmadığı da görüldü ve düzeltildi. Ajan ayarları sınarken `.env` dosyasını okudu; bu, kurallara aykırıydı ve bir daha yapılmayacak. Öğrenci incelemesi: _doldurulacak_

## 8. Sepet ve ödeme akışı (25.12.2026)
- **İstem:** Aynı aşamada sepet, üç adımlı ödeme ve sipariş onayı.
- **Çıktı:** Sepet, ödeme ve onay sayfaları; dört doğrulamalı form (giriş, kayıt, adres, ödeme).
- **Değerlendirme / düzeltme:** Adres penceresi açılmıyordu. `phone` doğrulama kuralı, aynı dosyadaki `phone` değişkeniyle çakıştığı için Nuxt onu içe aktarmamıştı; tip denetimi de bunu yakalamadı. Kurallar `validPhone` gibi adlar aldı. Gerçek kart girilmesin diye yalnızca deneme kartı kabul ediliyor. Öğrenci incelemesi: _doldurulacak_

## 9. Hesap sayfaları ve yorumlar (25.12.2026)
- **İstem:** Profil, siparişler, adresler, favoriler, yorumlar ve Gratis Kart sayfaları.
- **Çıktı:** Yedi iç içe hesap sayfası, ürün yorumları, `/products` ucuna `ids` süzgeci.
- **Değerlendirme / düzeltme:** Güvenlik kuralları tarayıcıdan sınandı: misafir özel verileri okuyamıyor, sahte sipariş ve yorum yazamıyor. Öğrenci incelemesi: _doldurulacak_

## 10. Bilgi sayfaları (25.12.2026)
- **İstem:** 5. aşamaya başla; kalan bilgi sayfalarını tamamla.
- **Çıktı:** 15 SSG sayfası, ortak `InfoPage` bileşeni, deneme iletişim formu, tek kaynaktan gelen alt bilgi ve site haritası bağlantıları.
- **Değerlendirme / düzeltme:** Metinler Gratis'ten kopyalanmadı; projenin gerçek davranışını anlatır. Statik sayfa API kapalıyken üretilirse menünün boş kalacağı görüldü; menü bu durumda tarayıcıda yeniden yükleniyor. Öğrenci incelemesi: _doldurulacak_

## 11. Testler ve teslim hazırlığı (25.12.2026)
- **İstem:** Birim testleri, temiz kurulum denemesi, rapor taslağı, video akışı ve savunma çalışma notları.
- **Çıktı:** 11 Vitest testi, README, rapor taslağı ve çalışma notları.
- **Değerlendirme / düzeltme:** Proje boş bir klasörde `npm ci`, test, `build` ve `generate` ile sıfırdan denendi. Rapor taslağını ajan yazdı. Öğrenci incelemesi: _doldurulacak_

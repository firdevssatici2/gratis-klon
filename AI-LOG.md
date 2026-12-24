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

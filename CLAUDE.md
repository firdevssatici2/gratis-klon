# Gratis Ödevi

Ortak kurallar: `../CLAUDE.md`

## Amaç
Firdevs'in Web Programlama dönem projesi: Gratis e-ticaret sitesinin ön yüz klonu (yalnızca eğitim amaçlı).

## Durum
- Başlangıç: 2026-12-23
- Teslim: 2026-12-25 Cuma
- Teslim saati: 23:59
- Şu an: Kod bitti (5 aşama). Rapor tamam (`docs/rapor.docx`), video ve savunma notları `notlar/` içinde (repoya girmez).
- Teslim: UBS'ye `Firdevs_Satici_240101107.zip`; içinde `kaynak.zip`, video ve GitHub adresini içeren txt. Hazırlık klasörü `teslim/` (repoya girmez). Sözlü savunma yok.
- Sıradaki adım: Firdevs videoyu çeker, depoyu public yapar, teslim eder.

## Ödev bilgileri
Kaynak ve tam ayrıntı: `dokumanlar/proje_gereksinimleri.pdf`
- Ders: Web Programlama. Teslim: 2026-12-25. Hoca Gratis seçimini onayladı.
- Teknoloji: Nuxt 3, Vue 3 (`<script setup lang="ts">`), TypeScript strict (açık `any` yasak), Pinia, Express (yerel JSON, json-server yasak), Firebase Auth + Firestore, Atomic Design.
- Asgari: 15 sayfa (ve hedef sitedeki tüm sayfalar), 4 layout, 15 atom, 12 molecule, 8 organism, 5 store, 6 composable, 3 middleware, 4 dinamik/iç içe rota, 12 Express ucu (en az 2'si filtre/sıralama/sayfalama), 4 Firestore koleksiyonu, 12 tip, 3 responsive kırılım, 4 doğrulamalı form, 50 commit.
- Render: SSR 6, SSG 4, CSR 2 (`routeRules`); `nuxt build` ve `nuxt generate` hatasız, konsol temiz.
- Örnek veri: 100 ürün, 10 kategori, 8 marka; 1 test kullanıcısı ve örnek sipariş.
- Sayfa ve pencere listesi: belgenin 7. bölümü.
- Teslim: git deposu, README, AGENTS.md, AI-LOG.md (en az 10 kayıt), `.env.example`, 3–5 dk demo videosu, en çok 2 sayfa rapor, sözlü savunma.
- Puan: mimari 20, Nuxt/Router/Pinia/render 20, benzerlik ve kapsam 20, veri 15, TypeScript 10, yapay zeka ve savunma 10, doküman 5; bonus +10. Temiz kurulumda çalışmazsa en fazla 50.
- Firdevs'in kod bilgisi: 3 yıl deneyim; git ve yeni kavramlar kısa ve sade anlatılmalı, adımlar tek tek verilmeli

## Çalıştırma ve dosyalar
- `dokumanlar/`: Firdevs'in eklediği ödev dosyaları. Sadece okunur; değiştirme, silme.
- Çalıştırma: iki terminalde `npm run api` ve `npm run dev`
- Kod kuralları: `AGENTS.md`; sayfalar: `docs/sayfa-envanteri.md`; görseller: `docs/gorseller.md`

## Kararlar
- 2026-12-23: Hedef site Gratis; yerleşim, renk ve davranış olabildiğince birebir. Önceki "özgün mağaza" kararı Firdevs'in isteği ve belgenin 3. bölümüyle değişti.
- 2026-12-23: Firdevs, hocanın belgedeki görsel/telif kısıtını sonradan kaldırdığını bildirdi; Gratis görselleri kullanılabilir.
- 2026-12-23: Commit ve push'u Firdevs yapar; Claude yalnızca zamanını, dosyaları ve mesajı söyler.
- 2026-12-24: GitHub deposu firdevssatici2/gratis-klon; bilgisayarda FirdevsSatici hesabı da kayıtlı, bu yüzden remote adresinde kullanıcı adı yazılı.

- 2026-12-25: Firebase projesi `gratis-klon` (Spark). Kurallar `firestore.rules` dosyasında; değişince Firdevs konsoldan yayımlar. Test hesabını Firdevs açtı, şifresi yalnızca Firdevs'te.

## Projeye özel kurallar
- Gratis sitesine otomatik istek atılmaz, toplu indirme yapılmaz (belgedeki scraping yasağı sürüyor). Görselleri Firdevs elle ekler; eksik olanlarda yer tutucu kullanılır.
- Site internette yayımlanmaz, git deposu hocanın isteğiyle herkese açıktır (public); rapor ve `.env` depoya konmaz. Altbilgide "öğrenci projesidir" notu bulunur.
- Ödeme, kargo ve stok simülasyondur; yalnızca deneme verisi kullanılır, gerçek kart veya kişisel bilgi toplanmaz.
- Gizli anahtarlar repoya ve sohbete konmaz.

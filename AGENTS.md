# Ajan kuralları

Gratis ön yüz klonu; eğitim amaçlı dönem projesi. Sayfa ve render listesi: `docs/sayfa-envanteri.md`

## Teknoloji
Nuxt 3, Vue 3 Composition API, TypeScript strict, Pinia, Express (yerel JSON), Firebase Auth + Firestore.

## Atomic Design
- `components/atoms`: tek sorumlu, başka bileşen kullanmaz; store ve API yok.
- `components/molecules`: atomları birleştirir; yalnızca prop/emit, store yok.
- `components/organisms`: bağımsız bölüm; composable ve store kullanabilir.
- `layouts`: yalnızca yerleşim ve slot; veri yok.
- `pages`: veriyi `useAsyncData` / `useFetch` ile çeker, organism'leri birleştirir.
- Alt katman üst katmanı içe aktaramaz.

## İsimlendirme
- Bileşen `PascalCase.vue`, composable `useXxx.ts`, store `stores/xxx.ts` içinde `useXxxStore`.
- Rotalar Türkçe ve tireli (`/sepet`), kod İngilizce, arayüz metni Türkçe.

## TypeScript ve veri
- Bileşenler `<script setup lang="ts">` ile yazılır. Ortak tipler `types/` içindedir.
- Fiyatlar kuruş cinsinden tam sayıdır; yalnızca gösterirken biçimlenir.
- API yanıtları `ApiResponse<T>` biçimindedir. Katalog Express'ten, kullanıcı verisi Firestore'dan gelir.
- Firebase yalnızca tarayıcıda çalışır (`*.client.ts`); bileşenler Firestore'a composable'lar üzerinden erişir.
- Yeni koleksiyon veya alan eklenince `firestore.rules` da güncellenir.
- `utils/` işlevlerine yerel değişkenlerle çakışmayan ad verilir (`validPhone`); çakışan ad otomatik içe aktarılmaz.

## Arayüz
- Renk ve ölçüler `assets/css/main.css` değişkenlerinden gelir. Kırılımlar: 768px, 1024px.
- Veri çeken her sayfada yükleme, hata ve boş durum bulunur.

## Yapılmaması gerekenler
- Options API, açık `any`, json-server.
- Gratis sitesine veya API'sine otomatik istek.
- `.env` içeriğini okumak, repoya veya sohbete gizli anahtar koymak.
- Gerçek ödeme, kart veya kişisel bilgi toplamak; siteyi yayımlamak.
- Çalıştırılıp denenmemiş kodu commit'e önermek. Commit'leri öğrenci atar.

## Kontrol
`npm test`, `npm run typecheck`, `npm run build`; API açıkken `npm run generate`.

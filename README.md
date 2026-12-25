# Gratis Klonu

Web Programlama dönem projesi: gratis.com ön yüzünün eğitim amaçlı klonu. Gratis ile resmi bir bağı yoktur,
gerçek satış yapılmaz ve yayımlanmaz.

**Seçim gerekçesi:** _Öğrenci tarafından yazılacak._

## Kurulum
Node.js 22 veya üstü gerekir. Mağaza sayfaları Firebase ayarı olmadan da açılır; üyelik, ödeme ve yorumlar için
aşağıdaki Firebase adımları gerekir.

```bash
npm install
cp .env.example .env
```

İki ayrı terminalde:

```bash
npm run api   # http://localhost:3001/api
npm run dev   # http://localhost:3000
```

## Firebase
1. Firebase konsolunda bir proje aç; **Authentication > Email/Password** ve **Firestore** (production mode) özelliklerini etkinleştir.
2. `firestore.rules` içeriğini **Firestore > Rules** sekmesine yapıştırıp yayımla.
3. Proje ayarlarındaki web uygulaması değerlerini `.env` dosyasına yaz ve `npm run dev` komutunu yeniden başlat.

| Koleksiyon | İçerik | Erişim |
|---|---|---|
| `users`, `carts`, `favorites` | Profil, sepet, favoriler (belge kimliği = kullanıcı kimliği) | Yalnızca sahibi |
| `addresses` | Teslimat adresleri | Yalnızca sahibi |
| `orders` | Siparişler; yalnızca hazırlanırken iptal edilebilir | Yalnızca sahibi |
| `reviews` | Ürün yorumları; ürün başına bir yorum | Herkes okur, sahibi yazar |

Misafir sepeti ve favorileri tarayıcıda saklanır, girişte hesapla birleşir. Ödeme simülasyondur: yalnızca
`4242 4242 4242 4242` deneme kartı kabul edilir ve kart bilgisi hiçbir yere kaydedilmez.

## Klasörler
| Klasör | İçerik |
|---|---|
| `components/` | atoms, molecules, organisms |
| `layouts/` | default, auth, checkout, account |
| `pages/` | Rotalar |
| `server-api/` | Express uygulaması ve JSON verisi |
| `types/` | Ortak tipler |
| `composables/` | Ortak mantık (veri çekme, oturum, form doğrulama, sipariş, yorum) |
| `stores/` | Pinia: auth, catalog, cart, favorites, ui |
| `middleware/` | auth, guest, cart-not-empty |
| `plugins/` | Firebase bağlantısı, oturum ve sepet eşitleme |
| `scripts/` | Örnek katalog betiği (`docs/gorseller.md`) |

Sayfalar ve render modları: [docs/sayfa-envanteri.md](docs/sayfa-envanteri.md)

## Bilinen eksikler
Bilgi sayfaları (hakkımızda, yardım, gizlilik vb.) henüz yok; bu sayfalara giden bağlantılar 404 verir.

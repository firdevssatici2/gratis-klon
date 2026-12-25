# Gratis Klonu

Web Programlama dönem projesi: gratis.com ön yüzünün eğitim amaçlı klonu. Gratis ile resmi bir bağı yoktur,
gerçek satış yapılmaz ve yayımlanmaz.

**Seçim gerekçesi:** Gratis.com benim günlük, sıkça kullandığım bir site; bununla beraber içindeki kategori, alt kategori ve ürün skalası çok geniş. Projeyi kendi hayatımda aşina olduğum bir sektörle birleştirmek istedim, bu yüzden de e-ticaret sitesi olarak Gratis'i seçtim.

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
| `tests/` | Birim testleri |
| `scripts/` | Örnek katalog betiği (`docs/gorseller.md`) |

## Sayfalar ve render modları
| Mod | Sayfalar | Neden |
|---|---|---|
| **SSR** (11) | Ana sayfa, kategori, arama, ürün detay, markalar, marka, kampanyalar, kampanya detay, giriş, kayıt, şifre sıfırlama | Herkese açıktır; ürün ve fiyat değişebilir. HTML dolu geldiği için ilk görünüm hızlıdır ve arama motorları okuyabilir. |
| **SSG** (15) | Hakkımızda, iletişim, yardım ve destek, yardım konusu, gizlilik ve çerez, kullanım koşulları, iade ve değişim, KVKK, Gratis Kart sözleşmesi, yorum esasları, sadakat programı, mağazalarımız, katalog, kurumsal satış, site haritası | İçerik nadiren değişir. HTML bir kez, derleme sırasında üretilir. |
| **CSR** (10) | Sepet, ödeme, sipariş onayı, profilim, siparişlerim, sipariş detay, adreslerim, favorilerim, yorumlarım, Gratis Kart | Kişiye özeldir; oturum bilgisi yalnızca tarayıcıda vardır ve arama motorlarında çıkması gerekmez. |

Ayrıca 404 ve genel hata sayfası (`error.vue`) bulunur. Ayarlar `nuxt.config.ts` içindeki `routeRules` bölümündedir.
Dosya ve layout ayrıntıları: [docs/sayfa-envanteri.md](docs/sayfa-envanteri.md)

## Kontroller
```bash
npm test            # Vitest: sepet, form kuralları, katalog API
npm run typecheck
npm run build
npm run generate    # API açıkken çalıştırılır
```

## Bilinen eksikler
- Ödeme, kargo ve stok simülasyondur; sipariş verilince stok azalmaz.
- Sipariş tutarı tarayıcıda hesaplanır. Gerçek bir mağazada fiyat sunucuda yeniden doğrulanmalıdır.
- Gratis Kart fiyatı gösterilir ama sepete uygulanmaz; puanlar harcanamaz.
- Yorumlar, ürün kartındaki örnek puanı değiştirmez.
- İletişim ve kurumsal satış formları mesaj göndermez.
- Ürün açıklaması, stok ve puan örnek veridir; mağaza adresleri uydurmadır.

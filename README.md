# Gratis Klonu

Web Programlama dönem projesi: gratis.com ön yüzünün eğitim amaçlı klonu. Gratis ile resmi bir bağı yoktur,
gerçek satış yapılmaz ve yayımlanmaz.

**Seçim gerekçesi:** _Öğrenci tarafından yazılacak._

## Kurulum
Node.js 22 veya üstü gerekir.

```bash
npm install
cp .env.example .env
```

İki ayrı terminalde:

```bash
npm run api   # http://localhost:3001/api
npm run dev   # http://localhost:3000
```

## Klasörler
| Klasör | İçerik |
|---|---|
| `components/` | atoms, molecules, organisms |
| `layouts/` | default, auth, checkout, account |
| `pages/` | Rotalar |
| `server-api/` | Express uygulaması ve JSON verisi |
| `types/` | Ortak tipler |
| `composables/` | Ortak mantık (veri çekme, filtreler, sepete ekleme) |
| `stores/` | Pinia: catalog, cart, favorites, ui |
| `plugins/` | Sepet ve favorilerin tarayıcıda saklanması |
| `scripts/` | Örnek katalog betiği (`docs/gorseller.md`) |

Sayfalar ve render modları: [docs/sayfa-envanteri.md](docs/sayfa-envanteri.md)

## Bilinen eksikler
Mağaza sayfaları hazır. Sepet sayfası, ödeme, üyelik, ürün yorumları, Firebase bağlantısı ve bilgi sayfaları henüz yok;
bu sayfalara giden bağlantılar 404 verir.

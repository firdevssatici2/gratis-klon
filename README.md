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
| `composables/` | Ortak mantık (veri çekme, gecikmeli arama) |
| `scripts/` | Örnek katalog betiği (`docs/gorseller.md`) |

Sayfalar ve render modları: [docs/sayfa-envanteri.md](docs/sayfa-envanteri.md)

## Bilinen eksikler
Temel bileşenler ve katalog API'si hazır. Mağaza sayfaları, store'lar ve Firebase bağlantısı henüz yok; menüdeki
bağlantıların çoğu bu yüzden 404 verir. Cilt Bakım, Anne & Bebek ve Süpermarket kategorilerinde ürün yok.

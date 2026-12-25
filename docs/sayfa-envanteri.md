# Sayfa envanteri

Kaynak: gratis.com ana sayfasının menüleri ve ödev belgesinin 7. bölümü (23.12.2026).
Ürün detay, liste, ödeme ve hesap ekranlarının tasarımı yapım sırasında hedef siteyle karşılaştırılacak.

| Sayfa | Dosya | Render | Layout | Durum |
|---|---|---|---|---|
| Ana sayfa | `index` | SSR | default | Hazır |
| Kategori | `kategori/[slug]` | SSR | default | Hazır |
| Arama | `arama` | SSR | default | Hazır |
| Ürün detay | `urun/[slug]` | SSR | default | Hazır |
| Markalar | `markalar/index` | SSR | default | Hazır |
| Marka | `markalar/[slug]` | SSR | default | Hazır |
| Kampanyalar | `kampanyalar/index` | SSR | default | Hazır |
| Kampanya detay | `kampanyalar/[slug]` | SSR | default | Hazır |
| Sepet | `sepet` | CSR | default | Hazır |
| Ödeme: adres, kargo, ödeme | `odeme/index` | CSR | checkout | Hazır |
| Sipariş onayı | `odeme/onay/[id]` | CSR | default | Hazır |
| Giriş | `giris` | SSR | auth | Hazır |
| Kayıt | `kayit` | SSR | auth | Hazır |
| Şifre sıfırlama | `sifre-sifirla` | SSR | auth | Hazır |
| Profilim | `hesabim/index` | CSR | account | Hazır |
| Siparişlerim | `hesabim/siparisler/index` | CSR | account | Hazır |
| Sipariş detay | `hesabim/siparisler/[id]` | CSR | account | Hazır |
| Adreslerim | `hesabim/adresler` | CSR | account | Hazır |
| Favorilerim | `hesabim/favoriler` | CSR | account | Hazır |
| Yorumlarım | `hesabim/yorumlar` | CSR | account | Hazır |
| Gratis Kart | `hesabim/gratis-kart` | CSR | account | Hazır |
| Hakkımızda | `hakkimizda` | SSG | default | Hazır |
| İletişim | `iletisim` | SSG | default | Hazır |
| Yardım ve destek (SSS) | `yardim-ve-destek/index` | SSG | default | Hazır |
| Yardım konusu | `yardim-ve-destek/[slug]` | SSG | default | Hazır |
| Gizlilik ve çerez | `gizlilik-ve-cerez` | SSG | default | Hazır |
| Kullanım koşulları | `kullanim-kosullari` | SSG | default | Hazır |
| İade ve değişim | `iade-ve-degisim` | SSG | default | Hazır |
| KVKK aydınlatma | `kvkk` | SSG | default | Hazır |
| Gratis Kart sözleşmesi | `gratis-kart-sozlesmesi` | SSG | default | Hazır |
| Yorum yayınlama esasları | `yorum-esaslari` | SSG | default | Hazır |
| Sadakat programı | `sadakat-programi` | SSG | default | Hazır |
| Mağazalarımız | `magazalarimiz` | SSG | default | Hazır |
| Ürün kataloğu | `katalog` | SSG | default | Hazır |
| Kurumsal satış | `kurumsal-satis` | SSG | default | Hazır |
| Site haritası | `site-haritasi` | SSG | default | Hazır |
| 404 ve genel hata | `error.vue` | - | default | Hazır |

## Pencereler
Mini sepet, mobil menü, mobil filtre paneli, adres ekle/düzenle, giriş modalı, hızlı önizleme, bildirim (toast).
Hepsi hazır.

## Kapsam dışı
Kariyer, sosyal medya, uygulama mağazaları ve resmi kurum bağlantıları gratis.com dışına gider.

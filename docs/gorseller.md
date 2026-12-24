# Görselleri toplu ekleme

Tek tek indirmeye gerek yok: kaydedilen her sayfa, içindeki ürün görsellerini birlikte getirir.

1. Chrome'da bir kategori sayfası aç ve görseller yüklensin diye sonuna kadar kaydır.
2. `Ctrl+S` > "Web sayfası, tamamı" seç.
3. Kategori adındaki klasöre kaydet, ör. `gorseller/makyaj/`. Aynı klasöre birden çok sayfa kaydedebilirsin.
4. `npm run images` çalıştır.

Betik küçük simgeleri, afişleri ve tekrarları eler. Kalanları WebP'ye çevirip
`public/images/products/<kategori>/` içine koyar, adlarını `manifest.json` dosyasına yazar.
Her çalıştırmada bu kategori klasörlerini baştan oluşturur; oraya elle dosya koyma.

Klasör adları: `makyaj`, `cilt-bakim`, `sac-bakim`, `parfum-deodorant`, `erkek-bakim`, `kisisel-bakim`,
`anne-bebek`, `ev-yasam`, `moda-aksesuar`, `supermarket`, `elektrikli-urunler`, `dus-banyo`,
`hijyen-bakim`, `gunes-urunleri`

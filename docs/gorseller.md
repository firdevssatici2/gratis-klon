# Örnek kataloğu oluşturma

Ürünler ve görseller, elle kaydedilen Gratis kategori sayfalarından üretilir. Betik internete istek atmaz.

1. Chrome'da bir kategori sayfası aç ve görseller yüklensin diye sonuna kadar kaydır.
2. `Ctrl+S` > "Web sayfası, tamamı" seç ve `gorseller/<kategori>/` içine kaydet.
3. **Kayıt bitmeden başka sayfaya geçme.** Tarayıcının indirme simgesi bittiğini gösterene kadar bekle.
4. `npm run catalog` çalıştır.

Betik ürün adı, fiyat, alt kategori ve görselleri okur; renk seçeneklerini tek üründe toplar. Her kategoriden
en çok 30 ürün, `server-api/data/brands.json` içindeki markalardan seçilir. Açıklama, stok ve puan örnek veridir.

Çıktılar (elle değiştirme, betik yeniden yazar): `server-api/data/products.json`, `server-api/data/categories.json`
ve `public/images/products/`.

export interface HelpTopic {
  slug: string
  title: string
  summary: string
  questions: { question: string, answer: string }[]
}

/** Yardım sayfalarının içeriği. nuxt.config.ts, üretilecek statik sayfaları da buradan okur. */
export const HELP_TOPICS: HelpTopic[] = [
  {
    slug: 'uyelik',
    title: 'Üyelik ve hesap',
    summary: 'Üye olma, giriş ve şifre yenileme',
    questions: [
      { question: 'Üye olmadan alışveriş yapabilir miyim?', answer: 'Ürünleri gezebilir, favorilere ve sepete ekleyebilirsin. Siparişi tamamlamak için üye olman gerekir.' },
      { question: 'Misafirken eklediğim ürünler kaybolur mu?', answer: 'Hayır. Giriş yaptığında tarayıcındaki sepet ve favoriler hesabınla birleşir.' },
      { question: 'Şifremi unuttum, ne yapmalıyım?', answer: 'Giriş sayfasındaki "Şifremi unuttum" bağlantısından e-postanı yaz. Sana bir yenileme bağlantısı gönderilir.' },
      { question: 'Gerçek bilgilerimi girmeli miyim?', answer: 'Hayır. Bu bir öğrenci projesidir; uydurma ad ve adres kullan.' },
    ],
  },
  {
    slug: 'siparis',
    title: 'Sipariş ve ödeme',
    summary: 'Ödeme adımları, deneme kartı ve sipariş iptali',
    questions: [
      { question: 'Nasıl ödeme yaparım?', answer: 'Ödeme bir simülasyondur. "Deneme kartını doldur" düğmesini kullan veya kapıda ödemeyi seç. Gerçek kart numaraları kabul edilmez.' },
      { question: 'Bir üründen kaç adet alabilirim?', answer: 'Stok yeterliyse her üründen en fazla 10 adet ekleyebilirsin.' },
      { question: 'Siparişimi iptal edebilir miyim?', answer: 'Sipariş "Hazırlanıyor" durumundayken Hesabım > Siparişlerim bölümünden iptal edebilirsin.' },
    ],
  },
  {
    slug: 'kargo',
    title: 'Kargo ve teslimat',
    summary: 'Kargo ücreti ve teslimat seçenekleri',
    questions: [
      { question: 'Kargo ücreti ne kadar?', answer: 'Standart kargo 59,90 TL, 500 TL ve üzeri siparişlerde ücretsizdir. Hızlı kargo 89,90 TL.' },
      { question: 'Ürünler gerçekten gönderiliyor mu?', answer: 'Hayır. Kargo ve stok da simülasyondur, hiçbir ürün gönderilmez.' },
      { question: 'Birden çok adres kaydedebilir miyim?', answer: 'Evet. Hesabım > Adreslerim bölümünden adres ekleyebilir, düzenleyebilir ve silebilirsin.' },
    ],
  },
  {
    slug: 'gratis-kart',
    title: 'Gratis Kart',
    summary: 'Kart fiyatları ve puanlar',
    questions: [
      { question: 'Ürünlerdeki "Gratis Kart\'a özel" fiyat nedir?', answer: 'Hedef sitedeki kart fiyatının görünümünü gösterir. Bu projede sepet normal fiyattan hesaplanır.' },
      { question: 'Puanlarımı nerede görürüm?', answer: 'Hesabım > Gratis Kart sayfasında. Her 1 TL\'lik alışveriş 1 örnek puan kazandırır, iptal edilen siparişler sayılmaz.' },
    ],
  },
]

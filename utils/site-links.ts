export interface LinkGroup {
  title: string
  links: { label: string, to: string }[]
}

/** Alt bilgi ve site haritası aynı bağlantıları kullanır. */
export const SITE_LINKS: LinkGroup[] = [
  {
    title: 'Keşfet',
    links: [
      { label: 'Kampanyalar', to: '/kampanyalar' },
      { label: 'Markalar', to: '/markalar' },
      { label: 'Mağazalarımız', to: '/magazalarimiz' },
      { label: 'Sadakat Programı', to: '/sadakat-programi' },
      { label: 'Ürün Kataloğu', to: '/katalog' },
    ],
  },
  {
    title: 'Kurumsal',
    links: [
      { label: 'Hakkımızda', to: '/hakkimizda' },
      { label: 'İletişim', to: '/iletisim' },
      { label: 'Kurumsal Satış', to: '/kurumsal-satis' },
      { label: 'Gizlilik ve Çerez', to: '/gizlilik-ve-cerez' },
      { label: 'Kullanım Koşulları', to: '/kullanim-kosullari' },
      { label: 'KVKK Aydınlatma Metni', to: '/kvkk' },
    ],
  },
  {
    title: 'Yardım',
    links: [
      { label: 'Yardım ve Destek', to: '/yardim-ve-destek' },
      { label: 'İade ve Değişim', to: '/iade-ve-degisim' },
      { label: 'Gratis Kart Sözleşmesi', to: '/gratis-kart-sozlesmesi' },
      { label: 'Yorum Esasları', to: '/yorum-esaslari' },
      { label: 'Site Haritası', to: '/site-haritasi' },
    ],
  },
]

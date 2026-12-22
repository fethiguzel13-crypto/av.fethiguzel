/**
 * Single source of truth for Av. Fethi Güzel — credentials, regions, publications.
 * Used across SEO pages, schema, About, Footer. Advertising-ban safe: factual only.
 */

/** Production canonical host (bare domain redirects → www) */
export const SITE_URL = 'https://www.avfethiguzel.com';

export const PROFILE = {
    name: 'Av. Fethi Güzel',
    shortName: 'Fethi Güzel',
    alternateNames: ['Avukat Fethi Güzel', 'Fethi Güzel', 'Av. Fethi Güzel'],
    jobTitle: 'Avukat',
    email: 'fethiguzel@hotmail.com',
    /** Büro telefonu: `display` ekranda, `e164` tel: bağlantısı ve JSON-LD için. */
    phone: {
        display: '0545 409 54 42',
        e164: '+905454095442',
    },
    /**
     * WhatsApp iş hattı — rakamları güncelleyin (ülke kodu + numara, + yok).
     * Boş bırakılırsa sitede e-posta CTA kullanılır.
     */
    whatsapp: '',
    /** Factual academic path — özel hukuk / private law doctoral work */
    academic: {
        headline: 'Özel hukuk alanında doktora çalışmaları',
        detail:
            'Özel hukuk (medeni hukuk, borçlar, ticaret ve usul hukuku ekseninde) alanında doktora çalışmalarını yürüten Av. Fethi Güzel; akademik araştırma ile dava pratiğini aynı standartta birleştirir.',
        fields: [
            'Medeni hukuk',
            'Borçlar hukuku',
            'Ticaret hukuku',
            'Medeni usul hukuku',
            'İcra ve iflas hukuku',
        ],
    },
    languages: [
        { code: 'tr', label: 'Türkçe', level: 'Ana dil' },
        { code: 'en', label: 'English', level: 'İyi düzeyde / Professional working proficiency' },
    ],
    office: {
        street: 'Van Yolu Mah. Karayusuf Bey Bulvarı Zenginler İş Hanı Kat 5 Daire 33',
        streetLines: [
            'Van Yolu Mah. Karayusuf Bey Bulvarı',
            'Zenginler İş Hanı Kat 5 Daire 33',
        ],
        /** Bina girişi — harita pini bu işletmelere kilitlenir */
        landmark: 'Girişte ETSA Et Lokantası ve Manolya Pastanesi',
        locality: 'Erciş',
        region: 'Van',
        postalCode: '65400',
        country: 'TR',
        latitude: 39.02259,
        longitude: 43.3742,
        mapQuery:
            'ETSA+Et+Lokantas%C4%B1+Zenginler+%C4%B0%C5%9F+Han%C4%B1+Van+Yolu+Erci%C5%9F',
        /** Arama tabanlı embed — sabit 39.02/43.35 pini binayı kaçırıyordu */
        mapEmbed:
            'https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1sETSA+Et+Lokantas%C4%B1+Zenginler+%C4%B0%C5%9F+Han%C4%B1+Erci%C5%9F!3m1!1str!5m1!1str',
    },
    photo: '/images/av-fethi-guzel.jpg',
    booksShowcaseImage: '/images/av-fethi-guzel-kitaplari.jpg',
    ogImage: '/images/av-fethi-guzel-og.jpg',
    social: {
        instagram: {
            handle: 'av.fethiguzel',
            url: 'https://www.instagram.com/av.fethiguzel/',
            label: 'Instagram',
        },
        twitter: {
            handle: 'avfethiguzel',
            url: 'https://x.com/avfethiguzel',
            label: 'X (Twitter)',
        },
    },
    book: {
        title:
            'Medeni Usul Hukukunda Ses ve Görüntünün Nakledilmesi Yoluyla Duruşma İcrası (e-duruşma)',
        shortTitle: 'e-duruşma',
        publisher: 'Seçkin Yayıncılık',
        url: 'https://www.seckin.com.tr/kitap/614840900',
        summary:
            'Medeni usul hukukunda e-duruşma kurumunu teorik ve pratik boyutlarıyla ele alan monografik eser. Seçkin Yayıncılık ve hukuk kitabevlerinde.',
    },
    /**
     * Yayımlanmış monografiler, yayın sırasıyla. Künyeler yayınevi/kitabevi ürün sayfasından (2026-10-15); `book`
     * ilk kitabı taşıyan eski alan olarak kalır.
     */
    books: [
        {
            title: 'Medeni Usul Hukukunda Ses ve Görüntünün Nakledilmesi Yoluyla Duruşma İcrası (e-duruşma)',
            shortTitle: 'e-duruşma',
            publisher: 'Seçkin Yayıncılık',
            url: 'https://www.seckin.com.tr/kitap/614840900',
            image: '/images/fethi-guzel-e-durusma-kitabi.jpg',
            imageWidth: 505,
            imageHeight: 722,
            summary:
                'Medeni usul hukukunda e-duruşma kurumunu teorik ve pratik boyutlarıyla ele alan monografik eser. Seçkin Yayıncılık ve hukuk kitabevlerinde.',
            satis: [
                { ad: 'Seçkin Yayıncılık', url: 'https://www.seckin.com.tr/kitap/614840900' },
                { ad: 'Pelikan Kitabevi', url: 'https://www.pelikankitabevi.com.tr' },
                { ad: 'Filiz Kitabevi', url: 'https://www.filizkitabevi.com' },
                { ad: 'Legal Kitabevi', url: 'https://www.legalkitabevi.com' },
            ],
        },
        {
            title: 'Arsa Payı Karşılığı İnşaat Sözleşmesinde Üçüncü Kişilerin Ayni Hak İktisabı',
            subtitle: '16.05.2025 Tarihli İçtihadı Birleştirme Kararı Işığında Teori ve Uygulama',
            shortTitle: 'Arsa payı karşılığı inşaat',
            publisher: 'Filiz Kitabevi',
            datePublished: '2026-09',
            isbn: '9786255007162',
            numberOfPages: 430,
            url: 'https://www.filizkitabevi.com/arsa-payi-karsiligi-insaat-sozlesmesinde-ucuncu-kisilerin-ayni-hak-iktisabi',
            image: '/images/fethi-guzel-arsa-payi-karsiligi-insaat-kitabi.jpg',
            imageWidth: 583,
            imageHeight: 836,
            summary:
                'Arsa payı karşılığı inşaat sözleşmesinde üçüncü kişilerin ayni hak iktisabını 16.05.2025 tarihli içtihadı birleştirme kararı ışığında teori ve uygulama yönünden inceleyen monografi. Sözleşme ve devir, üçüncü kişinin korunması, uygulama sorunları ve usul hukuku bölümlerinden oluşur; dilekçe örnekleri ve kontrol listeleri içerir. 1. baskı, Eylül 2026, 430 sayfa.',
            satis: [
                {
                    ad: 'Filiz Kitabevi',
                    url: 'https://www.filizkitabevi.com/arsa-payi-karsiligi-insaat-sozlesmesinde-ucuncu-kisilerin-ayni-hak-iktisabi',
                },
            ],
        },
    ],
    /** ORCID kimliği — makale künyesinden (DergiPark, 2026-12-22). */
    orcid: 'https://orcid.org/0009-0009-0301-9632',
    /**
     * Hakemli dergi makaleleri, yayın sırasıyla. Künyeler derginin DergiPark makale sayfasından alınır; yeni makale
     * listenin sonuna eklenir. Her kayıt /eserlerim/makale/{slug} sayfasını, ScholarlyArticle verisini ve sitemap
     * girişini üretir.
     */
    articles: [
        {
            slug: 'adli-surecteki-cocukta-nuksun-yapisal-nedenleri',
            title: 'Adli Süreçteki Çocukta Nüksün Yapısal Nedenleri: Hukuk ve Gelişimsel Risk Yaklaşımı Ekseninde Karşılaştırmalı Bir Reform Modeli',
            shortTitle: 'Adli süreçteki çocukta nüksün yapısal nedenleri',
            titleEn:
                'Structural Causes of Recidivism in Children in the Judicial Process: A Comparative Reform Model through the Lens of Law and Developmental Risk',
            journal: 'Kırklareli Üniversitesi Hukuk Fakültesi Dergisi',
            journalShort: 'KLÜHFD',
            volume: '4',
            issue: '2',
            year: '2026',
            pageStart: '335',
            pageEnd: '377',
            datePublished: '2026-12-22',
            dateReceived: '2026-07-02',
            dateAccepted: '2026-10-29',
            doi: '10.62124/kluhfd.1985110',
            articleType: 'Araştırma makalesi',
            field: 'Ceza hukuku',
            affiliation: 'Çankaya Üniversitesi Hukuk Fakültesi',
            license: 'CC BY-NC-ND 4.0',
            url: 'https://dergipark.org.tr/tr/pub/kluhfd/article/1985110',
            pdfUrl: 'https://dergipark.org.tr/tr/download/article-file/6176627',
            keywords: [
                'Suça sürüklenen çocuk',
                'Çocuk adaleti',
                'Sosyal inceleme raporu',
                'Gelişimsel kriminoloji',
                'Yönlendirme',
                'Biyopsikososyal değerlendirme',
                'Nüks',
            ],
            keywordsEn: [
                'Children pushed to crime',
                'Juvenile justice',
                'Social inquiry report',
                'Developmental criminology',
                'Diversion',
                'Biopsychosocial assessment',
                'Recidivism',
            ],
            summary:
                'Makale, suça sürüklenen çocuklara ilişkin Türk hukuku düzeninin nüksü neden önleyemediği sorusunu ele almıştır. Çalışmada sorunun kaynağı, fiile odaklanan ve çocuğun sosyoekonomik ve ailevi koşullarını dışarıda bırakan kusur ilkesi olarak gösterilmiştir. Bu uyumsuzluk, hukuki çerçevenin örtük fail modeli, gelişimsel kriminoloji bulguları ve sosyal inceleme raporunun işlevsizliği olmak üzere üç düzeyde incelenmiştir. Karşılaştırmalı bölümde erken ve zorunlu biyopsikososyal değerlendirmeyle nüks oranını düşüren Gürcistan ile yargılama öncesi yönlendirme mekanizması kurmadığı için reformu şeklî kalan Malezya karşılaştırılmıştır. Bu tespitlerden hareketle Türk hukuku için üç öneri geliştirilmiştir: 5395 sayılı Çocuk Koruma Kanunu m.35 değiştirilerek sosyal inceleme raporunun zorunlu ve işlevsel hâle getirilmesi, savcılık eliyle işleyen bir yönlendirme kapısı kurulması ve aile düzeyindeki müdahalenin destekleyici fakat bağlayıcı tedbirlere dönüştürülmesi.',
        },
    ],
    /** Bilgilendirme odaklı hizmet alanları — reklam vaadi yok */
    practiceAreas: [
        'Ceza hukuku',
        'Aile hukuku',
        'Miras hukuku',
        'Gayrimenkul hukuku',
        'İş hukuku',
        'Borçlar ve ticaret hukuku',
        'İcra ve iflas hukuku',
        'İdare ve vergi hukuku',
        'Arabuluculuk',
    ],
} as const;

/**
 * Bölgesel hukuki bilgilendirme dizinleri.
 * Etiketlerde "X avukat" kalıbı yok (reklam yasağı). Ana sayfada listelenmez.
 */
export type Bolge = {
    ad: string;
    ilce: string;
    il: string;
    slug: string;
    /** true = ofis bu yerleşimde */
    merkezOfis?: boolean;
    /** Uzaktan / seyahat ile dosya takibi bağlamı */
    uzaktan?: boolean;
};

export const BOLGELER: Bolge[] = [
    { ad: 'Erciş büro ve hukuki bilgilendirme', ilce: 'Erciş', il: 'Van', slug: 'buro', merkezOfis: true },
    { ad: 'Van hukuki bilgilendirme', ilce: 'Van', il: 'Van', slug: 'van-avukat' },
    { ad: 'Çaldıran hukuki bilgilendirme', ilce: 'Çaldıran', il: 'Van', slug: 'caldiran-avukat' },
    { ad: 'Özalp hukuki bilgilendirme', ilce: 'Özalp', il: 'Van', slug: 'ozalp-avukat' },
    { ad: 'Muradiye hukuki bilgilendirme', ilce: 'Muradiye', il: 'Van', slug: 'muradiye-avukat' },
    { ad: 'Patnos hukuki bilgilendirme', ilce: 'Patnos', il: 'Ağrı', slug: 'patnos-avukat' },
    { ad: 'Ağrı hukuki bilgilendirme', ilce: 'Ağrı', il: 'Ağrı', slug: 'agri-avukat' },
    { ad: 'Tatvan hukuki bilgilendirme', ilce: 'Tatvan', il: 'Bitlis', slug: 'tatvan-avukat' },
    { ad: 'Bitlis hukuki bilgilendirme', ilce: 'Bitlis', il: 'Bitlis', slug: 'bitlis-avukat' },
    { ad: 'Adilcevaz hukuki bilgilendirme', ilce: 'Adilcevaz', il: 'Bitlis', slug: 'adilcevaz-avukat' },
    { ad: 'Ahlat hukuki bilgilendirme', ilce: 'Ahlat', il: 'Bitlis', slug: 'ahlat-avukat' },
    { ad: 'Ankara hukuki bilgilendirme', ilce: 'Ankara', il: 'Ankara', slug: 'ankara-avukat', uzaktan: true },
];

export function bolgeBySlug(slug: string): Bolge | undefined {
    return BOLGELER.find((b) => b.slug === slug);
}

/** Schema.org sameAs + footer — tüm sayfalarda tutarlı profil bağlantıları */
export const SOCIAL_SAME_AS = [
    SITE_URL,
    `${SITE_URL}/avukat-fethi-guzel`,
    `${SITE_URL}/buro`,
    `${SITE_URL}/akademik-profil`,
    `${SITE_URL}/eserlerim`,
    PROFILE.book.url,
    PROFILE.books[1].url,
    PROFILE.orcid,
    PROFILE.social.instagram.url,
    PROFILE.social.twitter.url,
    'https://play.google.com/store/apps/details?id=com.avfethiguzel.hukuk',
] as const;

export const CREDENTIAL_BULLETS = [
    `${PROFILE.academic.headline} — medeni, borçlar, ticaret ve usul hukuku ekseninde akademik araştırma.`,
    `Yayımlanmış eserler: ${PROFILE.books.map((k) => `“${k.shortTitle}” (${k.publisher})`).join(' ve ')} monografileri.`,
    `Hakemli dergi makaleleri: ${PROFILE.articles.map((m) => `“${m.shortTitle}” (${m.journalShort} ${m.volume}/${m.issue}, ${m.year})`).join(', ')}.`,
    'İyi düzeyde İngilizce; yabancılar, uluslararası belgeler ve İngilizce yazışma gerektiren dosyalarda iletişim imkânı.',
    'Kanun metni, akademik şerh ve Yargıtay kararlarını bir arada sunan açık erişimli hukuk portalının kurucusu.',
    `Merkez ofis: Erciş / Van.`,
] as const;

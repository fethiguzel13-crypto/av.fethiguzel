import { jsonLdHtml } from "@/lib/json-ld";
import type { Metadata } from 'next'
import { paylasimMeta } from '@/lib/paylasim';
import Image from 'next/image'
import Link from "@/components/SiteLink";
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Kirinti from '@/components/Kirinti';
import { Scale, MapPin, BookOpen, Gavel, Mail, Phone, GraduationCap, Globe2, ExternalLink, FileText } from 'lucide-react'
import { PROFILE, SITE_URL, SOCIAL_SAME_AS } from '@/lib/profile'
import { YAZAR, ESERLER, MAKALELER, kitapLd, makaleYolu, yazarRef } from '@/lib/yazar';
import { siteSayilari, tr, yaklasik } from '@/lib/site-stats';

const photoPath = PROFILE.photo
const photoAbs = `${SITE_URL}${photoPath}`
const booksImagePath = PROFILE.booksShowcaseImage
const booksImageAbs = `${SITE_URL}${booksImagePath}`

export const metadata: Metadata = {
    title: 'Avukat Fethi Güzel | Erciş, Van · Özel Hukuk · e-Duruşma',
    description:
        'Av. Fethi Güzel — Van ili Erciş ilçesinde avukat. Özel hukuk doktora çalışmaları, yayımlanmış monografiler, iyi düzeyde İngilizce. Dava vekilliği, arabuluculuk ve mevzuat şerhi.',
    alternates: { canonical: `${SITE_URL}/avukat-fethi-guzel` },
    // Portre JSON-LD Person'da kalır; paylaşımda 1200×630 yazar kartı (G20). Kare portre büyük kartta kırpılıyordu.
    ...paylasimMeta({
        baslik: 'Av. Fethi Güzel | Akademik Profil · e-Duruşma',
        aciklama: 'Özel hukuk doktora çalışmaları · e-duruşma monografisi · İngilizce · dijital hukuk portalı.',
        adres: '/avukat-fethi-guzel',
        tur: 'yazar',
        anahtar: 'avukat-fethi-guzel',
        ogTuru: 'profile',
    }),
}

export default function AvukatFethiGuzelPage() {
    /* TBB m.7/1-d izinli büro bilgisi — yalnız Erciş bürosu; çok şehirli areaServed ve OfferCatalog içermez. */
    const officeLd = {
        '@context': 'https://schema.org',
        '@type': 'LegalService',
        '@id': `${SITE_URL}/#organization`,
        name: `${YAZAR.ad} Hukuk Bürosu`,
        image: [photoAbs, booksImageAbs],
        logo: `${SITE_URL}/icon-512.png`,
        url: `${SITE_URL}/avukat-fethi-guzel`,
        email: PROFILE.email,
        telephone: PROFILE.phone.e164,
        address: {
            '@type': 'PostalAddress',
            streetAddress: PROFILE.office.street,
            addressLocality: PROFILE.office.locality,
            addressRegion: PROFILE.office.region,
            postalCode: PROFILE.office.postalCode,
            addressCountry: PROFILE.office.country,
        },
        geo: {
            '@type': 'GeoCoordinates',
            latitude: PROFILE.office.latitude,
            longitude: PROFILE.office.longitude,
        },
        hasMap: `https://www.google.com/maps/search/?api=1&query=${PROFILE.office.mapQuery}`,
        openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '18:00',
        },
        founder: yazarRef(),
        employee: yazarRef(),
        sameAs: [...SOCIAL_SAME_AS],
    }

    const bookLd = ESERLER.map(kitapLd)

    const imageLd = [
        {
            '@context': 'https://schema.org',
            '@type': 'ImageObject',
            contentUrl: photoAbs,
            url: photoAbs,
            width: 900,
            height: 900,
            name: `${YAZAR.ad} portresi`,
            caption: `${YAZAR.ad} — avukat, Erciş / Van`,
            description: `${YAZAR.ad} portresi. Erciş / Van, özel hukuk doktora çalışmaları, yayımlanmış eserler.`,
            creditText: YAZAR.ad,
            creator: yazarRef(),
        },
        {
            '@context': 'https://schema.org',
            '@type': 'ImageObject',
            contentUrl: booksImageAbs,
            url: booksImageAbs,
            width: 1200,
            height: 1200,
            name: `${YAZAR.ad} yayımlanmış hukuk kitapları`,
            caption: `${YAZAR.ad} — yayımlanmış kitaplar`,
            description: `${YAZAR.ad} tarafından yayımlanmış hukuk kitapları.`,
            creditText: YAZAR.ad,
            creator: yazarRef(),
        },
    ]

    return (
        <div className="bg-cream min-h-screen">
            <Navbar />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(officeLd) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(bookLd) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(imageLd) }} />

            <main id="main-content" className="pt-32 sm:pt-40 pb-20 px-5 sm:px-6 max-w-6xl mx-auto">
                <Kirinti
                    ogeler={[
                        { ad: YAZAR.ad, yol: YAZAR.sayfa },
                    ]}
                />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    <div className="lg:col-span-5 space-y-6">
                        <figure>
                            <div className="rounded-[2rem] overflow-hidden border border-charcoal/10 shadow-lift bg-charcoal/5">
                                <Image
                                    src={photoPath}
                                    alt={`${YAZAR.ad} — avukat, Erciş / Van`}
                                    title={`${YAZAR.ad} | Özel hukuk · Erciş, Van`}
                                    width={900}
                                    height={900}
                                    priority
                                    className="w-full h-auto block"
                                    sizes="(max-width: 1024px) 100vw, 40vw"
                                />
                            </div>
                            <figcaption className="mt-4 text-center text-sm text-ink-muted">
                                <strong className="text-charcoal">{YAZAR.ad}</strong>
                                <span className="block mt-1 text-xs">
                                    Avukat · Erciş / Van · özel hukuk doktora çalışmaları
                                </span>
                            </figcaption>
                        </figure>

                        <figure>
                            <div className="rounded-[2rem] overflow-hidden border border-charcoal/10 shadow-lift bg-[#111226]">
                                <Image
                                    src={booksImagePath}
                                    alt={`${YAZAR.ad} — yayımlanmış hukuk kitapları`}
                                    title={`${YAZAR.ad} | Yayımlanmış Eserler`}
                                    width={1200}
                                    height={1200}
                                    className="w-full h-auto block"
                                    sizes="(max-width: 1024px) 100vw, 40vw"
                                />
                            </div>
                            <figcaption className="mt-3 text-center text-xs text-ink-muted">
                                {YAZAR.ad} — yayımlanmış hukuk eserleri
                            </figcaption>
                        </figure>
                    </div>

                    <div className="lg:col-span-7">
                        <p className="text-accent-ink font-mono text-[10px] tracking-[0.22em] uppercase mb-3">
                            Yazar ve avukat
                        </p>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-charcoal leading-tight mb-5">
                            Av. Fethi Güzel
                        </h1>
                        <p className="text-lg text-charcoal/70 leading-relaxed mb-6 max-w-2xl">
                            Van ili Erciş ilçesinde faaliyet gösteren avukat. Özel hukuk alanında doktora çalışmaları
                            yürütmekte; medeni usul ve borçlar hukuku alanlarında yayımlanmış monografilerin yazarıdır.
                            İyi düzeyde İngilizce konuşur ve yazar. Dijital mevzuat ve akademik şerh arşivinin
                            kurucusudur.
                        </p>

                        <ul className="space-y-3 mb-8 text-charcoal/70 text-sm sm:text-base">
                            <li className="flex gap-3">
                                <GraduationCap className="text-accent shrink-0 mt-0.5" size={18} />
                                <span>
                                    <strong className="text-charcoal">Doktora çalışmaları:</strong> özel hukuk
                                    (medeni, borçlar, ticaret, usul)
                                </span>
                            </li>
                            <li className="flex gap-3">
                                <BookOpen className="text-accent shrink-0 mt-0.5" size={18} />
                                <span>
                                    <strong className="text-charcoal">Kitaplar:</strong>{' '}
                                    {ESERLER.map((k) => `${k.shortTitle} (${k.publisher})`).join(' · ')}
                                </span>
                            </li>
                            <li className="flex gap-3">
                                <FileText className="text-accent shrink-0 mt-0.5" size={18} />
                                <span>
                                    <strong className="text-charcoal">Hakemli makaleler:</strong>{' '}
                                    {MAKALELER.map((m, i) => (
                                        <span key={m.slug}>
                                            {i > 0 && ' · '}
                                            <Link href={makaleYolu(m)} className="text-accent-ink hover:underline">
                                                {m.shortTitle}
                                            </Link>{' '}
                                            ({m.journalShort} {m.volume}/{m.issue}, {m.year})
                                        </span>
                                    ))}
                                </span>
                            </li>
                            <li className="flex gap-3">
                                <Globe2 className="text-accent shrink-0 mt-0.5" size={18} />
                                <span>
                                    <strong className="text-charcoal">Dil:</strong> Türkçe (ana dil), İngilizce (iyi düzey)
                                </span>
                            </li>
                            <li className="flex gap-3">
                                <Gavel className="text-accent shrink-0 mt-0.5" size={18} />
                                <span>
                                    Ceza, aile, miras, iş, borçlar, ticaret, icra, idare hukuku ve arabuluculuk alanlarında faaliyet
                                </span>
                            </li>
                            <li className="flex gap-3">
                                <Scale className="text-accent shrink-0 mt-0.5" size={18} />
                                <span>
                                    {tr(siteSayilari().kanun)} kanunun resmî metni, {yaklasik(siteSayilari().serh, 100)} maddede akademik şerh; açık erişimli hukuk portalı
                                </span>
                            </li>
                            <li className="flex gap-3">
                                <MapPin className="text-accent shrink-0 mt-0.5" size={18} />
                                <span>
                                    Büro: Erciş / Van.{' '}
                                    <Link href="/buro" className="text-accent-ink font-semibold hover:underline">
                                        Büro adres ve iletişim bilgileri
                                    </Link>
                                    {' · '}
                                    <Link href="/bolge-yazi" className="text-accent-ink font-semibold hover:underline">
                                        bölge yazıları
                                    </Link>
                                    .
                                </span>
                            </li>
                        </ul>

                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 mb-10">
                            <a
                                href={`mailto:${PROFILE.email}`}
                                className="btn-primary"
                            >
                                <Mail size={16} /> E-posta ile iletişim
                            </a>
                            <a
                                href={`tel:${PROFILE.phone.e164}`}
                                className="btn-secondary"
                            >
                                <Phone size={16} /> {PROFILE.phone.display}
                            </a>
                            <a
                                href={PROFILE.social.instagram.url}
                                target="_blank"
                                rel="noopener noreferrer me"
                                className="btn-secondary"
                            >
                                Instagram
                            </a>
                            <a
                                href={PROFILE.social.twitter.url}
                                target="_blank"
                                rel="noopener noreferrer me"
                                className="btn-secondary"
                            >
                                X / Twitter
                            </a>
                            <Link
                                href="/akademik-profil"
                                className="btn-dark"
                            >
                                Akademik profil
                            </Link>
                            <Link
                                href="/eserlerim"
                                className="btn-secondary"
                            >
                                Kitap & eserler
                            </Link>
                            <Link
                                href="/english-speaking-lawyer"
                                className="btn-secondary"
                            >
                                English
                            </Link>
                        </div>

                        <div className="bg-white border border-charcoal/[0.08] rounded-2xl p-5 sm:p-6 mb-6">
                            <h2 className="font-heading font-bold text-charcoal mb-3 text-lg">Ofis</h2>
                            <p className="text-ink-muted text-sm leading-relaxed">
                                {PROFILE.office.street}, {PROFILE.office.locality} / {PROFILE.office.region}.
                                {PROFILE.office.landmark}. Randevu ile yüz yüze; talep halinde e-posta veya video görüşmesi.
                            </p>
                        </div>

                        <div className="bg-white border border-charcoal/[0.08] rounded-2xl p-5 sm:p-6">
                            <h2 className="font-heading font-bold text-charcoal mb-4 text-lg">Yayımlanmış eserler</h2>
                            <div className="space-y-5">
                                {[...ESERLER].reverse().map((k) => (
                                    <div key={k.url} className="flex flex-col sm:flex-row gap-4 items-start">
                                        <div className="w-28 sm:w-24 shrink-0 rounded-xl overflow-hidden border border-charcoal/10 bg-white shadow-sm">
                                            <Image
                                                src={k.image}
                                                alt={`${k.title} — ${YAZAR.ad}`}
                                                width={k.imageWidth}
                                                height={k.imageHeight}
                                                className="w-full h-auto block"
                                                sizes="112px"
                                            />
                                        </div>
                                        <div>
                                            <p className="text-charcoal/80 text-sm font-semibold leading-relaxed mb-1">{k.title}</p>
                                            <a
                                                href={k.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 text-accent-ink text-sm font-bold hover:underline"
                                            >
                                                {k.publisher} <ExternalLink size={14} />
                                            </a>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/*
                    Sitedeki çalışmalar (G16): Burada ana sayfanın kutucuk sırası duruyor ve hemen üstteki
                    listeyi yineliyordu. Yazarın sitedeki asıl külliyatına giden yol yoktu; bölüm o yolu verir.
                */}
                <section className="mt-12" aria-labelledby="calismalar-baslik">
                    <h2 id="calismalar-baslik" className="text-2xl font-heading font-bold text-charcoal mb-5">
                        Sitedeki çalışmalar
                    </h2>
                    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                        {[
                            {
                                href: '/mevzuat',
                                baslik: 'Kanun şerhleri',
                                metin: `${yaklasik(siteSayilari().serh, 100)} maddede akademik şerh, ${tr(siteSayilari().kanun)} kanunun resmî metniyle`,
                            },
                            { href: '/makaleler', baslik: 'Makaleler', metin: 'Akademik makaleler, tebliğler ve hukuki değerlendirmeler' },
                            { href: '/eserlerim', baslik: 'Kitap', metin: `${YAZAR.eser.kisaAd} — ${YAZAR.eser.yayinevi}` },
                        ].map((c) => (
                            <li key={c.href}>
                                <Link href={c.href} className="block h-full surface-card-hover p-5">
                                    <span className="block font-heading font-bold text-charcoal">{c.baslik}</span>
                                    <span className="block text-ink-muted text-sm mt-1 leading-snug">{c.metin}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="mt-14 sm:mt-16">
                    <h2 className="text-2xl font-heading font-bold text-charcoal mb-3">
                        Erciş / Van büro ve yerel bilgilendirme
                    </h2>
                    <p className="text-ink-muted text-sm mb-5 max-w-2xl">
                        Büro adresi, çalışma saatleri, ulaşım bilgileri ile miras, aile, icra ve taşınmaz hukukuna
                        dair genel bilgilendirme notları büro sayfasında yer alır.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <Link href="/buro" className="btn-secondary">
                            Erciş büro bilgileri
                        </Link>
                        <Link href="/bolge-yazi" className="btn-secondary">
                            Bölge yazıları
                        </Link>
                        <Link href="/bilgi" className="btn-secondary">
                            Vatandaş rehberi
                        </Link>
                    </div>
                </section>

                <section className="mt-14 max-w-3xl">
                    <h2 className="text-xl font-heading font-bold text-charcoal mb-3">
                        Bilgilendirme yaklaşımı
                    </h2>
                    {/* Uyum beyanı ve sayfanın üstündeki listeyi yineleyen madde listesi kaldırıldı (G16). */}
                    <p className="text-charcoal/65 text-sm sm:text-base leading-relaxed">
                        Hukuki metinlerin kamuya açık, düzenli ve akademik dilde sunulması ile bireysel dava ve
                        danışmanlık süreçlerinin aynı standartta yürütülmesi büronun temel yaklaşımıdır.
                    </p>
                </section>
            </main>
            <Footer />
        </div>
    )
}

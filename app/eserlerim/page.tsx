import { jsonLdHtml } from "@/lib/json-ld";
import Image from 'next/image';
import Link from "@/components/SiteLink";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Kirinti from '@/components/Kirinti';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { PROFILE, SITE_URL } from '@/lib/profile';
import { YAZAR, ESERLER, MAKALELER, kitapLd, makaleLd, makaleYolu, yazarRef } from '@/lib/yazar';
import { siteSayilari, tr, yaklasik } from '@/lib/site-stats';

export default function EserlerimPage() {
  // Yeni kitap üstte; künye ve satış kanalları lib/profile.ts → books.
  const books = [...ESERLER].reverse().map((k) => ({
    title: k.title,
    subtitle: `${'subtitle' in k ? `${k.subtitle} · ` : ''}${YAZAR.ad} · ${k.publisher}`,
    kisaAd: k.shortTitle,
    desc: k.summary,
    isbn: 'isbn' in k ? k.isbn : null,
    image: k.image,
    imageWidth: k.imageWidth,
    imageHeight: k.imageHeight,
    links: k.satis.map((s) => ({ name: s.ad, url: s.url })),
  }));

  const bookLd = ESERLER.map(kitapLd);
  const showcaseImageLd = {
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    url: `${SITE_URL}${PROFILE.booksShowcaseImage}`,
    contentUrl: `${SITE_URL}${PROFILE.booksShowcaseImage}`,
    width: 1200,
    height: 1200,
    name: `${YAZAR.ad} — yayımlanmış hukuk kitapları`,
    caption: `${YAZAR.ad} yayımlanmış eserleri`,
    creator: yazarRef(),
  };

  return (
    <div className="bg-cream min-h-screen">
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(bookLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(showcaseImageLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(MAKALELER.map(makaleLd)) }} />

      <main id="main-content" className="pt-40 pb-20 px-6 max-w-7xl mx-auto">
        <Kirinti
            ogeler={[
                { ad: 'Eserlerim', yol: '/eserlerim' },
            ]}
        />
        <header className="mb-16 sm:mb-24 text-center">
          <p className="text-accent-ink font-heading text-sm tracking-widest uppercase mb-4">Akademik Yayınlar</p>
          <h1 className="text-4xl md:text-6xl text-charcoal font-bold mb-6">
            Eserlerim & <span className="font-drama italic text-accent">Yayınlar</span>
          </h1>
          <p className="text-ink-muted max-w-2xl mx-auto text-lg">
            Kitap, şerh ve makaleler. Doktora çalışmaları ve dil bilgisi için{' '}
            <Link href="/akademik-profil" className="text-accent-ink font-semibold hover:underline">
              akademik profil
            </Link>
            , yazar ve büro bilgisi için{' '}
            <Link href="/avukat-fethi-guzel" className="text-accent-ink font-semibold hover:underline">
              yazar sayfası
            </Link>
            .
          </p>
        </header>

        <figure className="max-w-xl mx-auto mb-16 sm:mb-24">
          <div className="overflow-hidden rounded-[2rem] border border-charcoal/10 shadow-xl bg-[#111226]">
            <Image
              src={PROFILE.booksShowcaseImage}
              alt={`${YAZAR.ad} — yayımlanmış hukuk kitapları`}
              title={`${YAZAR.ad} — Yayımlanmış Hukuk Kitapları`}
              width={1200}
              height={1200}
              priority
              className="w-full h-auto block"
              sizes="(max-width: 768px) 100vw, 576px"
            />
          </div>
          <figcaption className="mt-3 text-center text-xs text-ink-muted">
            {YAZAR.ad} — yayımlanmış hukuk kitapları
          </figcaption>
        </figure>

        {books.map((book, index) => (
          <section key={index} className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center mb-24 sm:mb-32">
            <div className="w-full lg:w-5/12 flex justify-center">
              <figure className="w-full max-w-[360px]">
                <div className="overflow-hidden rounded-2xl border border-charcoal/10 bg-white shadow-xl">
                  <Image
                    src={book.image}
                    alt={`${book.title} — ${YAZAR.ad}`}
                    title={`${book.title} (${YAZAR.ad})`}
                    width={book.imageWidth}
                    height={book.imageHeight}
                    className="w-full h-auto block"
                    sizes="(max-width: 1024px) 90vw, 360px"
                  />
                </div>
                <figcaption className="mt-3 text-center text-xs text-ink-muted">
                  {book.kisaAd} · {YAZAR.ad}
                </figcaption>
              </figure>
            </div>

            <div className="w-full lg:w-7/12">
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-charcoal mb-6 leading-tight">
                {book.title}
              </h2>
              <p className="text-accent-ink font-heading text-xl mb-8">{book.subtitle}</p>
              {book.isbn && <p className="text-ink-muted text-sm font-mono mb-6">ISBN {book.isbn}</p>}
              <p className="text-ink-muted text-lg leading-relaxed mb-12 font-sans">
                {book.desc}
              </p>

              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <ShoppingCart className="text-accent" />
                  <h3 className="text-charcoal font-bold uppercase tracking-widest text-sm">Satın Alma Kanalları</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {book.links.map((link) => (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between p-4 bg-white border border-charcoal/5 rounded-2xl hover:border-accent hover:shadow-xl transition-all"
                    >
                      <span className="text-charcoal font-bold text-sm">{link.name}</span>
                      <ArrowRight size={16} className="text-accent transition-transform group-hover:translate-x-1" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}

        <section aria-labelledby="hakemli-makaleler" className="border-t border-charcoal/10 pt-14 sm:pt-16 mb-16 sm:mb-20">
          <h2 id="hakemli-makaleler" className="text-2xl sm:text-3xl font-heading font-bold text-charcoal mb-6">
            Hakemli dergi makaleleri
          </h2>
          <ul className="space-y-5">
            {[...MAKALELER].reverse().map((m) => (
              <li key={m.slug} className="surface-card p-6 sm:p-8">
                <Link href={makaleYolu(m)} className="block font-heading font-bold text-charcoal text-xl leading-snug hover:text-accent-ink">
                  {m.title}
                </Link>
                <p className="text-accent-ink text-sm mt-2">
                  {YAZAR.ad} · {m.journal}, C. {m.volume}, S. {m.issue}, {m.year}, s. {m.pageStart}-{m.pageEnd}
                </p>
                <p className="text-ink-muted text-sm font-mono mt-1">DOI {m.doi}</p>
                <div className="flex flex-wrap gap-4 mt-4 text-sm font-bold">
                  <Link href={makaleYolu(m)} className="text-accent-ink hover:underline">
                    Özet ve künye →
                  </Link>
                  <a href={m.url} target="_blank" rel="noopener noreferrer" className="text-accent-ink hover:underline">
                    Tam metin (DergiPark) ↗
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/*
          Sitedeki yayınlar (G16): Sayfa yalnız kitabı gösteriyordu; yazarın sitedeki asıl külliyatı olan şerhler ve
          makaleler buradan bağlanmıyordu. Bölüm yalnız var olan içeriğe bağlanır, yeni künye yazılmaz.
        */}
        <section aria-labelledby="site-yayinlari" className="border-t border-charcoal/10 pt-14 sm:pt-16">
          <h2 id="site-yayinlari" className="text-2xl sm:text-3xl font-heading font-bold text-charcoal mb-6">
            Sitedeki yayınlar
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link href="/mevzuat" className="block surface-card-hover p-6">
              <span className="block font-heading font-bold text-charcoal text-lg">Kanun şerhleri</span>
              <span className="block text-ink-muted text-sm mt-2 leading-relaxed">
                {yaklasik(siteSayilari().serh, 100)} maddede akademik şerh, {tr(siteSayilari().kanun)} kanunun resmî metniyle.
              </span>
            </Link>
            <Link href="/makaleler" className="block surface-card-hover p-6">
              <span className="block font-heading font-bold text-charcoal text-lg">Makaleler</span>
              <span className="block text-ink-muted text-sm mt-2 leading-relaxed">
                Akademik makaleler, tebliğler ve hukuki değerlendirmeler.
              </span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

import type { Metadata } from 'next';
import { paylasimMeta } from '@/lib/paylasim';
import Link from "@/components/SiteLink";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Kirinti from '@/components/Kirinti';
import { SITE_URL, PROFILE } from '@/lib/profile';
import { categories } from '@/lib/categories';
import { HESAPLAMA_ARACLAR } from '@/lib/hesaplama-meta';
import { KAVRAMLAR } from '@/lib/kavramlar';
import { PUBLISHED_ARTICLES } from '@/lib/vatandas-rehberi/published';

export const metadata: Metadata = {
    title: 'Site Haritası',
    description:
        'Av. Fethi Güzel Hukuk Portalı HTML site haritası: mevzuat, hesaplama, içtihat, hizmet bölgeleri, akademik profil.',
    alternates: { canonical: `${SITE_URL}/site-haritasi` },
    robots: { index: true, follow: true },
    ...paylasimMeta({ adres: '/site-haritasi', tur: 'site' }),
};

const CORE = [
    { href: '/', ad: 'Ana sayfa' },
    { href: '/ara', ad: 'Mevzuat ara' },
    { href: '/mevzuat', ad: 'Mevzuat arşivi' },
    { href: '/icthat', ad: 'Günlük içtihat' },
    { href: '/icthat/haftalik', ad: 'Haftalık içtihat özeti' },
    { href: '/hesaplama', ad: 'Hesaplama araçları' },
    { href: '/tarife-guncellemeleri', ad: 'Tarife güncellemeleri' },
    { href: '/on-form', ad: 'Ön değerlendirme formu' },
    { href: '/kavram', ad: 'Hukuki kavramlar' },
    { href: '/bilgi', ad: 'Vatandaş bilgi rehberi' },
    { href: '/bolge-yazi', ad: 'Bölgesel hukuki makaleler' },
    { href: '/makaleler', ad: 'Makaleler' },
    { href: '/eserlerim', ad: 'Eserler / kitap' },
    { href: '/e-durusma', ad: 'e-Duruşma hub' },
    { href: '/bookmarklet', ad: 'Mevzuat yer imi aracı' },
    { href: '/avukat-fethi-guzel', ad: 'Avukat profili' },
    { href: '/buro', ad: 'Erciş büro bilgileri' },
    { href: '/akademik-profil', ad: 'Akademik profil' },
    { href: '/english-speaking-lawyer', ad: 'English-speaking lawyer' },
    { href: '/ar', ad: 'Arabic landing' },
    { href: '/bolge-yazi', ad: 'Bölge yazıları (fotoğraflı denemeler)' },
    { href: '/hizmetler', ad: 'Hizmet alanları' },
    { href: '/gizlilik', ad: 'Gizlilik / KVKK' },
    { href: '/yasal-uyari', ad: 'Yasal uyarı' },
];

export default function SiteHaritasiPage() {
    return (
        <div className="bg-cream min-h-screen">
            <Navbar />
            <main id="main-content" className="pt-32 sm:pt-40 pb-20 px-5 sm:px-6 max-w-5xl mx-auto">
                <Kirinti
                    ogeler={[
                        { ad: 'Site haritası', yol: '/site-haritasi' },
                    ]}
                />
                <h1 className="text-3xl sm:text-4xl font-heading font-bold text-charcoal mb-3">Site haritası</h1>
                <p className="text-ink-muted text-sm mb-10 max-w-2xl">
                    {PROFILE.name} Hukuk Portalı — kullanıcı dostu HTML harita. Makine okunur XML:{' '}
                    <a href="/sitemap.xml" className="text-accent-ink font-semibold hover:underline">
                        /sitemap.xml
                    </a>
                </p>

                <section className="mb-12">
                    <h2 className="text-lg font-heading font-bold text-charcoal mb-4">Ana sayfalar</h2>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {CORE.map((l) => (
                            <li key={l.href}>
                                <Link href={l.href} className="text-sm text-charcoal/70 hover:text-accent">
                                    {l.ad}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="mb-12">
                    <h2 className="text-lg font-heading font-bold text-charcoal mb-4">
                        Hesaplama araçları ({HESAPLAMA_ARACLAR.length})
                    </h2>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[22rem] overflow-y-auto pr-2">
                        {HESAPLAMA_ARACLAR.map((a) => (
                            <li key={a.id}>
                                <Link href={`/hesaplama/${a.id}`} className="text-sm text-charcoal/70 hover:text-accent">
                                    {a.icon} {a.baslik}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="mb-12">
                    <h2 className="text-lg font-heading font-bold text-charcoal mb-4">
                        Hukuki kavramlar ({KAVRAMLAR.length})
                    </h2>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[18rem] overflow-y-auto pr-2">
                        {KAVRAMLAR.map((k) => (
                            <li key={k.slug}>
                                <Link href={`/kavram/${k.slug}`} className="text-sm text-charcoal/70 hover:text-accent">
                                    {k.baslik}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="mb-12">
                    <h2 className="text-lg font-heading font-bold text-charcoal mb-4">
                        Vatandaş bilgi rehberi ({PUBLISHED_ARTICLES.length})
                    </h2>
                    <p className="text-xs text-ink-muted mb-3">
                        Ana sayfada öne çıkarılmaz; Google ve bu harita üzerinden erişilir.
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[36rem] overflow-y-auto pr-2">
                        {PUBLISHED_ARTICLES.map((a) => (
                            <li key={a.slug}>
                                <Link href={`/bilgi/${a.slug}`} className="text-sm text-charcoal/70 hover:text-accent">
                                    {a.h1}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="mb-12">
                    <h2 className="text-lg font-heading font-bold text-charcoal mb-4">
                        Büro ve iletişim (Erciş / Van)
                    </h2>
                    <p className="text-xs text-ink-muted mb-3">
                        TBB Reklam Yasağı Yönetmeliği m.7/1-d kapsamında büro adresi, telefon, e-posta ve çalışma saatleri.
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <li>
                            <Link href="/buro" className="text-sm text-charcoal/70 hover:text-accent">
                                Erciş büro bilgileri ve hukuki bilgilendirme
                            </Link>
                        </li>
                        <li>
                            <Link href="/avukat-fethi-guzel" className="text-sm text-charcoal/70 hover:text-accent">
                                Av. Fethi Güzel profili
                            </Link>
                        </li>
                    </ul>
                </section>

                <section className="mb-12">
                    <h2 className="text-lg font-heading font-bold text-charcoal mb-4">
                        Mevzuat kategorileri ({categories.length})
                    </h2>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-[28rem] overflow-y-auto pr-2">
                        {categories.map((c) => (
                            <li key={c.slug}>
                                <Link href={`/kategori/${c.slug}`} className="text-sm text-charcoal/70 hover:text-accent">
                                    {c.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            </main>
            <Footer />
        </div>
    );
}

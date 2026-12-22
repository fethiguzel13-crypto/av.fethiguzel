import { jsonLdHtml } from "@/lib/json-ld";
import type { Metadata } from 'next';
import { paylasimMeta } from '@/lib/paylasim';
import Link from "@/components/SiteLink";
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Kirinti from '@/components/Kirinti';
import { PROFILE, SITE_URL, CREDENTIAL_BULLETS, SOCIAL_SAME_AS } from '@/lib/profile';
import { BookOpen, GraduationCap, Globe2, ExternalLink, FileText } from 'lucide-react';
import { YAZAR, ESERLER, MAKALELER, kitapLd, makaleLd, makaleYolu, yazarRef } from '@/lib/yazar';

export const metadata: Metadata = {
    title: 'Akademik Profil | Doktora, Kitap ve Özel Hukuk',
    description:
        `${YAZAR.ad} akademik profil: özel hukuk alanında doktora çalışmaları, ${YAZAR.eser.kisaAd} monografisi (${YAZAR.eser.yayinevi}), medeni usul ve özel hukuk araştırması.`,
    alternates: { canonical: `${SITE_URL}/akademik-profil` },
    ...paylasimMeta({
        baslik: 'Akademik Profil — Av. Fethi Güzel',
        aciklama: 'Özel hukuk doktora çalışmaları, yayımlanmış eser, İngilizce yeterlilik.',
        adres: '/akademik-profil',
        tur: 'yazar',
        anahtar: 'akademik-profil',
        ogTuru: 'profile',
    }),
};

export default function AkademikProfilPage() {
    const personLd = {
        '@context': 'https://schema.org',
        ...yazarRef(),
        jobTitle: PROFILE.jobTitle,
        image: `${SITE_URL}${PROFILE.photo}`,
        email: PROFILE.email,
        knowsLanguage: ['tr', 'en'],
        hasCredential: [
            {
                '@type': 'EducationalOccupationalCredential',
                credentialCategory: 'doctoral studies',
                name: 'Özel hukuk alanında doktora çalışmaları',
                about: 'Private law / civil law doctoral research',
            },
        ],
        knowsAbout: [...PROFILE.academic.fields, 'e-duruşma', 'Medeni usul hukuku', 'Çocuk adaleti'],
        sameAs: [...SOCIAL_SAME_AS],
    };

    const bookLd = ESERLER.map(kitapLd);

    return (
        <div className="bg-cream min-h-screen">
            <Navbar />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(personLd) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(bookLd) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(MAKALELER.map(makaleLd)) }} />

            <main id="main-content" className="pt-32 sm:pt-40 pb-20 px-5 sm:px-6 max-w-4xl mx-auto">
                <Kirinti
                    ogeler={[
                        { ad: 'Akademik profil', yol: '/akademik-profil' },
                    ]}
                />
                <p className="text-accent-ink font-mono text-[10px] tracking-[0.22em] uppercase mb-3">
                    Akademik & mesleki bilgilendirme
                </p>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-charcoal mb-6 leading-tight">
                    Akademik profil
                </h1>
                <p className="text-charcoal/65 text-base sm:text-lg leading-relaxed mb-10 max-w-2xl">
                    Doktora çalışmaları, yayımlanmış eser ve dil bilgisi. Sitedeki şerh ve makaleler{' '}
                    <Link href="/avukat-fethi-guzel" className="text-accent-ink font-semibold hover:underline">
                        yazar sayfasında
                    </Link>
                    , kitabın satış kanalları{' '}
                    <Link href="/eserlerim" className="text-accent-ink font-semibold hover:underline">
                        eserler sayfasında
                    </Link>{' '}
                    yer alır.
                </p>

                <div className="flex flex-col sm:flex-row gap-8 mb-14 items-start">
                    <div className="w-48 sm:w-56 rounded-2xl overflow-hidden border border-charcoal/10 shrink-0 bg-charcoal/5">
                        <Image
                            src={PROFILE.photo}
                            alt={`${YAZAR.ad} akademik profil`}
                            width={900}
                            height={900}
                            className="w-full h-auto block"
                            sizes="(max-width: 640px) 192px, 224px"
                        />
                    </div>
                    <div>
                        <h2 className="text-2xl font-heading font-bold text-charcoal mb-2">{YAZAR.ad}</h2>
                        <p className="text-ink-muted text-sm mb-4">
                            {PROFILE.jobTitle} · {PROFILE.office.locality} / {PROFILE.office.region}
                        </p>
                        <ul className="space-y-2 text-sm text-charcoal/70">
                            {CREDENTIAL_BULLETS.map((b) => (
                                <li key={b} className="leading-relaxed">
                                    · {b}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <section className="mb-12 surface-card p-6 sm:p-8">
                    <div className="flex items-center gap-3 mb-4">
                        <GraduationCap className="text-accent" size={22} />
                        <h2 className="text-xl font-heading font-bold text-charcoal">Doktora çalışmaları</h2>
                    </div>
                    <p className="text-charcoal/65 leading-relaxed mb-4">{PROFILE.academic.detail}</p>
                    <p className="text-xs font-bold uppercase tracking-widest text-ink-muted mb-2">
                        Araştırma ekseni
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {PROFILE.academic.fields.map((f) => (
                            <span
                                key={f}
                                className="text-xs font-semibold px-3 py-1.5 rounded-full bg-accent/10 text-accent-ink"
                            >
                                {f}
                            </span>
                        ))}
                    </div>
                </section>

                <section className="mb-12 surface-card p-6 sm:p-8">
                    <div className="flex items-center gap-3 mb-4">
                        <BookOpen className="text-accent" size={22} />
                        <h2 className="text-xl font-heading font-bold text-charcoal">Yayımlanmış eserler</h2>
                    </div>
                    {[...ESERLER].reverse().map((k) => (
                        <div key={k.url} className="mb-6 flex flex-col sm:flex-row gap-5 items-start">
                            <div className="w-32 sm:w-36 shrink-0 rounded-xl overflow-hidden border border-charcoal/10 bg-white shadow-sm">
                                <Image
                                    src={k.image}
                                    alt={`${k.title} — ${YAZAR.ad}`}
                                    width={k.imageWidth}
                                    height={k.imageHeight}
                                    className="w-full h-auto block"
                                    sizes="144px"
                                />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-heading font-bold text-charcoal text-lg mb-2">{k.title}</h3>
                                <p className="text-ink-muted text-sm mb-3">
                                    Yazar: {YAZAR.ad} · {k.publisher}
                                </p>
                                <p className="text-charcoal/65 leading-relaxed mb-3">{k.summary}</p>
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
                    <div className="flex flex-wrap gap-3">
                        <Link
                            href="/eserlerim"
                            className="btn-secondary"
                        >
                            Tüm eserler
                        </Link>
                    </div>
                </section>

                <section className="mb-12 surface-card p-6 sm:p-8">
                    <div className="flex items-center gap-3 mb-4">
                        <FileText className="text-accent" size={22} />
                        <h2 className="text-xl font-heading font-bold text-charcoal">Hakemli dergi makaleleri</h2>
                    </div>
                    <ul className="space-y-5">
                        {[...MAKALELER].reverse().map((m) => (
                            <li key={m.slug}>
                                <Link href={makaleYolu(m)} className="font-heading font-bold text-charcoal text-lg leading-snug hover:text-accent-ink">
                                    {m.title}
                                </Link>
                                <p className="text-ink-muted text-sm mt-1">
                                    {m.journal}, C. {m.volume}, S. {m.issue}, {m.year}, s. {m.pageStart}-{m.pageEnd} · DOI {m.doi}
                                </p>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-5 text-sm">
                        <a href={PROFILE.orcid} target="_blank" rel="noopener noreferrer me" className="inline-flex items-center gap-1.5 text-accent-ink font-bold hover:underline">
                            ORCID {PROFILE.orcid.replace('https://orcid.org/', '')} <ExternalLink size={14} />
                        </a>
                    </p>
                </section>

                <section className="mb-12 surface-card p-6 sm:p-8">
                    <div className="flex items-center gap-3 mb-4">
                        <Globe2 className="text-accent" size={22} />
                        <h2 className="text-xl font-heading font-bold text-charcoal">Dil yeterliliği</h2>
                    </div>
                    <ul className="space-y-3">
                        {PROFILE.languages.map((l) => (
                            <li key={l.code} className="flex justify-between gap-4 text-sm border-b border-charcoal/5 pb-3">
                                <span className="font-bold text-charcoal">{l.label}</span>
                                <span className="text-ink-muted">{l.level}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-4 text-ink-muted text-sm leading-relaxed">
                        İngilizce bilen müvekkiller ve uluslararası belge içeren dosyalar için ayrı bilgilendirme:{' '}
                        <Link href="/english-speaking-lawyer" className="text-accent-ink font-semibold hover:underline">
                            English-speaking lawyer
                        </Link>
                        .
                    </p>
                </section>

                <p className="text-center">
                    <Link href="/avukat-fethi-guzel" className="text-accent-ink font-bold hover:underline">
                        Tam avukat profili →
                    </Link>
                </p>
            </main>
            <Footer />
        </div>
    );
}

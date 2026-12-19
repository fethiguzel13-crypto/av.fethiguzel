import { jsonLdHtml } from "@/lib/json-ld";
import type { Metadata } from 'next';
import { paylasimMeta } from '@/lib/paylasim';
import Link from "@/components/SiteLink";
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Kirinti from '@/components/Kirinti';
import { PROFILE, SITE_URL, SOCIAL_SAME_AS } from '@/lib/profile';
import { yazarRef } from '@/lib/yazar';
import { Mail, BookOpen, Scale } from 'lucide-react';

export const metadata: Metadata = {
    title: 'English-Speaking Lawyer Turkey',
    description:
        'English-speaking lawyer in Turkey (Van / Erciş): Av. Fethi Güzel — private-law doctoral research, published e-hearing monograph, civil & commercial matters. Informational only; no outcome guarantees.',
    alternates: { canonical: `${SITE_URL}/english-speaking-lawyer` },
    ...paylasimMeta({
        baslik: 'English-Speaking Lawyer | Av. Fethi Güzel',
        aciklama: 'Turkish attorney with professional English — Van/Erciş office, remote consultation available.',
        adres: '/english-speaking-lawyer',
        tur: 'site',
        dil: 'en_US',
    }),
};

export default function EnglishLawyerPage() {
    const ld = {
        '@context': 'https://schema.org',
        '@type': 'LegalService',
        '@id': `${SITE_URL}/#organization`,
        name: `${PROFILE.name} Law Office`,
        url: `${SITE_URL}/english-speaking-lawyer`,
        image: `${SITE_URL}${PROFILE.photo}`,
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
        founder: yazarRef(),
        employee: yazarRef(),
        sameAs: [...SOCIAL_SAME_AS],
    };

    return (
        <div className="bg-cream min-h-screen">
            <Navbar />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(ld) }} />

            <main id="main-content" className="pt-32 sm:pt-40 pb-20 px-5 sm:px-6 max-w-3xl mx-auto">
                <Kirinti anaSayfa="Home" ogeler={[{ ad: 'English', yol: '/english-speaking-lawyer' }]} />
                <p className="text-accent-ink font-mono text-[10px] tracking-[0.22em] uppercase mb-3">
                    English · Professional information
                </p>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-charcoal mb-6 leading-tight">
                    English-speaking lawyer in Turkey
                </h1>
                <p className="text-charcoal/65 text-lg leading-relaxed mb-8">
                    <strong className="text-charcoal">{PROFILE.name}</strong> is a Turkish attorney based in
                    Erciş / Van. He conducts doctoral research in private law, is the author of published monographs in
                    private and procedural law, and communicates in English at a professional working level.
                </p>

                <div className="w-full max-w-sm rounded-2xl overflow-hidden border border-charcoal/10 mb-10 bg-charcoal/5">
                    <Image
                        src={PROFILE.photo}
                        alt="Av. Fethi Güzel — Turkish lawyer, Erciş / Van"
                        width={900}
                        height={900}
                        className="w-full h-auto block"
                        sizes="(max-width: 640px) 100vw, 384px"
                    />
                </div>

                <section className="space-y-6 mb-12">
                    <div className="surface-card p-5 flex gap-4">
                        <Scale className="text-accent shrink-0" size={22} />
                        <div>
                            <h2 className="font-heading font-bold text-charcoal mb-1">Practice focus</h2>
                            <p className="text-sm text-ink-muted leading-relaxed">
                                Civil and commercial matters, family and inheritance, employment, enforcement, mediation, and criminal
                                defence — subject to a formal retainer. Office in Erciş, Van; remote video/email intake available.
                            </p>
                        </div>
                    </div>
                    <div className="surface-card p-5 flex gap-4">
                        <BookOpen className="text-accent shrink-0" size={22} />
                        <div>
                            <h2 className="font-heading font-bold text-charcoal mb-1">Publication & research</h2>
                            <p className="text-sm text-ink-muted leading-relaxed">
                                Author of <em>{PROFILE.book.shortTitle}</em> ({PROFILE.book.publisher}). Doctoral work in private
                                law. Open-access digital library with 7,800+ statutory articles and commentaries.
                            </p>
                        </div>
                    </div>
                </section>

                <p className="text-sm text-ink-muted mb-8 leading-relaxed">
                    This page is informational under Turkish bar advertising rules. It does not guarantee outcomes or
                    rank the lawyer against others.
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                    <a
                        href={`mailto:${PROFILE.email}?subject=Legal%20inquiry%20(English)`}
                        className="inline-flex items-center justify-center gap-2 bg-accent-solid text-white px-6 py-3.5 rounded-full font-bold text-sm hover:bg-accent-ink"
                    >
                        <Mail size={16} /> Email in English
                    </a>
                    <a
                        href={PROFILE.social.instagram.url}
                        target="_blank"
                        rel="noopener noreferrer me"
                        className="inline-flex items-center justify-center gap-2 bg-charcoal/5 text-charcoal px-6 py-3.5 rounded-full font-bold text-sm hover:bg-charcoal/10"
                    >
                        Instagram
                    </a>
                    <a
                        href={PROFILE.social.twitter.url}
                        target="_blank"
                        rel="noopener noreferrer me"
                        className="inline-flex items-center justify-center gap-2 bg-charcoal/5 text-charcoal px-6 py-3.5 rounded-full font-bold text-sm hover:bg-charcoal/10"
                    >
                        X / Twitter
                    </a>
                </div>
                <p className="mt-6 text-sm">
                    <Link href="/avukat-fethi-guzel" className="text-accent-ink font-semibold hover:underline">
                        Turkish profile →
                    </Link>
                </p>
            </main>
            <Footer />
        </div>
    );
}

import { jsonLdHtml } from '@/lib/json-ld';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from '@/components/SiteLink';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Kirinti from '@/components/Kirinti';
import { ExternalLink, FileText } from 'lucide-react';
import { paylasimMeta } from '@/lib/paylasim';
import { PROFILE, SITE_URL } from '@/lib/profile';
import { MAKALELER, makaleKunye, makaleLd, makaleYolu, tarihVerisi } from '@/lib/yazar';

/**
 * Hakemli dergi makalesinin tanıtım sayfası. Tam metin derginin sitesinde kalır; burada künye, özet, anahtar
 * kelimeler ve yayıncı bağlantısı yer alır. Veriler lib/profile.ts → articles.
 */
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

const bul = (slug: string) => MAKALELER.find((m) => m.slug === slug);

export function generateStaticParams() {
  return MAKALELER.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = bul((await params).slug);
  if (!m) return { title: 'Makale bulunamadı' };
  const adres = `${SITE_URL}${makaleYolu(m)}`;
  const aciklama = `${PROFILE.shortName}, ${m.journal} ${m.volume}/${m.issue} (${m.year}), s. ${m.pageStart}-${m.pageEnd}. Suça sürüklenen çocukta nüks, sosyal inceleme raporu ve yönlendirme üzerine karşılaştırmalı hakemli makale.`;
  return {
    title: { absolute: `${m.title.split(':')[0]} | Fethi Güzel` },
    description: aciklama,
    authors: [{ name: PROFILE.name, url: `${SITE_URL}/avukat-fethi-guzel` }],
    alternates: { canonical: adres },
    ...paylasimMeta({
      baslik: `${m.title} — ${PROFILE.name}`,
      aciklama,
      adres,
      tur: 'yazar',
      anahtar: 'akademik-profil',
      ogTuru: 'article',
    }),
    // Google Akademik künye etiketleri; tam metin yayıncıda olduğu için PDF etiketi yazılmaz.
    other: {
      citation_title: m.title,
      citation_author: PROFILE.shortName,
      citation_author_institution: m.affiliation,
      citation_author_orcid: PROFILE.orcid,
      citation_journal_title: m.journal,
      citation_volume: m.volume,
      citation_issue: m.issue,
      citation_firstpage: m.pageStart,
      citation_lastpage: m.pageEnd,
      citation_publication_date: m.datePublished.replace(/-/g, '/'),
      citation_doi: m.doi,
      citation_language: 'tr',
      citation_keywords: m.keywords.join('; '),
    },
  };
}

export default async function MakalePage({ params }: Props) {
  const m = bul((await params).slug);
  if (!m) notFound();
  const yayin = tarihVerisi(m.datePublished);
  const satirlar: [string, string][] = [
    ['Yazar', `${PROFILE.shortName} · ${m.affiliation}`],
    ['Dergi', m.journal],
    ['Cilt / sayı', `C. ${m.volume}, S. ${m.issue} (${m.year})`],
    ['Sayfa', `${m.pageStart}-${m.pageEnd}`],
    ['Yayın tarihi', yayin?.metin ?? m.year],
    ['Tür', `${m.articleType} · ${m.field}`],
    ['DOI', m.doi],
    ['Lisans', m.license],
  ];

  return (
    <div className="bg-cream min-h-screen">
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(makaleLd(m)) }} />

      <main id="main-content" className="pt-32 sm:pt-40 pb-20 px-5 sm:px-6 max-w-4xl mx-auto">
        <Kirinti
          ogeler={[
            { ad: 'Eserlerim', yol: '/eserlerim' },
            { ad: 'Hakemli makale', yol: makaleYolu(m) },
          ]}
        />
        <article>
          <p className="text-accent-ink font-mono text-[10px] tracking-[0.22em] uppercase mb-3">
            Hakemli dergi makalesi · {m.journalShort} {m.volume}/{m.issue}
          </p>
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-charcoal mb-4 leading-tight">{m.title}</h1>
          <p lang="en" className="text-ink-muted italic leading-relaxed mb-6">
            {m.titleEn}
          </p>
          <p className="text-charcoal/80 mb-10">
            <Link href="/avukat-fethi-guzel" className="font-semibold text-accent-ink hover:underline">
              {PROFILE.name}
            </Link>
            {yayin && (
              <>
                {' '}· <time dateTime={yayin.iso}>{yayin.metin}</time>
              </>
            )}
          </p>

          <section className="mb-10 surface-card p-6 sm:p-8">
            <h2 className="text-xl font-heading font-bold text-charcoal mb-4">Özet</h2>
            <p className="text-charcoal/75 leading-relaxed">{m.summary}</p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-heading font-bold text-charcoal mb-4">Anahtar kelimeler</h2>
            <ul className="flex flex-wrap gap-2 mb-3">
              {m.keywords.map((k) => (
                <li key={k} className="text-xs font-semibold px-3 py-1.5 rounded-full bg-accent/10 text-accent-ink">
                  {k}
                </li>
              ))}
            </ul>
            <p lang="en" className="text-ink-muted text-sm">
              {m.keywordsEn.join(' · ')}
            </p>
          </section>

          <section className="mb-10 surface-card p-6 sm:p-8">
            <h2 className="text-xl font-heading font-bold text-charcoal mb-4">Künye</h2>
            <dl className="grid grid-cols-1 sm:grid-cols-[10rem_1fr] gap-x-6 gap-y-2 text-sm mb-6">
              {satirlar.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="font-bold text-charcoal">{k}</dt>
                  <dd className="text-charcoal/75 break-words">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="text-xs font-bold uppercase tracking-widest text-ink-muted mb-2">Atıf</p>
            <p className="text-sm text-charcoal/75 leading-relaxed">{makaleKunye(m)}</p>
          </section>

          <div className="flex flex-wrap gap-3 mb-12">
            <a href={m.url} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2">
              <FileText size={16} /> Tam metin (DergiPark)
            </a>
            <a href={m.pdfUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary inline-flex items-center gap-2">
              PDF <ExternalLink size={14} />
            </a>
            <a
              href={`https://doi.org/${m.doi}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-2"
            >
              DOI <ExternalLink size={14} />
            </a>
          </div>
        </article>

        <p className="text-center">
          <Link href="/eserlerim" className="text-accent-ink font-bold hover:underline">
            Tüm eserler ve yayınlar →
          </Link>
        </p>
      </main>
      <Footer />
    </div>
  );
}

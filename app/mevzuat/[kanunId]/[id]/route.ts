/**
 * Madde SEO HTML — Node runtime (not Edge).
 *
 * 2026-11: Bütün maddeler derlemede sabit HTML olarak üretilir (generateStaticParams), CDN'den fonksiyonsuz sunulur.
 * Önceden her madde ilk istekte fonksiyon çalıştırıyor ve 3 MB'lık kanun paketini HTTP ile indirip ayrıştırıyordu
 * (Vercel veri önbelleği 2 MB üstünü saklamaz); bot taraması Hobby işlemci sınırını birkaç saatte dolduruyordu.
 * Derlemede paket diskten okunur. Site sabit yayındır (output: 'export'): dosya adı `.html` uzantısını taşır, Vercel
 * cleanUrls ile /mevzuat/tbk/madde-1 adresinden sunar. Kısa adres (/mevzuat/tbk/13) vercel.json'da yönlenir
 * (lib/yonlendirmeler.mjs); listede olmayan madde CDN'in 404 sayfasıdır, fonksiyon çalışmaz.
 * file-logger Vercel crash is patched in prebuild (patch-next-file-logger.mjs --strict).
 */
export const runtime = 'nodejs';
export const dynamic = 'force-static';
export const dynamicParams = false;

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { auditCommentary } from '@/lib/content-quality.mjs';
import { baslikDuzeyleriniDuzle } from '@/lib/erisilebilirlik.mjs';
import { jsonLdHtml } from '@/lib/json-ld';
import { maddeJsonLd } from '@/lib/madde-ld';
import { yazarKutusuHtml } from '@/lib/yazar';
import icBaglantiSikisik from '@/lib/ic-baglanti/dizin.json';
import { dizinAc, maddeIlgiliHtml, maddeyeDeginen } from '@/lib/ic-baglanti/dizin.mjs';
import { paylasimGorselYolu } from '@/lib/paylasim';

const icBaglantiDizini = dizinAc(icBaglantiSikisik);

const SITE = 'https://www.avfethiguzel.com';

type PackArticle = {
  title: string;
  kanun: string;
  maddeNo: number;
  official: string;
  commentary: string;
};
type Pack = Record<string, PackArticle>;
type Ctx = { params: Promise<{ kanunId: string; id: string }> };

type GlobalPackCache = { __mevzuatPacks?: Map<string, Pack> };
const g = globalThis as typeof globalThis & GlobalPackCache;
if (!g.__mevzuatPacks) g.__mevzuatPacks = new Map();

function normalizeMaddeId(id: string): string {
  const raw = decodeURIComponent(String(id || '')).trim();
  if (!raw) return raw;
  const lower = raw.toLowerCase();
  if (/^madde[-_]/.test(lower)) return lower.replace(/_/g, '-');
  if (/^\d+[a-z]?$/i.test(raw)) return `madde-${lower}`;
  const spaced = lower.match(/^madde\s+(\d+[a-z]?)$/i);
  if (spaced) return `madde-${spaced[1]}`;
  return lower.replace(/_/g, '-');
}

function esc(s: string) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function plain(md: string) {
  return String(md || '')
    .replace(/[#>*_`[\]()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function mdLite(md: string) {
  let t = String(md || '').replace(/\r\n/g, '\n');
  t = t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  t = t.replace(/^######\s+(.+?)\s*#*\s*$/gm, '<h6>$1</h6>');
  t = t.replace(/^#####\s+(.+?)\s*#*\s*$/gm, '<h5>$1</h5>');
  t = t.replace(/^####\s+(.+?)\s*#*\s*$/gm, '<h4>$1</h4>');
  t = t.replace(/^###\s+(.+?)\s*#*\s*$/gm, '<h3>$1</h3>');
  t = t.replace(/^##\s+(.+?)\s*#*\s*$/gm, '<h2>$1</h2>');
  t = t.replace(/^#\s+(.+?)\s*#*\s*$/gm, '<h1>$1</h1>');
  t = t.replace(/(^|\n)\s*#{1,6}\s+/g, '$1');
  t = t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/\*(.+?)\*/g, '<em>$1</em>');
  t = t.replace(/\n{2,}/g, '</p><p>');
  t = t.replace(/\n/g, '<br/>');
  return `<div class="prose">${t.startsWith('<h') ? t : `<p>${t}</p>`}</div>`;
}

const PAKET_DIZINI = join(/* turbopackIgnore: true */ process.cwd(), 'public', 'content-packs');

function paketCoz(ab: Buffer): Pack {
  const jsonText = ab[0] === 0x1f && ab[1] === 0x8b ? gunzipSync(ab).toString('utf8') : ab.toString('utf8');
  return JSON.parse(jsonText) as Pack;
}

/** Derlemede paket diskten okunur; çalışma anında dosya fonksiyonda yoktur (outputFileTracingExcludes), ağdan gelir. */
function diskPaketi(kanunId: string): Pack | null {
  const yol = join(PAKET_DIZINI, `${kanunId}.json.gz`);
  if (!/^[a-z0-9-]+$/.test(kanunId) || !existsSync(yol)) return null;
  return paketCoz(readFileSync(yol));
}

const HTML_EKI = '.html';

export async function generateStaticParams({ params }: { params?: { kanunId?: string } } = {}) {
  if (!existsSync(PAKET_DIZINI)) return [];
  const kanunlar = readdirSync(PAKET_DIZINI)
    .filter((f) => f.endsWith('.json.gz'))
    .map((f) => f.slice(0, -'.json.gz'.length))
    .filter((k) => !params?.kanunId || k === params.kanunId);
  return kanunlar.flatMap((kanunId) => {
    const pack = diskPaketi(kanunId);
    if (!pack) return [];
    g.__mevzuatPacks!.set(kanunId, pack);
    // Yalnız kanonik anahtarlar: diğerleri 308 döner ve sabit üretilmez.
    return Object.keys(pack).filter((id) => normalizeMaddeId(id) === id).map((id) => ({ kanunId, id: `${id}${HTML_EKI}` }));
  });
}

async function loadPack(kanunId: string, origin: string): Promise<Pack> {
  const cached = g.__mevzuatPacks!.get(kanunId);
  if (cached) return cached;
  const disk = diskPaketi(kanunId);
  if (disk) {
    g.__mevzuatPacks!.set(kanunId, disk);
    return disk;
  }

  const kid = encodeURIComponent(kanunId);
  const urls = [
    `${origin}/content-packs/${kid}.json.gz`,
    `${SITE}/content-packs/${kid}.json.gz`,
    `https://cdn.jsdelivr.net/gh/fethiguzel13-crypto/av.fethiguzel@main/public/content-packs/${kid}.json.gz`,
    `https://raw.githubusercontent.com/fethiguzel13-crypto/av.fethiguzel/main/public/content-packs/${kid}.json.gz`,
    `https://raw.githubusercontent.com/fethiguzel13-crypto/av.fethiguzel/main/content-packs/${kid}.json.gz`,
  ];

  let last = 'no url';
  for (const url of urls) {
    try {
      const res = await fetch(url, { next: { revalidate: 86400 } });
      if (!res.ok) {
        last = `${url} HTTP ${res.status}`;
        continue;
      }
      const ab = Buffer.from(await res.arrayBuffer());
      if (ab.byteLength < 64) {
        last = `${url} empty`;
        continue;
      }
      const pack = paketCoz(ab);
      g.__mevzuatPacks!.set(kanunId, pack);
      return pack;
    } catch (e) {
      last = e instanceof Error ? e.message : String(e);
    }
  }
  throw new Error(`pack load failed: ${last}`);
}

function resolveArticle(
  pack: Pack,
  id: string
): { key: string; article: PackArticle } | null {
  const candidates = Array.from(
    new Set([normalizeMaddeId(id), id, id.toLowerCase(), `madde-${id}`])
  );
  for (const key of candidates) {
    if (pack[key]) return { key, article: pack[key] };
  }
  const n = parseInt(String(id).replace(/^madde-/i, ''), 10);
  if (!Number.isNaN(n)) {
    for (const [key, article] of Object.entries(pack)) {
      if (article.maddeNo === n) return { key, article };
    }
  }
  return null;
}

function buildHtml(
  kanunId: string,
  id: string,
  article: PackArticle
): { html: string; indexable: boolean } {
  const code = kanunId.toUpperCase();
  const n = article.maddeNo;
  const kanun = article.kanun || code;
  const officialPlain = plain(article.official);
  const lead = officialPlain
    .replace(/^.*?Madde\s+\d+\s*[-–—:]?\s*/i, '')
    .trim()
    .slice(0, 130);
  const shortLead = lead.length > 12 ? lead.slice(0, 42).replace(/\s+\S*$/, '') : '';

  // ── İçerik bütünlüğü denetimi ─────────────────────────────────────────────
  // 14.08.2026 denetiminde şerhlerin %98,8'inin kalıptan üretildiği ve büyük
  // kısmının başka kanuna (çek) ait olduğu ölçüldü. Kalıp şerh gösterilmez ve
  // sayfa indekse verilmez; resmî metin kalır, çünkü o otantiktir.
  const commentary = String(article.commentary || '').trim();
  const quality = auditCommentary(kanunId, commentary);
  const hasCommentary = quality.publishable;

  // Şerh yoksa başlık ve açıklama şerh vaat etmemeli — aksi hâlde arama
  // sonucunda verilen söz sayfada karşılanmıyor.
  const title = hasCommentary
    ? shortLead
      ? `${code} ${n} | ${code} Madde ${n} (m. ${n}) — ${shortLead} | Av. Fethi Güzel`
      : `${code} ${n} | ${code} Madde ${n} (m. ${n}) Resmî Metin ve Şerh | Av. Fethi Güzel`
    : `${code} ${n} | ${code} Madde ${n} (m. ${n}) Resmî Metin | Av. Fethi Güzel`;
  const description = hasCommentary
    ? lead
      ? `${code} ${n} / ${code} madde ${n} / ${code} m. ${n} (${kanun}): ${lead}${lead.length >= 120 ? '…' : ''} Resmî metin + akademik şerh — Av. Fethi Güzel.`
      : `${code} ${n} — ${kanun} Madde ${n} (${code} m. ${n}) resmî metni ve akademik şerh. Av. Fethi Güzel.`
    : `${code} ${n} — ${kanun} Madde ${n} (${code} m. ${n}) resmî metni. Şerh yeniden yazılıyor.`;
  const h1 = `${code} ${n} — ${code} Madde ${n} (${code} m. ${n})`;
  const canonical = `${SITE}/mevzuat/${kanunId}/${id}`;
  // ~7.600 madde sayfası kanunun derlemede üretilmiş kartını paylaşır (G20); madde başına görsel üretilmez.
  const gorsel = `${SITE}${paylasimGorselYolu('kanun', kanunId)}`;
  // Başlıklar sayfadaki yerinden başlar: resmî metin h1'in, şerh "Akademik yorum" h2'sinin altındadır. Şerh dosyaları `####` ile
  // başladığından h2'den h4'e atlıyordu (G24, WCAG 1.3.1).
  const officialHtml = mdLite(baslikDuzeyleriniDuzle(article.official, 2));
  // Bu maddeye kendi bağlantı listesinde değinen rehber, kavram ve hesaplama (G12); dizin yalnız açık maddeleri taşır.
  const ilgiliHtml = maddeIlgiliHtml(maddeyeDeginen(`${kanunId}/${id}`, icBaglantiDizini), SITE);

  const commentaryHtml = hasCommentary
    ? mdLite(baslikDuzeyleriniDuzle(commentary, 3))
    : `<div class="notice">
<p><strong>Bu maddenin şerhi yayından kaldırıldı.</strong></p>
<p>${esc(quality.reason || 'Şerh yeniden yazılıyor.')}</p>
<p class="muted">Yukarıdaki <strong>resmî metin</strong> Resmî Gazete'de yayımlanan hâliyle doğrudur ve
değiştirilmemiştir. Bağlayıcı metin için <a href="https://www.mevzuat.gov.tr" rel="nofollow noopener">mevzuat.gov.tr</a>
esas alınmalıdır.</p>
</div>`;

  const robots = hasCommentary
    ? 'index,follow,max-snippet:-1,max-image-preview:large'
    : 'noindex,follow';

  return {
    indexable: hasCommentary,
    html: `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}"/>
<meta name="robots" content="${robots}"/>
<meta name="author" content="Av. Fethi Güzel"/>
<link rel="canonical" href="${canonical}"/>
<meta property="og:type" content="article"/>
<meta property="og:locale" content="tr_TR"/>
<meta property="og:url" content="${canonical}"/>
<meta property="og:title" content="${esc(title)}"/>
<meta property="og:description" content="${esc(description)}"/>
<meta property="og:site_name" content="Av. Fethi Güzel Hukuk Portalı"/>
<meta property="og:image" content="${gorsel}"/>
<meta property="og:image:width" content="1200"/>
<meta property="og:image:height" content="630"/>
<meta property="og:image:type" content="image/png"/>
<meta property="og:image:alt" content="${esc(kanun)}"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:site" content="@avfethiguzel"/>
<meta name="twitter:title" content="${esc(title)}"/>
<meta name="twitter:description" content="${esc(description)}"/>
<meta name="twitter:image" content="${gorsel}"/>
<script type="application/ld+json">${jsonLdHtml(
    maddeJsonLd({ kanunId, id, kanun, maddeNo: n, aciklama: description, serhVar: hasCommentary })
  )}</script>
<style>
body{margin:0;font-family:system-ui,-apple-system,sans-serif;background:#F4F1EA;color:#1C1C1C;line-height:1.55}
a{color:#A7482A;text-decoration:none} a:hover{text-decoration:underline}
main{max-width:42rem;margin:0 auto;padding:1.75rem 1.1rem 0;overflow-wrap:anywhere}
.altbilgi{max-width:42rem;margin:0 auto;padding:0 1.1rem 3rem}
.atla{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}
.atla:focus{left:1rem;top:1rem;z-index:10;width:auto;height:auto;margin:0;padding:.75rem 1.25rem;overflow:visible;clip:auto;background:#A7482A;color:#fff;border-radius:999px;font-weight:700;font-size:.875rem;outline:2px solid #1C1C1C;outline-offset:2px}
.badge{display:inline-block;padding:.28rem .75rem;border-radius:999px;background:rgba(196,90,56,.08);color:#A7482A;font-size:.68rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.box{border-radius:1.15rem;padding:1.25rem 1.4rem;margin:1.1rem 0}
.off{background:linear-gradient(145deg,#2E4036,#1f2e26);color:#FFFEFA}
.com{background:#FFFEFA;border:1px solid rgba(0,0,0,.08)}
h1{font-size:clamp(1.45rem,3vw,2rem);line-height:1.22;margin:.45rem 0 0;font-weight:800}
.prose h2,.prose h3,.prose h4,.prose h5,.prose h6{font-weight:700;line-height:1.3;margin:1.15rem 0 .45rem;color:#1C1C1C}
.prose h2{font-size:1.15rem}.prose h3{font-size:1.05rem}.prose h4{font-size:1rem}
.prose h5,.prose h6{font-size:.95rem}
.prose p{margin:.55rem 0}
.muted{color:#636360;font-size:.9rem}
.nav{font-size:.78rem;color:#636360;margin-bottom:1rem}
.topbar{display:flex;flex-wrap:wrap;gap:.75rem;justify-content:space-between;align-items:center;padding:.85rem 1.1rem;background:rgba(244,241,234,.95);border-bottom:1px solid rgba(0,0,0,.07);position:sticky;top:0;z-index:5}
.topbar a.brand{font-weight:800;color:#1C1C1C;font-size:.95rem}
.topbar nav a{margin-left:.85rem;font-size:.8rem;font-weight:600;color:rgba(28,28,28,.65)}
.prose p{margin:.55rem 0}
.notice{border:1px solid rgba(204,88,51,.22);border-radius:.75rem;background:rgba(204,88,51,.05);padding:.35rem 1rem}
.notice p{margin:.5rem 0}
.notice strong{color:#A7482A}
.yazar{border:1px solid rgba(0,0,0,.08);border-radius:1rem;background:rgba(255,254,250,.6);padding:1rem 1.25rem;margin:1.1rem 0;font-size:.88rem;color:rgba(28,28,28,.72)}
.yazar p{margin:.2rem 0}.yazar ul{margin:.2rem 0;padding-left:1.2rem}
.yazar-baslik{font-size:.62rem;letter-spacing:.14em;text-transform:uppercase;color:#636360}
.yazar p+.yazar-baslik{margin-top:.75rem}
.ilgili{margin:1.1rem 0;font-size:.9rem}
.ilgili h2{margin:0 0 .45rem;font-weight:600}
.ilgili ul{margin:0;padding:0;list-style:none}.ilgili li{margin:.3rem 0}
.ilgili .tur{display:inline-block;min-width:5.2rem;font-size:.62rem;letter-spacing:.1em;text-transform:uppercase;color:#636360}
.alt-bag a{display:inline-block;padding:.3rem 0}
</style>
</head>
<body>
<a class="atla" href="#main-content">İçeriğe atla</a>
<header class="topbar">
  <a class="brand" href="${SITE}/">Av. Fethi Güzel</a>
  <nav>
    <a href="${SITE}/mevzuat">Mevzuat</a>
    <a href="${SITE}/ara">Ara</a>
    <a href="${SITE}/bilgi">Rehber</a>
    <a href="${SITE}/avukat-fethi-guzel">Profil</a>
  </nav>
</header>
<main id="main-content">
<nav class="nav" aria-label="Konum">
<a href="${SITE}/">Ana sayfa</a> ·
<a href="${SITE}/mevzuat">Mevzuat</a> ·
<a href="${SITE}/mevzuat/${kanunId}">${code}</a> ·
Madde ${n}
</nav>
<p class="badge">${esc(kanun)} · ${code} ${n}</p>
<h1>${esc(h1)}</h1>
<p class="muted" style="margin-top:.8rem">
Arama adları: <strong>${code} ${n}</strong> · <strong>${code} madde ${n}</strong> ·
<strong>${code} m. ${n}</strong> · <strong>${code} m ${n}</strong>
— ${hasCommentary ? 'resmî metin ve akademik şerh' : 'resmî metin'}: <strong>Av. Fethi Güzel</strong> Hukuk Portalı.
</p>
<section class="box off">
<p style="font-size:.68rem;letter-spacing:.16em;text-transform:uppercase;opacity:.88;margin:0 0 .8rem">Resmî metin — ${code} Madde ${n}</p>
<article class="prose">${officialHtml}</article>
</section>
<section class="box com">
<h2 style="font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:#A7482A;margin:0 0 .75rem">${
      hasCommentary
        ? `Akademik yorum ve analiz — ${code} m. ${n} şerhi`
        : `Şerh durumu — ${code} m. ${n}`
    }</h2>
<article class="prose">${commentaryHtml}</article>
</section>
${hasCommentary ? yazarKutusuHtml({ kaynaklar: [{ ad: 'Resmî metin — mevzuat.gov.tr', url: 'https://www.mevzuat.gov.tr' }] }) : ''}
${ilgiliHtml}
<aside class="muted" style="font-size:.8rem;margin-top:1.4rem">
Kaynak ve uyarı: Bilgilendirme amaçlıdır; Resmî Gazete / mevzuat.gov.tr esas alınmalıdır.
${hasCommentary ? 'Şerh akademik niteliktedir.' : ''} Arama: ${code} madde ${n}, ${code} m. ${n}, Fethi Güzel.
</aside>
</main>
<footer class="altbilgi">
<p class="alt-bag" style="margin-top:1.35rem;font-size:.9rem">
<a href="${SITE}/mevzuat">← Tüm mevzuat</a> ·
<a href="${SITE}/ara?q=${encodeURIComponent(code + ' madde ' + n)}">Benzer maddelerde ara</a> ·
<a href="${SITE}/avukat-fethi-guzel">Av. Fethi Güzel</a>
</p>
</footer>
</body>
</html>`,
  };
}

// Var olmayan madde: tarayıcıda 5 dk, CDN'de 1 saat. Önceden yalnız tarayıcı önbelleği vardı; olmayan
// adresleri tarayan her bot isteği ayrı fonksiyon çağrısıydı (Aylık plan G00 — Vercel kullanımı).
const KALICI_HATA_ONBELLEGI = 'public, max-age=300, s-maxage=3600';

export async function GET(req: Request, ctx: Ctx) {
  const { kanunId: rawKanun, id: dosyaAdi } = await ctx.params;
  const rawId = String(dosyaAdi || '').replace(/\.html$/, '');
  const kanunId = String(rawKanun || '').toLowerCase();
  const id = normalizeMaddeId(rawId);
  let origin = SITE;
  try {
    origin = new URL(req.url).origin;
  } catch {
    /* keep SITE */
  }

  if (!kanunId || !id) {
    return new Response('Not found', {
      status: 404,
      headers: { 'Cache-Control': KALICI_HATA_ONBELLEGI },
    });
  }

  if (rawId !== id || String(rawKanun) !== kanunId) {
    // Response.redirect önbellek başlığı taşımaz; kalıcı yönlendirme CDN'de tutulur.
    return new Response(null, {
      status: 308,
      headers: {
        Location: `${SITE}/mevzuat/${kanunId}/${id}`,
        'Cache-Control': 'public, s-maxage=86400',
      },
    });
  }

  try {
    const pack = await loadPack(kanunId, origin);
    const resolved = resolveArticle(pack, id);
    if (!resolved) {
      return new Response(
        `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"/><title>Madde bulunamadı | Av. Fethi Güzel</title>
<meta name="robots" content="noindex"/><link rel="canonical" href="${SITE}/mevzuat"/></head>
<body style="font-family:system-ui;padding:2rem"><h1>Madde bulunamadı</h1>
<p>${esc(kanunId)} / ${esc(id)}</p>
<p><a href="${SITE}/mevzuat">Mevzuat</a> · <a href="${SITE}/ara">Ara</a></p></body></html>`,
        {
          status: 404,
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': KALICI_HATA_ONBELLEGI,
          },
        }
      );
    }
    const { html, indexable } = buildHtml(kanunId, resolved.key, resolved.article);
    return new Response(html, {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'public, s-maxage=604800, stale-while-revalidate=2592000',
        // Şerhi kalıp olan sayfa indekse verilmez. Başlık etiketiyle birlikte
        // iki katmanlı: Googlebot HTML'i ayrıştırmadan da başlığı görür.
        'X-Robots-Tag': indexable
          ? 'index, follow, max-snippet:-1, max-image-preview:large'
          : 'noindex, follow',
      },
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'error';
    console.error('[madde-seo]', kanunId, id, msg);
    return new Response(
      `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"/><title>Yükleniyor | Av. Fethi Güzel</title><meta name="robots" content="noindex"/></head>
<body style="font-family:system-ui;padding:2rem"><p>Madde geçici olarak yüklenemedi; lütfen yenileyin.</p>
<p><a href="${SITE}/mevzuat">Mevzuat</a> · <a href="${SITE}/ara">Ara</a></p>
<!-- ${esc(msg)} --></body></html>`,
      {
        status: 503,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store',
          'Retry-After': '15',
        },
      }
    );
  }
}

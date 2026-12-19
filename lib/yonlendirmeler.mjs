/**
 * Sabit yayının (output: 'export') yönlendirme ve başlık kuralları — tek kaynak.
 *
 * 2026-11: Site Vercel Hobby'de "Fluid Active CPU" sınırını aşıp iki kez duraklatıldı. Site artık tamamen sabit
 * dosyadır; Vercel'de hiç sunucu fonksiyonu yoktur. Next'in redirects()/headers() ayarları sabit yayında
 * çalışmadığından kurallar burada durur ve `scripts/vercel-ayar.mjs` bunları vercel.json'a yazar (CDN'de uygulanır).
 * Yerel sabit sunucu (`scripts/statik-sunucu.mjs`) aynı kuralları uygular; testler ikisinin eşitliğini denetler.
 */
import { securityHeaders } from "./guvenlik-basliklari.mjs";

/** @type {{ source: string, destination: string, permanent: boolean }[]} */
export const YONLENDIRMELER = [
  // Eski alan ve alt alan sayfaları: aynı madde listesi /mevzuat/<kanun>'dadır (G25 adım 4).
  ...[
    ["medeni-hukuk", "tmk"],
    ["borclar-hukuku", "tbk"],
    ["ticaret-hukuku", "ttk"],
  ].flatMap(([alan, kanun]) => [
    { source: `/${alan}`, destination: `/mevzuat/${kanun}`, permanent: true },
    { source: `/${alan}/:sub`, destination: `/mevzuat/${kanun}`, permanent: true },
    { source: `/${alan}/:sub/:maddeId`, destination: `/mevzuat/${kanun}/:maddeId`, permanent: true },
  ]),
  // Madde adresinin kısa biçimi (/mevzuat/tbk/13) kanonik biçime gider; önceden rota işleyicisi 308 veriyordu.
  { source: "/mevzuat/:kanun/:no(\\d+[a-z]?)", destination: "/mevzuat/:kanun/madde-:no", permanent: true },
  { source: "/bilgi/boşanma-maaliyeti", destination: "/bilgi/bosanma-maaliyeti", permanent: true },
  // TBB Reklam Yasağı Yönetmeliği m.7/1-e uyumu: eski yer+avukat adresi ve görsel adı tarafsız adreslere yönlenir.
  { source: "/ercis-avukat", destination: "/buro", permanent: true },
  { source: "/images/av-fethi-guzel-van-ercis-avukat.jpg", destination: "/images/av-fethi-guzel.jpg", permanent: true },
  // 2026-11: ders notları, karar arşivi ve ücretli üyelik siteden kaldırıldı.
  ...["/ders-notlari", "/ders-notlari/:path*", "/uyelik", "/uyelik/:path*"].map((source) => ({
    source,
    destination: "/",
    permanent: true,
  })),
  ...["/yargi-kararlari", "/yargi-kararlari/:path*"].map((source) => ({
    source,
    destination: "/icthat",
    permanent: true,
  })),
];

/** @type {{ source: string, headers: { key: string, value: string }[] }[]} */
export const BASLIKLAR = [
  { source: "/(.*)", headers: securityHeaders({ dev: false }) },
  {
    source: "/llms.txt",
    headers: [
      { key: "Content-Type", value: "text/plain; charset=utf-8" },
      { key: "Cache-Control", value: "public, max-age=3600" },
    ],
  },
  { source: "/data/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=300, stale-while-revalidate=3600" }] },
  // public/ varsayılanı max-age=0: görseller her ziyarette yeniden doğrulanıyordu (G13).
  ...["/images/(.*)", "/bolge/(.*)", "/og/(.*)"].map((source) => ({
    source,
    headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
  })),
];

/** vercel.json içeriği. */
export function vercelAyari() {
  return {
    $schema: "https://openapi.vercel.sh/vercel.json",
    // Günlük içtihat commit'leri yalnız pazartesi derlenir (scripts/vercel-derleme-atla.mjs).
    ignoreCommand: "node scripts/vercel-derleme-atla.mjs",
    cleanUrls: true,
    trailingSlash: false,
    redirects: YONLENDIRMELER,
    headers: BASLIKLAR,
  };
}

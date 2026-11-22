import type { NextConfig } from "next";
import { securityHeaders as buildSecurityHeaders } from "./lib/guvenlik-basliklari.mjs";
import { BASLIKLAR, YONLENDIRMELER } from "./lib/yonlendirmeler.mjs";

const gelistirme = process.env.NODE_ENV === "development";

/**
 * 2026-11: Site tamamen sabit dosya olarak yayınlanır (output: 'export'); Vercel'de sunucu fonksiyonu yoktur.
 * Site Hobby planında "Fluid Active CPU" sınırını aşıp iki kez duraklatılmıştı: bot taraması binlerce sayfayı istek
 * başına sunucuda ürettiriyordu. Yönlendirme ve başlıklar sabit yayında Next'ten değil vercel.json'dan gelir
 * (lib/yonlendirmeler.mjs → scripts/vercel-ayar.mjs); yerel geliştirme sunucusu aynı kuralları buradan alır.
 */
const nextConfig: NextConfig = {
  output: "export",
  /* Yalnız ölçüm: önce ve sonra derlemesi aynı anda sunulurken ikincisi ayrı klasörden açılır (G13). Yayında tanımsız. */
  ...(process.env.OLCUM_DIST_DIR && { distDir: process.env.OLCUM_DIST_DIR }),
  /* Yalnız yerel kalite kapısı: derleme işçisi boş belleğe göre sınırlanır (scripts/kalite.mjs). Yayında tanımsız. */
  ...(process.env.DERLEME_ISCI && { experimental: { cpus: Number(process.env.DERLEME_ISCI) } }),
  ...(gelistirme && {
    async redirects() {
      return YONLENDIRMELER;
    },
    async headers() {
      // Geliştirmede React yenilemesi için CSP'ye yalnız 'unsafe-eval' eklenir.
      return BASLIKLAR.map((k) => (k.source === "/(.*)" ? { source: "/:path*", headers: buildSecurityHeaders({ dev: true }) } : k));
    },
  }),
  // Görsel iyileştirme sunucu fonksiyonu ister; sabit yayında görseller olduğu gibi sunulur.
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;

/**
 * Sabit yayının (out/) Vercel'deki davranışını yerelde taklit eden saf işlevler: vercel.json desenleri,
 * yönlendirme, başlık eşleme ve cleanUrls dosya çözümü. `scripts/statik-sunucu.mjs` kullanır; e2e ve tarayıcı
 * betikleri böylece Vercel'in sunacağı sitenin aynısını sınar.
 *
 * Desen alt kümesi (lib/yonlendirmeler.mjs bundan fazlasını kullanmaz): düz metin, `:ad`, `:ad*`, `:ad(regex)`, `(.*)`.
 */
import { existsSync, statSync } from "node:fs";
import { extname, join, normalize, sep } from "node:path";

const kacis = (s) => s.replace(/[.+?^${}()|[\]\\]/g, "\\$&");

/** vercel.json kaynak desenini düzenli ifadeye çevirir. */
export function desenDerle(kaynak) {
  let re = "";
  let i = 0;
  while (i < kaynak.length) {
    const kalan = kaynak.slice(i);
    let m;
    if ((m = /^:([A-Za-z_]\w*)\(((?:[^()\\]|\\.)*)\)/.exec(kalan))) {
      re += `(?<${m[1]}>${m[2]})`;
    } else if ((m = /^\/:([A-Za-z_]\w*)\*/.exec(kalan))) {
      // "/:yol*" sıfır ya da daha çok parçadır; eğik çizgisiyle birlikte isteğe bağlıdır.
      re += `(?:/(?<${m[1]}>.*))?`;
    } else if ((m = /^:([A-Za-z_]\w*)/.exec(kalan))) {
      re += `(?<${m[1]}>[^/]+)`;
    } else if ((m = /^\((\.\*)\)/.exec(kalan))) {
      re += "(.*)";
    } else {
      m = [kalan[0]];
      re += kacis(kalan[0]);
    }
    i += m[0].length;
  }
  return new RegExp(`^${re}$`);
}

/** İlk eşleşen yönlendirmenin hedefini döner (parametreler yerleştirilmiş); yoksa null. */
export function yonlendir(yol, kurallar) {
  for (const k of kurallar) {
    const m = desenDerle(k.source).exec(yol);
    if (!m) continue;
    const hedef = k.destination.replace(/:([A-Za-z_]\w*)\*?/g, (_, ad) => m.groups?.[ad] ?? "");
    return { hedef: hedef.replace(/\/$/, "") || "/", kalici: k.permanent };
  }
  return null;
}

/** Yola uyan bütün başlık kuralları sırayla birleşir (sonraki aynı anahtarı ezer). */
export function basliklar(yol, kurallar) {
  const sonuc = {};
  for (const k of kurallar) if (desenDerle(k.source).test(yol)) for (const b of k.headers) sonuc[b.key] = b.value;
  return sonuc;
}

const dosyaMi = (p) => existsSync(p) && statSync(p).isFile();

/**
 * cleanUrls çözümü: /a → a.html ya da a/index.html; uzantılı adres olduğu gibi. Kök dışına çıkan yol reddedilir.
 * @returns {string | null} dosyanın mutlak yolu
 */
export function dosyaBul(kok, yol) {
  const goreli = normalize(decodeURIComponent(yol)).replace(/^[\\/]+/, "");
  if (goreli.split(sep).includes("..")) return null;
  const aday = join(kok, goreli);
  const adaylar = yol.endsWith("/") ? [join(aday, "index.html")] : [aday, `${aday}.html`, join(aday, "index.html")];
  return adaylar.find(dosyaMi) ?? null;
}

export const ICERIK_TURU = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".pdf": "application/pdf",
  ".gz": "application/gzip",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".webmanifest": "application/manifest+json",
};

export const icerikTuru = (dosya) => ICERIK_TURU[extname(dosya).toLowerCase()] ?? "application/octet-stream";

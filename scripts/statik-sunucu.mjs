#!/usr/bin/env node
/**
 * Sabit yayını (out/) Vercel kurallarıyla yerelde sunar: vercel.json yönlendirmeleri ve başlıkları, cleanUrls,
 * 404.html. e2e koşucusu ve tarayıcı betikleri `next start` yerine bunu kullanır (output: 'export').
 *
 *   node scripts/statik-sunucu.mjs [--port=3123] [--kok=out]
 */
import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { BASLIKLAR, YONLENDIRMELER } from "../lib/yonlendirmeler.mjs";
import { basliklar, dosyaBul, icerikTuru, yonlendir } from "./lib/statik-sunu.mjs";

const KOK_DIZIN = join(dirname(fileURLToPath(import.meta.url)), "..");
const arg = (ad, varsayilan) => (process.argv.find((a) => a.startsWith(`--${ad}=`)) || "").split("=")[1] || varsayilan;

export function statikSunucu({ kok = resolve(KOK_DIZIN, "out") } = {}) {
  return createServer((istek, yanit) => {
    const url = new URL(istek.url, "http://yerel");
    let yol = url.pathname;
    try {
      yol = decodeURIComponent(yol);
    } catch {
      /* bozuk kodlama: olduğu gibi */
    }
    const gonder = (kod, ek = {}) => {
      yanit.writeHead(kod, { ...basliklar(yol, BASLIKLAR), ...ek });
    };

    // cleanUrls: .html uzantılı adres uzantısız adrese kalıcı yönlenir.
    if (/\.html$/.test(yol)) {
      const hedef = yol.replace(/(\/index)?\.html$/, "") || "/";
      gonder(308, { Location: encodeURI(hedef) + url.search });
      return yanit.end();
    }
    const y = yonlendir(yol, YONLENDIRMELER);
    if (y) {
      gonder(y.kalici ? 308 : 307, { Location: encodeURI(y.hedef) + url.search });
      return yanit.end();
    }
    const dosya = dosyaBul(kok, yol);
    if (!dosya) {
      const bulunamadi = dosyaBul(kok, "/404");
      gonder(404, { "Content-Type": "text/html; charset=utf-8" });
      return bulunamadi ? createReadStream(bulunamadi).pipe(yanit) : yanit.end("404");
    }
    gonder(200, { "Content-Type": basliklar(yol, BASLIKLAR)["Content-Type"] ?? icerikTuru(dosya) });
    if (istek.method === "HEAD") return yanit.end();
    createReadStream(dosya).pipe(yanit);
  });
}

if (process.argv[1] && resolve(process.argv[1]).toLowerCase() === fileURLToPath(import.meta.url).toLowerCase()) {
  const port = Number(arg("port", "3123"));
  const kok = resolve(arg("kok", join(KOK_DIZIN, "out")));
  statikSunucu({ kok }).listen(port, () => console.log(`Sabit site: http://localhost:${port} (${kok})`));
}

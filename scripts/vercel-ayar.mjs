#!/usr/bin/env node
/**
 * vercel.json'u lib/yonlendirmeler.mjs'den üretir (yönlendirme ve başlıkların tek kaynağı).
 *   node scripts/vercel-ayar.mjs          # yazar
 *   node scripts/vercel-ayar.mjs --denetle # güncel değilse 1 ile çıkar
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { vercelAyari } from "../lib/yonlendirmeler.mjs";

const YOL = join(dirname(fileURLToPath(import.meta.url)), "..", "vercel.json");
export const metin = () => `${JSON.stringify(vercelAyari(), null, 2)}\n`;

if (process.argv[1] && fileURLToPath(import.meta.url).toLowerCase() === join(process.argv[1]).toLowerCase()) {
  if (process.argv.includes("--denetle")) {
    const guncel = readFileSync(YOL, "utf8").replace(/\r\n/g, "\n") === metin();
    console.log(guncel ? "vercel.json güncel." : "vercel.json güncel değil: node scripts/vercel-ayar.mjs");
    process.exit(guncel ? 0 : 1);
  }
  writeFileSync(YOL, metin());
  console.log(`vercel.json yazıldı (${vercelAyari().redirects.length} yönlendirme, ${vercelAyari().headers.length} başlık kuralı).`);
}

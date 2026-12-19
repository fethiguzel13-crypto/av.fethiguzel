/**
 * Avukatlık reklam yasağı kilitleri (Aylık plan G07; rapor docs/aylik-plan/raporlar/reklam-uyum.md).
 *
 * TBB Reklam Yasağı Yönetmeliği m.7/1-e (RG 9/8/2024-32627 değişikliği): iş elde etmeye yönelik olarak arama
 * motorlarında üst sıraya çıkmaya yarayan "anahtar sözcük" ve "sayfa adresi" kullanılamaz. "Erciş avukat" türü
 * arama ifadesi metadata'ya ve mağaza metnine yazılmaz; ad-soyad ile avukat unvanı (m.7/1-d) serbesttir.
 *   node --test lib/__tests__/reklam-uyum.test.mjs
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const KOK = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const oku = (yol) => readFileSync(join(KOK, yol), "utf8");

function dosyalar(dizin, uzanti) {
  const sonuc = [];
  for (const o of readdirSync(join(KOK, dizin), { withFileTypes: true })) {
    const yol = `${dizin}/${o.name}`;
    if (o.isDirectory()) sonuc.push(...dosyalar(yol, uzanti));
    else if (uzanti.test(o.name)) sonuc.push(yol);
  }
  return sonuc;
}

/** Ad-soyadı taşımayan avukat/büro arama ifadesi ("Erciş avukat", "Van Erciş hukuk bürosu"). */
const aramaIfadesi = (v) => /\b(avukat\w*|lawyer|attorney|hukuk bürosu|law firm)\b/iu.test(v) && !/Fethi Güzel/i.test(v);

describe("reklam yasağı — anahtar sözcük (m.7/1-e)", () => {
  it("metadata keywords dizilerinde avukat arama ifadesi yok", () => {
    const kaynaklar = [...dosyalar("app", /\.(ts|tsx)$/), ...dosyalar("components", /\.(ts|tsx)$/), "lib/bolge-bilgi.ts", "lib/profile.ts"];
    const bulunan = [];
    for (const f of kaynaklar) {
      for (const m of oku(f).matchAll(/keywords\s*:\s*\[([\s\S]*?)\]/g)) {
        for (const k of m[1].matchAll(/['"`]([^'"`]+)['"`]/g)) if (aramaIfadesi(k[1])) bulunan.push(`${f}: ${k[1]}`);
      }
    }
    assert.deepEqual(bulunan, []);
  });

  it("yapılandırılmış veride ücret düzeyi (priceRange) ilan edilmez", () => {
    const bulunan = [...dosyalar("app", /\.(ts|tsx)$/), ...dosyalar("components", /\.(ts|tsx)$/)].filter((f) =>
      /\bpriceRange\s*:/.test(oku(f)),
    );
    assert.deepEqual(bulunan, []);
  });

  it("mobil mağaza metinlerinde 'yer + avukat' arama kalıbı yok", () => {
    const bulunan = dosyalar("mobile/store-listing", /\.txt$/).flatMap((f) =>
      oku(f)
        .split("\n")
        .filter((satir) => /\b(Van|Erciş|Ankara|Ağrı|Bitlis|Tatvan|Patnos)\s+avukat/u.test(satir))
        .map((satir) => `${f}: ${satir.trim()}`),
    );
    assert.deepEqual(bulunan, []);
  });
});

describe("reklam yasağı — sayfa adresi, şema, unvan ve çağrı (R1–R4)", () => {
  const DIGER_SEHIRLER = [
    "adilcevaz-avukat",
    "agri-avukat",
    "ahlat-avukat",
    "ankara-avukat",
    "bitlis-avukat",
    "caldiran-avukat",
    "muradiye-avukat",
    "ozalp-avukat",
    "patnos-avukat",
    "tatvan-avukat",
    "van-avukat",
  ];

  it("/ercis-avukat kalıcı olarak /buro'ya yönlenir ve /buro kanoniktir (R1)", () => {
    assert.match(oku("app/ercis-avukat/page.tsx"), /permanentRedirect\(\s*['"]\/buro['"]\s*\)/);
    assert.match(oku("lib/yonlendirmeler.mjs"), /source:\s*["']\/ercis-avukat["'][^}]*destination:\s*["']\/buro["']/);
    assert.match(oku("app/buro/page.tsx"), /canonical:\s*`\$\{SITE_URL\}\/\$\{SLUG\}`/);
  });

  it("diğer 11 şehir sayfası ve /hizmet-bolgeleri noindex taşır; site haritalarında *-avukat adresi yoktur (R1)", () => {
    for (const slug of [...DIGER_SEHIRLER, "hizmet-bolgeleri"]) {
      assert.match(oku(`app/${slug}/page.tsx`), /index:\s*false/, `${slug} noindex olmalı`);
    }
    const sitemapKod = oku("app/sitemap.ts").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
    assert.doesNotMatch(sitemapKod, /BOLGELER|hizmet-bolgeleri|ercis-avukat/);
    assert.doesNotMatch(oku("public/priority-sitemap.xml"), /-(?:avukat)<\/loc>/);
  });

  it("portre dosya adı yer+avukat kalıbı taşımaz (R2)", () => {
    assert.equal(existsSync(join(KOK, "public/images/av-fethi-guzel-van-ercis-avukat.jpg")), false);
    assert.equal(existsSync(join(KOK, "public/images/av-fethi-guzel.jpg")), true);
    const kullanan = [...dosyalar("app", /\.(ts|tsx)$/), ...dosyalar("components", /\.(ts|tsx)$/), "lib/profile.ts", "public/images-sitemap.xml"].filter((f) =>
      oku(f).includes("av-fethi-guzel-van-ercis-avukat"),
    );
    assert.deepEqual(kullanan, []);
  });

  it("kök yerleşim site geneline LegalService/OfferCatalog basmaz; çok şehirli areaServed yoktur (R2)", () => {
    const layout = oku("app/layout.tsx");
    assert.doesNotMatch(layout, /['"]LegalService['"]|OfferCatalog|areaServed/);
    const alanKullanan = [...dosyalar("app", /\.(ts|tsx)$/), ...dosyalar("components", /\.(ts|tsx)$/), "lib/yazar.ts"].filter((f) =>
      /\b(?:OfferCatalog|areaServed)\s*:/.test(oku(f)),
    );
    assert.deepEqual(alanKullanan, []);
  });

  it("unvan yalnız Avukat olarak tanımlıdır; yapışkan mobil çubukta müvekkil formu bağlantısı yoktur (R3–R4)", () => {
    assert.match(oku("lib/profile.ts"), /jobTitle:\s*['"]Avukat['"]/);
    assert.doesNotMatch(oku("components/StickyMobileCta.tsx"), /\/on-form/);
  });
});

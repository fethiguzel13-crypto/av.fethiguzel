/**
 * Sabit yayın (output: 'export'): vercel.json tek kaynaktan üretilir; yerel sabit sunucunun desen, yönlendirme
 * ve dosya çözümü Vercel'le aynı davranır; sitede sunucu fonksiyonu gerektiren dosya kalmaz.
 *   node --test lib/__tests__/statik-yayin.test.mjs
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { vercelAyari, YONLENDIRMELER } from "../yonlendirmeler.mjs";
import { basliklar, desenDerle, dosyaBul, yonlendir } from "../../scripts/lib/statik-sunu.mjs";

const KOK = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

describe("vercel.json", () => {
  it("lib/yonlendirmeler.mjs ile aynı (değiştiyse: node scripts/vercel-ayar.mjs)", () => {
    const disk = JSON.parse(readFileSync(join(KOK, "vercel.json"), "utf8"));
    assert.deepEqual(disk, JSON.parse(JSON.stringify(vercelAyari())));
  });
  it("next.config sabit yayın üretir; görsel iyileştirme kapalı", () => {
    const yapi = readFileSync(join(KOK, "next.config.ts"), "utf8");
    assert.match(yapi, /output:\s*"export"/);
    assert.match(yapi, /unoptimized:\s*true/);
  });
  it("sunucu fonksiyonu isteyen dosya yok: API, ara katman, ISR", () => {
    assert.equal(existsSync(join(KOK, "app", "api")), false);
    assert.equal(existsSync(join(KOK, "proxy.ts")), false);
    assert.equal(existsSync(join(KOK, "middleware.ts")), false);
  });
});

describe("desenDerle", () => {
  it("düz, parametreli, düzenli ifadeli ve yıldızlı desenler", () => {
    assert.ok(desenDerle("/ders-notlari").test("/ders-notlari"));
    assert.ok(!desenDerle("/ders-notlari").test("/ders-notlarix"));
    assert.ok(desenDerle("/medeni-hukuk/:sub").test("/medeni-hukuk/aile"));
    assert.ok(!desenDerle("/medeni-hukuk/:sub").test("/medeni-hukuk/aile/madde-1"));
    assert.ok(desenDerle("/mevzuat/:kanun/:no(\\d+[a-z]?)").test("/mevzuat/tbk/13"));
    assert.ok(!desenDerle("/mevzuat/:kanun/:no(\\d+[a-z]?)").test("/mevzuat/tbk/madde-13"));
    assert.ok(desenDerle("/uyelik/:path*").test("/uyelik/odeme/tamam"));
    assert.ok(desenDerle("/(.*)").test("/her/sey"));
  });
});

describe("yonlendir", () => {
  it("kısa madde adresi kanonik adrese, eski bölümler kendi hedefine", () => {
    assert.deepEqual(yonlendir("/mevzuat/tbk/13", YONLENDIRMELER), { hedef: "/mevzuat/tbk/madde-13", kalici: true });
    assert.equal(yonlendir("/borclar-hukuku/genel/madde-5", YONLENDIRMELER).hedef, "/mevzuat/tbk/madde-5");
    assert.equal(yonlendir("/yargi-kararlari/123", YONLENDIRMELER).hedef, "/icthat");
    assert.equal(yonlendir("/ders-notlari", YONLENDIRMELER).hedef, "/");
    assert.equal(yonlendir("/mevzuat/tbk/madde-13", YONLENDIRMELER), null);
  });
  it("güvenlik başlıkları her yola, önbellek başlığı yalnız kendi yoluna", () => {
    const k = vercelAyari().headers;
    assert.ok(basliklar("/", k)["Content-Security-Policy"]);
    assert.equal(basliklar("/images/a.jpg", k)["Cache-Control"].startsWith("public, max-age=86400"), true);
    assert.equal(basliklar("/", k)["Cache-Control"], undefined);
  });
});

describe("dosyaBul (cleanUrls)", () => {
  it("uzantısız adres .html'e, klasör index.html'e çözülür; kök dışına çıkılmaz", () => {
    const d = mkdtempSync(join(tmpdir(), "statik-"));
    mkdirSync(join(d, "mevzuat", "tbk"), { recursive: true });
    writeFileSync(join(d, "index.html"), "a");
    writeFileSync(join(d, "mevzuat", "tbk.html"), "b");
    writeFileSync(join(d, "mevzuat", "tbk", "madde-1.html"), "c");
    writeFileSync(join(d, "robots.txt"), "d");
    assert.equal(dosyaBul(d, "/"), join(d, "index.html"));
    assert.equal(dosyaBul(d, "/mevzuat/tbk"), join(d, "mevzuat", "tbk.html"));
    assert.equal(dosyaBul(d, "/mevzuat/tbk/madde-1"), join(d, "mevzuat", "tbk", "madde-1.html"));
    assert.equal(dosyaBul(d, "/robots.txt"), join(d, "robots.txt"));
    assert.equal(dosyaBul(d, "/yok"), null);
    assert.equal(dosyaBul(d, "/../../etc/passwd"), null);
    rmSync(d, { recursive: true, force: true });
  });
});

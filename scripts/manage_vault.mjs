#!/usr/bin/env node
/**
 * Vault CLI for MiRedEnCasa.com
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count 10
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");

const cmd = process.argv[2] || "status";
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const todayIso = new Date().toISOString().slice(0, 10);

function isPublished(it) {
  if (it.seoStatus === "indexed") return true;
  return it.seoStatus === "vault" && it.releaseAt && todayIso >= it.releaseAt;
}

if (cmd === "status") {
  const indexed = plan.filter((p) => p.seoStatus === "indexed").length;
  const vault = plan.filter((p) => p.seoStatus === "vault").length;
  const activeToday = plan.filter(isPublished).length;
  const completed = plan.filter((p) => p.status === "completed").length;
  const imgs = fs.existsSync(IMAGES_DIR)
    ? fs.readdirSync(IMAGES_DIR).filter((f) => f.endsWith(".webp")).length
    : 0;

  const byMonth = {};
  for (const p of plan) {
    if (p.seoStatus === "vault") {
      const m = p.releaseAt.slice(0, 7);
      byMonth[m] = (byMonth[m] || 0) + 1;
    }
  }

  console.log("=== MIREDENCASA.COM VAULT STATUS ===");
  console.log(`Today (UTC):      ${todayIso}`);
  console.log(`Total plan:       ${plan.length}`);
  console.log(`Completed disk:   ${completed}/${plan.length}`);
  console.log(`Indexed (Day-1):  ${indexed} (${((indexed / plan.length) * 100).toFixed(1)}%)`);
  console.log(`Vault scheduled:  ${vault} (${((vault / plan.length) * 100).toFixed(1)}%)`);
  console.log(`Active today:     ${activeToday}`);
  console.log(`WebP images:      ${imgs}/20`);
  console.log("Vault schedule by month:", byMonth);
  process.exit(0);
}

if (cmd === "release") {
  const idxArg = process.argv.indexOf("--count");
  const count = idxArg >= 0 ? Number(process.argv[idxArg + 1]) : 0;
  if (!Number.isInteger(count) || count <= 0) {
    console.error("Usage: node scripts/manage_vault.mjs release --count N");
    process.exit(1);
  }
  const candidates = plan
    .filter((p) => p.seoStatus === "vault" && p.releaseAt > todayIso)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt) || a.id - b.id)
    .slice(0, count);

  for (const c of candidates) {
    c.seoStatus = "indexed";
    c.releaseAt = todayIso;
    const fp = path.join(ARTICLES_DIR, `${c.slug}.json`);
    if (fs.existsSync(fp)) {
      const a = JSON.parse(fs.readFileSync(fp, "utf8"));
      a.seoStatus = "indexed";
      a.releaseAt = todayIso;
      a.publishedAt = todayIso;
      a.updatedAt = todayIso;
      fs.writeFileSync(fp, JSON.stringify(a, null, 2) + "\n", "utf8");
    }
  }

  const lines = [
    "[",
    ...plan.map((it, i) => `  ${JSON.stringify(it)}${i < plan.length - 1 ? "," : ""}`),
    "]",
  ];
  fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");

  if (fs.existsSync(INDEX_PATH)) {
    const idx = JSON.parse(fs.readFileSync(INDEX_PATH, "utf8"));
    const promoted = new Set(candidates.map((c) => c.slug));
    for (const row of idx) {
      if (promoted.has(row.slug)) {
        row.seoStatus = "indexed";
        row.releaseAt = todayIso;
        row.publishedAt = todayIso;
        row.updatedAt = todayIso;
      }
    }
    fs.writeFileSync(INDEX_PATH, JSON.stringify(idx, null, 2) + "\n", "utf8");
  }

  console.log(`Manually promoted ${candidates.length} vault articles to indexed (${todayIso}).`);
  process.exit(0);
}

console.error(`Unknown command: ${cmd}. Use "status" or "release --count N".`);
process.exit(1);

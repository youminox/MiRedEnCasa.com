#!/usr/bin/env node
/**
 * Deep Anti-Cannibalization & Vault Schedule Audit for MiRedEnCasa.com (data/seo-plan.json)
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const EXPECTED_TOTAL = 320;
const EXPECTED_TRANS = 160;
const EXPECTED_INFO = 160;
const EXPECTED_IMAGES = 20;
const EXPECTED_INDEXED = 64;
const VALID_SUBTYPES = new Set(["single-product", "brand", "product-type", "top-ranking", "vs-comparison"]);

const errors = [];
if (plan.length !== EXPECTED_TOTAL) errors.push(`Total count ${plan.length} != ${EXPECTED_TOTAL}`);

const bySlug = new Map();
const seenKw = new Set();
const seenTitles = new Set();
const seenMetas = new Set();

let transCount = 0;
let infoCount = 0;
let imgCount = 0;
let indexedCount = 0;
let vaultCount = 0;
const subtypeCounts = {};
const clusterCounts = {};
const clusterIndexedCounts = {};
const dailyVaultCounts = {};

for (const it of plan) {
  if (!it.slug || !/^[a-z0-9-]+$/.test(it.slug)) errors.push(`Invalid slug: ${it.slug}`);
  if (/202[4567]/.test(it.slug)) errors.push(`Non-evergreen year in slug: ${it.slug}`);
  if (bySlug.has(it.slug)) errors.push(`Duplicate slug: ${it.slug}`);
  bySlug.set(it.slug, it);

  const kwNorm = (it.primaryKeyword || "").trim().toLowerCase();
  if (!kwNorm) errors.push(`Missing primaryKeyword on ${it.slug}`);
  if (seenKw.has(kwNorm)) errors.push(`Duplicate primaryKeyword "${kwNorm}" on ${it.slug}`);
  seenKw.add(kwNorm);

  const titleNorm = (it.title || "").trim().toLowerCase();
  if (!titleNorm) errors.push(`Missing title on ${it.slug}`);
  if (seenTitles.has(titleNorm)) errors.push(`Duplicate title "${it.title}"`);
  seenTitles.add(titleNorm);

  const metaNorm = (it.metaDescription || "").trim().toLowerCase();
  if (!metaNorm || metaNorm.length < 110 || metaNorm.length > 165) {
    errors.push(`metaDescription length (${metaNorm.length}) out of bounds on ${it.slug}`);
  }
  if (seenMetas.has(metaNorm)) errors.push(`Duplicate metaDescription on ${it.slug}`);
  seenMetas.add(metaNorm);

  clusterCounts[it.cluster] = (clusterCounts[it.cluster] || 0) + 1;

  if (it.type === "transactional") {
    transCount++;
    if (!VALID_SUBTYPES.has(it.transactionalSubtype)) {
      errors.push(`Invalid transactionalSubtype "${it.transactionalSubtype}" on ${it.slug}`);
    } else {
      subtypeCounts[it.transactionalSubtype] = (subtypeCounts[it.transactionalSubtype] || 0) + 1;
    }
    if (!Array.isArray(it.amazonBrandsModels) || it.amazonBrandsModels.length < 2) {
      errors.push(`Transactional ${it.slug} missing >=2 real amazonBrandsModels`);
    }
    if (it.minWords !== 1100) errors.push(`Transactional ${it.slug} minWords != 1100`);
  } else if (it.type === "informational") {
    infoCount++;
    if (it.transactionalSubtype !== null) errors.push(`Informational ${it.slug} must have transactionalSubtype=null`);
    if (it.requiresImage) errors.push(`FORBIDDEN: Informational ${it.slug} has requiresImage=true`);
    if (it.minWords !== 850) errors.push(`Informational ${it.slug} minWords != 850`);
  } else {
    errors.push(`Unknown type "${it.type}" on ${it.slug}`);
  }

  if (it.requiresImage) {
    imgCount++;
    if (it.seoStatus !== "indexed") errors.push(`Image article ${it.slug} MUST be in Day-1 indexed wave`);
    if (!it.uniqueVisualBrief) errors.push(`Image article ${it.slug} missing uniqueVisualBrief`);
  }

  if (it.seoStatus === "indexed") {
    indexedCount++;
    clusterIndexedCounts[it.cluster] = (clusterIndexedCounts[it.cluster] || 0) + 1;
  } else if (it.seoStatus === "vault") {
    vaultCount++;
    if (!it.releaseAt || !/^\d{4}-\d{2}-\d{2}$/.test(it.releaseAt)) {
      errors.push(`Vault article ${it.slug} missing valid releaseAt`);
    } else {
      dailyVaultCounts[it.releaseAt] = (dailyVaultCounts[it.releaseAt] || 0) + 1;
    }
  } else {
    errors.push(`Unknown seoStatus "${it.seoStatus}" on ${it.slug}`);
  }
}

if (transCount !== EXPECTED_TRANS) errors.push(`Transactional count ${transCount} != ${EXPECTED_TRANS}`);
if (infoCount !== EXPECTED_INFO) errors.push(`Informational count ${infoCount} != ${EXPECTED_INFO}`);
if (imgCount !== EXPECTED_IMAGES) errors.push(`requiresImage count ${imgCount} != ${EXPECTED_IMAGES}`);
if (indexedCount !== EXPECTED_INDEXED) errors.push(`Indexed count ${indexedCount} != ${EXPECTED_INDEXED}`);

for (const [cluster, cnt] of Object.entries(clusterCounts)) {
  const idxCnt = clusterIndexedCounts[cluster] || 0;
  if (idxCnt < 3) errors.push(`Cluster ${cluster} has only ${idxCnt} indexed Day-1 articles (min 3)`);
  if (cnt !== 40) errors.push(`Cluster ${cluster} total ${cnt} != 40`);
}

// Check daily vault smoothness (no spikes > 3/day)
let maxPerDay = 0;
for (const [day, cnt] of Object.entries(dailyVaultCounts)) {
  if (cnt > maxPerDay) maxPerDay = cnt;
  if (cnt > 3) errors.push(`Vault spike on ${day}: ${cnt} articles`);
}

// Check 0 links to future vault articles & 0 orphan clusters
let futureLinks = 0;
for (const it of plan) {
  if (!Array.isArray(it.relatedClusterSlugs) || it.relatedClusterSlugs.length < 2) {
    errors.push(`${it.slug} needs >=2 relatedClusterSlugs`);
    continue;
  }
  for (const rs of it.relatedClusterSlugs) {
    const target = bySlug.get(rs);
    if (!target) {
      errors.push(`${it.slug} links to unknown slug ${rs}`);
    } else if (target.releaseAt > it.releaseAt) {
      futureLinks++;
      errors.push(`${it.slug} (${it.releaseAt}) links to future vault item ${rs} (${target.releaseAt})`);
    }
  }
}

console.log("=== MIREDENCASA.COM SEO PLAN AUDIT ===");
console.log({
  total: plan.length,
  transCount,
  infoCount,
  subtypeCounts,
  imgCount,
  indexedCount,
  vaultCount,
  vaultDays: Object.keys(dailyVaultCounts).length,
  maxPerDay,
  clusterIndexedCounts,
  futureLinks,
});

if (errors.length > 0) {
  console.error(`\nSEO PLAN AUDIT FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 40)) console.error("  - " + e);
  process.exit(1);
}
console.log("\nSEO PLAN AUDIT PASSED (0 errors)!");

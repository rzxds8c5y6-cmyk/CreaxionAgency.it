// IndexNow runs outside the browser. The public key proves ownership, not a login credential.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const HOST = "creaxionagency.it";
const ORIGIN = "https://" + HOST;
const KEY = "7ab7a8897506fd048c9ba706fbcd7b18";
const KEY_URL = ORIGIN + "/" + KEY + ".txt";
const ENDPOINT = "https://api.indexnow.org/indexnow";
const MANIFEST = "/indexnow-release.json";
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
function assert(condition, message) { if (!condition) throw new Error(message); }
function validRevision(value) { return /^[0-9a-f]{40}$/i.test(value || ""); }

function canonicalURL(value) {
  const u = new URL(value);
  assert(u.origin === ORIGIN && !u.search && !u.hash && !u.username && !u.password,
    "Unexpected sitemap URL: " + value);
  return u.href;
}
function makeManifest(dist, revision) {
  const sitemap = fs.readFileSync(path.join(dist, "sitemap.xml"), "utf8");
  const pages = Object.create(null);
  for (const match of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const url = canonicalURL(match[1]);
    const file = path.join(dist, new URL(url).pathname, "index.html");
    const html = fs.readFileSync(file, "utf8");
    const main = html.match(/<main\b[\s\S]*?<\/main>/i)?.[0];
    const head = html.match(/<!--seo:start-->[\s\S]*?<!--seo:end-->/)?.[0];
    assert(main && head, "Missing SEO or main content: " + url);
    // Compare the actual pre-rendered page, not hashed bundle names, headers or timestamps.
    pages[url] = createHash("sha256").update(head + "\n" + main).digest("hex");
  }
  assert(Object.keys(pages).length > 0, "Empty sitemap");
  return { revision, pages };
}
function validateManifest(m) {
  assert(m && m.pages && typeof m.pages === "object" && !Array.isArray(m.pages), "Invalid release manifest");
  assert(Object.keys(m.pages).length > 0, "Empty release manifest");
  for (const [url, digest] of Object.entries(m.pages)) {
    assert(canonicalURL(url) === url && /^[0-9a-f]{64}$/.test(digest), "Invalid manifest entry");
  }
  return m;
}
function diff(before, after) {
  return [...new Set([...Object.keys(before.pages), ...Object.keys(after.pages)])]
    .filter(url => before.pages[url] !== after.pages[url]).sort();
}
async function liveRelease(expected) {
  for (let attempt = 1; attempt <= 40; attempt++) {
    try {
      const res = await fetch(ORIGIN + MANIFEST + "?revision=" + expected + "&check=" + attempt, {
        cache: "no-store", redirect: "error", signal: AbortSignal.timeout(15000)
      });
      if (res.ok) {
        const m = await res.json();
        if (m.revision === expected) return validateManifest(m);
      }
    } catch (error) { console.log("Production check:", error.message); }
    console.log("Production revision not confirmed (attempt " + attempt + "/40).");
    if (attempt < 40) await sleep(15000);
  }
  throw new Error("Expected production revision not found. No URLs were submitted.");
}
async function submit(beforeFile, expected) {
  assert(validRevision(expected), "Invalid expected revision");
  const before = validateManifest(JSON.parse(fs.readFileSync(beforeFile, "utf8")));
  const after = await liveRelease(expected);
  const urls = diff(before, after);
  const verification = await fetch(KEY_URL, {redirect:"error", cache:"no-store", signal:AbortSignal.timeout(15000)});
  assert(verification.ok && (await verification.text()).trim() === KEY, "Public ownership key unavailable");
  console.log("Production verified:", expected, "pages:", Object.keys(after.pages).length, "changed:", urls.length);
  if (!urls.length) { console.log("No content changes; no IndexNow request needed."); return; }
  // Confirm the release is still current immediately before submitting.
  const finalCheck = await fetch(ORIGIN + MANIFEST + "?confirm=" + expected, {cache:"no-store",redirect:"error",signal:AbortSignal.timeout(15000)});
  assert(finalCheck.ok && (await finalCheck.json()).revision === expected, "Production changed during comparison; retry on the latest release");
  for (let i=0; i<urls.length; i+=10000) {
    const urlList = urls.slice(i,i+10000);
    const res = await fetch(ENDPOINT, {
      method:"POST", headers:{"Content-Type":"application/json; charset=utf-8"},
      body:JSON.stringify({host:HOST,key:KEY,keyLocation:KEY_URL,urlList}),
      redirect:"error", signal:AbortSignal.timeout(30000)
    });
    if (res.status !== 200 && res.status !== 202) throw new Error("IndexNow HTTP " + res.status + ": " + (await res.text()).slice(0,500));
    console.log("IndexNow accepted", urlList.length, "URLs (HTTP " + res.status + "). Acceptance is not indexing.");
  }
}

const [command, arg, revisionArg, output] = process.argv.slice(2);
if (command === "manifest") {
  const revision = revisionArg || process.env.VERCEL_GIT_COMMIT_SHA || process.env.GITHUB_SHA || "";
  const result = makeManifest(arg || "dist", revision);
  fs.writeFileSync(output || path.join(arg || "dist", MANIFEST.slice(1)), JSON.stringify(result));
  console.log("IndexNow manifest:", Object.keys(result.pages).length, "URLs;", revision || "local build");
} else if (command === "submit") {
  await submit(arg, revisionArg);
} else {
  throw new Error("Usage: indexnow.mjs manifest <dist> [revision] [output] | submit <baseline.json> <revision>");
}

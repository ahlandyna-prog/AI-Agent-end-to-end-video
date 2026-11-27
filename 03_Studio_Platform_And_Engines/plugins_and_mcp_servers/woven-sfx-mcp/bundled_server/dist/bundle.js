#!/usr/bin/env node

// src/index.ts
import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import { z } from "zod";

// ../core/dist/paths.js
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { isAbsolute, join, resolve } from "node:path";
var DEFAULT_LIBRARY_RELATIVE = "sounds/sfx";
var DEFAULT_CDN_BASE = "https://assets.sfx.woven.video";
function resolveAssetUrl(url, cdnBase = process.env.SFX_CDN_BASE ?? DEFAULT_CDN_BASE) {
  if (url.startsWith("/")) {
    return `${cdnBase.replace(/\/+$/, "")}${url}`;
  }
  return url;
}
function expandHome(path) {
  if (path === "~")
    return homedir();
  if (path.startsWith("~/"))
    return join(homedir(), path.slice(2));
  return path;
}
function resolveLibraryPath(raw, baseDir) {
  const expanded = expandHome(raw.trim()).replace(/\/+$/, "");
  return isAbsolute(expanded) ? expanded : resolve(baseDir, expanded);
}
function findProjectSfxLibrary(startDir = process.cwd()) {
  let dir = resolve(startDir);
  const root = resolve("/");
  while (true) {
    const projectMd = join(dir, ".claude", "project.md");
    if (existsSync(projectMd)) {
      const content = readFileSync(projectMd, "utf8");
      const match = content.match(/^sfx-library:\s*(.+)$/m);
      if (match)
        return resolveLibraryPath(match[1], dir);
      return void 0;
    }
    if (dir === root)
      break;
    const parent = resolve(dir, "..");
    if (parent === dir)
      break;
    dir = parent;
  }
  return void 0;
}
function getSfxLibrary(cwd = process.cwd()) {
  const env = process.env.WOVEN_SFX_LIBRARY;
  if (env)
    return resolveLibraryPath(env, cwd);
  const fromProject = findProjectSfxLibrary(cwd);
  if (fromProject)
    return fromProject;
  return resolve(cwd, DEFAULT_LIBRARY_RELATIVE);
}

// ../core/dist/catalog.js
function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
function tokens(value) {
  return normalize(value).split(/\s+/).filter(Boolean);
}
function searchableText(sound) {
  return normalize([sound.id, sound.file, ...sound.tags].join(" "));
}
function scoreSound(sound, query) {
  const q = normalize(query);
  if (!q)
    return 0;
  const terms = tokens(query);
  const id = normalize(sound.id);
  const file = normalize(sound.file);
  const tagText = normalize(sound.tags.join(" "));
  const text = searchableText(sound);
  let score = 0;
  if (id === q)
    score += 100;
  if (id.startsWith(q))
    score += 60;
  if (id.includes(q))
    score += 40;
  if (file.includes(q))
    score += 25;
  if (sound.tags.some((tag) => normalize(tag) === q))
    score += 35;
  if (tagText.includes(q))
    score += 20;
  const matchedTerms = terms.filter((term) => text.includes(term)).length;
  if (matchedTerms === terms.length)
    score += 30 + matchedTerms;
  else
    score += matchedTerms * 4;
  return score;
}
function searchCatalog(catalog, opts) {
  let results = catalog.sounds;
  if (opts.tag) {
    const tag = normalize(opts.tag);
    results = results.filter((sound) => sound.tags.some((candidate) => normalize(candidate) === tag));
  }
  if (opts.query) {
    results = results.map((sound, index) => ({ sound, index, score: scoreSound(sound, opts.query) })).filter((entry) => entry.score > 0).sort((a, b) => b.score - a.score || a.index - b.index).map((entry) => entry.sound);
  }
  if (opts.limit && opts.limit > 0) {
    results = results.slice(0, opts.limit);
  }
  return results;
}

// ../core/dist/pull.js
import { mkdir, writeFile, access } from "node:fs/promises";
import { join as join2 } from "node:path";
async function fileExists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}
async function pullSound(sound) {
  const dir = getSfxLibrary();
  await mkdir(dir, { recursive: true });
  const dest = join2(dir, sound.file);
  if (await fileExists(dest))
    return dest;
  const downloadUrl = resolveAssetUrl(sound.url);
  const res = await fetch(downloadUrl);
  if (!res.ok) {
    throw new Error(`Failed to download ${downloadUrl}: ${res.status}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buf);
  return dest;
}
function findSoundById(catalog, id) {
  return catalog.sounds.find((s) => s.id === id);
}

// ../core/dist/installed.js
import { readdir } from "node:fs/promises";
async function listInstalled() {
  try {
    const files = await readdir(getSfxLibrary());
    return files.filter((f) => f.endsWith(".wav")).sort();
  } catch {
    return [];
  }
}

// src/catalog-loader.ts
import { access as access2, readFile } from "node:fs/promises";
import { join as join3, dirname } from "node:path";
import { fileURLToPath } from "node:url";
var cache = null;
async function resolveCatalogPath(dir) {
  const candidates = [join3(dir, "catalog.json"), join3(dir, "../catalog.json")];
  for (const path of candidates) {
    try {
      await access2(path);
      return path;
    } catch {
    }
  }
  return candidates[1];
}
async function loadCatalog() {
  if (cache) return cache;
  const dir = dirname(fileURLToPath(import.meta.url));
  const raw = await readFile(await resolveCatalogPath(dir), "utf-8");
  cache = JSON.parse(raw);
  return cache;
}

// src/index.ts
var server = new McpServer({ name: "woven-sfx", version: "0.2.1" });
function textResult(obj) {
  return { content: [{ type: "text", text: JSON.stringify(obj, null, 2) }] };
}
server.registerTool(
  "sfx_search",
  {
    title: "Search sound effects",
    description: "Search Woven SFX directly by normal words, sound id, or tag. Call with no arguments to list all available sound effects. Use this first to find sounds such as beep, camera shutter, glitch, pop, impact, or whoosh.",
    inputSchema: z.object({
      query: z.string().optional(),
      tag: z.string().optional(),
      limit: z.number().int().positive().max(50).optional()
    })
  },
  async (input) => {
    const catalog = await loadCatalog();
    return textResult(searchCatalog(catalog, input));
  }
);
server.registerTool(
  "sfx_pull",
  {
    title: "Pull SFX to local library",
    description: "Download a sound by id to the project library (WOVEN_SFX_LIBRARY, project.md sfx-library, or ./sounds/sfx/)",
    inputSchema: z.object({ id: z.string() })
  },
  async ({ id }) => {
    const catalog = await loadCatalog();
    const sound = findSoundById(catalog, id);
    if (!sound) return textResult({ error: `Unknown sound: ${id}` });
    const localPath = await pullSound(sound);
    return textResult({ id, localPath, file: sound.file });
  }
);
server.registerTool(
  "sfx_list_installed",
  {
    title: "List installed SFX",
    description: "List .wav files in the project sound library",
    inputSchema: z.object({})
  },
  async () => textResult({ files: await listInstalled() })
);
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("woven-sfx MCP running on stdio");
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});

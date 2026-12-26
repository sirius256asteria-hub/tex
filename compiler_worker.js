/* Browser-native Japanese LaTeX Web Worker (Standalone Static Deploy Edition: Manifest + Parallel Chunks + Gzip + IndexedDB + Multi-file) */

const BUILTIN_ACMAST_STY = "\\NeedsTeXFormat{LaTeX2e}\n\\ProvidesPackage{acmast}[2026/12/25 Physics writing base macros and packages]\n\n% ===== パッケージオプション =====\n% uprightd   : 微分記号 d を立体 (\\mathrm{d}) にする（デフォルトはイタリック）\n% nodisplay  : \\everymath{\\displaystyle} を無効化する\n% pxjahyper  : hyperref の直後に pxjahyper を読み込む（upLaTeX+dvipdfmx用）\n% nohyperref : hyperref の自動読み込みを抑止する\n\\newif\\ifacmast@uprightd\n\\acmast@uprightdfalse\n\\newif\\ifacmast@everymath\n\\acmast@everymathtrue\n\\newif\\ifacmast@pxjahyper\n\\acmast@pxjahyperfalse\n\\newif\\ifacmast@hyperref\n\\acmast@hyperreftrue\n\n\\DeclareOption{uprightd}{\\acmast@uprightdtrue}\n\\DeclareOption{nodisplay}{\\acmast@everymathfalse}\n\\DeclareOption{pxjahyper}{\\acmast@pxjahypertrue}\n\\DeclareOption{nohyperref}{\\acmast@hyperreffalse}\n\\ProcessOptions\\relax\n\n% ===== 数式・単位 =====\n\\RequirePackage{xparse}    % 古いTeX Liveでも g 引数等を確実に動作させる\n\\RequirePackage{mathtools} % amsmathを自動読み込み（\\coloneqq等も利用可能）\n\\RequirePackage{amssymb}\n\\RequirePackage{amsthm}\n\\RequirePackage{bm}\n\\IfFileExists{cancel.sty}{%\n  \\RequirePackage{cancel}%\n}{}\n\\IfFileExists{siunitx.sty}{%\n  \\RequirePackage{siunitx}%\n  \\sisetup{\n    inter-unit-product = \\ensuremath{{}\\cdot{}},\n    per-mode = symbol,\n  }%\n  % siunitx v2 環境でも v3 の \\qty / \\unit 記法を使えるようにする互換設定\n  \\@ifundefined{qty}{\\let\\qty\\SI}{}%\n  \\@ifundefined{unit}{\\let\\unit\\si}{}%\n}{%\n  \\PackageWarning{acmast}{siunitx.sty not found; skipping siunitx}%\n}\n\n% ===== 色・図表・レイアウト・装飾 =====\n\\RequirePackage{xcolor}\n\\RequirePackage{graphicx}\n\\RequirePackage{array}\n\\RequirePackage{tabularx}\n\\IfFileExists{multirow.sty}{%\n  \\RequirePackage{multirow}%\n}{}\n\\RequirePackage{longtable}\n\\RequirePackage{booktabs}\n\\RequirePackage{makecell}\n\\RequirePackage{caption}\n\\IfFileExists{subcaption.sty}{%\n  \\RequirePackage{subcaption}%\n}{}\n\\RequirePackage{here}\n\\RequirePackage{multicol}\n\\IfFileExists{enumitem.sty}{%\n  \\RequirePackage{enumitem}%\n}{}\n\\RequirePackage{listings}\n\\IfFileExists{ascmac.sty}{%\n  \\RequirePackage{ascmac}%\n}{%\n  \\PackageWarning{acmast}{ascmac.sty not found; skipping ascmac}%\n}\n\\IfFileExists{okumacro.sty}{%\n  \\RequirePackage{okumacro}%\n}{%\n  \\PackageWarning{acmast}{okumacro.sty not found; skipping okumacro}%\n}\n\n% ===== TikZ / PGFPlots =====\n\\RequirePackage{tikz}\n\\RequirePackage{pgfplots}\n\\pgfplotsset{compat=1.18}\n\\usepgfplotslibrary{groupplots}\n\\usetikzlibrary{\n  arrows.meta,\n  positioning,\n  calc,\n  shapes.geometric,\n  shapes.misc,\n  decorations.pathreplacing,\n  patterns,\n  angles,\n  quotes\n}\n\n% ===== URL・ハイパーリンク（原則最後に読み込む） =====\n\\RequirePackage{url}\n\\ifacmast@hyperref\n  \\ifacmast@pxjahyper\n    \\PassOptionsToPackage{dvipdfmx}{hyperref}\n  \\fi\n  \\RequirePackage{hyperref}\n  \\ifacmast@pxjahyper\n    \\IfFileExists{pxjahyper.sty}{%\n      \\RequirePackage{pxjahyper}%\n    }{%\n      \\PackageWarning{acmast}{pxjahyper.sty not found; skipping pxjahyper}%\n    }\n  \\fi\n\\fi\n\n% ===== 文書・数式設定 =====\n\\setcounter{secnumdepth}{4}\n\\setcounter{tocdepth}{4}\n\\ifacmast@everymath\n  \\everymath{\\displaystyle}\n\\fi\n\n% ===== 微分・偏微分マクロ（physics非依存） =====\n\\ifacmast@uprightd\n  \\newcommand{\\diffsym}{\\mathrm{d}}\n\\else\n  \\newcommand{\\diffsym}{d}\n\\fi\n\n\\NewDocumentCommand{\\dd}{}{\\mathop{}\\!\\diffsym}\n\n% 常微分: \\dv{t}, \\dv{x}{t}, \\dv[2]{x}{t} / *付きでインライン (dx/dt)\n\\NewDocumentCommand{\\dv}{ s o m g }{%\n  \\IfBooleanTF{#1}{%\n    \\IfNoValueTF{#4}{%\n      \\diffsym\\IfValueT{#2}{^{#2}}/\\diffsym#3\\IfValueT{#2}{^{#2}}%\n    }{%\n      \\diffsym\\IfValueT{#2}{^{#2}}#3/\\diffsym#4\\IfValueT{#2}{^{#2}}%\n    }%\n  }{%\n    \\IfNoValueTF{#4}{%\n      \\dfrac{\\diffsym\\IfValueT{#2}{^{#2}}}{\\diffsym#3\\IfValueT{#2}{^{#2}}}%\n    }{%\n      \\dfrac{\\diffsym\\IfValueT{#2}{^{#2}}#3}{\\diffsym#4\\IfValueT{#2}{^{#2}}}%\n    }%\n  }%\n}\n\n% 偏微分: \\pdv{x}, \\pdv{f}{x}, \\pdv[2]{f}{x} / *付きでインライン\n\\NewDocumentCommand{\\pdv}{ s o m g }{%\n  \\IfBooleanTF{#1}{%\n    \\IfNoValueTF{#4}{%\n      \\partial\\IfValueT{#2}{^{#2}}/\\partial #3\\IfValueT{#2}{^{#2}}%\n    }{%\n      \\partial\\IfValueT{#2}{^{#2}}#3/\\partial #4\\IfValueT{#2}{^{#2}}%\n    }%\n  }{%\n    \\IfNoValueTF{#4}{%\n      \\dfrac{\\partial\\IfValueT{#2}{^{#2}}}{\\partial #3\\IfValueT{#2}{^{#2}}}%\n    }{%\n      \\dfrac{\\partial\\IfValueT{#2}{^{#2}}#3}{\\partial #4\\IfValueT{#2}{^{#2}}}%\n    }%\n  }%\n}\n\n% 混合偏微分: \\mpdv{f}{x}{y}\n\\NewDocumentCommand{\\mpdv}{ m m m }{%\n  \\dfrac{\\partial^2 #1}{\\partial #2 \\partial #3}%\n}\n\n% 熱力学の固定変数付き偏微分: \\tpdv{U}{T}{V} / *付きでインライン\n\\NewDocumentCommand{\\tpdv}{ s m m m }{%\n  \\IfBooleanTF{#1}{%\n    (\\partial #2/\\partial #3)_{#4}%\n  }{%\n    \\left(\\dfrac{\\partial #2}{\\partial #3}\\right)_{#4}%\n  }%\n}\n\n% 汎関数微分: \\fdv{q}, \\fdv{S}{q}\n\\NewDocumentCommand{\\fdv}{ m g }{%\n  \\IfNoValueTF{#2}{%\n    \\dfrac{\\delta}{\\delta #1}%\n  }{%\n    \\dfrac{\\delta #1}{\\delta #2}%\n  }%\n}\n\n% 代入・積分の評価棒: \\eval{\\dv{x}{t}}_{t=0}, \\eval{F(x)}_{a}^{b}\n\\NewDocumentCommand{\\eval}{ m }{\\left.#1\\right|}\n\n% ===== ベクトル・演算子・自動伸縮括弧 =====\n\\newcommand{\\vect}[1]{\\bm{#1}}\n\\newcommand{\\uvect}[1]{\\hat{\\bm{#1}}}\n\\newcommand{\\bnabla}{\\bm{\\nabla}}\n\\newcommand{\\const}{\\mathrm{const.}}\n\n\\DeclareMathOperator{\\divOp}{div}\n\\DeclareMathOperator{\\rotOp}{rot}\n\\DeclareMathOperator{\\gradOp}{grad}\n\\DeclareMathOperator{\\Tr}{Tr}\n\\DeclareMathOperator{\\diag}{diag}\n\n% mathtoolsによる括弧（*付きで自動伸縮，[\\big]等で手動サイズ指定可能）\n\\DeclarePairedDelimiter{\\abs}{\\lvert}{\\rvert}\n\\DeclarePairedDelimiter{\\norm}{\\lVert}{\\rVert}\n\\DeclarePairedDelimiter{\\avg}{\\langle}{\\rangle}\n\\DeclarePairedDelimiter{\\bra}{\\langle}{\\rvert}\n\\DeclarePairedDelimiter{\\ket}{\\lvert}{\\rangle}\n\\DeclarePairedDelimiterX{\\braket}[2]{\\langle}{\\rangle}{#1\\delimsize\\vert#2}\n\n\\endinput\n";

const DB_NAME = 'browser-tex-studio-v2';
const STORE_NAME = 'assets';

// Cached in Worker RAM across compiles
let manifestCache = null;
let busytexWasmBytes = null;
let euptexWasmModule = null;
let texliveBasicData = null;
let dvipdfmxCfgBytes = null;
let uplatexFmtBytes = null;
let haranoajiFiles = null;
let jpUplatexFiles = null;
let jpLualatexFiles = null;
let extraPkgFiles = null;
let tlCoreFilesCache = null; // Mirrored /texlive/texmf-dist/{web2c,tex,fonts/tfm,fonts/vf} for euptex
let scriptsLoaded = false;

// ---------------------------------------------------------------------------
// IndexedDB Cache Helpers
// ---------------------------------------------------------------------------
function openCacheDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbGet(key) {
  try {
    const db = await openCacheDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch (_) {
    return null;
  }
}

async function idbSet(key, value) {
  try {
    const db = await openCacheDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch (_) {
    // Quota or private mode: gracefully continue without persistent cache
  }
}

async function idbClear() {
  const db = await openCacheDB();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function idbStats() {
  try {
    const db = await openCacheDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const keysReq = store.getAllKeys();
      keysReq.onsuccess = () => resolve(keysReq.result || []);
      keysReq.onerror = () => reject(keysReq.error);
    });
  } catch (_) {
    return [];
  }
}

function progress(stage, percent, detail = '') {
  self.postMessage({ type: 'progress', stage, percent, detail });
}

// ---------------------------------------------------------------------------
// Manifest + Parallel Chunked Fetch + Native Gzip Decompression
// ---------------------------------------------------------------------------
async function ensureManifest(forceRefresh = false) {
  if (manifestCache && !forceRefresh) return manifestCache;
  try {
    const resp = await fetch(`./assets/manifest.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!resp.ok) throw new Error(`HTTP ${resp.status} while fetching assets/manifest.json`);
    manifestCache = await resp.json();
    await idbSet('__manifest__', manifestCache);
    return manifestCache;
  } catch (err) {
    const cachedManifest = await idbGet('__manifest__');
    if (cachedManifest && cachedManifest.assets) {
      manifestCache = cachedManifest;
      return manifestCache;
    }
    throw err;
  }
}

async function gunzipArrayBuffer(gzArrayBuffer) {
  const ds = new DecompressionStream('gzip');
  const stream = new Blob([gzArrayBuffer]).stream().pipeThrough(ds);
  return await new Response(stream).arrayBuffer();
}

async function fetchSingleChunk(url, onBytes) {
  const resp = await fetch(url, { cache: 'no-cache' });
  if (!resp.ok) throw new Error(`HTTP ${resp.status} while fetching ${url}`);
  if (!resp.body) {
    const buf = await resp.arrayBuffer();
    onBytes(buf.byteLength);
    return new Uint8Array(buf);
  }
  const reader = resp.body.getReader();
  const parts = [];
  let loaded = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    loaded += value.byteLength;
    onBytes(value.byteLength);
  }
  const out = new Uint8Array(loaded);
  let off = 0;
  for (const p of parts) {
    out.set(p, off);
    off += p.byteLength;
  }
  return out;
}

async function fetchAssetFromManifest(assetId, label, basePct, spanPct) {
  const manifest = await ensureManifest();
  const entry = manifest.assets[assetId];
  if (!entry) throw new Error(`Asset not found in manifest: ${assetId}`);

  const assetTag = entry.sha256 || manifest.version;
  const cacheKey = `${assetId}:${assetTag}`;
  const cached = await idbGet(cacheKey);
  if (cached && cached.byteLength > 0) {
    progress(label, basePct + spanPct, entry.gzip ? 'IndexedDBから展開中...' : 'IndexedDBキャッシュから読込済');
    return entry.gzip ? await gunzipArrayBuffer(cached) : cached;
  }

  const totalTransfer = entry.transferBytes || 0;
  const chunkCount = entry.chunks.length;
  progress(label, basePct, chunkCount > 1 ? `${chunkCount}分割チャンクを並列ダウンロード中...` : 'ダウンロード中...');

  let loaded = 0;
  let lastEmit = 0;
  const onBytes = (delta) => {
    loaded += delta;
    const now = performance.now();
    if (totalTransfer > 0 && now - lastEmit > 120) {
      lastEmit = now;
      const frac = Math.min(1, loaded / totalTransfer);
      progress(
        label,
        Math.round(basePct + frac * spanPct),
        `${(loaded / 1048576).toFixed(1)} / ${(totalTransfer / 1048576).toFixed(1)} MB`
      );
    }
  };

  const chunkArrays = await Promise.all(
    entry.chunks.map((chunkName) => fetchSingleChunk(`./assets/${chunkName}?v=${encodeURIComponent(assetTag)}`, onBytes))
  );

  let totalBytes = 0;
  for (const arr of chunkArrays) totalBytes += arr.byteLength;

  let payloadBuffer;
  if (chunkArrays.length === 1 && chunkArrays[0].byteOffset === 0 && chunkArrays[0].byteLength === chunkArrays[0].buffer.byteLength) {
    payloadBuffer = chunkArrays[0].buffer;
  } else {
    const merged = new Uint8Array(totalBytes);
    let offset = 0;
    for (const arr of chunkArrays) {
      merged.set(arr, offset);
      offset += arr.byteLength;
    }
    payloadBuffer = merged.buffer;
  }

  await idbSet(cacheKey, payloadBuffer);
  progress(label, basePct + spanPct, `${(totalBytes / 1048576).toFixed(1)} MB キャッシュ保存済`);

  return entry.gzip ? await gunzipArrayBuffer(payloadBuffer) : payloadBuffer;
}

// ---------------------------------------------------------------------------
// Custom .pack.gz Unpacker & Virtual FS Helpers
// ---------------------------------------------------------------------------
async function unpackGzBundle(gzArrayBuffer) {
  const rawBuf = await gunzipArrayBuffer(gzArrayBuffer);
  const view = new DataView(rawBuf);
  const bytes = new Uint8Array(rawBuf);
  const dec = new TextDecoder();
  let off = 0;
  const count = view.getUint32(off, true);
  off += 4;
  const files = new Array(count);
  for (let i = 0; i < count; i++) {
    const pLen = view.getUint32(off, true);
    off += 4;
    const relPath = dec.decode(bytes.subarray(off, off + pLen));
    off += pLen;
    const dLen = view.getUint32(off, true);
    off += 4;
    const data = bytes.subarray(off, off + dLen);
    off += dLen;
    files[i] = [relPath, data];
  }
  return files;
}

function writeFilesToFS(FS, files, prefix) {
  const dirs = new Set();
  for (let i = 0; i < files.length; i++) {
    const full = prefix + '/' + files[i][0];
    const slash = full.lastIndexOf('/');
    const dir = full.slice(0, slash);
    if (!dirs.has(dir)) {
      FS.mkdirTree(dir);
      dirs.add(dir);
    }
    try { FS.unlink(full); } catch (_) {}
    FS.writeFile(full, files[i][1]);
  }
}

function sanitizeRelPath(p) {
  const cleaned = String(p || '')
    .replace(/\\/g, '/')
    .replace(/^\/+/, '')
    .split('/')
    .filter((seg) => seg && seg !== '.' && seg !== '..')
    .join('/');
  return cleaned;
}

function normalizeProjectFiles(msg) {
  const enc = new TextEncoder();
  const normalized = [];
  if (Array.isArray(msg.files) && msg.files.length > 0) {
    for (const f of msg.files) {
      const rel = sanitizeRelPath(f.path);
      if (!rel) continue;
      let bytes;
      if (typeof f.content === 'string') {
        bytes = enc.encode(f.content);
      } else if (f.content instanceof Uint8Array) {
        bytes = f.content;
      } else if (f.content instanceof ArrayBuffer) {
        bytes = new Uint8Array(f.content);
      } else if (ArrayBuffer.isView(f.content)) {
        bytes = new Uint8Array(f.content.buffer, f.content.byteOffset, f.content.byteLength);
      } else {
        bytes = enc.encode(String(f.content ?? ''));
      }
      normalized.push({ path: rel, bytes, isText: typeof f.content === 'string' });
    }
  } else if (typeof msg.source === 'string') {
    normalized.push({ path: 'main.tex', bytes: enc.encode(msg.source), isText: true });
  }
  const mainFile = sanitizeRelPath(msg.mainFile || 'main.tex') || 'main.tex';
  return { projectFiles: normalized, mainFile };
}

function mountProjectFilesToFS(FS, projectFiles, opts = {}) {
  const { prependHeaderFor, headerText } = opts;
  const enc = new TextEncoder();
  const dirs = new Set(['/work']);
  FS.mkdirTree('/work');
  for (const f of projectFiles) {
    const full = '/work/' + f.path;
    const slash = full.lastIndexOf('/');
    const dir = full.slice(0, slash);
    if (!dirs.has(dir)) {
      FS.mkdirTree(dir);
      dirs.add(dir);
    }
    try { FS.unlink(full); } catch (_) {}
    if (prependHeaderFor && f.path === prependHeaderFor && headerText) {
      const hBytes = enc.encode(headerText);
      const combined = new Uint8Array(hBytes.byteLength + f.bytes.byteLength);
      combined.set(hBytes, 0);
      combined.set(f.bytes, hBytes.byteLength);
      FS.writeFile(full, combined);
    } else {
      FS.writeFile(full, f.bytes);
    }
  }
}

function extractDirTreeFromFS(FS, rootDir, out) {
  let entries;
  try { entries = FS.readdir(rootDir); } catch (_) { return; }
  for (const name of entries) {
    if (name === '.' || name === '..') continue;
    const p = rootDir === '/' ? '/' + name : rootDir + '/' + name;
    let stat;
    try { stat = FS.lstat(p); } catch (_) { continue; }
    if (FS.isDir(stat.mode)) {
      extractDirTreeFromFS(FS, p, out);
    } else if (FS.isFile(stat.mode)) {
      out.push([p, FS.readFile(p)]);
    }
  }
}

// ---------------------------------------------------------------------------
// Load Emscripten glue scripts once
// ---------------------------------------------------------------------------
function ensureScriptsLoaded() {
  if (scriptsLoaded) return;
  self.BusytexPipeline = {
    preRun: [],
    locateFile: (p) => './assets/' + p,
    getPreloadedPackage: (name) => name.includes('texlive-basic.data') ? texliveBasicData : null,
  };
  importScripts('./assets/texlive-basic.js', './assets/busytex.js', './assets/euptex.js');
  scriptsLoaded = true;
}

async function ensureBaseAssets() {
  ensureScriptsLoaded();
  if (!busytexWasmBytes) {
    const wasmBuf = await fetchAssetFromManifest('busytex.wasm', 'BusyTeX WASM読込', 0, 25);
    busytexWasmBytes = new Uint8Array(wasmBuf);
  }
  if (!texliveBasicData) {
    texliveBasicData = await fetchAssetFromManifest('texlive-basic.data', 'TeX Live 2026基本パック読込', 25, 35);
  }
  if (!dvipdfmxCfgBytes) {
    const buf = await fetchAssetFromManifest('dvipdfmx.cfg', 'dvipdfmx設定読込', 60, 2);
    dvipdfmxCfgBytes = new Uint8Array(buf);
  }
  if (!haranoajiFiles) {
    const gz = await fetchAssetFromManifest('haranoaji-fonts.pack.gz', '原ノ味フォント読込', 62, 18);
    haranoajiFiles = await unpackGzBundle(gz);
  }
  if (!extraPkgFiles) {
    const gz = await fetchAssetFromManifest('extra-packages.pack.gz', '拡張パッケージ展開', 75, 5);
    extraPkgFiles = await unpackGzBundle(gz);
  }
}

async function ensureUplatexAssets() {
  await ensureBaseAssets();
  if (!euptexWasmModule) {
    const wasmBuf = await fetchAssetFromManifest('euptex.wasm', 'e-upTeX WASM読込', 80, 5);
    euptexWasmModule = await WebAssembly.compile(wasmBuf);
  }
  if (!uplatexFmtBytes) {
    const buf = await fetchAssetFromManifest('uplatex.fmt', 'uplatex.fmt読込', 85, 5);
    uplatexFmtBytes = new Uint8Array(buf);
  }
  if (!jpUplatexFiles) {
    const gz = await fetchAssetFromManifest('jp-uplatex.pack.gz', 'upLaTeX日本語パック展開', 90, 10);
    jpUplatexFiles = await unpackGzBundle(gz);
  }
}

async function ensureLualatexAssets() {
  await ensureBaseAssets();
  if (!jpLualatexFiles) {
    const gz = await fetchAssetFromManifest('jp-lualatex.pack.gz', 'LuaTeX-jaパック展開', 80, 20);
    jpLualatexFiles = await unpackGzBundle(gz);
  }
}

// ---------------------------------------------------------------------------
// Create fresh BusyTeX instance from precompiled WASM + cached data buffer
// ---------------------------------------------------------------------------
async function createFreshBusytex({ thisProgram, envOverrides, stdout, stderr }) {
  const pkgHooks = self.BusytexPipeline.preRun.slice();
  const savedIDB = self.indexedDB;
  const savedFetch = self.fetch;
  try {
    Object.defineProperty(self, 'indexedDB', { value: undefined, configurable: true, writable: true });
  } catch (_) {}
  self.fetch = (input, init) => {
    const urlStr = typeof input === 'string' ? input : (input && input.url ? input.url : String(input));
    if (urlStr.includes('texlive-basic.data') && texliveBasicData) {
      return Promise.resolve(new Response(texliveBasicData, {
        status: 200,
        headers: { 'Content-Length': String(texliveBasicData.byteLength) },
      }));
    }
    return savedFetch.call(self, input, init);
  };
  try {
    return await busytex({
      thisProgram,
      noInitialRun: true,
      locateFile: (p) => './assets/' + p,
      wasmBinary: busytexWasmBytes,
      getPreloadedPackage: (remotePackageName) => {
        if (remotePackageName.includes('texlive-basic.data')) {
          return texliveBasicData;
        }
        return null;
      },
      print: (s) => stdout.push(s),
      printErr: (s) => stderr.push(s),
      preRun: [
        (mod) => {
          self.LZ4 = mod.LZ4;
          mod.FS_createPath = mod.FS.createPath.bind(mod.FS);
          mod.FS_createDataFile = mod.FS.createDataFile.bind(mod.FS);
          mod.FS_createPreloadedFile = mod.FS.createPreloadedFile ? mod.FS.createPreloadedFile.bind(mod.FS) : undefined;
          mod.FS_createLazyFile = mod.FS.createLazyFile ? mod.FS.createLazyFile.bind(mod.FS) : undefined;
          mod.FS_unlink = mod.FS.unlink.bind(mod.FS);
          mod.FS_mkdir = mod.FS.mkdir.bind(mod.FS);
          Object.assign(mod.ENV, envOverrides);
          Object.setPrototypeOf(self.BusytexPipeline, mod);
          self.BusytexPipeline.locateFile = (p) => './assets/' + p;
          self.BusytexPipeline.getPreloadedPackage = (name) => name.includes('texlive-basic.data') ? texliveBasicData : null;
          for (const fn of pkgHooks) fn(mod);
        },
      ],
    });
  } finally {
    self.fetch = savedFetch;
    try {
      Object.defineProperty(self, 'indexedDB', { value: savedIDB, configurable: true, writable: true });
    } catch (_) {}
  }
}

// ---------------------------------------------------------------------------
// Compile with upLaTeX (euptex.wasm -> busytex xdvipdfmx)
// ---------------------------------------------------------------------------
async function compileUplatex(projectFiles, mainFile, passes = 1) {
  const tStart = performance.now();
  await ensureUplatexAssets();

  const logs = [];
  const dviStdout = [];
  const dviStderr = [];

  progress('コンパイル環境初期化', 20, 'BusyTeX + TeX Live 2026');
  const busytexInst = await createFreshBusytex({
    thisProgram: '/bin_dummy/busytex',
    envOverrides: {
      TEXMFCNF: '/texlive/texmf-dist/web2c',
      VFFONTS: '.:/jp_fonts/fonts/vf//:/texlive/texmf-dist/fonts/vf//:',
      TFMFONTS: '.:/jp_fonts/fonts/tfm//:/texlive/texmf-dist/fonts/tfm//:',
      T1FONTS: '.:/jp_fonts/fonts/type1//:/texlive/texmf-dist/fonts/type1//:',
      CMAPINPUTS: '.:/jp_fonts/fonts/cmap//:/texlive/texmf-dist/fonts/cmap//:',
      OPENTYPEFONTS: '.:/jp_fonts/fonts/opentype//:/texlive/texmf-dist/fonts/opentype//:',
      TEXFONTMAPS: '.:/jp_fonts/fonts/map//:/texlive/texmf-dist/fonts/map//:',
      DVIPDFMXINPUTS: '.:/jp_fonts/fonts/map//:/texlive/texmf-dist/dvipdfmx//:/texlive/texmf-dist/fonts/cmap//:',
    },
    stdout: dviStdout,
    stderr: dviStderr,
  });

  if (!tlCoreFilesCache) {
    const extracted = [];
    for (const sub of ['/texlive/texmf-dist/web2c', '/texlive/texmf-dist/tex', '/texlive/texmf-dist/fonts/tfm', '/texlive/texmf-dist/fonts/vf']) {
      extractDirTreeFromFS(busytexInst.FS, sub, extracted);
    }
    tlCoreFilesCache = extracted;
  }

  let dviData = null;
  let texTotalMs = 0;
  let auxData = null;
  let tocData = null;
  let lofData = null;
  let lotData = null;

  for (let pass = 1; pass <= passes; pass++) {
    progress('upLaTeX組版中', 30 + Math.round((pass - 1) * (35 / passes)), `${mainFile} (パス ${pass}/${passes})`);
    const texStdout = [];
    const texStderr = [];
    const euptex = await createEuptex({
      thisProgram: '/texlive/bin/euptex',
      instantiateWasm: (imports, cb) => {
        WebAssembly.instantiate(euptexWasmModule, imports).then((inst) => cb(inst));
        return {};
      },
      preRun: [
        (mod) => {
          mod.ENV.TEXMFCNF = '/texlive/texmf-dist/web2c';
          mod.ENV.TEXMF = '{/texlive/texmf-jp,/texlive/texmf-dist}';
          mod.ENV.TEXFORMATS = '.:/texlive/texmf-var/web2c/euptex';
          mod.ENV.TEXINPUTS = './/:/texlive/texmf-jp/tex/uplatex//:/texlive/texmf-jp/tex/platex//:/texlive/texmf-jp/tex/uptex//:/texlive/texmf-jp/tex/ptex//:/texlive/texmf-jp/tex/generic//:/texlive/texmf-extra/tex/latex//:/texlive/texmf-extra/tex/generic//:/texlive/texmf-extra/tex/plain//:/texlive/texmf-extra/tex//:/texlive/texmf-dist/tex/latex//:/texlive/texmf-dist/tex/generic//:/texlive/texmf-dist/tex/plain//:';
          mod.ENV.TFMFONTS = '.:/texlive/texmf-jp/fonts/tfm//:/texlive/texmf-extra/fonts/tfm//:/texlive/texmf-dist/fonts/tfm//:';
          mod.ENV.VFFONTS = '.:/texlive/texmf-jp/fonts/vf//:/texlive/texmf-extra/fonts/vf//:/texlive/texmf-dist/fonts/vf//:';
        },
      ],
      print: (s) => texStdout.push(s),
      printErr: (s) => texStderr.push(s),
    });

    euptex.FS.mkdirTree('/texlive/bin');
    euptex.FS.writeFile('/texlive/bin/euptex', new Uint8Array([0]));
    euptex.FS.mkdirTree('/texlive/texmf-var/web2c/euptex');
    euptex.FS.writeFile('/texlive/texmf-var/web2c/euptex/uplatex.fmt', uplatexFmtBytes);

    const dirs = new Set();
    for (let i = 0; i < tlCoreFilesCache.length; i++) {
      const p = tlCoreFilesCache[i][0];
      const dir = p.slice(0, p.lastIndexOf('/'));
      if (!dirs.has(dir)) {
        euptex.FS.mkdirTree(dir);
        dirs.add(dir);
      }
      euptex.FS.writeFile(p, tlCoreFilesCache[i][1]);
    }
    writeFilesToFS(euptex.FS, jpUplatexFiles, '/texlive/texmf-jp');
    writeFilesToFS(euptex.FS, extraPkgFiles, '/texlive/texmf-extra');
    try {
      euptex.FS.mkdirTree('/texlive/texmf-extra/tex/latex/acmast');
      euptex.FS.writeFile('/texlive/texmf-extra/tex/latex/acmast/acmast.sty', new TextEncoder().encode(BUILTIN_ACMAST_STY));
    } catch (_) {}

    // Mount all project files under /work/
    mountProjectFilesToFS(euptex.FS, projectFiles);
    if (auxData) euptex.FS.writeFile('/work/__job.aux', auxData);
    if (tocData) euptex.FS.writeFile('/work/__job.toc', tocData);
    if (lofData) euptex.FS.writeFile('/work/__job.lof', lofData);
    if (lotData) euptex.FS.writeFile('/work/__job.lot', lotData);
    euptex.FS.chdir('/work');

    const tPass = performance.now();
    let rc = 0;
    try {
      rc = euptex.callMain(['-fmt=uplatex', '-kanji=utf8', '-jobname=__job', '-interaction=nonstopmode', mainFile]);
    } catch (e) {
      rc = e.status ?? 1;
    }
    texTotalMs += Math.round(performance.now() - tPass);
    logs.push(`=== e-upTeX pass ${pass} (${mainFile}, exit=${rc}) ===\n` + texStdout.join('\n'));
    if (texStderr.length) logs.push('[stderr]\n' + texStderr.join('\n'));

    try { auxData = euptex.FS.readFile('/work/__job.aux'); } catch (_) {}
    try { tocData = euptex.FS.readFile('/work/__job.toc'); } catch (_) {}
    try { lofData = euptex.FS.readFile('/work/__job.lof'); } catch (_) {}
    try { lotData = euptex.FS.readFile('/work/__job.lot'); } catch (_) {}
    try { dviData = euptex.FS.readFile('/work/__job.dvi'); } catch (_) { dviData = null; }
    if (rc !== 0 && !dviData) {
      return { ok: false, error: 'upLaTeXコンパイルエラー', log: logs.join('\n\n'), timings: { texMs: texTotalMs, dviMs: 0, totalMs: Math.round(performance.now() - tStart) } };
    }
  }

  progress('PDF変換中 (xdvipdfmx)', 75, '原ノ味フォント埋め込み');
  busytexInst.FS.mkdirTree('/bin_dummy');
  busytexInst.FS.writeFile('/bin_dummy/busytex', new Uint8Array([0]));
  // Mount project files into busytex /work/ as well so \includegraphics finds images/PDFs
  mountProjectFilesToFS(busytexInst.FS, projectFiles);
  busytexInst.FS.writeFile('/work/dvipdfmx.cfg', dvipdfmxCfgBytes);
  busytexInst.FS.writeFile('/work/__job.dvi', dviData);

  const jpFontFiles = jpUplatexFiles.filter(([p]) => p.startsWith('fonts/'));
  const extraFontFiles = extraPkgFiles.filter(([p]) => p.startsWith('fonts/'));
  writeFilesToFS(busytexInst.FS, jpFontFiles, '/jp_fonts');
  writeFilesToFS(busytexInst.FS, extraFontFiles, '/jp_fonts');
  writeFilesToFS(busytexInst.FS, haranoajiFiles, '/jp_fonts');
  busytexInst.FS.chdir('/work');

  const tDvi = performance.now();
  let dviRc = 0;
  try {
    dviRc = busytexInst.callMain(['xdvipdfmx', '-f', 'uptex-haranoaji.map', '-f', 'otf-haranoaji.map', '-f', 'otf-up-haranoaji.map', '-f', 'extra-fonts.map', '-o', '__job.pdf', '__job.dvi']);
  } catch (e) {
    dviRc = e.status ?? 1;
  }
  const dviMs = Math.round(performance.now() - tDvi);
  logs.push(`=== xdvipdfmx (exit=${dviRc}, ${dviMs} ms) ===\n` + dviStderr.join('\n') + '\n' + dviStdout.join('\n'));

  let pdfBytes = null;
  try { pdfBytes = busytexInst.FS.readFile('/work/__job.pdf'); } catch (_) {}
  if (!pdfBytes || pdfBytes.byteLength === 0) {
    return { ok: false, error: 'xdvipdfmxによるPDF変換に失敗', log: logs.join('\n\n'), timings: { texMs: texTotalMs, dviMs, totalMs: Math.round(performance.now() - tStart) } };
  }

  return {
    ok: true,
    pdf: pdfBytes,
    log: logs.join('\n\n'),
    timings: { texMs: texTotalMs, dviMs, totalMs: Math.round(performance.now() - tStart) },
  };
}

// ---------------------------------------------------------------------------
// Compile with LuaLaTeX (busytex.wasm luahblatex)
// ---------------------------------------------------------------------------
async function compileLualatex(projectFiles, mainFile, passes = 1) {
  const tStart = performance.now();
  await ensureLualatexAssets();

  const logs = [];
  let pdfBytes = null;
  let auxData = null;
  let tocData = null;
  let lofData = null;
  let lotData = null;
  let texTotalMs = 0;

  for (let pass = 1; pass <= passes; pass++) {
    progress('LuaLaTeX組版中', 25 + Math.round((pass - 1) * (65 / passes)), `${mainFile} (パス ${pass}/${passes})`);
    const stdout = [];
    const stderr = [];
    const mod = await createFreshBusytex({
      thisProgram: '/texlive/bin/busytex',
      envOverrides: {
        TEXMFDIST: '/texlive/texmf-dist',
        TEXMFVAR: '/texlive/texmf-dist/texmf-var',
        TEXMFCACHE: '/texlive/texmf-dist/texmf-var',
        TEXMFCNF: '/texlive/texmf-dist/web2c',
        TEXMFHOME: '/jp_texmf',
        TEXINPUTS: './/:/jp_texmf//:/extra_texmf/tex/latex//:/extra_texmf/tex/generic//:/extra_texmf/tex/plain//:/extra_texmf/tex//:',
        LUAINPUTS: './/:/jp_texmf/tex/luatex/luatexja//:/jp_texmf//:/extra_texmf/tex/luatex//:/extra_texmf//:/texlive/texmf-dist/tex/luatex//:',
        TFMFONTS: '.:/extra_texmf/fonts/tfm//:/texlive/texmf-dist/fonts/tfm//:',
        T1FONTS: '.:/extra_texmf/fonts/type1//:/texlive/texmf-dist/fonts/type1//:',
        OPENTYPEFONTS: '.:/jp_texmf/fonts/opentype//:/texlive/texmf-dist/fonts/opentype//:',
        HOME: '/work',
      },
      stdout,
      stderr,
    });

    mod.FS.mkdirTree('/texlive/bin');
    mod.FS.writeFile('/texlive/bin/busytex', new Uint8Array([0]));
    writeFilesToFS(mod.FS, jpLualatexFiles, '/jp_texmf');
    writeFilesToFS(mod.FS, extraPkgFiles, '/extra_texmf');
    try {
      mod.FS.mkdirTree('/extra_texmf/tex/latex/acmast');
      mod.FS.writeFile('/extra_texmf/tex/latex/acmast/acmast.sty', new TextEncoder().encode(BUILTIN_ACMAST_STY));
    } catch (_) {}

    const gcHeader = '\\directlua{collectgarbage("setpause", 105); collectgarbage("setstepmul", 400)}\n';
    mountProjectFilesToFS(mod.FS, projectFiles, { prependHeaderFor: mainFile, headerText: gcHeader });

    // Mount the 2 default HaranoAji weights in /work so luaotfload resolves them cleanly under 576 MB
    for (const [rel, data] of haranoajiFiles) {
      const base = rel.split('/').pop();
      if (base === 'HaranoAjiMincho-Regular.otf' || base === 'HaranoAjiGothic-Medium.otf') {
        mod.FS.writeFile('/work/' + base, data);
      }
    }

    if (auxData) mod.FS.writeFile('/work/__job.aux', auxData);
    if (tocData) mod.FS.writeFile('/work/__job.toc', tocData);
    if (lofData) mod.FS.writeFile('/work/__job.lof', lofData);
    if (lotData) mod.FS.writeFile('/work/__job.lot', lotData);
    mod.FS.chdir('/work');

    const tPass = performance.now();
    let rc = 0;
    try {
      rc = mod.callMain([
        'luahblatex',
        '--interaction=nonstopmode',
        '--output-format=pdf',
        '--jobname=__job',
        '--fmt',
        '/texlive/texmf-dist/texmf-var/web2c/luahbtex/luahblatex.fmt',
        '--nosocket',
        mainFile,
      ]);
    } catch (e) {
      rc = e.status ?? 1;
    }
    texTotalMs += Math.round(performance.now() - tPass);
    logs.push(`=== luahblatex pass ${pass} (${mainFile}, exit=${rc}) ===\n` + stdout.join('\n'));
    if (stderr.length) logs.push('[stderr]\n' + stderr.join('\n'));

    try { auxData = mod.FS.readFile('/work/__job.aux'); } catch (_) {}
    try { tocData = mod.FS.readFile('/work/__job.toc'); } catch (_) {}
    try { lofData = mod.FS.readFile('/work/__job.lof'); } catch (_) {}
    try { lotData = mod.FS.readFile('/work/__job.lot'); } catch (_) {}
    try { pdfBytes = mod.FS.readFile('/work/__job.pdf'); } catch (_) { pdfBytes = null; }
    const tail = pdfBytes ? new TextDecoder().decode(pdfBytes.subarray(Math.max(0, pdfBytes.byteLength - 32))) : '';
    const validPdf = pdfBytes && pdfBytes.byteLength > 1024 && tail.includes('%%EOF');
    if (rc !== 0 && !validPdf) {
      return { ok: false, error: 'LuaLaTeXコンパイルエラー', log: logs.join('\n\n'), timings: { texMs: texTotalMs, dviMs: 0, totalMs: Math.round(performance.now() - tStart) } };
    }
  }

  return {
    ok: true,
    pdf: pdfBytes,
    log: logs.join('\n\n'),
    timings: { texMs: texTotalMs, dviMs: 0, totalMs: Math.round(performance.now() - tStart) },
  };
}

// ---------------------------------------------------------------------------
// Worker Message Router
// ---------------------------------------------------------------------------
self.onmessage = async (ev) => {
  const msg = ev.data || {};
  try {
    if (msg.type === 'status') {
      const keys = await idbStats();
      const keySet = new Set(keys);
      let totalAssets = 0;
      let cachedAssets = 0;
      let totalBytes = 0;
      try {
        const manifest = await ensureManifest();
        const entries = Object.entries(manifest.assets || {});
        totalAssets = entries.length;
        for (const [assetId, entry] of entries) {
          const assetTag = entry.sha256 || manifest.version;
          const cacheKey = `${assetId}:${assetTag}`;
          totalBytes += entry.transferBytes || 0;
          if (keySet.has(cacheKey)) cachedAssets++;
        }
      } catch (_) {}
      self.postMessage({
        type: 'status',
        cachedCount: cachedAssets,
        totalAssets,
        totalBytes,
        offlineReady: totalAssets > 0 && cachedAssets === totalAssets,
        cachedKeys: keys,
      });
      return;
    }
    if (msg.type === 'prefetchAll') {
      const manifest = await ensureManifest(true);
      const entries = Object.entries(manifest.assets || {});
      const keys = await idbStats();
      const keySet = new Set(keys);
      let totalBytes = 0;
      for (const [, entry] of entries) totalBytes += entry.transferBytes || 0;

      let doneBytes = 0;
      let downloadedCount = 0;
      for (let i = 0; i < entries.length; i++) {
        const [assetId, entry] = entries[i];
        const assetTag = entry.sha256 || manifest.version;
        const cacheKey = `${assetId}:${assetTag}`;
        const entryBytes = entry.transferBytes || 0;
        const basePct = totalBytes > 0 ? Math.round((doneBytes / totalBytes) * 95) : Math.round((i / entries.length) * 95);
        const spanPct = totalBytes > 0 ? Math.max(1, Math.round((entryBytes / totalBytes) * 95)) : Math.max(1, Math.round(95 / entries.length));

        if (keySet.has(cacheKey)) {
          doneBytes += entryBytes;
          progress(`オフラインデータ確認 (${i + 1}/${entries.length})`, Math.min(95, basePct + spanPct), `${assetId} はキャッシュ済`);
          continue;
        }

        let loaded = 0;
        let lastEmit = 0;
        progress(`オフラインデータDL (${i + 1}/${entries.length})`, basePct, `${assetId} をダウンロード中...`);
        const onBytes = (delta) => {
          loaded += delta;
          const now = performance.now();
          if (entryBytes > 0 && now - lastEmit > 120) {
            lastEmit = now;
            const frac = Math.min(1, loaded / entryBytes);
            progress(
              `オフラインデータDL (${i + 1}/${entries.length})`,
              Math.min(95, Math.round(basePct + frac * spanPct)),
              `${assetId}: ${(loaded / 1048576).toFixed(1)} / ${(entryBytes / 1048576).toFixed(1)} MB`
            );
          }
        };

        const chunkArrays = await Promise.all(
          entry.chunks.map((chunkName) => fetchSingleChunk(`./assets/${chunkName}?v=${encodeURIComponent(assetTag)}`, onBytes))
        );
        let chunkTotal = 0;
        for (const arr of chunkArrays) chunkTotal += arr.byteLength;
        let payloadBuffer;
        if (chunkArrays.length === 1 && chunkArrays[0].byteOffset === 0 && chunkArrays[0].byteLength === chunkArrays[0].buffer.byteLength) {
          payloadBuffer = chunkArrays[0].buffer;
        } else {
          const merged = new Uint8Array(chunkTotal);
          let off = 0;
          for (const arr of chunkArrays) { merged.set(arr, off); off += arr.byteLength; }
          payloadBuffer = merged.buffer;
        }
        await idbSet(cacheKey, payloadBuffer);
        doneBytes += entryBytes;
        downloadedCount++;
      }
      progress('オフライン準備完了', 100, `全${entries.length}アセット（${(totalBytes / 1048576).toFixed(1)} MB）をIndexedDBへ保存済`);
      self.postMessage({
        type: 'prefetchDone',
        ok: true,
        totalAssets: entries.length,
        cachedCount: entries.length,
        downloadedCount,
        totalBytes,
        offlineReady: true,
      });
      return;
    }
    if (msg.type === 'clearCache') {
      await idbClear();
      manifestCache = null;
      busytexWasmBytes = null;
      euptexWasmModule = null;
      texliveBasicData = null;
      dvipdfmxCfgBytes = null;
      uplatexFmtBytes = null;
      haranoajiFiles = null;
      jpUplatexFiles = null;
      jpLualatexFiles = null;
      extraPkgFiles = null;
      tlCoreFilesCache = null;
      self.postMessage({ type: 'cacheCleared' });
      return;
    }
    if (msg.type === 'compile') {
      const { engine, passes } = msg;
      const { projectFiles, mainFile } = normalizeProjectFiles(msg);
      if (projectFiles.length === 0) {
        self.postMessage({ type: 'result', ok: false, engine, error: 'コンパイル対象ファイルがありません', log: '', timings: { texMs: 0, dviMs: 0, totalMs: 0 } });
        return;
      }
      const res = engine === 'lualatex'
        ? await compileLualatex(projectFiles, mainFile, passes || 1)
        : await compileUplatex(projectFiles, mainFile, passes || 1);

      const keys = await idbStats();
      if (res.ok && res.pdf) {
        const copy = new Uint8Array(res.pdf);
        self.postMessage(
          { type: 'result', ok: true, engine, mainFile, pdfBuffer: copy.buffer, log: res.log, timings: res.timings, cachedCount: keys.length },
          [copy.buffer]
        );
      } else {
        self.postMessage({ type: 'result', ok: false, engine, mainFile, error: res.error, log: res.log, timings: res.timings, cachedCount: keys.length });
      }
    }
  } catch (err) {
    self.postMessage({
      type: 'result',
      ok: false,
      engine: msg.engine || 'uplatex',
      error: err && err.message ? err.message : String(err),
      log: err && err.stack ? err.stack : String(err),
      timings: { texMs: 0, dviMs: 0, totalMs: 0 },
    });
  }
};

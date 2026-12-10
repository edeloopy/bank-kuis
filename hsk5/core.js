"use strict";
/* ===== Core: state, data, dictionary, TTS, word popup, AI bridge ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
// append() must skip null/false like h() does (otherwise "null" shows up as text)
{ const ap = Element.prototype.append; Element.prototype.append = function (...k) { return ap.apply(this, k.flat(9).filter(x => x != null && x !== false)); }; }
function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") e.className = v;
    else if (k === "html") e.innerHTML = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? "" : v);
  }
  for (const k of kids.flat(9)) if (k != null && k !== false) e.append(k.nodeType ? k : String(k));
  return e;
}
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pickN = (a, n) => shuffle(a).slice(0, n);
const isHan = c => /[㐀-鿿豈-﫿]/.test(c);
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("show"), 2200); }

/* ---- dates (local) ---- */
function dateKey(d = new Date()) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function dayNum(d = new Date()) { return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); }
const TODAY = () => dayNum();

/* ---- state ---- */
const KEY = "hsk5App";
const DEF = { v: 1, set: { newPerDay: 10, autoAudio: true, rate: 0.85, showEn: false, modes: ["flip", "mean", "hanzi", "listen", "tone"], sfx: true }, cards: {}, words: {}, log: {}, place: { pos: 0, done: false }, gram: {}, read: {}, story: {}, tone: {}, phrases: [], writing: [], del: {}, delP: {}, setAt: 0, etym: {}, paste: "", ttsVoice: "", gVoice: "Kore", best: {} };
let S = (() => { try { const x = JSON.parse(localStorage.getItem(KEY)); if (x && x.v) return Object.assign(structuredClone(DEF), x, { set: Object.assign({}, DEF.set, x.set) }); } catch (e) {} return structuredClone(DEF); })();
let _setSig = JSON.stringify(S.set);
function save() {
  const sig = JSON.stringify(S.set); if (sig !== _setSig) { _setSig = sig; S.setAt = Date.now(); }
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("Penyimpanan penuh"); }
  if (typeof scheduleSync === "function") scheduleSync();
}
function logDay() { const k = dateKey(); return S.log[k] || (S.log[k] = { n: 0, r: 0, ok: 0, x: 0, act: 0 }); }
function markActive() { logDay().act = 1; save(); }
function streak() {
  let s = 0; const d = new Date();
  if (!(S.log[dateKey(d)] || {}).act) d.setDate(d.getDate() - 1);
  while ((S.log[dateKey(d)] || {}).act) { s++; d.setDate(d.getDate() - 1); }
  return s;
}

/* ---- data ---- */
const DATA = {};
async function load(name) {
  if (DATA[name]) return DATA[name];
  const r = await fetch("data/" + name + ".json", { cache: "no-cache" });
  if (!r.ok) throw new Error(name + " " + r.status);
  return (DATA[name] = await r.json());
}
async function loadExtra() { try { return await load("extra"); } catch (e) { return (DATA.extra = { words: [], stories: [], reading: [] }); } }

/* vocab: [w, pinyin, id, en, tones] */
let VOC = null, VMAP = null;
async function vocab() {
  if (VOC) return VOC;
  VOC = await load("vocab"); let ex = {}; try { ex = await load("examples"); } catch (e) {}  // every HSK 5 word has its own sentence: word -> [中文, arti]
  VMAP = new Map(VOC.map((v, i) => [v[0], { w: v[0], p: v[1], m: v[2], en: v[3], t: v[4], i, exz: (ex[v[0]] || [])[0], exi: (ex[v[0]] || [])[1] }]));
  return VOC;
}

/* dictionary for lookup: Map word -> {p, m, lv, en?} */
let DICT = null, DMAX = 1, GLOSS = new Map(), CY = new Map(), SL = new Map();
async function dict() {
  if (DICT) return DICT;
  await vocab();
  const raw = await load("dict");
  DICT = new Map();
  for (const [w, p, m, lv] of raw) if (!DICT.has(w)) DICT.set(w, { p, m, lv });
  for (const v of VMAP.values()) DICT.set(v.w, { p: v.p, m: v.m, en: v.en, lv: 5, exz: v.exz, exi: v.exi });
  for (const [w, x] of GLOSS) DICT.set(w, Object.assign({}, DICT.get(w), x, { gl: 1 }));
  for (const [w, x] of Object.entries(S.words)) if (!DICT.has(w)) DICT.set(w, { p: x.p, m: x.m, lv: 0 });
  try { for (const c of await load("chengyu")) { CY.set(c.w, c); DICT.set(c.w, { p: c.p, m: c.m + (c.lit ? " — " + c.lit : ""), exz: c.ez, exi: c.ei, gl: 1, kind: "cy", lv: 0 }); } } catch (e) {}
  try { for (const c of await load("slang")) { SL.set(c.w, c); if ([...c.w].length >= 2 && !DICT.has(c.w)) DICT.set(c.w, { p: c.p, m: c.m, exz: c.ez, exi: c.ei, gl: 1, kind: "sl", lv: 0 }); } } catch (e) {}
  for (const w of DICT.keys()) if (w.length > DMAX) DMAX = Math.min(w.length, 8);
  return DICT;
}
function addGloss(list, isName) {
  for (const g of list || []) {
    const x = isName ? { p: g[1], m: g[2], nm: 1, gl: 1 } : { p: g[1], m: g[2], exz: g[3], exi: g[4], gl: 1 };
    GLOSS.set(g[0], x);
    if (DICT) DICT.set(g[0], Object.assign({}, DICT.get(g[0]), x));
    if (g[0].length > DMAX) DMAX = Math.min(g[0].length, 8);
  }
}

/* greedy longest-match segmentation */
function segment(text, keep) {
  // keep: a word that must stay one piece (the word an example sentence is about)
  if (keep && text.includes(keep)) return text.split(keep).flatMap((t, i) => [...(i ? [{ t: keep, w: 1 }] : []), ...segment(t)]);
  const out = []; let i = 0;
  while (i < text.length) {
    const c = text[i];
    if (!isHan(c)) { let j = i; while (j < text.length && !isHan(text[j])) j++; out.push({ t: text.slice(i, j) }); i = j; continue; }
    let L = Math.min(DMAX, text.length - i), hit = null;
    for (; L > 0; L--) { const w = text.substr(i, L); if (DICT && DICT.has(w)) { hit = w; break; } }
    if (!hit) hit = c;
    out.push({ t: hit, w: 1 }); i += hit.length;
  }
  return out;
}
function pinyinOf(text) {
  return segment(text).map(s => s.w ? ((DICT.get(s.t) || {}).p || "?") : s.t.trim()).filter(Boolean).join(" ").replace(/ ([，。！？、；：,.!?])/g, "$1");
}

/* reader: text -> sentence spans of word spans */
function splitSentences(text) { return text.match(/[^。！？!?\n]+[。！？!?”」]*[”」]?|\n/g) || [text]; }
function reader(text, opts = {}) {
  const box = h("div", { class: "reader" + (opts.cls ? " " + opts.cls : "") });
  splitSentences(text).forEach((sen, si) => {
    if (sen === "\n") { box.append(h("br")); return; }
    const s = h("span", { class: "s", "data-i": si });
    for (const seg of segment(sen, opts.keep)) {
      if (!seg.w) { s.append(seg.t); continue; }
      const d = DICT.get(seg.t) || {};
      const cls = ["w"]; if (d.lv === 5) cls.push("h5"); if (d.gl) cls.push("gl"); if (S.words[seg.t]) cls.push("mine");
      s.append(h("span", { class: cls.join(" "), "data-w": seg.t }, seg.t));
    }
    box.append(s);
  });
  box.addEventListener("click", e => {
    const sel = window.getSelection(); if (sel && String(sel).trim().length > 1) return;
    const w = e.target.closest(".w"); if (w) wordPopup(w.dataset.w, w.closest(".s").textContent);
  });
  return box;
}
// highlight (select) any span of text inside a reader -> popup
let selTimer = null;
document.addEventListener("selectionchange", () => {
  clearTimeout(selTimer);
  selTimer = setTimeout(() => {
    const sel = window.getSelection(); if (!sel || sel.isCollapsed) return;
    const txt = String(sel).replace(/[^㐀-鿿]/g, "");
    if (txt.length < 1 || txt.length > 12) return;
    const node = sel.anchorNode && (sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement);
    const r = node && node.closest(".reader"); if (!r || !$("#sheet").hidden) return;
    const s = node.closest(".s");
    const ctx = s ? s.textContent : ""; sel.removeAllRanges(); wordPopup(txt, ctx);
  }, 700);
});

/* ---- corpus for example sentences ---- */
let CORPUS = null;
async function corpus() {
  if (CORPUS) return CORPUS;
  const set = new Map();
  const add = (zh, id) => { zh = zh.replace(/\s+/g, ""); if (zh.length >= 4 && zh.length <= 48 && !set.has(zh)) set.set(zh, id || ""); };
  try { for (const g of await load("grammar")) for (const [z, i] of g.ex) add(z, i); } catch (e) {}
  const texts = [];
  try { for (const r of await load("reading")) texts.push(r.text); } catch (e) {}
  try { for (const s of await load("stories")) { texts.push(s.text); for (const g of s.g) add(g[3], g[4]); } } catch (e) {}
  const ex = await loadExtra(); for (const s of ex.stories || []) texts.push(s.text); for (const r of ex.reading || []) texts.push(r.text);
  for (const t of texts) for (const s of splitSentences(t)) if (s !== "\n") add(s.trim());
  for (const p of S.phrases) add(p.zh, p.id);
  return (CORPUS = [...set.entries()]);
}
async function examplesFor(w, ctx) {
  const c = await corpus(); const clean = (ctx || "").replace(/\s+/g, "");
  return c.filter(([z]) => z.includes(w) && z !== clean).sort((a, b) => (b[1] ? 1 : 0) - (a[1] ? 1 : 0) || a[0].length - b[0].length).slice(0, 2);
}

/* ---- TTS ---- */
let ZHV = null, curAudio = null;
const TTS_PREF = ["Yaoyao", "Huihui", "Xiaoxiao", "Kangkang"];
function zhVoices() { return ("speechSynthesis" in window) ? speechSynthesis.getVoices().filter(v => /^zh/i.test(v.lang)) : []; }
function pickVoice() {
  const vs = zhVoices(), want = S.set.ttsVoice;
  ZHV = (want && vs.find(v => v.name === want)) || TTS_PREF.map(n => vs.find(v => v.name.includes(n))).find(Boolean) || vs[0] || null;
}
if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function stopSpeech() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  if (curAudio) { curAudio.pause(); curAudio = null; }
}
// Gemini TTS returns raw 16-bit PCM; wrap it in a WAV header so the <audio> element can play it
function pcmToWav(b64, rate) {
  const bin = atob(b64), pcm = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) pcm[i] = bin.charCodeAt(i);
  const buf = new ArrayBuffer(44 + pcm.length), v = new DataView(buf);
  const put = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  put(0, "RIFF"); v.setUint32(4, 36 + pcm.length, true); put(8, "WAVE"); put(12, "fmt ");
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  put(36, "data"); v.setUint32(40, pcm.length, true); new Uint8Array(buf, 44).set(pcm);
  return new Blob([buf], { type: "audio/wav" });
}
const GCACHE = new Map();
function geminiSpeech(text) {
  const key = aiCfg().key, voice = S.set.gVoice || "Kore", ck = voice + "|" + text;
  if (GCACHE.has(ck)) return GCACHE.get(ck);
  const p = (async () => {
    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent", { method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ contents: [{ parts: [{ text }] }], generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } } }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error((j.error && j.error.message) || "HTTP " + r.status);
    const part = (((j.candidates || [])[0] || {}).content || {}).parts && j.candidates[0].content.parts.find(x => x.inlineData);
    if (!part) throw new Error("AI tidak mengirim audio");
    const m = /rate=(\d+)/.exec(part.inlineData.mimeType || "");
    return URL.createObjectURL(pcmToWav(part.inlineData.data, m ? +m[1] : 24000));
  })();
  GCACHE.set(ck, p); p.catch(() => GCACHE.delete(ck));
  if (GCACHE.size > 300) GCACHE.delete(GCACHE.keys().next().value);
  return p;
}
function browserSpeak(text, rate, onend) {
  if (!("speechSynthesis" in window)) { toast("Browser ini tidak punya suara (TTS)"); if (onend) onend(); return; }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.lang = "zh-CN"; if (ZHV) u.voice = ZHV;
  u.rate = rate || S.set.rate; if (onend) { u.onend = onend; u.onerror = onend; }
  window.speechSynthesis.speak(u);
  if (!ZHV && !browserSpeak._warned) { browserSpeak._warned = 1; setTimeout(() => { if (!ZHV) toast("Suara Mandarin tidak ditemukan di perangkat ini. Pilih suara lain di Menu → Suara."); }, 800); }
}
function speak(text, rate, onend) {
  if (S.set.tts === "gemini" && aiCfg().key) {
    stopSpeech();
    geminiSpeech(text).then(url => {
      const a = new Audio(url); curAudio = a;
      a.playbackRate = Math.min(1.3, Math.max(0.6, (rate || S.set.rate) / 0.85));
      a.onended = () => { curAudio = null; if (onend) onend(); };
      a.onerror = () => { curAudio = null; if (onend) onend(); };
      a.play().catch(() => { if (onend) onend(); });
    }).catch(e => { toast("Suara AI gagal (" + (e.message || e) + "). Pakai suara browser."); browserSpeak(text, rate, onend); });
    return;
  }
  browserSpeak(text, rate, onend);
}
function audioBtn(text, label, rate) { return h("button", { class: "icon", title: "Dengarkan", onclick: e => { e.stopPropagation(); speak(text, rate); } }, label || "🔊"); }
// read a whole text sentence by sentence, highlighting the current one
function readAloud(box, rate, btn) {
  if (readAloud.on) { readAloud.on = false; stopSpeech(); $$(".s.now").forEach(x => x.classList.remove("now")); if (btn) btn.textContent = "▶ Putar"; return; }
  const ss = $$(".s", box); let i = 0; readAloud.on = true; if (btn) btn.textContent = "⏸ Berhenti";
  const next = () => {
    $$(".s.now", box).forEach(x => x.classList.remove("now"));
    if (!readAloud.on || i >= ss.length) { readAloud.on = false; if (btn) btn.textContent = "▶ Putar"; return; }
    const s = ss[i++]; s.classList.add("now"); s.scrollIntoView({ block: "center", behavior: "smooth" });
    speak(s.textContent, rate, () => setTimeout(next, 250));
  };
  next();
}

/* ---- tone colouring of pinyin ---- */
const TONE_RE = { 1: /[āēīōūǖĀĒĪŌŪǕ]/, 2: /[áéíóúǘÁÉÍÓÚǗ]/, 3: /[ǎěǐǒǔǚǍĚǏǑǓǙ]/, 4: /[àèìòùǜÀÈÌÒÙǛ]/ };
function sylTone(s) { for (const t of [1, 2, 3, 4]) if (TONE_RE[t].test(s)) return t; return 5; }
function splitPinyin(p) {
  // split joined pinyin like "jǐnliàng" into syllables (approximate, good for colouring)
  const re = /(?:[bpmfdtnlgkhjqxrzcsyw]|zh|ch|sh)?(?:[aeiouüvāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+)(?:ng(?![aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ])|n(?![aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ])|r(?![aeiouāáǎàēéěèīíǐìōóǒòūúǔù]))?/gi;
  return p.match(re) || [p];
}
function tonedPinyin(p) {
  const wrap = h("span");
  p.split(/(\s+|\/)/).forEach(part => {
    if (!part.trim() || part === "/") { wrap.append(part); return; }
    for (const syl of splitPinyin(part)) wrap.append(h("span", { class: "tone-" + sylTone(syl) }, syl));
  });
  return wrap;
}

/* ---- learning list (words the user adds) ---- */
function addWord(w, src) {
  const d = (DICT && DICT.get(w)) || {};
  S.words[w] = { p: d.p || (DICT ? pinyinOf(w) : ""), m: d.m || "", src: src || "", at: Date.now() };
  save(); toast("「" + w + "」 masuk ke daftar hafalanmu");
}
function inLearning(w) { return !!(S.cards[w] || S.words[w]); }

/* ---- bottom sheet ---- */
function openSheet(...kids) { const b = $("#sheet-body"); b.innerHTML = ""; b.append(...kids); $("#sheet").hidden = false; }
function closeSheet() { $("#sheet").hidden = true; $("#sheet-body").innerHTML = ""; stopSpeech(); }
document.addEventListener("click", e => { if (e.target.closest("[data-close]")) closeSheet(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(); });

/* stroke order (Hanzi Writer, data from CDN) */
function strokeBox(word, mode) {
  const box = h("div", { class: "strokes" });
  const chars = [...word].filter(isHan).slice(0, 6);
  if (!window.HanziWriter) { box.append(h("span", { class: "mut sm" }, "Urutan goresan perlu koneksi internet.")); return box; }
  const writers = [];
  chars.forEach(c => {
    const el = h("div"); box.append(el);
    try {
      const wr = HanziWriter.create(el, c, { width: 96, height: 96, padding: 6, showOutline: true, strokeColor: "#4f46e5", radicalColor: "#06b6d4", delayBetweenStrokes: 180, strokeAnimationSpeed: 1.1, showCharacter: mode !== "quiz",
        onLoadCharDataError: () => { el.textContent = c; el.style.cssText = "width:96px;height:96px;display:grid;place-items:center;font-size:2.4rem"; } });
      writers.push(wr);
    } catch (e) {}
  });
  box._play = async () => { for (const wr of writers) await new Promise(r => wr.animateCharacter({ onComplete: r })); };
  box._quiz = () => writers.forEach(wr => wr.quiz({ showHintAfterMisses: 2 }));
  return box;
}

/* word popup: hanzi, pinyin, meaning, example, stroke order, sound, add to learning */
async function wordPopup(w, ctx) {
  await dict();
  const d = DICT.get(w);
  const py = d ? d.p : pinyinOf(w);
  const body = h("div", { class: "pw" });
  const head = h("div", { class: "row" }, h("span", { class: "hz zh" }, w), audioBtn(w), audioBtn(w, "🐢", 0.55));
  body.append(head, h("div", { class: "py" }, tonedPinyin(py)));
  const tags = h("div", { class: "row", style: "margin:6px 0" });
  if (d && d.lv === 5) tags.append(h("span", { class: "chip pri" }, "HSK 5"));
  else if (d && d.lv >= 1 && d.lv <= 6) tags.append(h("span", { class: "chip" }, "HSK " + d.lv));
  if (d && d.kind === "cy") tags.append(h("span", { class: "chip pri" }, "成语 · peribahasa"));
  else if (SL.has(w) || (d && d.kind === "sl")) tags.append(h("span", { class: "chip pri" }, "bahasa gaul"));
  if (d && d.nm) tags.append(h("span", { class: "chip" }, "nama / istilah cerita"));
  else if (d && d.gl && !d.kind) tags.append(h("span", { class: "chip warn" }, "kosakata cerita"));
  if (S.cards[w]) tags.append(h("span", { class: "chip ok" }, "sedang dihafal"));
  body.append(tags);
  if (d) {
    body.append(h("div", { style: "font-size:1.05rem" }, d.m || "—"));
    if (d.lv !== 5 && !d.gl && !d.nm) body.append(h("div", { class: "mut xs" }, "Arti dari kamus terbuka, diterjemahkan otomatis. Cek bila ragu."));
  } else if (w.length > 1) {
    const parts = segment(w).filter(s => s.w).map(s => s.t + " = " + ((DICT.get(s.t) || {}).m || "?"));
    body.append(h("div", { class: "sm" }, "Gabungan: ", parts.join(" · ")));
  }
  const sl = SL.get(w);
  if (sl) body.append(h("div", { class: "ex" }, h("b", null, "Bahasa gaul: "), sl.m, h("div", { class: "sm" }, sl.note || ""), h("div", { class: "zh", style: "margin-top:4px" }, sl.ez), h("div", { class: "mut sm" }, sl.ei)));
  // example
  const exBox = h("div"); body.append(h("hr"), h("h3", null, "Contoh"), exBox);
  const own = VMAP.get(w);
  if (own && own.exz) exBox.append(exampleEl(own.exz, own.exi, w));
  if (d && d.exz && d.exz !== (own && own.exz) && d.exz.replace(/\s/g, "") !== (ctx || "").replace(/\s/g, "")) exBox.append(exampleEl(d.exz, d.exi, w));
  const more = await examplesFor(w, ctx);
  for (const [z, i] of more) if (!d || z !== d.exz) exBox.append(exampleEl(z, i, w));
  if (!exBox.children.length) exBox.append(h("div", { class: "mut sm" }, "Belum ada contoh lain di aplikasi."));
  const note = h("div", { class: "mut sm" });
  exBox.append(h("button", { class: "ghost sm", onclick: () => deliver(`[HSK5 · Contoh kata] Beri 2 contoh kalimat sederhana (level HSK 4–5) dengan kata 「${w}」 (${py}). Untuk tiap kalimat: 中文, pinyin, arti Indonesia. ${ctx ? "Konteks saat aku menemukannya: " + ctx : ""}`, note) }, "✨ Minta contoh lain ke AI"), note);
  // origin & similar words (AI, cached per word)
  const etBox = h("div"), etNote = h("div", { class: "mut sm" });
  const etBtn = h("button", { class: "icon", onclick: () => loadEtym(w, etBox, etNote, etBtn, ctx) }, S.etym && S.etym[w] ? "📜 Lihat asal-usul" : "📜 Asal-usul & kata mirip");
  body.append(h("hr"), h("div", { class: "row sp" }, h("h3", { style: "margin:0" }, "Asal-usul & kata mirip"), etBtn), etBox, etNote);
  // strokes
  const sb = strokeBox(w);
  body.append(h("hr"), h("div", { class: "row sp" }, h("h3", { style: "margin:0" }, "Urutan goresan"),
    h("div", { class: "row" }, h("button", { class: "icon", onclick: () => sb._play && sb._play() }, "▶ Animasi"), h("button", { class: "icon", onclick: () => sb._quiz && sb._quiz() }, "✍ Latihan tulis"))), sb);
  // add
  const addB = h("button", { class: "pri big", style: "margin-top:14px" }, inLearning(w) ? "✓ Sudah ada di daftar hafalan" : "+ Tambahkan ke hafalanku");
  if (inLearning(w)) addB.disabled = true;
  addB.onclick = () => { addWord(w, ctx || ""); addB.textContent = "✓ Sudah ada di daftar hafalan"; addB.disabled = true; $$('.reader .w[data-w="' + w + '"]').forEach(x => x.classList.add("mine")); };
  body.append(addB);
  openSheet(body);
  if (S.set.autoAudio) speak(w);
  setTimeout(() => sb._play && sb._play(), 400);
}
async function loadEtym(w, box, note, btn, ctx) {
  S.etym = S.etym || {};
  if (S.etym[w]) { box.innerHTML = ""; box.append(aiAnswerEl(S.etym[w])); btn.textContent = "📜 Lihat asal-usul"; return; }
  if (!aiCfg().key) { note.textContent = "Untuk asal-usul dan kata mirip, pasang AI dulu di Menu → AI langsung di aplikasi."; return; }
  note.textContent = "✨ AI sedang mencari…"; btn.disabled = true;
  const prompt = `Jelaskan kata Mandarin 「${w}」 untuk pelajar Indonesia level HSK 5, dalam bahasa Indonesia. Format:
**Asal-usul:** bagaimana bentuk hanzi/maknanya terbentuk (komponen, makna awal, perubahan makna). Jika tidak yakin, katakan tidak yakin.
**Ingat dengan:** satu trik mengingat yang singkat.
**Kata yang mirip:** 2–4 kata, tiap kata tulis hanzi, pinyin, arti, dan bedanya dengan 「${w}」 dalam satu kalimat.
Jangan panjang.`;
  try { const ans = await aiCall([{ role: "user", text: prompt }]); S.etym[w] = ans; save(); box.innerHTML = ""; box.append(aiAnswerEl(ans)); note.textContent = ""; btn.textContent = "📜 Lihat asal-usul"; }
  catch (e) { note.textContent = "AI gagal: " + (e.message || e); }
  btn.disabled = false;
}
function exampleEl(z, i, hl) {
  const r = reader(z, { keep: hl });
  if (hl) r.querySelectorAll(".w").forEach(x => { if (x.dataset.w === hl) x.classList.add("key"); }); r.style.fontSize = "1.08rem"; r.style.lineHeight = "1.8";
  return h("div", { class: "ex" }, h("div", { class: "row sp", style: "flex-wrap:nowrap;align-items:flex-start" }, r, audioBtn(z)), i ? h("div", { class: "mut sm" }, i) : null);
}

/* ---- in-app AI: the API key stays only in this browser (never in the synced data) ---- */
const AIK = "hsk5AI";
function aiCfg() { try { return JSON.parse(localStorage.getItem(AIK)) || {}; } catch (e) { return {}; } }
function setAiCfg(c) { localStorage.setItem(AIK, JSON.stringify(c)); }
const AI_SYS = "Kamu tutor bahasa Mandarin yang sabar untuk pelajar Indonesia level HSK 5. Jawab dalam bahasa Indonesia yang santai dan jelas. Tulis kalimat Mandarin dalam 汉字 dan beri pinyin bila membantu. Ringkas, tanpa basa-basi.";
async function aiCall(msgs) {
  const c = aiCfg(); if (!c.key) throw new Error("kunci AI belum diisi");
  if (c.prov === "claude") {
    const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "content-type": "application/json", "x-api-key": c.key, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
      body: JSON.stringify({ model: c.model || "claude-haiku-5-5", max_tokens: 1500, system: AI_SYS, messages: msgs.map(m => ({ role: m.role, content: m.text })) }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error((j.error && j.error.message) || "HTTP " + r.status);
    return (j.content || []).filter(b => b.type === "text").map(b => b.text).join("\n");
  }
  const model = c.model || "gemini-2.5-flash";
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, { method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": c.key },
    body: JSON.stringify({ systemInstruction: { parts: [{ text: AI_SYS }] }, contents: msgs.map(m => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.text }] })), generationConfig: { maxOutputTokens: 4096 } }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error((j.error && j.error.message) || "HTTP " + r.status);
  const cand = (j.candidates || [])[0];
  return cand && cand.content ? cand.content.parts.map(p => p.text || "").join("") : "(AI tidak memberi jawaban — coba tanya lagi)";
}
// choose the newest "flash" model this key can use
async function geminiPickModel(key) {
  const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200", { headers: { "x-goog-api-key": key } });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error((j.error && j.error.message) || "HTTP " + r.status);
  const ok = (j.models || []).filter(m => (m.supportedGenerationMethods || []).includes("generateContent")).map(m => m.name.replace(/^models\//, ""))
    .filter(n => /^gemini-[\d.]+-flash$/.test(n) || /^gemini-flash-latest$/.test(n));
  const ver = n => parseFloat((n.match(/gemini-([\d.]+)/) || [0, 0])[1]);
  ok.sort((a, b) => ver(b) - ver(a));
  return ok.find(n => n !== "gemini-flash-latest") || ok[0] || "gemini-2.5-flash";
}
function aiAnswerEl(text) {
  const box = h("div");
  for (const line of String(text).split("\n")) {
    const l = line.replace(/^#+\s*/, "").replace(/\*\*|__|`/g, "").replace(/^\s*[-*]\s+/, "• ");
    if (!l.trim()) { box.append(h("div", { style: "height:6px" })); continue; }
    const r = reader(l); r.classList.add("ai-line"); box.append(r);
  }
  return box;
}
async function aiChat(first, noteEl) {
  await dict();
  const hist = [{ role: "user", text: first }];
  noteEl.innerHTML = ""; noteEl.classList.add("ai-wrap");
  const thread = h("div");
  const inp = h("input", { placeholder: "Tanya lanjutan…" }), send = h("button", { class: "pri" }, "Kirim");
  const ask = async () => {
    const wait = h("div", { class: "mut sm" }, "✨ AI sedang menjawab…"); thread.append(wait); send.disabled = true;
    try { const ans = await aiCall(hist); hist.push({ role: "assistant", text: ans }); wait.replaceWith(h("div", { class: "ai-bubble" }, aiAnswerEl(ans))); }
    catch (e) { hist.pop(); wait.replaceWith(h("div", { class: "note warn sm" }, "AI gagal menjawab: " + (e.message || e) + ". Cek kunci AI di Menu → Pengaturan.")); }
    send.disabled = false;
  };
  send.onclick = async () => { const q = inp.value.trim(); if (!q) return; inp.value = ""; hist.push({ role: "user", text: q }); thread.append(h("div", { class: "me-bubble" }, q)); await ask(); };
  inp.addEventListener("keydown", e => { if (e.key === "Enter") send.click(); });
  noteEl.append(thread, h("div", { class: "row", style: "flex-wrap:nowrap;margin-top:8px" }, inp, send));
  await ask();
}

/* ---- AI bridge: in-app AI if a key is set; else OpenBot chat; else copy ---- */
function deliver(text, noteEl) {
  if (aiCfg().key && noteEl) { aiChat(text, noteEl); return; }
  if (window.openbotPage && openbotPage.sendMessage) { openbotPage.sendMessage(text); if (noteEl) noteEl.textContent = "Terkirim ke chat OpenBot."; return; }
  const manual = () => {
    if (!noteEl) return;
    noteEl.textContent = "Salin teks ini lalu tempel di chat OpenBot:";
    const ta = h("textarea", { rows: 5, readonly: true }); ta.value = text; noteEl.append(ta); ta.select();
  };
  const tip = " Tip: pasang AI di Menu → Pengaturan supaya jawabannya langsung muncul di sini.";
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(() => { if (noteEl) noteEl.textContent = "✓ Tersalin. Tempel di chat OpenBot." + tip; toast("Tersalin — tempel di chat OpenBot"); }, manual);
  else manual();
}

/* ---- sync between devices via a secret GitHub gist (token stays in this browser) ---- */
const SYK = "hsk5Sync", GFILE = "hsk5-progress.json";
function syncCfg() { try { return JSON.parse(localStorage.getItem(SYK)) || {}; } catch (e) { return {}; } }
function setSyncCfg(c) { localStorage.setItem(SYK, JSON.stringify(c)); }
let syncTimer = null, syncBusy = false, syncAgain = false, syncErr = "";
function setSyncBadge(t, title) { const b = $("#sync"); if (b) { b.textContent = t; b.title = title || ""; b.hidden = !syncCfg().gistId; } }
async function gh(path, opt = {}) {
  const r = await fetch("https://api.github.com" + path, Object.assign({}, opt, { cache: "no-store", headers: { Authorization: "Bearer " + syncCfg().token, Accept: "application/vnd.github+json", "Content-Type": "application/json" } }));
  if (!r.ok) { const t = await r.text().catch(() => ""); throw new Error(r.status === 401 ? "token GitHub tidak valid atau kedaluwarsa" : "GitHub " + r.status + " " + t.slice(0, 100)); }
  return r.json();
}
async function syncConnect(token) {
  setSyncCfg({ token });
  let id = null;
  for (let page = 1; page <= 10 && !id; page++) {
    const list = await gh("/gists?per_page=100&page=" + page);
    const g = list.find(x => x.files && x.files[GFILE]); if (g) id = g.id;
    if (list.length < 100) break;
  }
  if (!id) id = (await gh("/gists", { method: "POST", body: JSON.stringify({ description: "HSK5 app progress (sync)", public: false, files: { [GFILE]: { content: JSON.stringify(S) } } }) })).id;
  setSyncCfg({ token, gistId: id });
  await syncNow();
  if (syncErr) throw new Error(syncErr);
}
function syncDisconnect() { localStorage.removeItem(SYK); setSyncBadge(""); }
async function pullRemote() {
  const g = await gh("/gists/" + syncCfg().gistId); const f = g.files && g.files[GFILE]; if (!f) return null;
  let txt = f.content; if (f.truncated) txt = await (await fetch(f.raw_url, { cache: "no-store" })).text();
  try { return JSON.parse(txt); } catch (e) { return null; }
}
async function syncNow() {
  const c = syncCfg(); if (!c.token || !c.gistId) return;
  if (syncBusy) { syncAgain = true; return; }
  syncBusy = true; setSyncBadge("☁ ⟳", "Menyinkronkan…");
  try {
    const remote = await pullRemote();
    const before = JSON.stringify(S);
    if (remote) mergeInto(S, remote);
    const merged = JSON.stringify(S);
    localStorage.setItem(KEY, merged);
    if (!remote || JSON.stringify(remote) !== merged) await gh("/gists/" + c.gistId, { method: "PATCH", body: JSON.stringify({ files: { [GFILE]: { content: merged } } }) });
    c.last = Date.now(); setSyncCfg(c); syncErr = "";
    setSyncBadge("☁ ✓", "Tersinkron " + new Date().toLocaleTimeString());
    if (before !== merged && typeof onSynced === "function") onSynced();
  } catch (e) { syncErr = e.message || String(e); setSyncBadge("☁ ⚠", "Sinkron gagal: " + syncErr); }
  finally { syncBusy = false; if (syncAgain) { syncAgain = false; scheduleSync(1500); } }
}
function scheduleSync(ms = 4000) { if (!syncCfg().gistId) return; clearTimeout(syncTimer); syncTimer = setTimeout(syncNow, ms); }
document.addEventListener("visibilitychange", () => { if (syncCfg().gistId) { clearTimeout(syncTimer); syncNow(); } });
// merge remote progress into local state, in place (newest card review wins; counters take the max)
function mergeInto(L, R) {
  if (!R || !R.v) return;
  for (const [w, rc] of Object.entries(R.cards || {})) { const lc = L.cards[w]; if (!lc || (rc.at || 0) > (lc.at || 0) || (!lc.at && !rc.at && (rc.reps || 0) > (lc.reps || 0))) L.cards[w] = rc; }
  L.del = Object.assign({}, R.del || {}, L.del || {});
  for (const [w, x] of Object.entries(R.words || {})) if (!L.words[w] && !(L.del[w] >= x.at)) L.words[w] = x;
  for (const [w, t] of Object.entries(L.del)) if (L.words[w] && L.words[w].at <= t) delete L.words[w];
  for (const [d, rl] of Object.entries(R.log || {})) { const ll = L.log[d] || (L.log[d] = {}); for (const k of Object.keys(rl)) ll[k] = Math.max(ll[k] || 0, rl[k] || 0); }
  const rp = R.place || {}; L.place.pos = Math.max(L.place.pos || 0, rp.pos || 0); L.place.done = !!(L.place.done || rp.done);
  for (const sec of ["gram", "tone"]) for (const [k, r] of Object.entries(R[sec] || {})) { const l = L[sec][k]; if (!l || (r.n || 0) > (l.n || 0)) L[sec][k] = r; }
  for (const [k, r] of Object.entries(R.read || {})) { const l = L.read[k] || (L.read[k] = {}); l.best = Math.max(l.best || 0, r.best || 0); l.at = Math.max(l.at || 0, r.at || 0); }
  for (const [k, r] of Object.entries(R.story || {})) { const l = L.story[k] || (L.story[k] = {}); if (!l.done && r.done) l.done = r.done; if (r.retell && (r.rat || 0) > (l.rat || 0)) { l.retell = r.retell; l.rat = r.rat; } }
  L.delP = Object.assign({}, R.delP || {}, L.delP || {});
  const seen = new Set(L.phrases.map(p => p.at + "|" + p.zh));
  for (const p of R.phrases || []) if (!seen.has(p.at + "|" + p.zh)) L.phrases.push(p);
  L.phrases = L.phrases.filter(p => !L.delP[p.at]).sort((a, b) => b.at - a.at);
  const ws = new Set(L.writing.map(x => x.at)); for (const x of R.writing || []) if (!ws.has(x.at)) L.writing.push(x);
  L.writing = L.writing.sort((a, b) => b.at - a.at).slice(0, 20);
  L.best = L.best || {}; for (const [k, r] of Object.entries(R.best || {})) { const l = L.best[k]; L.best[k] = l == null ? r : k.endsWith("T") ? Math.min(l, r) : Math.max(l, r); }
  if ((R.setAt || 0) > (L.setAt || 0)) { L.set = Object.assign({}, L.set, R.set); L.setAt = R.setAt; _setSig = JSON.stringify(L.set); }
}

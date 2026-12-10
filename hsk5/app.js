"use strict";
/* ===== Pages ===== */
const V = () => $("#view");
const TOTAL = 1298;

/* ---------- pace & SRS ---------- */
function acc7() {
  let r = 0, ok = 0; const d = new Date();
  for (let i = 0; i < 7; i++) { const l = S.log[dateKey(d)]; if (l) { r += l.r; ok += l.ok; } d.setDate(d.getDate() - 1); }
  return r >= 20 ? ok / r : null;
}
function todayPlan() {
  const T = TODAY();
  const due = Object.entries(S.cards).filter(([, c]) => c.due <= T).sort((a, b) => a[1].due - b[1].due).map(x => x[0]);
  const L = logDay(), acc = acc7();
  let base = S.set.newPerDay, reason = "";
  if (due.length > 100) { base = 0; reason = "Ulangan menumpuk (lebih dari 100), jadi kata baru dijeda dulu hari ini supaya tidak kewalahan."; }
  else if (due.length > 50) { base = Math.ceil(base / 2); reason = "Ulangan cukup banyak, jadi kata baru hari ini dikurangi setengah."; }
  else if (acc != null && acc < 0.7) { base = Math.ceil(base / 2); reason = "Akurasi 7 hari terakhir " + Math.round(acc * 100) + "%, jadi kata baru dikurangi supaya hafalan lebih kuat."; }
  return { due: due.slice(0, 150), dueAll: due.length, newLeft: Math.max(0, base + (L.x || 0) - L.n), base, reason, acc };
}
function newQueue(n) {
  const out = [];
  for (const [w] of Object.entries(S.words).sort((a, b) => a[1].at - b[1].at)) { if (out.length >= n) return out; if (!S.cards[w]) out.push(w); }
  for (const v of VOC) { if (out.length >= n) break; if (!S.cards[v[0]] && !out.includes(v[0])) out.push(v[0]); }
  return out;
}
function entry(w) {
  const v = VMAP.get(w); if (v) return v;
  const u = S.words[w] || {}; const d = (DICT && DICT.get(w)) || {};
  return { w, p: u.p || d.p || "", m: u.m || d.m || "", en: d.en || "", t: "" };
}
function grade(w, g) {
  const T = TODAY(), L = logDay();
  const c = S.cards[w] || (S.cards[w] = { iv: 0, ef: 2.5, reps: 0, lapses: 0, due: T });
  if (g === 0) { if (c.reps) c.lapses++; c.iv = 0; c.ef = Math.max(1.3, c.ef - 0.2); c.due = T; }
  else {
    if (g === 1) { c.iv = c.iv ? Math.max(1, Math.round(c.iv * 1.2)) : 1; c.ef = Math.max(1.3, c.ef - 0.15); }
    else if (g === 2) c.iv = c.iv ? Math.max(c.iv + 1, Math.round(c.iv * c.ef)) : 1;
    else { c.iv = c.iv ? Math.round(c.iv * c.ef * 1.3) + 1 : 4; c.ef = Math.min(3.2, c.ef + 0.15); }
    c.due = T + c.iv; c.reps++;
  }
  c.at = Date.now();
  L.r++; if (g >= 1) L.ok++; L.act = 1; save();
}
function counts() {
  let learned = 0, mastered = 0, hsk = 0;
  for (const [w, c] of Object.entries(S.cards)) { if (c.reps > 0) { learned++; if (VMAP.has(w)) hsk++; } if (c.iv >= 21) mastered++; }
  return { learned, mastered, hsk, mine: Object.keys(S.words).length };
}

/* ---------- shared widgets ---------- */
function bars(days = 14) {
  const d = new Date(); d.setDate(d.getDate() - days + 1);
  const vals = [], labels = [];
  for (let i = 0; i < days; i++) { const l = S.log[dateKey(d)] || {}; vals.push((l.r || 0) + (l.n || 0)); labels.push(d.getDate()); d.setDate(d.getDate() + 1); }
  const max = Math.max(10, ...vals);
  return h("div", null,
    h("div", { class: "bars" }, vals.map(v => h("div", { class: v ? "" : "zero", style: `height:${Math.max(2, v / max * 100)}%`, title: v + " kartu" }))),
    h("div", { class: "bars-l" }, labels.map(x => h("span", null, x))));
}
function ring(pct) {
  const r = 40, c = 2 * Math.PI * r;
  return h("div", { html: `<svg class="ring" viewBox="0 0 96 96"><circle cx="48" cy="48" r="${r}" fill="none" stroke="var(--sub)" stroke-width="9"/><circle cx="48" cy="48" r="${r}" fill="none" stroke="url(#g)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct)}" transform="rotate(-90 48 48)"/><defs><linearGradient id="g"><stop offset="0" stop-color="#4f46e5"/><stop offset="1" stop-color="#06b6d4"/></linearGradient></defs><text x="48" y="53" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor">${Math.round(pct * 100)}%</text></svg>` });
}
function mcq(q, onDone) {
  // q: {s, o:[...], a: index of correct in o, x}
  const box = h("div", { class: "card" });
  const qs = h("div", { class: "zh", style: "font-size:1.1rem" }, q.s);
  const order = shuffle(q.o.map((_, i) => i));
  const opts = h("div", { class: "opts" });
  const exp = h("div", { class: "exp hide" }, "💡 ", q.x || "");
  let done = false;
  order.forEach((oi, k) => opts.append(h("button", { class: "opt", onclick: e => {
    if (done) return; done = true;
    const ok = oi === q.a;
    e.currentTarget.classList.add(ok ? "ok" : "bad");
    [...opts.children].forEach((b, kk) => { if (order[kk] === q.a) b.classList.add("ok"); b.disabled = !b.classList.contains("ok") && !b.classList.contains("bad"); });
    exp.classList.remove("hide"); onDone && onDone(ok);
  } }, h("b", null, "ABCD"[k] + "."), h("span", { class: "zh" }, q.o[oi]))));
  box.append(qs, opts, exp);
  return box;
}
function back(href, label) { return h("a", { href, class: "sm", style: "text-decoration:none;font-weight:600" }, "← " + (label || "Kembali")); }
function aiBox(title, makePrompt, placeholder, btnLabel, saved, onSave) {
  const ta = h("textarea", { placeholder, rows: 5 }); if (saved) ta.value = saved;
  if (onSave) ta.addEventListener("input", () => onSave(ta.value));
  const note = h("div", { class: "mut sm", style: "margin-top:6px" });
  return h("div", { class: "card" }, h("h2", null, title), ta,
    h("button", { class: "pri big", style: "margin-top:10px", onclick: () => { if (!ta.value.trim()) { toast("Tulis dulu ya"); return; } deliver(makePrompt(ta.value.trim()), note); } }, btnLabel || "✨ Kirim ke AI"), note);
}

/* ---------- HOME ---------- */
async function pageHome() {
  await vocab();
  const p = todayPlan(), c = counts(), L = logDay();
  const total = p.dueAll + p.newLeft;
  const v = V(); v.innerHTML = "";
  const hero = h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" },
    h("div", { class: "eyebrow" }, "今天 · Hari ini"),
    h("h1", null, total ? `${p.dueAll} ulangan · ${p.newLeft} kata baru` : "Target hari ini selesai 🎉"),
    h("div", { class: "mut sm" }, `Target: ${S.set.newPerDay} kata baru/hari · sudah dikerjakan hari ini: ${L.r} ulangan, ${L.n} kata baru`),
    (() => { const lv = levelOf(totalXP()); return h("a", { href: "#/game", class: "row", style: "align-items:center;gap:8px;margin-top:8px;text-decoration:none;color:inherit" }, h("span", { class: "chip pri" }, "⭐ Level " + lv.lv), h("div", { class: "track grow" }, h("div", { class: "fill", style: `width:${Math.round(lv.cur / lv.need * 100)}%` })), h("span", { class: "xs mut" }, "+" + (L.xp || 0) + " XP hari ini")); })(),
    p.reason ? h("div", { class: "note warn sm", style: "margin-top:10px" }, "⚖️ ", p.reason) : null,
    h("div", { class: "row", style: "margin-top:12px" },
      h("a", { class: "btn pri", href: "#/review" }, total ? "▶ Mulai belajar" : "▶ Ulangi / tambah kata"),
      h("a", { class: "btn", href: "#/game" }, "🎮 Arena"),
      h("a", { class: "btn", href: "#/stories" }, "📖 Baca cerita"))));
  v.append(hero);
  if (!S.place.done && Object.keys(S.cards).length < 40) v.append(h("div", { class: "card note" }, h("b", null, "Tes penempatan"), h("div", { class: "sm" }, "Kamu sudah tahu sebagian kosakata HSK 5. Tandai kata yang sudah kamu kenal, supaya kata itu langsung masuk ke ulangan, bukan dipelajari ulang sebagai kata baru."), h("a", { class: "btn pri", style: "margin-top:8px", href: "#/place" }, "Mulai tes penempatan")));
  v.append(h("div", { class: "card" }, h("div", { class: "row", style: "flex-wrap:nowrap" }, ring(c.hsk / TOTAL),
    h("div", { class: "grow" }, h("h2", null, "Progres HSK 5"), h("div", { class: "sm mut" }, `${c.hsk} dari ${TOTAL} kata HSK 5 sudah masuk hafalan`),
      h("div", { class: "stats", style: "margin-top:8px" }, h("div", { class: "stat" }, h("b", null, c.learned), h("span", null, "kata dihafal")), h("div", { class: "stat" }, h("b", null, c.mastered), h("span", null, "kuat (≥21 hari)")), h("div", { class: "stat" }, h("b", null, c.mine), h("span", null, "kata tambahanmu"))))),
    h("h3", { style: "margin-top:14px" }, "Aktivitas 14 hari"), bars(14),
    h("div", { class: "mut xs", style: "margin-top:6px" }, p.acc != null ? `Akurasi 7 hari: ${Math.round(p.acc * 100)}%` : "Akurasi muncul setelah ±20 ulangan.")));
  v.append(h("h2", { style: "margin:18px 2px 8px" }, "Modul"), modules());
}
function modules() {
  const M = [["#/game", "🎮", "Arena", "Game kilat, cocokkan, level"], ["#/vocab", "词", "Kosakata", "Kartu hafalan & cari kata"], ["#/chengyu", "成", "Chengyu", "Peribahasa empat karakter"], ["#/slang", "潮", "Kata gaul", "Bahasa anak muda Tiongkok"], ["#/paste", "贴", "Tempel teks", "Baca teks sendiri, ketuk kata"], ["#/grammar", "法", "Tata bahasa", "37 pola HSK 5"], ["#/read", "读", "Baca & dengar", "Teks + soal pemahaman"], ["#/write", "写", "Menulis", "Susun kalimat & paragraf"], ["#/stories", "书", "Cerita", "Mitos, legenda, 四大名著"], ["#/translate", "译", "Terjemah santai", "Cara bilang sehari-hari"], ["#/tones", "声", "Nada", "Dengar, rekam, grafik nada"], ["#/menu", "⚙", "Pengaturan", "Target, data, cadangan"]];
  return h("div", { class: "grid" }, M.map(([href, ic, t, d]) => h("a", { class: "tile", href }, h("span", { class: "ic" }, ic), h("b", null, t), h("span", null, d))));
}

/* ---------- REVIEW SESSION ---------- */
async function pageReview() {
  await vocab(); await dict();
  const p = todayPlan();
  let news = newQueue(p.newLeft);
  const q = [];
  const rev = p.due.map(w => ({ w }));
  // spread new words between reviews: learn -> test later
  let ni = 0;
  for (let i = 0; i < rev.length || ni < news.length; i++) {
    if (i < rev.length) q.push(rev[i]);
    if ((i % 3 === 2 || i >= rev.length) && ni < news.length) q.push({ w: news[ni++], learn: true });
  }
  const v = V(); v.innerHTML = "";
  if (!q.length) {
    v.append(back("#/home", "Beranda"), h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" }, h("h1", null, "Semua beres untuk hari ini 🎉"), h("div", { class: "mut" }, "Tidak ada ulangan yang jatuh tempo. Mau tambah kata baru?"),
      h("div", { class: "row", style: "margin-top:10px" }, h("button", { class: "pri", onclick: () => { logDay().x = (logDay().x || 0) + 5; save(); pageReview(); } }, "+ 5 kata baru"), h("a", { class: "btn", href: "#/home" }, "Beranda")))));
    return;
  }
  let done = 0, ok = 0, combo = 0, bestCombo = 0, xp = 0; const total0 = q.length;
  const bar = h("div", { class: "fill", style: "width:0" }), info = h("span", { class: "sm mut" }), H = hud();
  const stage = h("div");
  v.append(h("div", { class: "row sp" }, back("#/home", "Beranda"), H, info), h("div", { class: "track", style: "margin:8px 0" }, bar), stage);
  H.set(0, 0);
  const upd = () => { const tot = done + q.length; bar.style.width = (tot ? done / tot * 100 : 100) + "%"; info.textContent = `${done} selesai · ${q.length} tersisa`; };
  const next = () => {
    upd();
    if (!q.length) { finish(); return; }
    const it = q.shift(); show(it);
  };
  const show = it => {
    const e = entry(it.w); stage.innerHTML = "";
    const card = h("div", { class: "card fc" });
    const hz = h("div", { class: "hz" }, it.w);
    const tag = it.learn ? h("div", null, h("span", { class: "chip warn" }, "Kata baru")) : (it.again ? h("div", null, h("span", { class: "chip" }, "Ulang lagi")) : null);
    const backSide = h("div", { class: it.learn ? "" : "hide" },
      h("div", { class: "py" }, tonedPinyin(e.p)), h("div", { class: "mn" }, e.m), !e.m && e.en ? h("div", { class: "en" }, e.en) : null,
      h("div", { class: "row", style: "justify-content:center;margin-top:8px" }, audioBtn(it.w), h("button", { class: "icon", onclick: () => wordPopup(it.w) }, "✍ Goresan & detail")),
      e.exz ? h("div", { class: "cardex" }, exampleEl(e.exz, e.exi, it.w)) : null);
    card.append(tag, hz, backSide);
    stage.append(card);
    if (S.set.autoAudio) speak(it.w);
    if (it.learn) {
      // first exposure: create card, then test it a few cards later
      if (!S.cards[it.w]) { S.cards[it.w] = { iv: 0, ef: 2.5, reps: 0, lapses: 0, due: TODAY(), at: Date.now() }; logDay().n++; markActive(); }
      stage.append(h("button", { class: "pri big", onclick: () => { q.splice(Math.min(3, q.length), 0, { w: it.w, again: true }); next(); } }, "Oke, sudah kubaca →"),
        h("div", { class: "mut xs", style: "text-align:center;margin-top:6px" }, "Kata ini akan ditanyakan lagi sebentar lagi."));
      return;
    }
    const mode = pickMode(it);
    if (mode !== "flip") {
      stage.innerHTML = "";
      const qc = quizCard(it.w, mode, (good, ms, qcard) => {
        const c = S.cards[it.w];
        const g = !good ? 0 : (ms < 4000 && c && c.iv >= 7 ? 3 : 2);
        grade(it.w, g); done++;
        if (good) { ok++; combo++; bestCombo = Math.max(bestCombo, combo); const gx = 10 + 2 * Math.min(combo, 10); xp += gx; addXP(gx); save(); }
        else { combo = 0; q.splice(Math.min(3, q.length), 0, { w: it.w, again: true }); }
        H.set(combo, xp);
        if (good) { setTimeout(next, 650); return; }
        qc.append(qc._info(), h("button", { class: "pri big", style: "margin-top:8px", onclick: next }, "Lanjut →"));
      });
      stage.append(qc);
      return;
    }
    const reveal = h("button", { class: "pri big" }, "Lihat jawaban");
    const grades = h("div", { class: "grades hide" },
      [["Lupa", "ulang", 0, "g0"], ["Sulit", "", 1, ""], ["Ingat", "", 2, ""], ["Mudah", "", 3, "g3"]].map(([t, s, g, cls]) => {
        const c = S.cards[it.w] || { iv: 0, ef: 2.5 };
        const iv = g === 0 ? 0 : g === 1 ? (c.iv ? Math.max(1, Math.round(c.iv * 1.2)) : 1) : g === 2 ? (c.iv ? Math.max(c.iv + 1, Math.round(c.iv * c.ef)) : 1) : (c.iv ? Math.round(c.iv * c.ef * 1.3) + 1 : 4);
        return h("button", { class: cls, onclick: () => {
          grade(it.w, g); done++; if (g >= 1) { ok++; combo++; bestCombo = Math.max(bestCombo, combo); const gx = 8 + Math.min(combo, 10); xp += gx; addXP(gx); save(); } else combo = 0; H.set(combo, xp);
          if (g === 0) q.splice(Math.min(3, q.length), 0, { w: it.w, again: true });
          next();
        } }, t, h("small", null, g === 0 ? "lagi nanti" : iv + " hari"));
      }));
    const doReveal = () => { backSide.classList.remove("hide"); reveal.classList.add("hide"); grades.classList.remove("hide"); };
    reveal.onclick = doReveal; card.onclick = e => { if (!e.target.closest("button, .ex")) doReveal(); };
    stage.append(reveal, grades);
  };
  const finish = () => {
    stage.innerHTML = ""; upd(); markActive(); if (done >= 5 && ok / done >= .8) burst();
    const pl = todayPlan(), lv = levelOf(totalXP());
    stage.append(h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" },
      h("h1", null, "Sesi selesai 👏"), h("div", null, `${done} kartu dinilai · ${done ? Math.round(ok / done * 100) : 0}% ingat · combo terbaik ${bestCombo}`),
      h("div", { class: "row", style: "align-items:center;gap:10px;margin-top:8px" }, h("span", { class: "chip pri" }, "+" + xp + " XP · Level " + lv.lv), h("div", { class: "track grow" }, h("div", { class: "fill", style: `width:${Math.round(lv.cur / lv.need * 100)}%` }))),
      h("div", { class: "mut sm" }, pl.dueAll ? `Masih ada ${pl.dueAll} ulangan.` : "Tidak ada ulangan tersisa hari ini."),
      h("div", { class: "row", style: "margin-top:10px" },
        h("button", { class: "pri", onclick: () => { logDay().x = (logDay().x || 0) + 5; save(); pageReview(); } }, "+ 5 kata baru lagi"),
        h("a", { class: "btn", href: "#/game" }, "🎮 Arena"), h("a", { class: "btn", href: "#/home" }, "Beranda")))));
  };
  next();
}

/* ---------- PLACEMENT ---------- */
async function pagePlace() {
  await vocab();
  const v = V(); v.innerHTML = "";
  const block = [];
  let i = S.place.pos;
  while (i < VOC.length && block.length < 24) { if (!S.cards[VOC[i][0]]) block.push(VOC[i]); i++; }
  const known = new Set();
  const markedTotal = Object.values(S.cards).filter(c => c.known).length;
  v.append(back("#/home", "Beranda"), h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" },
    h("div", { class: "eyebrow" }, "Tes penempatan"), h("h1", null, "Ketuk kata yang sudah kamu kenal"),
    h("div", { class: "sm mut" }, `Urut dari kata paling sering dipakai. Posisi: ${S.place.pos}/${VOC.length} · sudah ditandai: ${markedTotal}. Kata yang ditandai masuk ke ulangan (dicek lagi dalam 1–14 hari); yang tidak ditandai tetap jadi kata baru. Boleh berhenti kapan saja.`))));
  if (!block.length) { S.place.done = true; save(); v.append(h("div", { class: "card" }, "Semua kata sudah dilewati. ", h("a", { href: "#/home" }, "Ke beranda"))); return; }
  const grid = h("div", { class: "pick" }, block.map(x => h("button", { onclick: e => { const b = e.currentTarget; b.classList.toggle("on"); b.classList.contains("on") ? known.add(x[0]) : known.delete(x[0]); cnt.textContent = known.size + " dipilih"; } }, x[0], h("small", null, x[1]))));
  const cnt = h("span", { class: "chip ok" }, "0 dipilih");
  const commit = () => {
    const T = TODAY();
    for (const w of known) S.cards[w] = { iv: 4 + Math.floor(Math.random() * 9), ef: 2.5, reps: 1, lapses: 0, due: T + 1 + Math.floor(Math.random() * 14), known: 1, at: Date.now() };
    S.place.pos = i; logDay().act = 1; save();
  };
  v.append(h("div", { class: "card" }, h("div", { class: "row sp", style: "margin-bottom:10px" }, h("b", null, "Kenal?"), cnt), grid,
    h("div", { class: "row", style: "margin-top:12px" },
      h("button", { class: "pri", onclick: () => { commit(); pagePlace(); window.scrollTo(0, 0); } }, "Simpan & 24 berikutnya →"),
      h("button", { onclick: () => { commit(); S.place.done = true; save(); location.hash = "#/home"; } }, "Selesai tes"))));
}

/* ---------- VOCAB HUB ---------- */
const plain = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ü/g, "v").toLowerCase().replace(/\s+/g, "");
async function pageVocab() {
  await vocab(); await dict();
  const p = todayPlan(), c = counts();
  const v = V(); v.innerHTML = "";
  const sel = h("select", { onchange: e => { S.set.newPerDay = +e.target.value; save(); pageVocab(); } }, [5, 10, 15, 20, 30].map(n => h("option", { value: n, selected: n === S.set.newPerDay }, n + " kata baru / hari")));
  v.append(h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" },
    h("div", { class: "eyebrow" }, "词汇 · Kosakata"), h("h1", null, `${p.dueAll} ulangan · ${p.newLeft} kata baru`),
    h("div", { class: "stats", style: "margin:10px 0" }, h("div", { class: "stat" }, h("b", null, c.hsk), h("span", null, "HSK 5 dihafal")), h("div", { class: "stat" }, h("b", null, TOTAL - c.hsk), h("span", null, "HSK 5 tersisa")), h("div", { class: "stat" }, h("b", null, c.mine), h("span", null, "kata tambahan"))),
    h("div", { class: "row" }, h("a", { class: "btn pri", href: "#/review" }, "▶ Mulai sesi"), h("a", { class: "btn", href: "#/place" }, "Tes penempatan")),
    h("label", null, "Target harian (pace otomatis menyesuaikan jika ulangan menumpuk)"), sel)));
  // search
  const inp = h("input", { placeholder: "Ketik hanzi, pinyin (mis. gao), atau arti Indonesia…" });
  const res = h("div", { class: "list" });
  inp.addEventListener("input", () => {
    const qv = inp.value.trim(); res.innerHTML = ""; if (!qv) return;
    const pq = plain(qv), ql = qv.toLowerCase(), out = [];
    for (const [w, d] of DICT) {
      if (w.includes(qv) || (pq && plain(d.p || "").startsWith(pq)) || (ql.length >= 3 && (d.m || "").toLowerCase().includes(ql))) out.push([w, d]);
    }
    const rank = ([w, d]) => (w === qv ? 0 : d.lv === 5 ? 1 : 2);
    out.sort((a, b) => rank(a) - rank(b) || a[0].length - b[0].length);
    for (const [w, d] of out.slice(0, 30)) res.append(h("a", { href: "javascript:void 0", onclick: () => wordPopup(w) }, h("span", { class: "badge zh" }, w.slice(0, 2)), h("span", { class: "grow" }, h("b", { class: "zh" }, w), " ", h("span", { class: "mut sm" }, d.p), h("div", { class: "sm" }, d.m)), S.cards[w] ? h("span", { class: "chip ok" }, "hafalan") : d.lv === 5 ? h("span", { class: "chip pri" }, "HSK5") : d.kind === "cy" ? h("span", { class: "chip pri" }, "成语") : null));
  });
  v.append(h("div", { class: "card" }, h("h2", null, "Cari kata (semua kamus Mandarin)"), inp, res));
  // my words
  const mine = Object.entries(S.words).sort((a, b) => b[1].at - a[1].at);
  const ml = h("div", { class: "list" });
  for (const [w, x] of mine.slice(0, 60)) {
    const cd = S.cards[w];
    ml.append(h("div", { class: "li" }, h("span", { class: "grow", style: "cursor:pointer", onclick: () => wordPopup(w, x.src) }, h("b", { class: "zh", style: "font-size:1.1rem" }, w), " ", h("span", { class: "mut sm" }, x.p), h("div", { class: "sm" }, x.m)),
      h("span", { class: "chip " + (cd && cd.reps ? "ok" : "") }, cd ? (cd.reps ? "interval " + cd.iv + " hr" : "dipelajari") : "antre"),
      h("button", { class: "icon ghost", title: "Hapus", onclick: () => { if (!confirm("Hapus 「" + w + "」 dari daftar tambahan?")) return; delete S.words[w]; S.del[w] = Date.now(); if (S.cards[w] && !VMAP.has(w)) delete S.cards[w]; save(); pageVocab(); } }, "🗑")));
  }
  v.append(h("div", { class: "card" }, h("h2", null, "Kata tambahanku"), h("div", { class: "mut sm" }, "Kata yang kamu tambahkan dari cerita, bacaan, atau pencarian. Kata ini didahulukan sebagai kata baru di sesi berikutnya."), mine.length ? ml : h("div", { class: "mut sm", style: "margin-top:8px" }, "Belum ada. Ketuk atau sorot kata di cerita, lalu tekan “+ Tambahkan ke hafalanku”.")));
}

/* ---------- GRAMMAR ---------- */
async function pageGrammar(arg) {
  await dict(); const G = await load("grammar");
  const v = V(); v.innerHTML = "";
  if (arg === "mix") return grammarMix(G);
  if (arg != null && G[+arg]) {
    const g = G[+arg], st = S.gram[g.p] || { ok: 0, n: 0 };
    v.append(back("#/grammar", "Tata bahasa"), h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" },
      h("div", { class: "eyebrow" }, "语法 · Pola " + (+arg + 1) + "/" + G.length), h("h1", { class: "zh" }, g.p), h("div", { class: "mut" }, g.t))),
      h("div", { class: "card" }, h("h2", null, "Penjelasan"), h("div", null, g.e), h("h3", { style: "margin-top:12px" }, "Contoh"), g.ex.map(([z, i]) => exampleEl(z.replace(/ /g, ""), i))),
      h("h2", { style: "margin:16px 2px 0" }, "Latihan"),
      mcq(g.q, ok => { st.n++; if (ok) st.ok++; S.gram[g.p] = st; markActive(); }),
      h("div", { class: "row sp" }, +arg > 0 ? h("a", { class: "btn", href: "#/grammar/" + (+arg - 1) }, "← Sebelumnya") : h("span"), +arg < G.length - 1 ? h("a", { class: "btn pri", href: "#/grammar/" + (+arg + 1) }, "Berikutnya →") : h("a", { class: "btn pri", href: "#/grammar/mix" }, "Latihan campuran →")));
    return;
  }
  v.append(h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" }, h("div", { class: "eyebrow" }, "语法 · Tata bahasa"), h("h1", null, "Pola penting HSK 5"),
    h("div", { class: "mut sm" }, "Setiap pola punya penjelasan, contoh dengan suara, dan satu latihan. Ketuk kata mana pun untuk melihat artinya."),
    h("a", { class: "btn pri", style: "margin-top:10px", href: "#/grammar/mix" }, "🎯 Latihan campuran (10 soal)"))));
  v.append(h("div", { class: "list" }, G.map((g, i) => { const st = S.gram[g.p]; return h("a", { href: "#/grammar/" + i }, h("span", { class: "badge" + (st && st.ok ? " done" : "") }, i + 1), h("span", { class: "grow" }, h("b", { class: "zh" }, g.p), h("div", { class: "sm mut" }, g.t)), st ? h("span", { class: "chip " + (st.ok / st.n >= .7 ? "ok" : "warn") }, st.ok + "/" + st.n) : null); })));
}
function grammarMix(G) {
  const v = V(); const items = pickN(G, 10); let i = 0, score = 0;
  const box = h("div");
  v.append(back("#/grammar", "Tata bahasa"), h("h1", null, "Latihan campuran"), box);
  const step = () => {
    box.innerHTML = "";
    if (i >= items.length) { markActive(); box.append(h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" }, h("h1", null, `Skor: ${score}/${items.length}`), h("div", { class: "row" }, h("button", { class: "pri", onclick: () => { v.innerHTML = ""; grammarMix(G); } }, "Ulangi"), h("a", { class: "btn", href: "#/grammar" }, "Daftar pola"))))); return; }
    const g = items[i];
    box.append(h("div", { class: "mut sm" }, `Soal ${i + 1}/${items.length} · pola: ${g.p}`), mcq(g.q, ok => { const st = S.gram[g.p] || { ok: 0, n: 0 }; st.n++; if (ok) { st.ok++; score++; } S.gram[g.p] = st; save(); nx.classList.remove("hide"); }));
    const nx = h("button", { class: "pri big hide", onclick: () => { i++; step(); } }, "Lanjut →"); box.append(nx);
  };
  step();
}

/* ---------- READING & LISTENING ---------- */
async function allReading() { const r = await load("reading"); const ex = await loadExtra(); return r.concat(ex.reading || []); }
async function pageRead(arg) {
  await dict(); const R = await allReading();
  const v = V(); v.innerHTML = "";
  if (arg != null && R[+arg.split(":")[0]]) {
    const [idx, mode] = arg.split(":"); const r = R[+idx]; const listen = mode === "dengar";
    const st = S.read[r.t] || {};
    v.append(back("#/read", "Baca & dengar"), h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" },
      h("div", { class: "eyebrow" }, listen ? "听力 · Mendengar" : "阅读 · Membaca"), h("h1", { class: "zh" }, r.t),
      h("div", { class: "row" }, h("a", { class: "btn " + (listen ? "" : "pri"), href: "#/read/" + idx }, "📖 Mode baca"), h("a", { class: "btn " + (listen ? "pri" : ""), href: "#/read/" + idx + ":dengar" }, "🎧 Mode dengar")))));
    const rd = reader(r.text);
    const playB = h("button", { class: "pri", onclick: () => readAloud(rd, S.set.rate, playB) }, "▶ Putar");
    const slowB = h("button", { onclick: () => readAloud(rd, 0.65, slowB) }, "🐢 Pelan");
    if (listen) {
      const hidden = h("details", null, h("summary", null, "Lihat teks (sesudah menjawab)"), rd, r.tr ? h("div", { class: "tr" }, r.tr) : null);
      v.append(h("div", { class: "card" }, h("div", { class: "mut sm" }, "Dengarkan dulu tanpa melihat teks, lalu jawab soal. Boleh diputar berulang."), h("div", { class: "row", style: "margin-top:8px" }, playB, slowB), hidden));
    } else {
      v.append(h("div", { class: "card" }, h("div", { class: "row sp" }, h("div", { class: "legend" }, h("span", null, h("i"), "HSK 5"), h("span", null, h("i", { class: "mine" }), "sudah ditambahkan")), h("div", { class: "row" }, playB, slowB)),
        h("div", { style: "margin-top:8px" }, rd), r.tr ? h("details", null, h("summary", null, "Terjemahan"), h("div", { class: "tr" }, r.tr)) : null,
        h("div", { class: "mut xs", style: "margin-top:8px" }, "Ketuk kata, atau sorot beberapa huruf, untuk melihat arti, contoh, goresan, dan suara.")));
    }
    let answered = 0, score = 0; const res = h("div");
    r.q.forEach((q, k) => v.append(h("div", { class: "mut sm", style: "margin:10px 2px -6px" }, "Soal " + (k + 1)), mcq(q, ok => { answered++; if (ok) score++; if (answered === r.q.length) {
      const pct = Math.round(score / r.q.length * 100); st.best = Math.max(st.best || 0, pct); st.at = Date.now(); S.read[r.t] = st; markActive();
      res.append(h("div", { class: "card note" }, h("b", null, `Skor: ${score}/${r.q.length}`), " · terbaik " + st.best + "%"));
    } })));
    v.append(res);
    return;
  }
  v.append(h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" }, h("div", { class: "eyebrow" }, "阅读 · 听力"), h("h1", null, "Baca & dengar"), h("div", { class: "mut sm" }, "Teks pendek gaya HSK 5 dengan suara. Mode dengar menyembunyikan teks agar kamu melatih telinga."))));
  v.append(h("div", { class: "list" }, R.map((r, i) => { const st = S.read[r.t]; return h("a", { href: "#/read/" + i }, h("span", { class: "badge" + (st ? " done" : "") }, i + 1), h("span", { class: "grow" }, h("b", { class: "zh" }, r.t), h("div", { class: "sm mut" }, r.text.length + " karakter · " + r.q.length + " soal")), st ? h("span", { class: "chip ok" }, st.best + "%") : null); })));
}

/* ---------- WRITING ---------- */
async function pageWrite(arg) {
  await vocab(); await dict(); const G = await load("grammar");
  const v = V(); v.innerHTML = "";
  v.append(h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" }, h("div", { class: "eyebrow" }, "书写 · Menulis"), h("h1", null, "Latihan menulis"), h("div", { class: "mut sm" }, "Seperti bagian 书写 HSK 5: susun kalimat, tulis paragraf ±80 karakter, dan latihan menulis huruf."))));
  // 1. reorder
  const sents = G.flatMap(g => g.ex).filter(([z]) => z.split(" ").length >= 4 && z.split(" ").length <= 7);
  const box1 = h("div", { class: "card" });
  const newSent = () => {
    box1.innerHTML = "";
    const [z, tr] = sents[Math.floor(Math.random() * sents.length)];
    const parts = z.replace(/[。！？]$/, "").split(" "); const end = (z.match(/[。！？]$/) || [""])[0];
    let pool = shuffle(parts.map((t, i) => ({ t, i }))); if (pool.every((p, k) => p.i === k)) pool = pool.reverse();
    const ans = [];
    const aBox = h("div", { class: "chunks" }), pBox = h("div", { class: "chunks", style: "border-style:solid" }), out = h("div");
    const draw = () => {
      aBox.innerHTML = ""; pBox.innerHTML = "";
      ans.forEach((p, k) => aBox.append(h("button", { class: "pri", onclick: () => { ans.splice(k, 1); pool.push(p); draw(); } }, p.t)));
      pool.forEach((p, k) => pBox.append(h("button", { onclick: () => { pool.splice(k, 1); ans.push(p); draw(); } }, p.t)));
    };
    draw();
    box1.append(h("h2", null, "① 排列顺序 · Susun kalimat"), h("div", { class: "mut sm" }, "Ketuk potongan sesuai urutan yang benar."), h("label", null, "Jawabanmu"), aBox, h("label", null, "Potongan"), pBox,
      h("div", { class: "row", style: "margin-top:10px" }, h("button", { class: "pri", onclick: () => {
        if (pool.length) { toast("Pakai semua potongan dulu"); return; }
        const mine = ans.map(p => p.t).join(""), right = parts.join("");
        out.innerHTML = ""; const ok = mine === right; markActive();
        out.append(h("div", { class: "exp" }, ok ? "✅ Benar! " : "❌ Belum tepat. ", h("div", { class: "zh", style: "font-size:1.1rem" }, right + end, " ", audioBtn(right + end)), h("div", { class: "mut sm" }, tr)));
      } }, "Cek"), h("button", { onclick: newSent }, "Kalimat lain")), out);
  };
  newSent();
  v.append(box1);
  // 2. paragraph with 5 words
  const learned = Object.entries(S.cards).filter(([w, c]) => c.reps > 0 && VMAP.has(w)).map(x => x[0]);
  const pickWords = () => pickN(learned.length >= 8 ? learned : VOC.slice(0, 200).map(x => x[0]), 5);
  let words = pickWords();
  const box2 = h("div", { class: "card" });
  const draw2 = () => {
    box2.innerHTML = "";
    const ta = h("textarea", { rows: 5, placeholder: "请用这五个词写一段80字左右的短文。" }), cnt = h("div", { class: "row sp sm mut" }), note = h("div", { class: "mut sm" });
    const chips = h("div", { class: "row" }, words.map(w => h("button", { class: "chip", "data-w": w, onclick: () => wordPopup(w) }, w)));
    const upd = () => { const n = [...ta.value].filter(isHan).length; cnt.innerHTML = ""; const used = words.filter(w => ta.value.includes(w)); cnt.append(h("span", null, `${n} karakter (target ±80)`), h("span", null, `${used.length}/5 kata dipakai`)); $$("button[data-w]", chips).forEach(b => b.classList.toggle("ok", ta.value.includes(b.dataset.w))); };
    ta.addEventListener("input", upd); upd();
    box2.append(h("h2", null, "② 写短文 · Tulis paragraf"), h("div", { class: "mut sm" }, "Pakai kelima kata ini dalam satu paragraf ±80 karakter. Kata diambil dari kosakata yang sudah kamu hafal."), chips, ta, cnt,
      h("div", { class: "row", style: "margin-top:8px" }, h("button", { class: "pri", onclick: () => {
        if ([...ta.value].filter(isHan).length < 20) { toast("Tulis minimal 20 karakter"); return; }
        S.writing.unshift({ at: Date.now(), words, text: ta.value }); S.writing = S.writing.slice(0, 20); markActive();
        deliver(`[HSK5 · Menulis] Tolong nilai paragrafku seperti 书写 HSK 5 (skor 0–100). Kata wajib: ${words.join("、")}. Jelaskan dalam bahasa Indonesia: kesalahan tata bahasa dan pilihan kata (kutip kalimatku lalu beri versi benar dengan pinyin), kata wajib yang belum tepat pemakaiannya, lalu tulis versi perbaikan lengkap yang tetap natural.\n\nParagrafku:\n${ta.value}`, note);
      } }, "✨ Minta AI menilai"), h("button", { onclick: () => { words = pickWords(); draw2(); } }, "Ganti kata")), note);
  };
  draw2(); v.append(box2);
  // 3. characters
  const inp = h("input", { placeholder: "Ketik kata (mis. 珍惜), atau biarkan acak" });
  const sbWrap = h("div");
  const go = () => { const w = inp.value.trim() || (learned.length ? learned[Math.floor(Math.random() * learned.length)] : VOC[Math.floor(Math.random() * 200)][0]); inp.value = w; const d = DICT.get(w) || {}; sbWrap.innerHTML = ""; const sb = strokeBox(w, "quiz"); sbWrap.append(h("div", { class: "sm" }, h("b", { class: "zh" }, d.p || ""), " · ", d.m || ""), sb, h("div", { class: "row", style: "margin-top:6px" }, h("button", { onclick: () => { sbWrap.innerHTML = ""; const s2 = strokeBox(w); sbWrap.append(s2); setTimeout(() => s2._play && s2._play(), 300); } }, "Lihat animasi"), audioBtn(w))); setTimeout(() => sb._quiz && sb._quiz(), 300); };
  v.append(h("div", { class: "card" }, h("h2", null, "③ 写汉字 · Tulis huruf"), h("div", { class: "mut sm" }, "Tulis goresan dengan jari/mouse di kotak. Setelah 2 kali salah, muncul petunjuk."), h("div", { class: "row", style: "flex-wrap:nowrap;margin-top:6px" }, inp, h("button", { class: "pri", onclick: go }, "Mulai")), sbWrap));
}

/* ---------- STORIES ---------- */
async function allStories() { const s = await load("stories"); const ex = await loadExtra(); return s.concat(ex.stories || []); }
async function pageStories() {
  const ST = await allStories();
  const v = V(); v.innerHTML = "";
  v.append(h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" }, h("div", { class: "eyebrow" }, "故事 · Cerita"), h("h1", null, "Cerita klasik Tiongkok"),
    h("div", { class: "mut sm" }, "Satu sesi ±300–450 karakter (5–8 menit). Ketuk atau sorot kata yang belum kamu mengerti. Di akhir, ceritakan kembali dalam bahasa Indonesia, lalu AI menilai pemahamanmu."))));
  const cats = [...new Set(ST.map(s => s.cat))];
  for (const c of cats) {
    v.append(h("h2", { style: "margin:16px 2px 4px" }, c));
    v.append(h("div", { class: "list" }, ST.filter(s => s.cat === c).map(s => { const st = S.story[s.id] || {}; return h("a", { href: "#/story/" + s.id }, h("span", { class: "badge zh" + (st.done ? " done" : "") }, st.done ? "✓" : s.t[0]), h("span", { class: "grow" }, h("b", { class: "zh" }, s.t), h("div", { class: "sm mut" }, s.sub + " · " + s.text.length + " karakter"))); })));
  }
  v.append(h("div", { class: "mut sm", style: "margin-top:12px" }, "Mau cerita lain (mis. episode 西游记 berikutnya)? Minta di chat — cerita baru akan ditambahkan ke sini."));
}
async function pageStory(id) {
  const ST = await allStories(); const s = ST.find(x => x.id === id);
  const v = V(); v.innerHTML = "";
  if (!s) { v.append(back("#/stories", "Cerita"), h("div", { class: "card" }, "Cerita tidak ditemukan.")); return; }
  await dict(); addGloss(s.n || [], true); addGloss(s.g);
  const st = S.story[id] || (S.story[id] = {});
  const rd = reader(s.text);
  const rate = h("select", { style: "width:auto" }, [["0.7", "Pelan"], ["0.85", "Normal"], ["1", "Cepat"]].map(([x, t]) => h("option", { value: x, selected: +x === S.set.rate }, t)));
  const playB = h("button", { class: "pri", onclick: () => readAloud(rd, +rate.value, playB) }, "▶ Putar");
  const mins = Math.max(3, Math.round(s.text.length / 60));
  v.append(back("#/stories", "Cerita"), h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" },
    h("div", { class: "eyebrow" }, s.cat), h("h1", { class: "zh" }, s.t), h("div", { class: "mut" }, s.sub), h("div", { class: "mut xs" }, `${s.text.length} karakter · ±${mins} menit baca`))),
    h("div", { class: "card" }, h("div", { class: "row sp" }, h("div", { class: "legend" }, h("span", null, h("i", { class: "gl" }), "kosakata cerita"), h("span", null, h("i"), "HSK 5"), h("span", null, h("i", { class: "mine" }), "ditambahkan")), h("div", { class: "row" }, rate, playB)),
      h("div", { style: "margin-top:10px" }, rd),
      h("div", { class: "mut xs", style: "margin-top:8px" }, "Ketuk kata, atau sorot beberapa huruf, untuk melihat arti, pinyin, contoh, urutan goresan, dan suara. Tekan “+ Tambahkan ke hafalanku” agar kata masuk progres belajarmu.")),
    h("div", { class: "card" }, h("h2", null, "生词 · Kosakata cerita"), h("div", { class: "list" }, s.g.map(g => h("a", { href: "javascript:void 0", onclick: () => wordPopup(g[0]) }, h("span", { class: "grow" }, h("b", { class: "zh", style: "font-size:1.08rem" }, g[0]), " ", h("span", { class: "mut sm" }, g[1]), h("div", { class: "sm" }, g[2])), inLearning(g[0]) ? h("span", { class: "chip ok" }, "✓") : null))),
      s.n && s.n.length ? h("details", null, h("summary", null, "Tokoh & istilah"), h("table", null, s.n.map(n => h("tr", null, h("td", { class: "zh", style: "white-space:nowrap" }, n[0]), h("td", { class: "sm" }, n[1]), h("td", { class: "sm" }, n[2]))))) : null,
      h("button", { style: "margin-top:6px", onclick: e => { s.g.forEach(g => { if (!inLearning(g[0])) S.words[g[0]] = { p: g[1], m: g[2], src: s.t, at: Date.now() }; }); save(); toast("Semua kosakata cerita masuk hafalan"); e.currentTarget.disabled = true; } }, "+ Tambahkan semua ke hafalan")));
  v.append(aiBox("复述 · Ceritakan kembali (bahasa Indonesia)", t => {
    st.done = dateKey(); st.retell = t; st.rat = Date.now(); markActive();
    return `[HSK5 · Cerita] Nilai pemahamanku atas cerita 「${s.t}」. Bandingkan ceritaku dengan teks asli. Jawab dalam bahasa Indonesia: 1) skor pemahaman 0–100, 2) bagian yang sudah benar, 3) bagian yang terlewat atau salah paham — kutip kalimat 中文 aslinya + pinyin + artinya, 4) 3–5 kata kunci yang sebaiknya kuhafal.\n\nTeks asli:\n${s.text}\n\nCeritaku:\n${t}`;
  }, "Tulis ulang isi cerita dengan kata-katamu sendiri: siapa tokohnya, apa yang terjadi, bagaimana akhirnya…", "✨ Minta AI menilai pemahamanku", st.retell, t => { st.retell = t; st.rat = Date.now(); save(); }));
}

/* ---------- TRANSLATE ---------- */
async function pageTranslate() {
  await dict();
  const v = V(); v.innerHTML = "";
  v.append(h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" }, h("div", { class: "eyebrow" }, "翻译 · Terjemah santai"), h("h1", null, "Bilang apa dalam Mandarin?"), h("div", { class: "mut sm" }, "Tulis kalimat sehari-hari dalam bahasa Indonesia. AI memberi versi Mandarin yang singkat dan santai, plus cara menyusunnya. Simpan hasilnya di buku frasa di bawah."))));
  v.append(aiBox("Kalimatmu", t => `[HSK5 · Terjemah santai] Bagaimana mengatakan kalimat ini dalam bahasa Mandarin yang singkat, santai, dan alami (口语 sehari-hari)? Aku level HSK 5. Beri: 1) kalimat utama 中文 + pinyin, 2) penjelasan singkat cara menyusunnya (pola/kata kunci) dalam bahasa Indonesia, 3) satu variasi lain (lebih santai atau lebih sopan).\n\nKalimat: «${t}»`, "Contoh: Aku telat bangun, nanti aku nyusul ya.", "✨ Tanya AI"));
  const zi = h("input", { placeholder: "Kalimat Indonesia" }), zz = h("input", { placeholder: "中文 (tempel jawaban AI)" }), pv = h("div", { class: "mut sm" });
  zz.addEventListener("input", () => { pv.textContent = zz.value.trim() ? pinyinOf(zz.value.trim()) : ""; });
  v.append(h("div", { class: "card" }, h("h2", null, "Simpan ke buku frasa"), zi, h("div", { style: "height:8px" }), zz, pv,
    h("button", { class: "pri", style: "margin-top:8px", onclick: () => { if (!zz.value.trim()) { toast("Isi kalimat 中文"); return; } S.phrases.unshift({ id: zi.value.trim(), zh: zz.value.trim(), at: Date.now() }); CORPUS = null; markActive(); pageTranslate(); } }, "Simpan")));
  const list = h("div");
  S.phrases.forEach((p, k) => list.append(h("div", { class: "ex" }, h("div", { class: "row sp", style: "flex-wrap:nowrap;align-items:flex-start" }, reader(p.zh), h("div", { class: "row", style: "flex-wrap:nowrap" }, audioBtn(p.zh), h("button", { class: "icon ghost", onclick: () => { if (confirm("Hapus frasa ini?")) { S.delP[p.at] = 1; S.phrases.splice(k, 1); save(); pageTranslate(); } } }, "🗑"))),
    h("div", { class: "sm", style: "color:var(--pri)" }, pinyinOf(p.zh)), h("div", { class: "mut sm" }, p.id))));
  v.append(h("div", { class: "card" }, h("h2", null, `Buku frasaku (${S.phrases.length})`), S.phrases.length ? list : h("div", { class: "mut sm" }, "Belum ada frasa tersimpan.")));
}

/* ---------- TONES ---------- */
const CHAO = { 1: [[0, 5], [1, 5]], 2: [[0, 3], [1, 5]], 3: [[0, 2], [.5, 1], [1, 4]], "3h": [[0, 2], [1, 1]], 4: [[0, 5], [1, 1]], 5: [[0, 3], [1, 2.5]] };
function toneShapes(tones) {
  const t = [...tones].map(Number);
  return t.map((x, i) => { if (x === 3 && t[i + 1] === 3) return 2; if (x === 3 && i < t.length - 1) return "3h"; return x; });
}
function toneSvg() {
  const W = 300, H = 150, y = l => H - 12 - (l - 1) / 4 * (H - 30), cols = { 1: "var(--t1)", 2: "var(--t2)", 3: "var(--t3)", 4: "var(--t4)" };
  let s = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:420px">`;
  for (let l = 1; l <= 5; l++) s += `<line x1="24" x2="${W - 6}" y1="${y(l)}" y2="${y(l)}" stroke="var(--ln)"/><text x="6" y="${y(l) + 4}" font-size="10" fill="var(--mut)">${l}</text>`;
  [1, 2, 3, 4].forEach((t, i) => { const x0 = 30 + i * 68, w = 56; s += `<polyline fill="none" stroke="${cols[t]}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" points="${CHAO[t].map(([a, l]) => (x0 + a * w) + "," + y(l)).join(" ")}"/><text x="${x0 + w / 2}" y="${H - 1}" font-size="11" text-anchor="middle" fill="${cols[t]}" font-weight="700">${["ā", "á", "ǎ", "à"][i]}</text>`; });
  return s + "</svg>";
}
async function pageTones() {
  await vocab(); await dict();
  const v = V(); v.innerHTML = "";
  v.append(h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" }, h("div", { class: "eyebrow" }, "声调 · Nada"), h("h1", null, "Latihan nada & pengucapan"), h("div", { class: "mut sm" }, "Teori singkat, tebak nada dari suara, lalu rekam suaramu dan bandingkan grafik nadanya."))));
  // theory
  const play = (t, txt) => h("button", { class: "icon", onclick: () => speak(txt, 0.7) }, h("span", { class: "zh" }, t));
  v.append(h("details", { class: "card" }, h("summary", null, "① Teori singkat: 4 nada + nada netral"),
    h("div", { html: toneSvg() }), h("div", { class: "row", style: "margin:8px 0" }, play("妈 mā", "妈"), play("麻 má", "麻"), play("马 mǎ", "马"), play("骂 mà", "骂"), play("吗 ma", "妈妈吗")),
    h("table", null, h("tr", null, h("th", null, "Aturan"), h("th", null, "Contoh")),
      [["3 + 3 → 2 + 3", "你好 nǐ hǎo → ní hǎo", "你好"], ["3 sebelum nada lain → setengah (turun saja)", "很好 hěn hǎo, 好吃 hǎochī", "好吃"], ["一 + nada 4 → yí", "一个 yí gè, 一样 yíyàng", "一样"], ["一 + nada 1/2/3 → yì", "一天 yì tiān, 一起 yìqǐ", "一起"], ["不 + nada 4 → bú", "不是 bú shì, 不要 bú yào", "不是"], ["Nada netral: pendek & ringan", "妈妈 māma, 东西 dōngxi", "东西"]].map(([a, b, c]) => h("tr", null, h("td", null, a), h("td", null, h("span", { class: "zh" }, b), " ", audioBtn(c, "🔊", 0.7)))))));
  // drill
  const two = VOC.filter(x => x[4] && x[4].length === 2 && [...x[0]].length === 2);
  const drill = h("div", { class: "card" });
  let streakN = 0, focus = false;
  const pairs = []; for (const a of [1, 2, 3, 4]) for (const b of [1, 2, 3, 4, 5]) pairs.push("" + a + b);
  const pairStat = p => S.tone[p] || { ok: 0, n: 0 };
  const weakPairs = () => pairs.filter(p => pairStat(p).n >= 3).sort((a, b) => pairStat(a).ok / pairStat(a).n - pairStat(b).ok / pairStat(b).n).slice(0, 4);
  const lab = p => h("span", null, [...p].map((t, i) => h("span", { class: "tone-" + t }, (i ? " + " : "") + (t === "5" ? "netral" : "nada " + t))));
  const round = () => {
    drill.innerHTML = "";
    let pool = two;
    if (focus) { const wp = weakPairs(); if (wp.length) pool = two.filter(x => wp.includes(x[4])); }
    const w = pool[Math.floor(Math.random() * pool.length)];
    const opts = shuffle([w[4], ...pickN(pairs.filter(p => p !== w[4] && p.length === 2), 3)]);
    const reveal = h("div", { class: "hide exp" }, h("span", { class: "zh", style: "font-size:1.4rem" }, w[0]), " ", tonedPinyin(w[1]), " — ", w[2]);
    const grid = h("div", { class: "pair" }, opts.map(o => h("button", { onclick: e => {
      if (grid.dataset.done) return; grid.dataset.done = 1;
      const ok = o === w[4]; const st = pairStat(w[4]); st.n++; if (ok) st.ok++; S.tone[w[4]] = st; markActive();
      streakN = ok ? streakN + 1 : 0;
      e.currentTarget.classList.add(ok ? "ok" : "bad"); [...grid.children].forEach(b => { if (b.dataset.p === w[4]) b.classList.add("ok"); });
      reveal.classList.remove("hide"); nx.classList.remove("hide"); table.replaceWith(table = pairTable());
    }, "data-p": o, class: "opt" }, lab(o))));
    const nx = h("button", { class: "pri big hide", style: "margin-top:8px", onclick: round }, "Berikutnya →");
    drill.append(h("div", { class: "row sp" }, h("h2", { style: "margin:0" }, "② Tebak nada"), h("span", { class: "chip ok" }, "🔥 " + streakN)),
      h("div", { class: "mut sm" }, "Dengarkan kata dua suku kata, lalu pilih pasangan nadanya (nada asli/tertulis). Ingat: 3 + 3 diucapkan seperti 2 + 3."),
      h("div", { class: "row", style: "margin:10px 0" }, h("button", { class: "pri", onclick: () => speak(w[0], 0.75) }, "🔊 Putar"), h("button", { onclick: () => speak(w[0], 0.5) }, "🐢 Pelan"),
        h("label", { style: "margin:0;display:flex;gap:6px;align-items:center" }, h("input", { type: "checkbox", style: "width:auto", checked: focus, onchange: e => { focus = e.target.checked; round(); } }), "fokus pasangan lemah")),
      grid, reveal, nx);
    setTimeout(() => speak(w[0], 0.75), 250);
  };
  const pairTable = () => {
    const t = h("table", { style: "margin-top:8px;text-align:center" }, h("tr", null, h("th", null, ""), [1, 2, 3, 4, 5].map(b => h("th", { class: "tone-" + b }, b === 5 ? "·" : b))));
    for (const a of [1, 2, 3, 4]) t.append(h("tr", null, h("th", { class: "tone-" + a }, a), [1, 2, 3, 4, 5].map(b => { const s = pairStat("" + a + b); const pct = s.n ? Math.round(s.ok / s.n * 100) : null; return h("td", { style: pct == null ? "color:var(--mut)" : `background:color-mix(in srgb,${pct >= 80 ? "var(--ok)" : pct >= 50 ? "var(--warn)" : "var(--bad)"} 18%,transparent)` }, pct == null ? "–" : pct + "%"); })));
    return h("details", { class: "card" }, h("summary", null, "Akurasi per pasangan nada"), h("div", { class: "mut xs" }, "Baris = nada suku kata pertama, kolom = nada kedua (· = netral)."), t);
  };
  let table = pairTable();
  round();
  v.append(drill, table);
  // speaking
  v.append(speakCard(two));
}
function speakCard(two) {
  const card = h("div", { class: "card" });
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let w; const cv = h("canvas"), msg = h("div", { class: "sm", style: "margin-top:6px" });
  let lastBlob = null;
  const head = h("div");
  const pick = () => {
    const mine = Object.keys(S.words).filter(x => [...x].length <= 4);
    const src = Math.random() < .3 && mine.length ? mine : null;
    const x = src ? src[Math.floor(Math.random() * src.length)] : two[Math.floor(Math.random() * two.length)][0];
    const e = entry(x); w = { w: x, p: e.p, m: e.m, t: e.t || tonesFromPinyin(e.p) };
    head.innerHTML = ""; head.append(h("div", { class: "row" }, h("span", { class: "zh", style: "font-size:2.2rem;font-weight:600" }, x), audioBtn(x, "🔊", .75)), h("div", null, tonedPinyin(e.p), " — ", h("span", { class: "sm" }, e.m)));
    msg.textContent = ""; drawPitch(cv, w.t, []);
  };
  const recB = h("button", { class: "pri" }, "● Rekam (2,5 dtk)");
  const playMine = h("button", { disabled: true }, "▶ Suaramu");
  recB.onclick = async () => {
    try {
      const { track, blob } = await recordPitch(2500, () => { recB.classList.add("rec"); recB.textContent = "● Merekam…"; });
      recB.classList.remove("rec"); recB.textContent = "● Rekam lagi";
      lastBlob = blob; playMine.disabled = !blob;
      drawPitch(cv, w.t, track);
      const voiced = track.filter(p => p.f).length;
      msg.textContent = voiced < 5 ? "Suara kurang terdengar — dekatkan mikrofon dan ucapkan lebih keras." : "Garis tipis berwarna = bentuk nada target; titik gelap = nada suaramu. Bandingkan arah naik/turunnya.";
      markActive();
    } catch (e) { recB.classList.remove("rec"); recB.textContent = "● Rekam (2,5 dtk)"; msg.textContent = "Mikrofon tidak bisa dipakai: " + (e.message || e) + ". Izinkan akses mikrofon di browser."; }
  };
  playMine.onclick = () => { if (lastBlob) new Audio(URL.createObjectURL(lastBlob)).play(); };
  const srB = h("button", { onclick: () => {
    if (!SR) { msg.textContent = "Pengenal suara tidak didukung browser ini (coba Chrome di Android/PC)."; return; }
    const r = new SR(); r.lang = "zh-CN"; r.maxAlternatives = 3; r.interimResults = false;
    srB.textContent = "🎤 Mendengarkan…"; srB.classList.add("rec");
    r.onresult = e => {
      const alts = [...e.results[0]].map(a => a.transcript.replace(/[，。！？,.!?\s]/g, ""));
      const ok = alts.some(a => a.includes(w.w));
      msg.innerHTML = ""; msg.append(ok ? "✅ Terdengar benar: " : "🤔 Terdengar sebagai: ", h("b", { class: "zh" }, alts[0] || "—"), " (", pinyinOf(alts[0] || ""), ")", ok ? "" : " — target: " + w.w + " (" + w.p + ")");
      const st = S.tone["say:" + w.w] || { ok: 0, n: 0 }; st.n++; if (ok) st.ok++; S.tone["say:" + w.w] = st; markActive();
    };
    r.onerror = e => { msg.textContent = "Pengenal suara error: " + e.error; };
    r.onend = () => { srB.textContent = "🎤 Cek ucapan"; srB.classList.remove("rec"); };
    r.start();
  } }, "🎤 Cek ucapan");
  card.append(h("div", { class: "row sp" }, h("h2", { style: "margin:0" }, "③ Ucapkan & bandingkan"), h("button", { class: "icon", onclick: pick }, "↻ Kata lain")),
    h("div", { class: "mut sm" }, "Dengar contoh, rekam suaramu, lalu lihat apakah arah nadamu sama. “Cek ucapan” memakai pengenal suara browser untuk memeriksa apakah kata yang kamu ucapkan dikenali."),
    head, h("div", { class: "row", style: "margin:10px 0" }, recB, playMine, srB), cv, msg);
  setTimeout(pick, 0);
  return card;
}
function tonesFromPinyin(p) { return splitPinyin(String(p).split(" / ")[0].replace(/\s+/g, "")).map(sylTone).join(""); }
async function recordPitch(ms, onStart) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const src = ctx.createMediaStreamSource(stream), an = ctx.createAnalyser(); an.fftSize = 1024; src.connect(an);
  const buf = new Float32Array(an.fftSize), track = [];
  let rec = null, chunks = [];
  try { rec = new MediaRecorder(stream); rec.ondataavailable = e => chunks.push(e.data); rec.start(); } catch (e) {}
  onStart && onStart();
  const t0 = performance.now();
  await new Promise(res => {
    const tick = () => {
      const t = performance.now() - t0;
      an.getFloatTimeDomainData(buf); track.push({ t, f: pitchOf(buf, ctx.sampleRate) });
      if (t < ms) setTimeout(tick, 30); else res();
    };
    tick();
  });
  const blob = await new Promise(res => { if (!rec) return res(null); rec.onstop = () => res(new Blob(chunks, { type: rec.mimeType || "audio/webm" })); rec.stop(); });
  stream.getTracks().forEach(t => t.stop()); ctx.close();
  return { track, blob };
}
function pitchOf(b, sr) {
  const n = b.length; let rms = 0; for (let i = 0; i < n; i++) rms += b[i] * b[i]; rms = Math.sqrt(rms / n);
  if (rms < 0.012) return 0;
  const minL = Math.floor(sr / 450), maxL = Math.min(Math.floor(sr / 70), n >> 1);
  let best = 0, bestL = 0; const c = new Float32Array(maxL + 2);
  for (let L = minL; L <= maxL + 1; L++) { let s = 0; for (let i = 0; i < n - L; i++) s += b[i] * b[i + L]; c[L] = s; }
  let e0 = 0; for (let i = 0; i < n; i++) e0 += b[i] * b[i];
  for (let L = minL + 1; L <= maxL; L++) if (c[L] > best && c[L] >= c[L - 1] && c[L] >= c[L + 1]) { best = c[L]; bestL = L; }
  if (!bestL || best / e0 < 0.3) return 0;
  const a = c[bestL - 1], m = c[bestL], z = c[bestL + 1], sh = (a - z) / (2 * (a - 2 * m + z) || 1);
  return sr / (bestL + (isFinite(sh) ? sh : 0));
}
function drawPitch(cv, tones, track) {
  const dpr = window.devicePixelRatio || 1, W = cv.clientWidth || 600, H = 200;
  cv.width = W * dpr; cv.height = H * dpr; const g = cv.getContext("2d"); g.scale(dpr, dpr); g.clearRect(0, 0, W, H);
  const y = l => H - 14 - (l - 1) / 4 * (H - 30), X0 = 26, XW = W - 36;
  g.font = "10px system-ui"; g.fillStyle = "#94a3b8"; g.strokeStyle = "rgba(148,163,184,.3)";
  for (let l = 1; l <= 5; l++) { g.beginPath(); g.moveTo(X0, y(l)); g.lineTo(W - 6, y(l)); g.stroke(); g.fillText(l, 8, y(l) + 3); }
  const shapes = toneShapes(tones || ""), cols = { 1: "#ef4444", 2: "#f59e0b", 3: "#16a34a", "3h": "#16a34a", 4: "#2563eb", 5: "#94a3b8" };
  const n = shapes.length || 1;
  shapes.forEach((t, i) => {
    const pts = CHAO[t] || CHAO[5]; g.strokeStyle = cols[t] + "88"; g.lineWidth = 10; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath();
    pts.forEach(([a, l], k) => { const x = X0 + (i + .1 + a * .8) / n * XW; k ? g.lineTo(x, y(l)) : g.moveTo(x, y(l)); }); g.stroke();
  });
  const v = track.filter(p => p.f); if (v.length < 3) return;
  const st = v.map(p => 12 * Math.log2(p.f)); const sorted = st.slice().sort((a, b) => a - b); const med = sorted[sorted.length >> 1];
  const lo = sorted[Math.floor(sorted.length * .05)], hi = sorted[Math.floor(sorted.length * .95)], span = Math.max(6, hi - lo);
  const t0 = v[0].t, t1 = v[v.length - 1].t || t0 + 1;
  g.fillStyle = getComputedStyle(document.body).color;
  v.forEach((p, i) => { const l = Math.max(.6, Math.min(5.4, 3 + (st[i] - med) / span * 4)); g.beginPath(); g.arc(X0 + (p.t - t0) / Math.max(1, t1 - t0) * XW, y(l), 2.6, 0, 7); g.fill(); });
}

/* ---------- MENU / SETTINGS ---------- */
function pageMenu() {
  const v = V(); v.innerHTML = "";
  v.append(h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" }, h("div", { class: "eyebrow" }, "菜单 · Menu"), h("h1", null, "Semua modul & pengaturan"))), modules());
  const tgl = (k, label) => h("label", { style: "display:flex;gap:8px;align-items:center;color:var(--fg)" }, h("input", { type: "checkbox", style: "width:auto", checked: S.set[k], onchange: e => { S.set[k] = e.target.checked; save(); } }), label);
  v.append(h("div", { class: "card" }, h("h2", null, "Pengaturan"),
    h("label", null, "Kata baru per hari"), h("select", { onchange: e => { S.set.newPerDay = +e.target.value; save(); } }, [5, 10, 15, 20, 30].map(n => h("option", { value: n, selected: n === S.set.newPerDay }, n))),
    h("label", null, "Kecepatan suara"), h("select", { onchange: e => { S.set.rate = +e.target.value; save(); } }, [[0.7, "Pelan"], [0.85, "Normal"], [1, "Cepat"]].map(([x, t]) => h("option", { value: x, selected: x === S.set.rate }, t))),
    tgl("autoAudio", "Putar suara otomatis di kartu & pop-up"), 
    h("div", { class: "row", style: "margin-top:10px" }, h("button", { class: "icon", onclick: () => speak("你好，我们一起学中文吧！") }, "🔊 Tes suara"), h("span", { class: "mut sm" }, ZHV ? "Suara: " + ZHV.name : "Belum ada suara Mandarin terdeteksi"))));
  v.append(ttsCard(), aiSettingsCard(), syncSettingsCard(), pairCard());
  const ta = h("textarea", { rows: 4, placeholder: "Tempel data cadangan di sini untuk memulihkan…" }), note = h("div", { class: "mut sm" });
  v.append(h("div", { class: "card" }, h("h2", null, "Cadangan & pindah perangkat"),
    h("div", { class: "mut sm" }, "Progres tersimpan di browser ini saja. Untuk pindah HP ↔ laptop: salin data di perangkat lama, lalu tempel di perangkat baru."),
    h("div", { class: "row", style: "margin:8px 0" }, h("button", { class: "pri", onclick: () => { navigator.clipboard.writeText(JSON.stringify(S)).then(() => note.textContent = "✓ Data tersalin. Simpan di catatan/chat, lalu tempel di perangkat lain.", () => { ta.value = JSON.stringify(S); note.textContent = "Salin teks di kotak ini."; }); } }, "Salin data"),
      h("button", { onclick: () => { const a = h("a", { href: URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" })), download: "hsk5-cadangan-" + dateKey() + ".json" }); a.click(); } }, "Unduh file")),
    ta, h("button", { style: "margin-top:8px", onclick: () => { try { const x = JSON.parse(ta.value); if (!x.v || !x.cards) throw 0; if (!confirm("Ganti progres di perangkat ini dengan data yang ditempel?")) return; S = Object.assign(structuredClone(DEF), x); save(); note.textContent = "✓ Data dipulihkan."; } catch (e) { note.textContent = "Data tidak valid."; } } }, "Pulihkan dari teks"), note));
  v.append(h("div", { class: "card" }, h("h2", null, "Tautan"), h("div", { class: "list" }, h("a", { href: "../" }, h("span", { class: "badge" }, "题"), h("span", { class: "grow" }, h("b", null, "Bank Kuis"), h("div", { class: "sm mut" }, "Kuis per bab dari agen belajarmu"))))),
    h("div", { class: "mut xs", style: "text-align:center;margin-top:10px" }, "Kosakata: daftar HSK 2.0 level 5 (data terbuka complete-hsk-vocabulary, MIT) · urutan goresan: Hanzi Writer · arti Indonesia, pola, bacaan & cerita disusun AI — cek dengan buku bila ragu."));
}

/* ---------- router ---------- */
const ROUTES = { game: pageGame, chengyu: pageChengyu, slang: pageSlang, paste: pagePaste, pair: pagePair, home: pageHome, review: pageReview, place: pagePlace, vocab: pageVocab, grammar: pageGrammar, read: pageRead, write: pageWrite, stories: pageStories, story: pageStory, translate: pageTranslate, tones: pageTones, menu: pageMenu };
const TAB = { game: "vocab", home: "home", review: "vocab", place: "vocab", vocab: "vocab", stories: "stories", story: "stories", tones: "tones" };
async function route() {
  const [, page = "home", arg] = (location.hash || "#/home").split("/");
  const fn = ROUTES[page] || pageHome;
  $$(".tabs a").forEach(a => a.classList.toggle("on", a.dataset.tab === (TAB[page] || "menu")));
  if (readAloud.on) readAloud(null);
  closeSheet();
  try { await fn(arg != null ? decodeURIComponent(arg) : undefined); }
  catch (e) { console.error(e); V().innerHTML = ""; V().append(h("div", { class: "card note warn" }, "Gagal memuat: " + (e.message || e) + ". Periksa koneksi lalu muat ulang.")); }
  $("#streak").textContent = "🔥 " + streak();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
function onSynced() { const page = (location.hash.split("/")[1]) || "home"; if (["home", "vocab", "stories", "grammar", "read"].includes(page) && $("#sheet").hidden && !document.activeElement.matches("input,textarea")) route(); else $("#streak").textContent = "🔥 " + streak(); }
route().then(() => { if (syncCfg().gistId) { setSyncBadge("☁"); syncNow(); } });

/* ---------- settings cards: AI + sync ---------- */
function aiSettingsCard() {
  const c = aiCfg();
  const prov = h("select", null, h("option", { value: "gemini", selected: c.prov !== "claude" }, "Google Gemini (ada versi gratis)"), h("option", { value: "claude", selected: c.prov === "claude" }, "Claude (Anthropic, berbayar)"));
  const key = h("input", { type: "password", placeholder: c.key ? "•••••• (tersimpan) — isi untuk mengganti" : "Tempel kunci API di sini", autocomplete: "off" });
  const model = h("input", { placeholder: "otomatis", value: c.model || "" });
  const note = h("div", { class: "sm", style: "margin-top:8px" });
  const help = h("div", { class: "mut sm" });
  const setHelp = () => { help.innerHTML = ""; help.append(prov.value === "claude" ? h("span", null, "Buat kunci di ", h("a", { href: "https://console.anthropic.com/settings/keys", target: "_blank", rel: "noopener" }, "console.anthropic.com"), " (perlu saldo).") : h("span", null, "Buat kunci gratis di ", h("a", { href: "https://aistudio.google.com/apikey", target: "_blank", rel: "noopener" }, "aistudio.google.com/apikey"), " (login akun Google → Create API key). Versi gratis punya batas harian, dan Google boleh memakai isi percakapan versi gratis untuk melatih modelnya.")); };
  prov.onchange = setHelp; setHelp();
  return h("div", { class: "card" }, h("h2", null, "🤖 AI langsung di aplikasi"),
    h("div", { class: "mut sm" }, "Dengan kunci API, jawaban AI (nilai cerita, terjemah, menulis, contoh kata) langsung muncul di aplikasi, tidak perlu salin ke chat. Kunci hanya disimpan di browser perangkat ini dan tidak ikut sinkron — isi sekali di HP dan sekali di laptop."),
    h("label", null, "Penyedia"), prov, help, h("label", null, "Kunci API"), key, h("label", null, "Model (boleh dikosongkan)"), model,
    h("div", { class: "row", style: "margin-top:10px" },
      h("button", { class: "pri", onclick: async () => {
        const k = key.value.trim() || c.key; if (!k) { note.textContent = "Isi kunci API dulu."; return; }
        const cfg = { prov: prov.value, key: k, model: model.value.trim() };
        note.textContent = "Mengetes…";
        try {
          if (cfg.prov === "gemini" && !cfg.model) cfg.model = await geminiPickModel(k);
          setAiCfg(cfg);
          const ans = await aiCall([{ role: "user", text: "Balas singkat: 你好 dalam pinyin." }]);
          model.value = cfg.model || ""; key.value = ""; key.placeholder = "•••••• (tersimpan) — isi untuk mengganti";
          note.textContent = "✅ AI tersambung (" + (cfg.model || "default") + "): " + ans.slice(0, 80);
        } catch (e) { setAiCfg({}); note.textContent = "❌ Gagal: " + (e.message || e); }
      } }, "Simpan & tes"),
      h("button", { onclick: () => { setAiCfg({}); key.value = ""; model.value = ""; key.placeholder = "Tempel kunci API di sini"; note.textContent = "Kunci dihapus dari perangkat ini."; } }, "Hapus kunci")), note);
}
function syncSettingsCard() {
  const c = syncCfg();
  const tok = h("input", { type: "password", placeholder: "Tempel token GitHub (ghp_… / github_pat_…)", autocomplete: "off" });
  const note = h("div", { class: "sm", style: "margin-top:8px" });
  const status = h("div", { class: "sm" }, c.gistId ? (syncErr ? "⚠ Terhubung, tapi sinkron terakhir gagal: " + syncErr : "✅ Terhubung. Sinkron terakhir: " + (c.last ? new Date(c.last).toLocaleString() : "—")) : "Belum terhubung — progres hanya ada di perangkat ini.");
  return h("div", { class: "card" }, h("h2", null, "☁ Sinkron HP ↔ laptop"),
    h("div", { class: "mut sm" }, "Progres disimpan di gist rahasia (secret) di akun GitHub-mu, lalu otomatis disamakan setiap kali kamu belajar atau membuka aplikasi. Lakukan sekali di setiap perangkat."),
    h("ol", { class: "sm", style: "padding-left:18px;margin:8px 0" },
      h("li", null, "Buka ", h("a", { href: "https://github.com/settings/tokens/new?scopes=gist&description=HSK5%20sync", target: "_blank", rel: "noopener" }, "pembuat token GitHub"), " (login GitHub dulu). Centang hanya ", h("b", null, "gist"), ", atur Expiration ke No expiration atau 1 tahun, lalu Generate token."),
      h("li", null, "Salin token, tempel di bawah, lalu tekan Hubungkan."),
      h("li", null, "Di perangkat kedua, ulangi langkah ini (boleh token baru). Aplikasi menemukan gist yang sama dan menggabungkan progresnya.")),
    status, c.gistId ? null : tok,
    h("div", { class: "row", style: "margin-top:10px" },
      c.gistId ? h("button", { class: "pri", onclick: async () => { note.textContent = "Menyinkronkan…"; await syncNow(); note.textContent = syncErr ? "❌ " + syncErr : "✅ Tersinkron."; } }, "Sinkron sekarang")
        : h("button", { class: "pri", onclick: async () => {
          const t = tok.value.trim(); if (!t) { note.textContent = "Tempel token dulu."; return; }
          note.textContent = "Menghubungkan…";
          try { await syncConnect(t); note.textContent = "✅ Terhubung dan tersinkron."; setTimeout(pageMenu, 800); }
          catch (e) { syncDisconnect(); note.textContent = "❌ Gagal: " + (e.message || e); }
        } }, "Hubungkan"),
      c.gistId ? h("button", { onclick: () => { if (confirm("Putuskan sinkron di perangkat ini? Progres lokal tetap ada.")) { syncDisconnect(); pageMenu(); } } }, "Putuskan") : null), note);
}

/* ---------- pairing: copy AI key + sync token to another device by QR ---------- */
const b64u = str => btoa(unescape(encodeURIComponent(str))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = s => decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/"))));
function loadScript(src) { return new Promise((res, rej) => { const e = document.createElement("script"); e.src = src; e.onload = res; e.onerror = () => rej(new Error("gagal memuat " + src)); document.head.append(e); }); }
function pairCard() {
  const a = aiCfg(), sc = syncCfg();
  const box = h("div", { style: "margin-top:10px" }), note = h("div", { class: "sm", style: "margin-top:8px" });
  const ready = a.key || sc.gistId;
  return h("div", { class: "card" }, h("h2", null, "📱 Sambungkan HP dengan QR"),
    h("div", { class: "mut sm" }, "Setelah AI dan sinkron tersambung di perangkat ini, tampilkan QR lalu pindai dengan kamera HP. HP langsung mendapat kunci AI dan sinkron yang sama, tanpa mengetik apa pun."),
    ready ? h("button", { class: "pri", style: "margin-top:10px", onclick: async () => {
      const payload = b64u(JSON.stringify({ s: sc.gistId ? { token: sc.token, gistId: sc.gistId } : null, a: a.key ? a : null }));
      const url = location.origin + location.pathname + "#/pair/" + payload;
      box.innerHTML = ""; note.textContent = "Membuat QR…";
      try {
        if (!window.qrcode) await loadScript("https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js");
        const qr = qrcode(0, "L"); qr.addData(url); qr.make();
        box.append(h("div", { style: "background:#fff;padding:12px;border-radius:12px;width:fit-content", html: qr.createSvgTag({ cellSize: 5, margin: 2 }) }));
        note.textContent = "Pindai dengan kamera HP, lalu buka tautannya. QR ini berisi kunci rahasiamu: jangan difoto atau dibagikan. Otomatis hilang dalam 2 menit.";
        setTimeout(() => { box.innerHTML = ""; note.textContent = "QR disembunyikan."; }, 120000);
      } catch (e) { note.textContent = "QR gagal dibuat: " + (e.message || e); }
    } }, "Tampilkan QR") : h("div", { class: "note sm", style: "margin-top:8px" }, "Sambungkan AI atau sinkron di atas dulu."), box, note);
}
async function pagePair(arg) {
  const v = V(); v.innerHTML = "";
  try {
    const x = JSON.parse(unb64u(arg || ""));
    if (x.a && x.a.key) setAiCfg(x.a);
    if (x.s && x.s.token) setSyncCfg({ token: x.s.token, gistId: x.s.gistId });
    history.replaceState(null, "", location.pathname + "#/home");
    toast("Perangkat tersambung ✓");
    if (syncCfg().gistId) { setSyncBadge("☁"); await syncNow(); }
    v.append(h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" }, h("h1", null, "Tersambung ✓"),
      h("div", null, (x.a && x.a.key ? "AI aktif. " : "") + (x.s && x.s.token ? (syncErr ? "Sinkron gagal: " + syncErr : "Progres sudah disamakan.") : "")),
      h("a", { class: "btn pri", style: "margin-top:10px", href: "#/home" }, "Ke beranda"))));
  } catch (e) { history.replaceState(null, "", location.pathname + "#/home"); v.append(h("div", { class: "card note warn" }, "Tautan penyambung tidak valid. Tampilkan QR baru di perangkat asal.")); }
}

/* ---------- 成语 Chengyu ---------- */
async function pageChengyu(arg) {
  await dict(); const C = await load("chengyu");
  const v = V(); v.innerHTML = "";
  if (arg) { const c = CY.get(arg); if (c) return chengyuDetail(c); }
  v.append(back("#/home", "Beranda"), h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" }, h("div", { class: "eyebrow" }, "成语 · Peribahasa"),
    h("h1", null, "Chengyu"), h("div", { class: "mut sm" }, `${C.length} peribahasa empat karakter. Ketuk untuk arti, asal cerita, dan contoh. Ketik untuk mencari.`))));
  const inp = h("input", { placeholder: "Cari: hanzi, pinyin, atau arti…" }), list = h("div", { class: "list" });
  const draw = () => {
    const q = inp.value.trim(), pq = plain(q); list.innerHTML = "";
    for (const c of C.filter(c => !q || c.w.includes(q) || (pq && plain(c.p).includes(pq)) || c.m.toLowerCase().includes(q.toLowerCase()))) {
      list.append(h("a", { href: "#/chengyu/" + encodeURIComponent(c.w) }, h("span", { class: "grow" }, h("b", { class: "zh", style: "font-size:1.12rem" }, c.w), " ", h("span", { class: "mut sm" }, c.p), h("div", { class: "sm" }, c.m)), S.cards[c.w] ? h("span", { class: "chip ok" }, "hafalan") : null));
    }
  };
  inp.addEventListener("input", draw); draw();
  v.append(h("div", { class: "card" }, inp), list);
}
function chengyuDetail(c) {
  const v = V(); v.innerHTML = "";
  const added = inLearning(c.w);
  const addB = h("button", { class: "pri", disabled: added || null, onclick: () => { addWord(c.w, "成语"); addB.textContent = "✓ Sudah ada di daftar hafalan"; addB.disabled = true; } }, added ? "✓ Sudah ada di daftar hafalan" : "+ Tambahkan ke hafalanku");
  v.append(back("#/chengyu", "Chengyu"), h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" },
    h("div", { class: "eyebrow" }, "成语"), h("h1", { class: "zh", style: "font-size:2rem" }, c.w), h("div", { class: "py" }, tonedPinyin(c.p)), h("div", { style: "font-size:1.05rem;margin-top:6px" }, c.m))),
    h("div", { class: "card" }, h("h2", null, "Arti harfiah"), h("div", null, c.lit || "—"),
      c.o ? h("div", { style: "margin-top:12px" }, h("h3", null, "Asal cerita"), h("div", { class: "tr" }, c.o)) : null),
    h("div", { class: "card" }, h("h2", null, "Contoh"), exampleEl(c.ez, c.ei)),
    h("div", { class: "row" }, audioBtn(c.w, "🔊 Dengar", 0.7), addB, h("button", { onclick: () => wordPopup(c.w) }, "Detail: goresan & asal-usul")));
}

/* ---------- 网络用语 Kata gaul ---------- */
async function pageSlang() {
  await dict(); const SLG = await load("slang");
  const v = V(); v.innerHTML = "";
  v.append(back("#/home", "Beranda"), h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" }, h("div", { class: "eyebrow" }, "网络用语 · Kata gaul"),
    h("h1", null, "Bahasa gaul Tiongkok"), h("div", { class: "mut sm" }, "Kata yang sering dipakai anak muda di chat dan media sosial. Ketuk untuk contoh dan catatan pemakaian. Beberapa lebih cocok untuk chat santai."))));
  const inp = h("input", { placeholder: "Cari: kata, pinyin, atau arti…" }), list = h("div", { class: "list" });
  let tag = "";
  const tags = h("div", { class: "row", style: "margin:6px 0" }, ["", "网络 · internet", "口语 · lisan"].map(t => h("button", { class: "chip" + (t === tag ? " pri" : ""), onclick: e => { tag = t; $$(".chip", tags).forEach(b => b.classList.remove("pri")); e.currentTarget.classList.add("pri"); draw(); } }, t || "semua")));
  const draw = () => {
    const q = inp.value.trim(), pq = plain(q); list.innerHTML = "";
    for (const x of SLG.filter(x => (!tag || x.tag === tag) && (!q || x.w.includes(q) || (pq && plain(x.p).includes(pq)) || x.m.toLowerCase().includes(q.toLowerCase())))) {
      list.append(h("a", { href: "javascript:void 0", onclick: () => slangDetail(x) }, h("span", { class: "grow" }, h("b", { class: "zh", style: "font-size:1.1rem" }, x.w), " ", h("span", { class: "mut sm" }, x.p), h("div", { class: "sm" }, x.m)), h("span", { class: "chip" }, x.tag.split(" · ")[0])));
    }
  };
  inp.addEventListener("input", draw);
  v.append(h("div", { class: "card" }, inp, tags), list); draw();
}
function slangDetail(x) {
  const addB = h("button", { class: "pri", onclick: () => { addWord(x.w, "gaul"); addB.disabled = true; addB.textContent = "✓ Ditambahkan"; } }, "+ Tambahkan ke hafalanku");
  openSheet(h("div", { class: "pw" }, h("div", { class: "row" }, h("span", { class: "hz zh" }, x.w), audioBtn(x.w), audioBtn(x.w, "🐢", 0.55)),
    h("div", { class: "py" }, tonedPinyin(x.p)), h("div", { class: "chip pri", style: "margin:6px 0" }, x.tag),
    h("div", { style: "font-size:1.05rem" }, x.m), h("hr"),
    h("h3", null, "Contoh"), exampleEl(x.ez, x.ei),
    h("div", { class: "tr" }, "💡 ", x.note), h("div", { style: "margin-top:12px" }, addB)));
}

/* ---------- Tempel teks ---------- */
async function pagePaste() {
  await dict();
  const v = V(); v.innerHTML = "";
  const ta = h("textarea", { rows: 6, placeholder: "Tempel kalimat atau paragraf Mandarin di sini…" }); ta.value = S.paste || "";
  const out = h("div");
  const show = () => {
    const t = ta.value.trim(); S.paste = t; save(); out.innerHTML = "";
    if (!t) { toast("Tempel teks dulu"); return; }
    const rd = reader(t);
    const pb = h("button", { class: "pri", onclick: () => readAloud(rd, S.set.rate, pb) }, "▶ Putar");
    out.append(h("div", { class: "card" }, h("div", { class: "row sp" }, h("div", { class: "legend" }, h("span", null, h("i"), "ketuk / sorot kata"), h("span", null, h("i", { class: "mine" }), "sudah ditambahkan")), pb), h("div", { style: "margin-top:10px" }, rd)));
  };
  const sample = "我最近在学习一些成语，发现它们很有意思。比如“守株待兔”告诉我们不能一直等待机会，而“画蛇添足”提醒我们做事不要多此一举。";
  v.append(back("#/home", "Beranda"), h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" }, h("div", { class: "eyebrow" }, "贴 · Tempel teks"),
    h("h1", null, "Baca teksmu sendiri"), h("div", { class: "mut sm" }, "Tempel artikel, chat, atau catatan Mandarin. Sorot atau ketuk kata yang tidak kamu mengerti: arti, pinyin, contoh, goresan, dan suara muncul di pop-up."))),
    h("div", { class: "card" }, ta, h("div", { class: "row", style: "margin-top:8px" }, h("button", { class: "pri", onclick: show }, "Tampilkan"), h("button", { onclick: () => { ta.value = sample; show(); } }, "Coba contoh"), h("button", { onclick: () => { ta.value = ""; S.paste = ""; save(); out.innerHTML = ""; } }, "Kosongkan"))),
    out);
  if (S.paste) show();
}

/* ---------- Suara Mandarin ---------- */
const GEMINI_VOICES = ["Kore", "Puck", "Aoede", "Leda", "Zephyr", "Charon", "Fenrir", "Callirrhoe", "Autonoe", "Despina", "Erinome", "Laomedeia", "Sulafat", "Vindemiatrix", "Achernar", "Gacrux"];
function ttsCard() {
  const vs = zhVoices();
  const eng = h("select", { onchange: e => { S.set.tts = e.target.value; save(); pageMenu(); } },
    h("option", { value: "browser", selected: S.set.tts !== "gemini" }, "Suara bawaan perangkat (offline)"),
    h("option", { value: "gemini", selected: S.set.tts === "gemini" }, "Suara AI — Gemini (pakai kunci AI)"));
  const bv = h("select", { onchange: e => { S.set.ttsVoice = e.target.value; save(); pickVoice(); } },
    vs.length ? vs.map(x => h("option", { value: x.name, selected: ZHV && x.name === ZHV.name }, x.name.replace(/ - .*$/, ""))) : h("option", null, "tidak ada suara Mandarin"));
  const gv = h("select", { onchange: e => { S.set.gVoice = e.target.value; save(); } }, GEMINI_VOICES.map(n => h("option", { value: n, selected: (S.set.gVoice || "Kore") === n }, n)));
  const note = h("div", { class: "mut sm", style: "margin-top:6px" });
  return h("div", { class: "card" }, h("h2", null, "🔊 Suara Mandarin"),
    h("div", { class: "mut sm" }, "Emma (Microsoft) hanya tersedia untuk bahasa Inggris, jadi tidak bisa dipakai untuk Mandarin. Pilihan yang tersedia: suara bawaan perangkat (di PC ini: Yaoyao, Huihui, Kangkang), atau suara AI Gemini yang memakai kunci AI kamu."),
    h("label", null, "Sumber suara"), eng,
    S.set.tts === "gemini" ? h("div", null, h("label", null, "Suara AI"), gv) : h("div", null, h("label", null, "Suara bawaan"), bv),
    h("div", { class: "row", style: "margin-top:10px" }, h("button", { class: "icon", onclick: () => { note.textContent = ""; speak("你好，我们一起学中文吧！", 0.85, null); } }, "🔊 Tes suara")), note);
}

/* ---------- GAME LAYER: mixed question types, combo, XP, arena ---------- */
const MODES = { flip: "Kartu balik (nilai sendiri)", mean: "Hanzi → pilih arti", hanzi: "Arti → pilih hanzi", listen: "Dengar → pilih hanzi", tone: "Pilih pinyin + nada yang benar", type: "Ketik pinyin" };
const TV = { a: "aāáǎà", e: "eēéěè", i: "iīíǐì", o: "oōóǒò", u: "uūúǔù", "ü": "üǖǘǚǜ" };
function sylMark(s) { for (let i = 0; i < s.length; i++) for (const [b, row] of Object.entries(TV)) { const t = row.indexOf(s[i]); if (t > 0) return { i, b, t }; } return null; }
function setTone(s, t) {
  const x = sylMark(s);
  if (x) return s.slice(0, x.i) + (t ? TV[x.b][t] : x.b) + s.slice(x.i + 1);
  let i = s.search(/[ae]/i); if (i < 0) i = s.indexOf("ou"); if (i < 0) { const m = [...s.matchAll(/[iouü]/gi)]; i = m.length ? m[m.length - 1].index : -1; }
  if (i < 0 || !t) return s;
  const ch = s[i].toLowerCase(); return TV[ch] ? s.slice(0, i) + TV[ch][t] + s.slice(i + 1) : s;
}
function toneVariants(p, n = 3) {
  const toks = p.split(/(\s+)/).map(t => { if (!t.trim()) return [t]; const sy = splitPinyin(t); return sy.join("") === t ? sy : [t]; });
  const slots = []; toks.forEach((sy, a) => sy.forEach((s, b) => { if (/[a-zü]/i.test(s) && s.trim()) slots.push([a, b]); }));
  if (!slots.length) return [];
  const out = new Set();
  for (let k = 0; k < 60 && out.size < n; k++) {
    const t2 = toks.map(x => x.slice()); const ch = pickN(slots, Math.min(slots.length, 1 + (Math.random() < .35 ? 1 : 0)));
    for (const [a, b] of ch) { const cur = (sylMark(t2[a][b]) || { t: 0 }).t; const opts = [1, 2, 3, 4].filter(x => x !== cur); t2[a][b] = setTone(t2[a][b], opts[Math.floor(Math.random() * opts.length)]); }
    const v = t2.map(x => x.join("")).join(""); if (v !== p) out.add(v);
  }
  return [...out];
}
const normPy = s => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/v/g, "u").replace(/[^a-z]/g, "");
function distractors(w, field, n = 3) {
  const e = entry(w), pool = [];
  const same = VOC.filter(v => v[0] !== w && v[0].length === w.length && v[2]);
  if (field === "w") { // prefer look-alike words sharing a character
    const share = same.filter(v => [...w].some(c => v[0].includes(c)));
    pool.push(...pickN(share, 2));
  }
  for (const v of shuffle(same)) { if (pool.length >= n * 3) break; pool.push(v); }
  const seen = new Set([field === "w" ? w : e.m]), out = [];
  for (const v of pool) { const val = field === "w" ? v[0] : v[2]; if (!val || seen.has(val)) continue; seen.add(val); out.push(val); if (out.length >= n) break; }
  return out;
}
let _ac = null;
function sfx(ok) {
  if (navigator.vibrate) navigator.vibrate(ok ? 12 : [30, 40, 30]);
  if (!S.set.sfx) return;
  try {
    _ac = _ac || new (window.AudioContext || window.webkitAudioContext)();
    const notes = ok ? [660, 990] : [220, 160];
    notes.forEach((f, i) => { const o = _ac.createOscillator(), g = _ac.createGain(); o.type = ok ? "sine" : "square"; o.frequency.value = f; const t = _ac.currentTime + i * .09; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(ok ? .18 : .06, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + .16); o.connect(g).connect(_ac.destination); o.start(t); o.stop(t + .18); });
  } catch (e) {}
}
function burst(n = 26) {
  const box = h("div", { class: "burst" });
  for (let i = 0; i < n; i++) box.append(h("i", { style: `left:${Math.random() * 100}%;animation-delay:${Math.random() * .4}s;background:hsl(${Math.random() * 360} 80% 60%)` }));
  document.body.append(box); setTimeout(() => box.remove(), 2200);
}
function totalXP() { return Object.values(S.log).reduce((a, l) => a + (l.xp || 0), 0); }
function levelOf(xp) { let lv = 1, need = 200; while (xp >= need) { xp -= need; lv++; need = Math.round(need * 1.15); } return { lv, cur: xp, need }; }
function addXP(n) { const L = logDay(); L.xp = (L.xp || 0) + n; }
function pickMode(it, allow) {
  const e = entry(it.w); let ms = (allow || S.set.modes || ["flip"]).filter(m => MODES[m]);
  if (!e.m) ms = ms.filter(m => m === "flip" || m === "tone" || m === "type");
  if (!e.p) ms = ms.filter(m => m !== "tone" && m !== "type");
  if (it.again) ms = ms.filter(m => m !== "flip"); // check a just-learned word with a quiz
  if (!ms.length) ms = e.m ? ["mean"] : ["flip"];
  return ms[Math.floor(Math.random() * ms.length)];
}
/* One quiz question. onAnswer(ok, ms) is called once; the caller decides what comes next. */
function quizCard(w, mode, onAnswer, opts = {}) {
  const e = entry(w), t0 = Date.now();
  const card = h("div", { class: "card fc qz" }), wrap = h("div", null, card);
  const info = () => h("div", { class: "qinfo" }, h("span", { class: "zh hz2" }, w), " ", tonedPinyin(e.p), h("div", { class: "sm" }, e.m || e.en || ""), e.exz ? h("div", { class: "cardex" }, exampleEl(e.exz, e.exi, w)) : null);
  let answered = false;
  const finish = (ok, btn) => {
    if (answered) return; answered = true;
    sfx(ok); card.classList.add(ok ? "good" : "shake");
    if (mode !== "listen") speak(w);
    onAnswer(ok, Date.now() - t0, card);
  };
  const choice = (label, vals, right, cls) => {
    const box = h("div", { class: "opts q4" });
    shuffle([right, ...vals]).forEach(val => box.append(h("button", { class: "opt " + (cls || ""), onclick: ev => {
      if (answered) return;
      const ok = val === right; ev.currentTarget.classList.add(ok ? "ok" : "bad");
      [...box.children].forEach(b => { if (b.dataset.v === right) b.classList.add("ok"); b.disabled = true; });
      finish(ok);
    }, "data-v": val }, cls === "py" ? tonedPinyin(val) : val)));
    return box;
  };
  if (mode === "mean") {
    card.append(h("div", { class: "qlabel" }, "Apa artinya?"), h("div", { class: "hz" }, w), audioBtn(w));
    wrap.append(choice("", distractors(w, "m"), e.m));
  } else if (mode === "hanzi") {
    card.append(h("div", { class: "qlabel" }, "Hanzi mana yang artinya…"), h("div", { class: "mn big2" }, e.m));
    wrap.append(choice("", distractors(w, "w"), w, "zh hzopt"));
  } else if (mode === "listen") {
    card.append(h("div", { class: "qlabel" }, "Dengarkan, lalu pilih hanzinya"), h("button", { class: "pri playbig", onclick: () => speak(w, 0.8) }, "🔊"));
    wrap.append(choice("", distractors(w, "w"), w, "zh hzopt"));
    setTimeout(() => speak(w, 0.8), 250);
  } else if (mode === "tone") {
    const vs = toneVariants(e.p);
    if (vs.length < 2) return quizCard(w, "mean", onAnswer, opts);
    card.append(h("div", { class: "qlabel" }, "Pinyin & nada yang benar?"), h("div", { class: "hz" }, w), h("div", { class: "sm mut" }, e.m));
    wrap.append(choice("", vs, e.p, "py"));
  } else if (mode === "type") {
    const inp = h("input", { placeholder: "ketik pinyin (tanpa nada, mis. jinliang)", autocomplete: "off", autocapitalize: "off", spellcheck: "false" });
    const go = () => { if (answered) return; const ok = normPy(inp.value) === normPy(e.p) && !!inp.value.trim(); inp.disabled = true; inp.classList.add(ok ? "okin" : "badin"); finish(ok); };
    inp.addEventListener("keydown", ev => { if (ev.key === "Enter") go(); });
    card.append(h("div", { class: "qlabel" }, "Tulis pinyin-nya"), h("div", { class: "hz" }, w), h("div", { class: "sm mut" }, e.m));
    wrap.append(inp, h("button", { class: "pri big", style: "margin-top:8px", onclick: go }, "Cek"));
    setTimeout(() => inp.focus(), 50);
  }
  wrap._info = info;
  return wrap;
}
function hud() { const el = h("span", { class: "hud" }); el.set = (combo, xp) => { el.innerHTML = ""; el.append(h("span", { class: "combo" + (combo >= 3 ? " hot" : "") }, "🔥×" + combo), h("span", null, "⭐ " + xp)); }; return el; }

/* ---------- ARENA ---------- */
function arenaPool() {
  const mine = Object.entries(S.cards).filter(([w, c]) => c.reps > 0 && entry(w).m).map(([w]) => w);
  return mine.length >= 12 ? { words: mine, src: "kata yang sudah kamu pelajari" } : { words: VOC.slice(0, 400).map(v => v[0]), src: "400 kata HSK 5 tersering (hafalanmu belum cukup)" };
}
async function pageGame(arg) {
  await vocab(); await dict();
  const v = V(); v.innerHTML = "";
  if (arg === "kilat") return gameKilat(v);
  if (arg === "cocok") return gameMatch(v);
  const b = S.best || {}, lv = levelOf(totalXP());
  v.append(back("#/home", "Beranda"), h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" },
    h("div", { class: "eyebrow" }, "竞技场 · Arena"), h("h1", null, "Main sambil menghafal"),
    h("div", { class: "row", style: "align-items:center;gap:10px" }, h("span", { class: "chip pri" }, "Level " + lv.lv), h("div", { class: "track grow" }, h("div", { class: "fill", style: `width:${Math.round(lv.cur / lv.need * 100)}%` })), h("span", { class: "sm mut" }, lv.cur + "/" + lv.need + " XP")),
    h("div", { class: "sm mut", style: "margin-top:6px" }, "XP didapat dari sesi belajar & game. Kata yang salah di game otomatis masuk ulangan hari ini."))));
  const tile = (href, ic, t, d, best) => h("a", { class: "tile game", href }, h("span", { class: "ic" }, ic), h("b", null, t), h("span", null, d), best ? h("span", { class: "chip ok", style: "align-self:flex-start;margin-top:4px" }, best) : null);
  v.append(h("div", { class: "grid" },
    tile("#/game/kilat", "⚡", "Kilat 60 detik", "Jawab secepatnya. Combo = poin ganda, salah = −3 detik.", b.kilat ? "Rekor " + b.kilat + " poin" : null),
    tile("#/game/cocok", "🧩", "Cocokkan pasangan", "Pasangkan hanzi dengan artinya secepat mungkin.", b.cocokT ? "Rekor " + b.cocokT + " detik" : null),
    tile("#/review", "🃏", "Sesi hafalan", "Ulangan harian dengan soal campuran + combo."),
    tile("#/tones", "🎵", "Latihan nada", "Tebak nada & rekam suaramu.")));
  v.append(h("div", { class: "card" }, h("h2", null, "Jenis soal di sesi hafalan"), h("div", { class: "sm mut" }, "Pilih yang mau dicampur. Satu kartu = satu jenis soal acak."),
    h("div", { class: "modes" }, Object.entries(MODES).map(([k, t]) => h("label", null, h("input", { type: "checkbox", checked: (S.set.modes || []).includes(k), onchange: ev => { const s = new Set(S.set.modes || []); ev.target.checked ? s.add(k) : s.delete(k); if (!s.size) { s.add("mean"); toast("Minimal satu jenis soal"); } S.set.modes = [...s]; save(); } }), t))),
    h("label", { style: "display:flex;gap:8px;align-items:center;color:var(--fg);margin-top:8px" }, h("input", { type: "checkbox", style: "width:auto", checked: S.set.sfx, onchange: ev => { S.set.sfx = ev.target.checked; save(); } }), "Efek suara benar/salah")));
}
function gameKilat(v) {
  const pool = arenaPool(); let score = 0, combo = 0, best = 0, n = 0, ok = 0, left = 60, run = true; const missed = new Set();
  const timeBar = h("div", { class: "fill", style: "width:100%" }), tl = h("b"), H = hud(), stage = h("div");
  v.append(h("div", { class: "row sp" }, back("#/game", "Arena"), H), h("div", { class: "row", style: "align-items:center;gap:8px;margin:8px 0" }, h("div", { class: "track grow" }, timeBar), tl), h("div", { class: "mut xs" }, "Sumber: " + pool.src), stage);
  const tick = setInterval(() => { if (!run) return; left = Math.max(0, left - 0.1); timeBar.style.width = left / 60 * 100 + "%"; tl.textContent = Math.ceil(left) + "s"; timeBar.classList.toggle("low", left < 10); if (left <= 0 || !document.body.contains(stage)) end(); }, 100);
  const nextQ = () => {
    const w = pool.words[Math.floor(Math.random() * pool.words.length)];
    const mode = pickMode({ w }, ["mean", "hanzi", "tone", "listen"].filter(m => m !== "listen" || Math.random() < .5));
    stage.innerHTML = ""; n++;
    stage.append(quizCard(w, mode, (good) => {
      if (good) { ok++; combo++; best = Math.max(best, combo); score += combo >= 5 ? 3 : combo >= 3 ? 2 : 1; }
      else { combo = 0; left = Math.max(0, left - 3); missed.add(w); }
      H.set(combo, score); setTimeout(() => run && nextQ(), good ? 380 : 1100);
    }));
  };
  const end = () => {
    if (!run) return; run = false; clearInterval(tick);
    if (!document.body.contains(stage)) return;
    const T = TODAY(); for (const w of missed) if (S.cards[w]) S.cards[w].due = Math.min(S.cards[w].due, T);
    S.best = S.best || {}; const rec = score > (S.best.kilat || 0); if (rec) S.best.kilat = score;
    addXP(score * 2); markActive(); if (rec || score >= 15) burst();
    stage.innerHTML = "";
    stage.append(h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" },
      h("h1", null, rec ? "🏆 Rekor baru: " + score + " poin!" : "Waktu habis! " + score + " poin"),
      h("div", null, `${ok}/${n} benar · combo terbaik ${best} · +${score * 2} XP`),
      missed.size ? h("div", { class: "sm", style: "margin-top:8px" }, "Perlu diulang: ", [...missed].map(w => h("a", { href: "javascript:void 0", class: "zh", style: "margin-right:8px", onclick: () => wordPopup(w) }, w))) : null,
      h("div", { class: "row", style: "margin-top:10px" }, h("button", { class: "pri", onclick: () => pageGame("kilat") }, "Main lagi"), h("a", { class: "btn", href: "#/game" }, "Arena")))));
  };
  H.set(0, 0); nextQ();
}
function gameMatch(v) {
  const pool = arenaPool(); const ROUNDS = 3; let round = 0, miss = 0; const t0 = Date.now(); const missed = new Set();
  const clock = h("b"), stage = h("div");
  v.append(h("div", { class: "row sp" }, back("#/game", "Arena"), clock), h("div", { class: "mut xs", style: "margin:6px 0" }, "Ketuk hanzi lalu artinya. 3 ronde × 6 pasangan. Sumber: " + pool.src), stage);
  const tick = setInterval(() => { if (!document.body.contains(stage)) return clearInterval(tick); clock.textContent = "⏱ " + ((Date.now() - t0) / 1000).toFixed(1) + "s"; }, 100);
  const play = () => {
    round++; stage.innerHTML = "";
    const ws = []; for (const w of shuffle(pool.words)) { const m = entry(w).m; if (m && !ws.some(x => entry(x).m === m)) ws.push(w); if (ws.length === 6) break; }
    let sel = null, left = ws.length;
    const mk = (w, side) => h("button", { class: "mt " + side, "data-w": w, onclick: ev => {
      const b = ev.currentTarget; if (b.classList.contains("gone")) return;
      if (!sel || sel.classList.contains(side)) { if (sel) sel.classList.remove("on"); sel = b; b.classList.add("on"); if (side === "l") speak(w); return; }
      if (sel.dataset.w === w) { [sel, b].forEach(x => { x.classList.remove("on"); x.classList.add("gone"); }); sfx(true); sel = null; if (--left === 0) setTimeout(round < ROUNDS ? play : end, 350); }
      else { miss++; missed.add(w); missed.add(sel.dataset.w); sfx(false); [sel, b].forEach(x => { x.classList.add("shake"); setTimeout(() => x.classList.remove("shake", "on"), 400); }); sel = null; }
    } }, side === "l" ? w : entry(w).m);
    stage.append(h("div", { class: "sm mut" }, `Ronde ${round}/${ROUNDS}`), h("div", { class: "match" }, h("div", null, shuffle(ws).map(w => mk(w, "l"))), h("div", null, shuffle(ws).map(w => mk(w, "r")))));
  };
  const end = () => {
    clearInterval(tick);
    const sec = Math.round((Date.now() - t0) / 100) / 10 + miss * 2;
    const T = TODAY(); for (const w of missed) if (S.cards[w]) S.cards[w].due = Math.min(S.cards[w].due, T);
    S.best = S.best || {}; const rec = !S.best.cocokT || sec < S.best.cocokT; if (rec) S.best.cocokT = sec;
    const xp = Math.max(10, Math.round(90 - sec)); addXP(xp); markActive(); if (rec) burst();
    stage.innerHTML = "";
    stage.append(h("div", { class: "card hero" }, h("div", { class: "band" }), h("div", { class: "in" },
      h("h1", null, (rec ? "🏆 Rekor baru: " : "Selesai: ") + sec + " detik"), h("div", null, `${miss} salah (+2 detik/salah) · +${xp} XP`),
      h("div", { class: "row", style: "margin-top:10px" }, h("button", { class: "pri", onclick: () => pageGame("cocok") }, "Main lagi"), h("a", { class: "btn", href: "#/game" }, "Arena")))));
  };
  play();
}

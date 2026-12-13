/* «خد وهات | دماغ عليا»
   No login, no server. Everything the client says lives in this tab's memory only,
   and leaves the device in one place: a WhatsApp message to Alyaa that the user sends.
   Speech-to-text uses the browser's own dictation (Chrome / Safari). */
(function () {
"use strict";
const ALYAA_WA = "201093592555";
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const AR = "٠١٢٣٤٥٦٧٨٩", arNum = n => String(n).replace(/\d/g, d => AR[d]);
const toLatin = t => String(t).replace(/[٠-٩]/g, d => AR.indexOf(d)).replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
const SUITS = ["♥", "♦", "♣", "♠"];
const CATS = ["البداية", "العملاء", "البيع والسعر", "الكواليس", "شكلنا وصوتنا", "التنفيذ", "المواسم والنمو"];
const app = () => $("#app");
let CARDS = [];
const suitOf = c => SUITS[(c.id - 1) % 4];
const bus = "BroadcastChannel" in window ? new BroadcastChannel("kwh-cards") : null;

function toast(t) {
  let el = $("#toast"); if (!el) { el = document.createElement("div"); el.id = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
  el.textContent = t; el.className = "on"; clearTimeout(toast.t); toast.t = setTimeout(() => el.className = "", 3400);
}
const bigCard = c => `<article class="big-card"><span class="corner">${suitOf(c)}</span><small>${esc(c.category)}</small><h3>${esc(c.title)}</h3><p>${esc(c.opening)}</p><span class="corner b">${suitOf(c)}</span></article>`;

// ---------- state (memory only) ----------
const S = { who: null, cur: null, ans: {}, filter: 0, sent: false };
const answered = () => CARDS.filter(c => (S.ans[c.id] || "").trim());
addEventListener("beforeunload", e => { if (S.who && answered().length && !S.sent) { e.preventDefault(); e.returnValue = ""; } });

// ---------- 1. who ----------
function start() {
  S.who = null; S.cur = null; S.ans = {}; S.sent = false;
  app().innerHTML = `<main class="landing">
    <a class="logo" href="playground.html">Alyaa<span>.</span></a>
    <h1>خد وهات<span>.</span></h1>
    <p class="hook">إنت احكي… وسيب الباقي على دماغ عليا.</p>
    <p class="lede">٤٢ كارت عن البراند بتاعك. افتح اللي يعجبك، واحكي أو اكتب. في الآخر كل اللي قلته بيروح لعليا على واتساب.</p>
    <form class="who" id="who" novalidate>
      <label>اسمك<input id="wName" autocomplete="name" maxlength="60"></label>
      <label>اسم البراند<input id="wBrand" autocomplete="organization" maxlength="80"></label>
      <label>رقمك (واتساب)<input id="wPhone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" placeholder="+20 10 0000 0000" maxlength="20"></label>
      <label>اكتب لعليا <span class="opt">(لو اشتغلت معاها قبل كده)</span><textarea id="wLove" rows="3" maxlength="500" placeholder="رأيك في الشغل معاها، في جملة أو اتنين…"></textarea></label>
      <label class="check"><input type="checkbox" id="wOk"> موافق إن عليا تنشر كلامي ده باسمي على موقعها</label>
      <p class="err" id="wErr" role="alert"></p>
      <button class="btn hot">يلا نبدأ</button>
      <p class="small">مفيش حاجة بتتحفظ على الموقع ولا على أي سيرفر. كلامك بيفضل في الصفحة دي لحد ما تقفلها أو تعمل ريفريش.</p>
    </form></main>`;
  $("#who").onsubmit = e => {
    e.preventDefault();
    const name = $("#wName").value.trim(), brand = $("#wBrand").value.trim();
    const raw = toLatin($("#wPhone").value).replace(/[\s().-]/g, "");
    const err = t => { $("#wErr").textContent = t; };
    if (name.length < 2) return err("اكتب اسمك.");
    if (!brand) return err("اكتب اسم البراند.");
    if (!/^(\+|00)?\d{8,15}$/.test(raw)) return err("اكتب رقم صحيح، ويفضّل بكود الدولة.");
    const phone = /^0\d/.test(raw) ? raw : "+" + raw.replace(/^\+|^00/, "");
    S.who = { name, brand, phone, love: $("#wLove").value.trim(), ok: $("#wOk").checked };
    play();
  };
}

// ---------- 2. play ----------
function play() {
  app().innerHTML = `<div class="play">
    <header class="room-top"><a class="logo" href="playground.html">Alyaa<span>.</span></a>
      <h1>${esc(S.who.brand)}</h1><span class="count" id="cnt"></span>
      <button class="btn" id="screen" title="شباك فيه الكارت بس، تكبّره على شاشة تانية أو تشاركه في Zoom">شاشة الكروت</button>
</header>
    <div class="play-body">
      <aside class="deck" id="deck"></aside>
      <main class="now" id="now"></main>
    </div></div>`;
  $("#screen").onclick = openScreen;
  pdfFonts();
  drawDeck(); pick(CARDS[0].id);
}
function drawDeck() {
  const list = CARDS.filter(c => !S.filter || c.category === CATS[S.filter - 1]);
  $("#deck").innerHTML = `<div class="tabs" role="tablist">${["الكل", ...CATS].map((c, i) => `<button role="tab" aria-selected="${i === S.filter}" data-f="${i}">${esc(c)}</button>`).join("")}</div>
    <div class="card-grid">${list.map(c => `<button class="mini-card${(S.ans[c.id] || "").trim() ? " done" : ""}" data-open="${c.id}" ${c.id === S.cur ? 'aria-current="true"' : ""}><b>${suitOf(c)}</b><span>${esc(c.title)}</span><small>${esc(c.category)}</small></button>`).join("")}</div>`;
  $("#deck").onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.f) { S.filter = +b.dataset.f; drawDeck(); }
    else if (b.dataset.open) { pick(+b.dataset.open); if (matchMedia("(max-width:900px)").matches) $("#now").scrollIntoView({ behavior: "smooth" }); }
  };
}
function count() {
  const n = answered().length;
  $("#cnt").textContent = n ? `جاوبت على ${arNum(n)} من ${arNum(CARDS.length)}` : "";
}
function pick(id) {
  mic.stop();
  S.cur = id; const c = CARDS.find(x => x.id === id), i = CARDS.indexOf(c);
  bus && bus.postMessage({ card: { id: c.id, category: c.category, title: c.title, opening: c.opening } });
  $("#now").innerHTML = `${bigCard(c)}
    <details class="card-chat"><summary>دردشة مع عليا</summary><p>${esc(c.chat)}</p></details>
    <label class="ans"><span>اللي قلته</span><textarea id="ans" rows="6" maxlength="4000" placeholder="اكتب هنا… أو دوس على المايك واتكلم">${esc(S.ans[id] || "")}</textarea></label>
    <p class="interim" id="interim" aria-live="polite"></p>
    <div class="row">
      ${mic.ok ? `<button class="btn mic" id="mic" aria-pressed="false">● اتكلم</button>` : `<span class="small">المايك مش مدعوم على المتصفح ده. اكتب، أو افتح الصفحة على Chrome أو Safari.</span>`}
      <span class="grow"></span>
      <button class="btn" id="prev" ${i === 0 ? "disabled" : ""}>→ اللي قبله</button>
      <button class="btn" id="next" ${i === CARDS.length - 1 ? "disabled" : ""}>اللي بعده ←</button>
    </div>
    <button class="send-big" id="send">ابعت لعليا<small>بيتبعت كل اللي جاوبته لحد دلوقتي، في ملف PDF واحد</small></button>
    <p class="sent-note" id="sentNote" role="status"></p>
    ${mic.ok ? `<p class="small">المايك بيحوّل كلامك لنص عن طريق خدمة الإملاء بتاعة المتصفح (Google في Chrome وApple في Safari). مفيش تسجيل صوت بيتحفظ.</p>` : ""}`;
  const ta = $("#ans");
  ta.oninput = () => { S.ans[id] = ta.value; S.sent = false; count(); markDone(); };
  $("#send").onclick = sendPdf;
  $("#prev").onclick = () => pick(CARDS[i - 1].id);
  $("#next").onclick = () => pick(CARDS[i + 1].id);
  if ($("#mic")) $("#mic").onclick = () => mic.on ? mic.stop() : mic.start(ta);
  document.querySelectorAll("#deck [data-open]").forEach(b => b.toggleAttribute("aria-current", +b.dataset.open === id));
  count();
}
function markDone() { const b = $(`#deck [data-open="${S.cur}"]`); if (b) b.classList.toggle("done", !!(S.ans[S.cur] || "").trim()); }

// ---------- dictation (browser speech recognition, Egyptian Arabic) ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const mic = { ok: !!SR, on: false, r: null, ta: null,
  start(ta) {
    this.ta = ta; this.on = true;
    const r = new SR(); this.r = r;
    r.lang = "ar-EG"; r.continuous = true; r.interimResults = true;
    r.onresult = e => {
      let fin = "", mid = "";
      for (let k = e.resultIndex; k < e.results.length; k++) (e.results[k].isFinal ? (fin += e.results[k][0].transcript) : (mid += e.results[k][0].transcript));
      if (fin.trim()) { const t = this.ta; t.value = (t.value.trim() ? t.value.replace(/\s*$/, " ") : "") + fin.trim(); t.dispatchEvent(new Event("input")); }
      const im = $("#interim"); if (im) im.textContent = mid;
    };
    r.onerror = e => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") { toast("المايك مقفول. اسمح للمتصفح يستخدمه، أو اكتب."); this.stop(); }
      else if (e.error === "network") { toast("الإملاء محتاج نت. اكتب لحد ما النت يرجع."); this.stop(); }
    };
    r.onend = () => { if (this.on && this.r === r) { try { r.start(); } catch { this.stop(); } } };   // Chrome stops after silence: keep going
    try { r.start(); } catch { this.stop(); return; }
    this.paint();
  },
  stop() { this.on = false; const r = this.r; this.r = null; try { r && r.stop(); } catch {} const im = $("#interim"); if (im) im.textContent = ""; this.paint(); },
  paint() { const b = $("#mic"); if (!b) return; b.classList.toggle("on", this.on); b.setAttribute("aria-pressed", this.on); b.textContent = this.on ? "■ وقّف المايك" : "● اتكلم"; },
};

// ---------- cards screen: a second window with the card only (same browser, no server) ----------
function openScreen() {
  const w = window.open("meet.html?view=cards", "kwh_cards", "popup,width=1200,height=760");
  if (!w) return toast("المتصفح منع الشباك. اسمح بالـpop-ups للموقع وجرّب تاني.");
  const c = CARDS.find(x => x.id === S.cur);
  setTimeout(() => bus && bus.postMessage({ card: { id: c.id, category: c.category, title: c.title, opening: c.opening } }), 600);
  toast("في Zoom اعمل Share للشباك ده بس.");
}
function cardsScreen() {
  document.body.classList.add("display-mode");
  app().innerHTML = `<div class="display"><div class="stage" id="stage"><div class="center"><h1>خد وهات<span>.</span></h1><p class="lede">الكارت هيظهر هنا.</p></div></div></div>`;
  if (!bus) { $("#stage").innerHTML = `<div class="center"><p class="lede">المتصفح ده مش بيدعم شاشة الكروت. استخدم Chrome أو Safari.</p></div>`; return; }
  bus.onmessage = e => { const c = e.data && e.data.card; if (c && c.title) $("#stage").innerHTML = bigCard(c); };
}

// ---------- 3. send: one PDF with everything, downloaded on the device and sent to Alyaa ----------
const FONT_UI = '"Readex Pro","Alexandria",system-ui,sans-serif', FONT_HEAD = '"Marhey","Alexandria",system-ui,sans-serif';
function pdfFonts() { try { ["400 30px", "600 30px"].forEach(w => document.fonts.load(`${w} "Readex Pro"`, "عليا")); document.fonts.load('700 40px "Marhey"', "عليا"); } catch {} }
function pdfPages() {
  const W = 1654, H = 2339, M = 130, X = W - M, MAXW = W - 2 * M;   // A4 at 200 dpi
  const INK = "#1a1917", PINK = "#fe6bc7", PUR = "#7a5fd9", GREY = "#6b6862", PAPER = "#fbf9f6";
  const pages = []; let cv, ctx, y;
  const page = () => {
    cv = document.createElement("canvas"); cv.width = W; cv.height = H; ctx = cv.getContext("2d");
    ctx.fillStyle = PAPER; ctx.fillRect(0, 0, W, H); ctx.fillStyle = PINK; ctx.fillRect(0, 0, W, 14);
    ctx.direction = "rtl"; ctx.textAlign = "right"; ctx.textBaseline = "alphabetic"; pages.push(cv); y = M + 20;
  };
  const font = (px, w = 400, head = false) => { ctx.font = `${w} ${px}px ${head ? FONT_HEAD : FONT_UI}`; };
  const lines = (txt, maxw) => {
    const out = [];
    String(txt).split(/\n/).forEach(par => {
      const words = par.split(/\s+/).filter(Boolean); let cur = "";
      if (!words.length) { out.push(""); return; }
      for (const w of words) {
        const t = cur ? cur + " " + w : w;
        if (ctx.measureText(t).width <= maxw || !cur) cur = t; else { out.push(cur); cur = w; }
        while (ctx.measureText(cur).width > maxw && cur.length > 1) {        // one very long word
          let k = cur.length; while (k > 1 && ctx.measureText(cur.slice(0, k)).width > maxw) k--;
          out.push(cur.slice(0, k)); cur = cur.slice(k);
        }
      }
      out.push(cur);
    });
    return out;
  };
  const para = (txt, px, color, w = 400, head = false, lh = 1.6, maxw = MAXW, x = X) => {
    font(px, w, head); ctx.fillStyle = color;
    for (const l of lines(txt, maxw)) { if (y + px > H - M - 60) { page(); font(px, w, head); ctx.fillStyle = color; } y += px * lh; ctx.fillText(l, x, y); }
  };
  page();
  // header
  font(96, 700, true); ctx.fillStyle = INK; y += 96; ctx.fillText("خد وهات", X, y);
  const tw = ctx.measureText("خد وهات").width; ctx.fillStyle = PINK; ctx.fillText(".", X - tw, y);
  para("إجابات «خد وهات» · دماغ عليا", 34, PUR, 600); y += 30;
  const d = new Date().toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" });
  [["الاسم", S.who.name], ["البراند", S.who.brand], ["الرقم", S.who.phone], ["التاريخ", d], ["عدد الكروت", arNum(answered().length) + " من " + arNum(CARDS.length)]]
    .forEach(([k, v]) => { font(34, 600); ctx.fillStyle = GREY; y += 56; ctx.fillText(k + ":", X, y); const kw = ctx.measureText(k + ": ").width; font(34, 400); ctx.fillStyle = INK; ctx.fillText(v, X - kw, y); });
  if (S.who.love) {
    y += 40; font(32, 400); const L = lines(S.who.love, MAXW - 80), h = 70 + L.length * 52 + 30;
    ctx.fillStyle = "rgba(254,107,199,.12)"; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(M, y, MAXW, h, 28) : ctx.rect(M, y, MAXW, h); ctx.fill();
    font(30, 600); ctx.fillStyle = PINK; ctx.fillText("♥ كلام لعليا" + (S.who.ok ? " · موافق على النشر باسمه" : " · مش للنشر"), X - 40, y + 56);
    font(32, 400); ctx.fillStyle = INK; L.forEach((l, k) => ctx.fillText(l, X - 40, y + 56 + 52 * (k + 1)));
    y += h;
  }
  y += 50; ctx.fillStyle = INK; ctx.fillRect(M, y, MAXW, 3); y += 20;
  // answers
  const done = answered();
  if (!done.length) para("لسه مفيش إجابات على الكروت.", 34, GREY);
  done.forEach(c => {
    if (y > H - M - 340) page();
    y += 50; para(`${suitOf(c)}  ${c.title}`, 50, INK, 700, true, 1.35);
    para(c.opening, 28, GREY, 400, false, 1.55);
    y += 10; para(S.ans[c.id].trim(), 34, INK, 400, false, 1.7);
    y += 30; ctx.fillStyle = "rgba(26,25,23,.12)"; ctx.fillRect(M, y, MAXW, 2);
  });
  // footers
  pages.forEach((p, k) => {
    const c = p.getContext("2d"); c.direction = "rtl"; c.textAlign = "right"; c.font = `400 26px ${FONT_UI}`; c.fillStyle = GREY;
    c.fillText("دماغ عليا · alyaa-mohamed.github.io/Dmaa8_3alyaa", X, H - 70);
    c.direction = "ltr"; c.textAlign = "left"; c.fillText(`${k + 1} / ${pages.length}`, M, H - 70);
  });
  return pages;
}
function pdfBytes(pages) {           // tiny PDF writer: one JPEG per A4 page
  const enc = new TextEncoder(), parts = [], offs = []; let len = 0;
  const put = x => { const b = typeof x === "string" ? enc.encode(x) : x; parts.push(b); len += b.length; };
  const obj = (n, body) => { offs[n] = len; put(`${n} 0 obj\n`); body(); put("\nendobj\n"); };
  const n = pages.length, PW = 595.28, PH = 841.89;
  put("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
  obj(1, () => put("<< /Type /Catalog /Pages 2 0 R >>"));
  obj(2, () => put(`<< /Type /Pages /Count ${n} /Kids [${pages.map((_, i) => `${3 + i * 3} 0 R`).join(" ")}] >>`));
  pages.forEach((cv, i) => {
    const pg = 3 + i * 3, ct = pg + 1, im = pg + 2;
    const jpg = Uint8Array.from(atob(cv.toDataURL("image/jpeg", 0.9).split(",")[1]), ch => ch.charCodeAt(0));
    const cs = `q ${PW} 0 0 ${PH} 0 0 cm /Im0 Do Q`;
    obj(pg, () => put(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /Im0 ${im} 0 R >> >> /Contents ${ct} 0 R >>`));
    obj(ct, () => { put(`<< /Length ${cs.length} >>\nstream\n`); put(cs); put("\nendstream"); });
    obj(im, () => { put(`<< /Type /XObject /Subtype /Image /Width ${cv.width} /Height ${cv.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`); put(jpg); put("\nendstream"); });
  });
  const total = 3 + n * 3, xref = len;
  put(`xref\n0 ${total}\n0000000000 65535 f \n` + offs.slice(1).map(o => String(o).padStart(10, "0") + " 00000 n \n").join(""));
  put(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
  return new Blob(parts, { type: "application/pdf" });
}
function sendPdf() {
  mic.stop();
  const blob = pdfBytes(pdfPages());
  const safe = S.who.brand.replace(/[\\/:*?"<>|]+/g, "").trim() || "brand";
  const fname = `خد-وهات-${safe}.pdf`, file = new File([blob], fname, { type: "application/pdf" });
  // 1) a copy for the person, in their downloads
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = fname; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  const n = answered().length, note = $("#sentNote");
  const msg = `أهلًا يا عليا، دي إجاباتي في «خد وهات».\nالاسم: ${S.who.name}\nالبراند: ${S.who.brand}\nالرقم: ${S.who.phone}${S.who.love ? "\n♥ كلام لعليا: " + S.who.love + (S.who.ok ? "\n(موافق تنشريه باسمي)" : "") : ""}\nجاوبت على ${arNum(n)} كارت، والإجابات كلها في ملف PDF.`;
  const wa = () => window.open(`https://wa.me/${ALYAA_WA}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  const phone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  S.sent = true;
  // 2) to Alyaa: on phones the file itself goes through the share sheet; elsewhere WhatsApp opens with the message and the file is attached from downloads
  if (phone && navigator.canShare && navigator.canShare({ files: [file] })) {
    navigator.share({ files: [file], title: "خد وهات", text: msg + `\n\nلعلياء محمد على واتساب: +${ALYAA_WA}` })
      .then(() => { if (note) note.textContent = "اتبعت. ونسخة من الملف نزلت عندك."; })
      .catch(() => { wa(); if (note) note.textContent = "الملف نزل عندك. ارفقه في شات واتساب اللي اتفتح."; });
    if (note) note.textContent = "اختار واتساب، وبعدين علياء محمد.";
  } else {
    wa();
    if (note) note.textContent = "الملف نزل عندك في التنزيلات. ارفقه في شات واتساب اللي اتفتح مع عليا.";
  }
}

// ---------- boot ----------
(async function boot() {
  try { CARDS = await (await fetch("assets/meetings/cards.json", { cache: "no-cache" })).json(); }
  catch { app().innerHTML = `<div class="center"><h1>خد وهات<span>.</span></h1><p class="lede">الكروت ما اتحمّلتش. اتأكد من النت وجرّب تاني.</p></div>`; return; }
  if (new URLSearchParams(location.search).get("view") === "cards") return cardsScreen();
  start();
})();
})();

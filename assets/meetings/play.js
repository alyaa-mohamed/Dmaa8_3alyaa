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
addEventListener("beforeunload", e => { if (answered().length && !S.sent) { e.preventDefault(); e.returnValue = ""; } });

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
      <p class="err" id="wErr" role="alert"></p>
      <button class="btn hot">يلا نبدأ</button>
      <p class="small">مفيش حاجة بتتحفظ على الموقع ولا على أي سيرفر. الكلام بيفضل في الصفحة دي لحد ما تبعته لعليا، وبعدها بيتمسح.</p>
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
    S.who = { name, brand, phone };
    play();
  };
}

// ---------- 2. play ----------
function play() {
  app().innerHTML = `<div class="play">
    <header class="room-top"><a class="logo" href="playground.html">Alyaa<span>.</span></a>
      <h1>${esc(S.who.brand)}</h1><span class="count" id="cnt"></span>
      <button class="btn" id="screen" title="شباك فيه الكارت بس، تكبّره على شاشة تانية أو تشاركه في Zoom">شاشة الكروت</button>
      <button class="btn hot" id="send" disabled>ابعت لعليا</button></header>
    <div class="play-body">
      <aside class="deck" id="deck"></aside>
      <main class="now" id="now"></main>
    </div></div>`;
  $("#screen").onclick = openScreen;
  $("#send").onclick = sendModal;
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
  $("#send").disabled = !n;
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
    ${mic.ok ? `<p class="small">المايك بيحوّل كلامك لنص عن طريق خدمة الإملاء بتاعة المتصفح (Google في Chrome وApple في Safari). مفيش تسجيل صوت بيتحفظ.</p>` : ""}`;
  const ta = $("#ans");
  ta.oninput = () => { S.ans[id] = ta.value; count(); markDone(); };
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

// ---------- 3. send everything to WhatsApp, then wipe ----------
function buildParts() {
  const d = new Date().toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" });
  const head = `أهلًا يا عليا، دي إجاباتي في «خد وهات».\nالاسم: ${S.who.name}\nالبراند: ${S.who.brand}\nالرقم: ${S.who.phone}\nالتاريخ: ${d}`;
  const blocks = answered().map(c => `${suitOf(c)} ${c.title}\n${S.ans[c.id].trim()}`);
  // keep each WhatsApp link around 7k encoded chars: long links fail to open on some phones
  const LIM = 7000, len = t => encodeURIComponent(t).length, fits = (a, b) => len(a + "\n\n" + b) < LIM - 300;
  const parts = []; let cur = head;
  for (let b of blocks) {
    while (len(b) > LIM - 600) {                        // one very long answer: cut it on a space
      let lo = 50, hi = b.length;
      while (lo < hi) { const mid = (lo + hi + 1) >> 1; len(b.slice(0, mid)) < LIM - 600 ? lo = mid : hi = mid - 1; }
      let cut = b.lastIndexOf(" ", lo); if (cut < lo / 2) cut = lo;
      const piece = b.slice(0, cut) + " …";
      if (cur && !fits(cur, piece)) { parts.push(cur); cur = ""; }
      cur += (cur ? "\n\n" : "") + piece; b = "… " + b.slice(cut).trim();
    }
    if (cur && !fits(cur, b)) { parts.push(cur); cur = ""; }
    cur += (cur ? "\n\n" : "") + b;
  }
  if (cur) parts.push(cur);
  if (parts.length > 1) parts.forEach((p, i) => parts[i] = `(${arNum(i + 1)}/${arNum(parts.length)}) ${S.who.name} · ${S.who.brand}\n` + p);
  return parts;
}
function sendModal() {
  mic.stop();
  const parts = buildParts(), full = parts.join("\n\n");
  const m = document.createElement("div"); m.className = "modal";
  m.innerHTML = `<div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="mt">
    <h2 id="mt">ابعت لعليا<span>.</span></h2>
    <p>${parts.length > 1 ? `الكلام طويل، فقسّمناه لـ${arNum(parts.length)} رسايل. ابعتهم بالترتيب: كل زرار بيفتح واتساب والرسالة جاهزة، وإنت تدوس إرسال.` : "الزرار بيفتح واتساب والرسالة جاهزة، وإنت تدوس إرسال."}</p>
    <pre class="preview" tabindex="0">${esc(full)}</pre>
    <div class="row">${parts.map((p, i) => `<button class="btn hot" data-part="${i}">${parts.length > 1 ? `ابعت رسالة ${arNum(i + 1)}` : "افتح واتساب"}</button>`).join("")}
      <button class="btn" id="copy">انسخ الكلام كله</button></div>
    <div class="row"><button class="btn" id="done" ${parts.length ? "" : "disabled"}>بعتّ، امسح كل حاجة</button><button class="link" id="back">رجوع للكروت</button></div></div>`;
  document.body.appendChild(m);
  const sent = new Set();
  m.onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.part) {
      const i = +b.dataset.part; window.open(`https://wa.me/${ALYAA_WA}?text=${encodeURIComponent(parts[i])}`, "_blank", "noopener");
      sent.add(i); b.textContent = "✓ " + b.textContent.replace(/^✓ /, ""); b.classList.remove("hot");
    } else if (b.id === "copy") { navigator.clipboard?.writeText(full).then(() => toast("اتنسخ."), () => toast("النسخ مش متاح. علّم على النص وانسخه.")); }
    else if (b.id === "back") m.remove();
    else if (b.id === "done") {
      if (sent.size < parts.length && !confirm("لسه ما فتحتش كل الرسايل. أكيد عايز تمسح؟")) return;
      S.sent = true; S.ans = {}; S.who = null; m.remove();
      bus && bus.postMessage({ card: null });
      app().innerHTML = `<div class="center"><h1>وصلت لعليا<span>.</span></h1><p class="lede">شكرًا إنك حكيت. عليا هتكلمك قريب.</p><p class="small">كل الكلام اتمسح من الصفحة.</p><div class="row" style="justify-content:center"><button class="btn" id="again">قعدة جديدة</button><a class="btn" href="index.html">الموقع</a></div></div>`;
      $("#again").onclick = start;
    }
  };
  addEventListener("keydown", function esc_(e) { if (e.key === "Escape") { m.remove(); removeEventListener("keydown", esc_); } });
}

// ---------- boot ----------
(async function boot() {
  try { CARDS = await (await fetch("assets/meetings/cards.json", { cache: "no-cache" })).json(); }
  catch { app().innerHTML = `<div class="center"><h1>خد وهات<span>.</span></h1><p class="lede">الكروت ما اتحمّلتش. اتأكد من النت وجرّب تاني.</p></div>`; return; }
  if (new URLSearchParams(location.search).get("view") === "cards") return cardsScreen();
  start();
})();
})();

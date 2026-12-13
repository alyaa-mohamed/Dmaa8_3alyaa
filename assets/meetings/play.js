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
const S = { who: null, cur: null, ans: {}, filter: 0, sent: false, mode: "q", topics: { "♥": [], "♦": [], "♣": [], "♠": [] }, ideas: [], deal: null, seen: new Set() };
const answered = () => CARDS.filter(c => (S.ans[c.id] || "").trim());
addEventListener("beforeunload", e => { if (S.who && (answered().length || S.ideas.length) && !S.sent) { e.preventDefault(); e.returnValue = ""; } });

// ---------- 1. who ----------
function start() {
  S.who = null; S.cur = null; S.ans = {}; S.sent = false; S.mode = "q"; S.topics = { "♥": [], "♦": [], "♣": [], "♠": [] }; S.ideas = []; S.deal = null; S.seen = new Set();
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
    S.who = { name, brand, phone, love: "" };
    play();
  };
}

// ---------- 2. play ----------
function play() {
  app().innerHTML = `<div class="play">
    <header class="room-top"><a class="logo" href="playground.html">Alyaa<span>.</span></a>
      <h1>${esc(S.who.brand)}</h1>
      <nav class="modes" role="tablist" aria-label="الألعاب"><button role="tab" data-mode="q" aria-selected="true">٤٢ سؤال</button><button role="tab" data-mode="i" aria-selected="false">ماكينة الأفكار</button></nav>
      <span class="count" id="cnt"></span>
      <button class="btn" id="screen" title="شباك فيه الكارت بس، تكبّره على شاشة تانية أو تشاركه في Zoom">شاشة الكروت</button>
</header>
    <div class="play-body">
      <aside class="deck" id="deck"></aside>
      <main class="now" id="now"></main>
    </div></div>`;
  $("#screen").onclick = openScreen;
  document.querySelector(".modes").onclick = e => { const b = e.target.closest("[data-mode]"); if (b) setMode(b.dataset.mode); };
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
  const k = S.ideas.length, parts = [];
  if (n) parts.push(`جاوبت على ${arNum(n)} من ${arNum(CARDS.length)}`);
  if (k) parts.push(`${arNum(k)} فكرة في إيدك`);
  $("#cnt").textContent = parts.join(" · ");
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


// ---------- game 2: «ماكينة الأفكار» — the client's deck × angle cards = content ideas ----------
const ELEMENTS = [
  { s: "♥", t: "نفسه في إيه", hint: "زبونك بيحلم بإيه؟ النتيجة اللي عايز يوصلها", ex: "بوكيه يفرّح مامته" },
  { s: "♦", t: "إيه اللي واجعه", hint: "مشكلة بيعاني منها النهارده", ex: "الورد بيدبل بسرعة" },
  { s: "♣", t: "خايف من إيه", hint: "حاجة قلقان إنها تحصل", ex: "الطلب ييجي متأخر عن المعاد" },
  { s: "♠", t: "فاكر إيه غلط", hint: "حاجة مصدقها وهي مش صح", ex: "الورد الحلو لازم يبقى غالي" },
];
const ANGLES = [
  { id: "myth",   t: "أسطورة وحقيقة",     p: x => `الناس مصدقة حاجة عن «${x}». قولها، وبعدها الحقيقة في سطر.` },
  { id: "before", t: "قبل وبعد",          p: x => `صورتين جنب بعض: «${x}» كان شكله إيه قبلك، وبقى إيه معاك.` },
  { id: "oops",   t: "الغلطة المشهورة",    p: x => `أشهر غلطة الناس بتعملها مع «${x}»، وإزاي يتفادوها في خطوة.` },
  { id: "ask",    t: "زبون سأل",           p: x => `حط سؤال زبون عن «${x}» زي ما اتكتب، ورد عليه كإنك بتكلمه.` },
  { id: "behind", t: "ورا الكاميرا",       p: x => `ورّي اللي بيحصل عندكم في الكواليس لما الموضوع يبقى «${x}».` },
  { id: "film",   t: "مشهد من فيلم",       p: x => `مشهد من فيلم مصري الناس حافظاه يشبه «${x}». حطه، وقول الدرس.` },
  { id: "versus", t: "ده ولا ده",          p: x => `طريقتين للتعامل مع «${x}». حطهم قصاد بعض وسيب الناس تختار.` },
  { id: "three",  t: "٣ حاجات",            p: x => `٣ حاجات محدش بيقولها عن «${x}».` },
  { id: "voice",  t: "بلسان الزبون",       p: x => `ابدأ بجملة الزبون نفسه: «${x}»… وبعدين رد عليه انت.` },
  { id: "quiz",   t: "اختبار صغير",        p: x => `سؤالين بس: تعرف قد إيه عن «${x}»؟ والإجابة في آخر سلايد.` },
  { id: "story",  t: "حكاية زبون",         p: x => `حكاية زبون حقيقي كان عنده «${x}»، وحصل إيه بعدها.` },
  { id: "sound",  t: "صوت واحد",           p: x => `فيديو قصير بصوت واحد بس (خبطة، فتحة باب، ضحكة) يحكي «${x}» من غير كلام.` },
];
const allTopics = () => ELEMENTS.flatMap(e => S.topics[e.s].map(t => ({ s: e.s, t })));
const ideaKey = d => d.s + "|" + d.t + "|" + d.a;
function setMode(m) {
  S.mode = m; mic.stop();
  document.querySelectorAll(".modes [data-mode]").forEach(b => b.setAttribute("aria-selected", b.dataset.mode === m));
  document.querySelector(".play").classList.toggle("ideas-on", m === "i");
  if (m === "q") { drawDeck(); pick(S.cur || CARDS[0].id); } else machine();
}
function machine() {
  const n = allTopics().length;
  $("#now").innerHTML = `<section class="im">
    <header class="im-head"><h2>ماكينة الأفكار<span>.</span></h2>
      <p>اكتب كام حاجة عن زبونك في كل نوع. الماكينة بتخلط كل حاجة منهم مع زاوية، وتطلعلك فكرة بوست. ${n ? `<b>من كوتشينتك ممكن يطلع ${arNum(n * ANGLES.length)} فكرة.</b>` : ""}</p></header>
    <div class="im-suits">${ELEMENTS.map(e => `<div class="im-suit" data-s="${e.s}"><h3><i>${e.s}</i> ${esc(e.t)}</h3><p class="small">${esc(e.hint)}</p>
      <ul>${S.topics[e.s].map((t, k) => `<li><span dir="auto">${esc(t)}</span><button class="x" data-del="${e.s}|${k}" aria-label="شيل">×</button></li>`).join("")}</ul>
      ${S.topics[e.s].length < 5 ? `<form data-add="${e.s}" class="row"><input maxlength="60" placeholder="مثلًا: ${esc(e.ex)}" aria-label="${esc(e.t)}"><button class="btn">ضيف</button></form>` : `<p class="small">٥ كفاية لـ${e.s}</p>`}</div>`).join("")}</div>
    <div class="im-deal">${dealView()}</div>
    ${S.ideas.length ? `<div class="im-hand"><h3>إيدك <span>${arNum(S.ideas.length)}</span></h3><ol>${S.ideas.map((d, k) => `<li><b>${d.s} ${esc(ANGLES.find(a => a.id === d.a).t)}</b> <span dir="auto">${esc(ANGLES.find(a => a.id === d.a).p(d.t))}</span><button class="x" data-drop="${k}" aria-label="شيل الفكرة">×</button></li>`).join("")}</ol></div>` : ""}
    <button class="send-big" id="send">ابعت لعليا<small>الإجابات والأفكار اللي في إيدك، في ملف PDF واحد</small></button>
    <p class="sent-note" id="sentNote" role="status"></p></section>`;
  const root = $(".im");
  root.onsubmit = e => { e.preventDefault(); const f = e.target.closest("[data-add]"), v = f.querySelector("input").value.trim(); if (!v) return;
    const L = S.topics[f.dataset.add]; if (L.length < 5 && !L.includes(v)) L.push(v); S.sent = false; machine(); const nf = $(`[data-add="${f.dataset.add}"] input`); nf && nf.focus(); };
  root.onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.del) { const [su, k] = b.dataset.del.split("|"); S.topics[su].splice(+k, 1); if (S.deal && S.deal.s === su) S.deal = null; machine(); }
    else if (b.dataset.drop) { S.ideas.splice(+b.dataset.drop, 1); count(); machine(); }
    else if (b.id === "dealBtn" || b.id === "nextIdea") { deal(); }
    else if (b.id === "otherAngle") { deal(true); }
    else if (b.id === "keepIdea") { if (S.deal && !S.ideas.some(d => ideaKey(d) === ideaKey(S.deal))) S.ideas.push({ ...S.deal }); S.sent = false; deal(false, true); machine(); const pr = $(".im-pair"); pr && pr.classList.add("flip"); }
    else if (b.id === "send") sendPdf();
  };
  count();
}
function deal(sameTopic, quiet) {
  const T = allTopics(); if (!T.length) return;
  const kept = new Set(S.ideas.map(ideaKey));
  let pool = [];
  T.forEach(tp => ANGLES.forEach(a => { const d = { s: tp.s, t: tp.t, a: a.id }; if (!kept.has(ideaKey(d)) && !S.seen.has(ideaKey(d))) pool.push(d); }));
  if (sameTopic && S.deal) pool = pool.filter(d => d.s === S.deal.s && d.t === S.deal.t);
  if (!pool.length) { if (!S.seen.size) { S.deal = null; return; } S.seen.clear(); return deal(sameTopic, quiet); }
  if (!sameTopic && S.deal) { const other = pool.filter(d => d.t !== S.deal.t); if (other.length) pool = other; }   // move to another topic each time
  S.deal = pool[Math.floor(Math.random() * pool.length)]; S.seen.add(ideaKey(S.deal));
  { const an = ANGLES.find(x => x.id === S.deal.a); bus && bus.postMessage({ card: { id: 1, category: "ماكينة الأفكار · " + an.t, title: S.deal.t, opening: an.p(S.deal.t) } }); }
  if (!quiet) $(".im-deal").innerHTML = dealView(true);
}
function dealView(flip) {
  if (!allTopics().length) return `<div class="im-empty"><p>ضيف حاجة واحدة على الأقل فوق، وبعدين اسحب.</p></div>`;
  if (!S.deal) return `<button class="btn hot im-go" id="dealBtn">اسحب فكرة 🃏</button>`;
  const a = ANGLES.find(x => x.id === S.deal.a), el = ELEMENTS.find(e => e.s === S.deal.s);
  return `<div class="im-pair${flip ? " flip" : ""}">
      <article class="im-card c1"><span class="corner">${S.deal.s}</span><small>${esc(el.t)}</small><h4 dir="auto">${esc(S.deal.t)}</h4><span class="corner b">${S.deal.s}</span></article>
      <span class="im-x" aria-hidden="true">×</span>
      <article class="im-card c2"><span class="corner">★</span><small>زاوية</small><h4>${esc(a.t)}</h4><span class="corner b">★</span></article>
    </div>
    <p class="im-idea" dir="auto">${esc(a.p(S.deal.t))}</p>
    <div class="row im-acts"><button class="btn hot" id="keepIdea">♥ خليها في إيدي</button><button class="btn" id="otherAngle">نفس الحاجة، زاوية تانية</button><button class="btn" id="nextIdea">اللي بعدها ←</button></div>`;
}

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
function pdfFonts() { const q = () => {}; try { ["400 30px", "600 30px"].forEach(w => document.fonts.load(`${w} "Readex Pro"`, "عليا").catch(q)); document.fonts.load('700 40px "Marhey"', "عليا").catch(q); } catch {} }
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
  [["الاسم", S.who.name], ["البراند", S.who.brand], ["الرقم", S.who.phone], ["التاريخ", d], ["عدد الكروت", arNum(answered().length) + " من " + arNum(CARDS.length)], ...(S.ideas.length ? [["الأفكار", arNum(S.ideas.length) + " فكرة"]] : [])]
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
  if (!done.length && !S.ideas.length) para("لسه مفيش إجابات على الكروت.", 34, GREY);
  done.forEach(c => {
    if (y > H - M - 340) page();
    y += 50; para(`${suitOf(c)}  ${c.title}`, 50, INK, 700, true, 1.35);
    para(c.opening, 28, GREY, 400, false, 1.55);
    y += 10; para(S.ans[c.id].trim(), 34, INK, 400, false, 1.7);
    y += 30; ctx.fillStyle = "rgba(26,25,23,.12)"; ctx.fillRect(M, y, MAXW, 2);
  });
  // ideas: printed as a hand of playing cards, two per row, slightly tilted
  if (S.ideas.length) {
    page();
    font(84, 700, true); ctx.fillStyle = INK; y += 84; ctx.fillText("إيد الأفكار", X, y);
    const hw = ctx.measureText("إيد الأفكار").width; ctx.fillStyle = PINK; ctx.fillText(".", X - hw, y);
    para(`${arNum(S.ideas.length)} فكرة طلعت من كوتشينة ${S.who.brand}. كل كارت = بوست.`, 32, PUR, 600); y += 40;
    const GAP = 56, CW = (MAXW - GAP) / 2, CH = 540, tilts = [-1.4, 1.1, 0.9, -1.2, 1.3, -0.8];
    S.ideas.forEach((d, k) => {
      const col = k % 2;
      if (col === 0 && y + CH > H - M - 80) { page(); y += 20; }
      const a = ANGLES.find(x => x.id === d.a), el = ELEMENTS.find(e => e.s === d.s);
      const cx = X - col * (CW + GAP) - CW, cy = y;           // card box (left x, top y); first card on the right
      ctx.save(); ctx.translate(cx + CW / 2, cy + CH / 2); ctx.rotate(tilts[k % tilts.length] * Math.PI / 180); ctx.translate(-CW / 2, -CH / 2);
      ctx.fillStyle = "rgba(26,25,23,.10)"; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(10, 16, CW, CH, 40) : ctx.rect(10, 16, CW, CH); ctx.fill();
      ctx.fillStyle = "#fffdf9"; ctx.strokeStyle = PINK; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(0, 0, CW, CH, 40) : ctx.rect(0, 0, CW, CH); ctx.fill(); ctx.stroke();
      ctx.direction = "rtl"; ctx.textAlign = "right"; const R = CW - 48;
      ctx.font = `700 54px ${FONT_HEAD}`; ctx.fillStyle = PINK; ctx.fillText(d.s, R, 78);
      ctx.save(); ctx.translate(48, CH - 40); ctx.rotate(Math.PI); ctx.textAlign = "right"; ctx.fillText(d.s, 0, 0); ctx.restore();
      ctx.font = `400 26px ${FONT_UI}`; ctx.fillStyle = GREY; ctx.fillText(`${el.t} · ${a.t}`, R - 60, 72);
      let fy = 150; ctx.font = `700 46px ${FONT_HEAD}`; ctx.fillStyle = INK;
      for (const l of lines(`«${d.t}»`, CW - 96).slice(0, 3)) { ctx.fillText(l, R, fy); fy += 64; }
      fy += 10; ctx.fillStyle = PUR; ctx.fillRect(R - 90, fy - 20, 90, 6); fy += 36;
      let px = 36; ctx.font = `400 ${px}px ${FONT_UI}`; let L = lines(a.p(d.t), CW - 96);
      while (fy + L.length * px * 1.55 > CH - 70 && px > 22) { px -= 2; ctx.font = `400 ${px}px ${FONT_UI}`; L = lines(a.p(d.t), CW - 96); }
      ctx.fillStyle = INK; L.forEach(l => { fy += px * 1.55; ctx.fillText(l, R, fy); });
      ctx.font = `400 22px ${FONT_UI}`; ctx.fillStyle = GREY; ctx.textAlign = "left"; ctx.direction = "ltr"; ctx.fillText(`#${k + 1}`, 96, CH - 34);
      ctx.restore();
      if (col === 1 || k === S.ideas.length - 1) y += CH + GAP;
    });
  }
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
  const msg = `أهلًا يا عليا، دي إجاباتي في «خد وهات».\nالاسم: ${S.who.name}\nالبراند: ${S.who.brand}\nالرقم: ${S.who.phone}${S.who.love ? "\n♥ كلام لعليا: " + S.who.love + (S.who.ok ? "\n(موافق تنشريه باسمي)" : "") : ""}\nجاوبت على ${arNum(n)} كارت${S.ideas.length ? ` وطلّعت ${arNum(S.ideas.length)} فكرة في ماكينة الأفكار` : ""}، وكله في ملف PDF.`;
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

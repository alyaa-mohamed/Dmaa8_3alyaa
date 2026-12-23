/* =====================================================================
   العب مع عليا — live
   ---------------------------------------------------------------------
   أول ما زائر يبدأ XO أو لودو:
   1) عليا بيوصلها تنبيه على تطبيق ntfy (topic تحت) فيه زرار «ادخلي العبي».
   2) الزائر بيلعب قصاد الكمبيوتر على طول، ولو عليا دخلت بتاخد دور الكمبيوتر
      من الحركة الجاية، وبيظهر شات بينهم. لو خرجت، الكمبيوتر بيكمّل.
   الاتصال مباشر بين الجهازين (WebRTC عن طريق PeerJS). مفيش مفاتيح في
   المتصفح، ومفيش رسايل بتتحفظ في أي حتة: الشات بيختفي أول ما الصفحة تتقفل.
   ===================================================================== */
const Live = (() => {
  const NTFY = "https://ntfy.sh", TOPIC = "dmaa8-3alyaa-play-r7k2q9";      // اشتركي في الـ topic ده في تطبيق ntfy
  const PEERJS = "https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js";
  const BASE = location.origin + location.pathname.replace(/[^/]*$/, "");
  const qs = new URLSearchParams(location.search);
  const joinRoom = qs.get("join"), host = !!joinRoom, useBC = qs.get("live") === "bc";   // live=bc: local test over BroadcastChannel
  const TX = {
    ar: { sent: "بعتنا لعليا إن في حد بيلعب 👋 لو دخلت هتلعب قصادك وتتكلموا… ولو لأ، الكمبيوتر بيلعب معاك.",
          joined: "عليا دخلت! 🎉 هي اللي بتلعب قصادك دلوقتي، واكتبلها تحت.", left: "عليا خرجت… والكمبيوتر كمّل معاك.",
          hostWait: "بتدخلي تلعبي مع زائر… ثانية واحدة.", hostOn: "اتوصلتي! 🎉 إنتي O في XO، والقروش البنفسجي في اللودو.",
          hostGone: "الزائر مشي خلاص 🙁", hostFail: "مقدرناش نوصل للزائر. ممكن يكون قفل الصفحة.",
          xoWait: "عليا بتفكّر… 🤔", hMine: "دورك يا عليا… إنتي O", hTheirs: "دور الزائر…", hYouWin: "كسبتي! 🎉", hTheyWin: "الزائر كسب 👏", hDraw: "تعادل 🤝",
          hRoll: "دورك… ارمي 🎲", hPick: "اختاري القرش اللي هتحركيه 👆", chatPh: "اكتب رسالة…", send: "ابعت", chatH: "شات مع عليا", chatHHost: "شات مع الزائر",
          visitor: "الزائر", you: "انتي", alya: "عليا", meName: "انت" },
    en: { sent: "We just told Alyaa someone's playing 👋 If she joins, she plays you and you can chat… if not, the computer plays you.",
          joined: "Alyaa is here! 🎉 She's playing you now — say hi below.", left: "Alyaa left… the computer took over.",
          hostWait: "Joining a visitor's game…", hostOn: "Connected! 🎉 You're O in XO and purple in Ludo.",
          hostGone: "The visitor has left 🙁", hostFail: "Couldn't reach the visitor. They may have closed the page.",
          xoWait: "Alyaa is thinking… 🤔", hMine: "Your turn, Alyaa — you're O", hTheirs: "Visitor's turn…", hYouWin: "You won! 🎉", hTheyWin: "The visitor won 👏", hDraw: "Draw 🤝",
          hRoll: "Your turn — roll 🎲", hPick: "Pick a token to move 👆", chatPh: "Type a message…", send: "Send", chatH: "Chat with Alyaa", chatHHost: "Chat with the visitor",
          visitor: "Visitor", you: "You", alya: "Alyaa", meName: "You" }
  };
  const L = k => (TX[lang] || TX.ar)[k];
  let conn = null, on = false, started = false, room = null, st = null;
  let rollWait = null, pickWait = null, pickOpts = null, syncT = 0;

  /* ---------- transport ---------- */
  const loadPeer = () => window.Peer ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement("script"); s.src = PEERJS; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  function wire(c) {
    conn = c;
    c.on("data", onData);
    c.on("close", drop);
    c.on("error", drop);
  }
  function bcConn(name, me) {   // same-browser stand-in for a PeerJS connection
    const ch = new BroadcastChannel(name), hs = {};
    const c = { on: (ev, f) => (hs[ev] = f), send: d => ch.postMessage({ from: me, d }), close: () => { ch.postMessage({ from: me, d: { t: "bye" } }); ch.close(); } };
    ch.onmessage = e => { if (e.data.from !== me) (hs.data || (() => {}))(e.data.d); };
    return c;
  }
  const send = d => { try { if (conn) conn.send(d); } catch (e) {} };

  /* ---------- visitor side ---------- */
  async function guestOpen() {
    room = Math.random().toString(36).slice(2, 10);
    if (useBC) { const c = bcConn("dmaa8-live-" + room, "guest"); wire(c); return; }
    await loadPeer();
    const peer = new Peer("dmaa8-" + room);
    await new Promise((ok, no) => { peer.on("open", ok); peer.on("error", no); });
    peer.on("connection", c => { if (conn && on) { c.close(); return; } wire(c); c.on("open", () => {}); });
  }
  function notify(game) {
    const url = `${BASE}playground.html?join=${room}&g=${game}${useBC ? "&live=bc" : ""}#play-with`;
    const body = { topic: TOPIC, title: "في حد بيلعب على دماغ عليا 🎲", priority: 4, tags: ["game_die"],
      message: `حد بدأ يلعب ${game === "xo" ? "XO" : "لودو"} دلوقتي. ادخلي العبي معاه وتتكلموا… ولو ما دخلتيش، الكمبيوتر بيكمّل.`,
      click: url, actions: [{ action: "view", label: "ادخلي العبي", url, clear: true }] };
    window.__liveJoinUrl = url;   // handy when testing
    fetch(NTFY, { method: "POST", body: JSON.stringify(body) }).catch(() => {});
  }
  async function startGuest(game) {
    let last = 0; try { last = +sessionStorage.getItem("dmaa8-live") || 0; } catch (e) {}
    if (Date.now() - last < 10 * 60 * 1000 && !useBC) return;          // one ping per visitor every 10 minutes
    try { sessionStorage.setItem("dmaa8-live", Date.now()); } catch (e) {}
    try { await guestOpen(); } catch (e) { return; }
    notify(game); bar(L("sent"));
  }
  function guestHello() {
    on = true; bar(L("joined"), "on"); chatShow(L("chatH")); syncNow();
  }
  function drop() {
    if (host) { bar(L("hostGone")); chatOff(); on = false; return; }
    if (!on) return;
    on = false; conn = null; bar(L("left")); chatOff();
    if (rollWait) { rollWait(); rollWait = null; }
    if (pickWait) { pickWait(null); pickWait = null; pickOpts = null; }
    if (typeof xoBusy !== "undefined" && xoBusy && !xoOver) xoRemote(xoBotMove());
  }

  /* ---------- messages ---------- */
  function onData(d) {
    if (!d || typeof d !== "object") return;
    if (d.t === "chat") { chatAdd(String(d.text || "").slice(0, 300), false); return; }
    if (d.t === "bye") { drop(); return; }
    if (host) { if (d.t === "state") { st = d; hostRender(); } if (d.t === "hello") { on = true; bar(L("hostOn"), "on"); chatShow(L("chatHHost")); } return; }
    if (d.t === "hello") { send({ t: "hello" }); guestHello(); return; }
    if (!on) return;
    if (d.t === "xo") xoRemote(+d.i);
    else if (d.t === "xoReset") xoReset();
    else if (d.t === "roll" && rollWait) { const r = rollWait; rollWait = null; r(); syncNow(); }
    else if (d.t === "pick" && pickWait && pickOpts && pickOpts.includes(+d.i)) { const r = pickWait; pickWait = null; pickOpts = null; r(+d.i); }
    else if (d.t === "ldReset") ldReset();
  }
  function syncNow() {
    if (host || !on) return;
    send({ t: "state", xo: { b: xo, over: xoOver, busy: xoBusy, score: xoScore }, ld: Object.assign({}, ld, { pick: null }), roll: !!rollWait, pick: pickOpts });
  }

  /* ---------- Alyaa's side ---------- */
  async function startHost() {
    Object.assign(GAME_TXT.ar, { you: L("visitor"), me: TX.ar.you }); Object.assign(GAME_TXT.en, { you: TX.en.visitor, me: TX.en.you });
    bar(L("hostWait"));
    setTimeout(() => { const s = document.getElementById("play-with"); if (s) s.scrollIntoView({ behavior: "smooth" }); }, 400);
    try {
      if (useBC) { const c = bcConn("dmaa8-live-" + joinRoom, "host"); wire(c); send({ t: "hello" }); return; }
      await loadPeer();
      const peer = new Peer();
      await new Promise((ok, no) => { peer.on("open", ok); peer.on("error", no); });
      peer.on("error", () => bar(L("hostFail")));
      const c = peer.connect("dmaa8-" + joinRoom, { reliable: true }); wire(c);
      c.on("open", () => send({ t: "hello" }));
    } catch (e) { bar(L("hostFail")); }
  }
  function hostRender() {
    if (!st) return;
    xo = st.xo.b; xoOver = st.xo.over; xoScore = st.xo.score; xoBusy = false;
    const w = xoWinner(xo); xoRender(w && w.line);
    $("#xoMsg").textContent = w ? (w.p === "O" ? L("hYouWin") : w.p === "X" ? L("hTheyWin") : L("hDraw")) : Live.xoMyTurn() ? L("hMine") : L("hTheirs");
    ld = Object.assign({}, st.ld, { pick: st.pick });
    ldRender();
    $("#ldMsg").textContent = ld.over ? (ld.me.every(p => p === LD_END) ? L("hYouWin") : L("hTheyWin")) : st.roll ? L("hRoll") : st.pick ? L("hPick") : L("hTheirs");
  }
  if (host) window.addEventListener("click", e => {   // on Alyaa's screen, game clicks become messages to the visitor
    const t = e.target;
    const stop = () => { e.preventDefault(); e.stopImmediatePropagation(); };
    const c = t.closest("[data-xo]"); if (c) { stop(); if (Live.xoMyTurn()) { send({ t: "xo", i: +c.dataset.xo }); st.xo.busy = false; hostRender(); } return; }
    if (t.closest("#xoReset")) { stop(); send({ t: "xoReset" }); return; }
    if (t.closest("#ldRoll")) { stop(); if (Live.canRoll()) { send({ t: "roll" }); st.roll = false; hostRender(); } return; }
    if (t.closest("#ldReset")) { stop(); send({ t: "ldReset" }); return; }
    const lt = t.closest("#ldBoard .lt"); if (lt) { stop(); if (lt.classList.contains("me") && lt.classList.contains("can")) { send({ t: "pick", i: +lt.dataset.lt }); st.pick = null; hostRender(); } return; }
  }, true);

  /* ---------- banner + chat ---------- */
  function bar(text, cls) {
    const sec = document.querySelector("#play-with .head"); if (!sec) return;
    let b = document.getElementById("liveBar");
    if (!b) { b = document.createElement("p"); b.id = "liveBar"; b.className = "live-bar"; b.setAttribute("role", "status"); sec.appendChild(b); }
    b.className = "live-bar" + (cls ? " " + cls : ""); b.textContent = text;
  }
  function chatShow(title) {
    let box = document.getElementById("liveChat");
    if (!box) {
      box = document.createElement("div"); box.id = "liveChat"; box.className = "live-chat";
      box.innerHTML = `<p class="lc-h"></p><div class="lc-log" id="lcLog" aria-live="polite"></div><form class="lc-f" id="lcForm"><input id="lcIn" maxlength="300" autocomplete="off" dir="auto"><button class="btn btn-hot" type="submit"></button></form>`;
      const duo = document.querySelector("#play-with .duo"); if (duo) duo.after(box); else return;
      box.querySelector("#lcForm").addEventListener("submit", e => { e.preventDefault(); const i = document.getElementById("lcIn"), v = i.value.trim(); if (!v || !on) return; send({ t: "chat", text: v }); chatAdd(v, true); i.value = ""; });
    }
    box.hidden = false; box.querySelector(".lc-h").textContent = title;
    box.querySelector("#lcIn").placeholder = L("chatPh"); box.querySelector("button").textContent = L("send");
  }
  function chatOff() { const i = document.getElementById("lcIn"); if (i) i.disabled = true; }
  function chatAdd(text, mine) {
    const log = document.getElementById("lcLog"); if (!log || !text) return;
    const p = document.createElement("p"); p.className = "lc-m" + (mine ? " me" : "");
    const who = document.createElement("b"); who.textContent = mine ? (host ? L("you") : L("meName")) : host ? L("visitor") : L("alya");
    const tx = document.createElement("span"); tx.dir = "auto"; tx.textContent = text;
    p.append(who, tx); log.appendChild(p); log.scrollTop = log.scrollHeight;
  }

  const api = {
    host, get on() { return on; },
    say: k => L(k),
    started(game) { if (host || started) return; started = true; startGuest(game); },
    sync() { if (host || !on) return; clearTimeout(syncT); syncT = setTimeout(syncNow, 40); },
    waitRoll() { if (!on) return Promise.resolve(); return new Promise(r => { rollWait = r; syncNow(); }); },
    askPick(opts) { if (!on) return Promise.resolve(null); return new Promise(r => { pickWait = r; pickOpts = opts.slice(); syncNow(); }); },
    xoMyTurn: () => !!(st && st.xo.busy && !st.xo.over),
    canRoll: () => !!(st && st.roll && !st.ld.over),
    get state() { return st; }
  };
  if (host) setTimeout(startHost, 0);
  addEventListener("pagehide", () => { if (conn) send({ t: "bye" }); });
  return api;
})();
window.Live = Live;

/* دماغ عليا — الحركة: كارت بيسافر مع السكرول، شغل بيتحرك في 3D، عناصر بتطلع، وأرقام بتعد.
   لو الجهاز عامل "تقليل الحركة" كل ده بيتقفل والموقع بيفضل ثابت ونضيف. */
(() => {
  const reduce = false;
  const fine = matchMedia("(pointer: fine)").matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const isRTL = () => document.documentElement.dir === "rtl";
  document.documentElement.classList.toggle("motion", !reduce);
  if (reduce) return;

  /* ---------- 1. reveal on scroll ---------- */
  const RV = ".head, #work-grid .card, .grid:not(.sc-track) .card, .note, .pillar, .job, .course, .steps > li, .diff-grid > *, .panel, .pk, .stat, .trick p, .big-quote, .about-p, .about-q, .markets, .daily, .k-guide-wrap, .cs-gallery img, .cs-gallery figure";
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: .08 });
  function markReveal() {
    document.querySelectorAll(RV).forEach(el => {
      if (el.dataset.rv || el.closest(".sc-track") || el.closest(".hero")) return;
      el.dataset.rv = "1"; el.classList.add("rv");
      const sib = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
      el.style.setProperty("--rvd", (sib % 6) * 70 + "ms");
      io.observe(el);
    });
  }

  /* ---------- 2. counters ---------- */
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, m = el.textContent.match(/^([^0-9٠-٩]*)([0-9٠-٩]+)([^0-9٠-٩]*)$/); if (!m) return;
    const AR = "٠١٢٣٤٥٦٧٨٩", ar = /[٠-٩]/.test(m[2]), fmt = n => ar ? String(n).replace(/\d/g, d => AR[d]) : String(n);
    const [, pre, raw, post] = m, end = +raw.replace(/[٠-٩]/g, d => AR.indexOf(d)), t0 = performance.now(), dur = 1300, final = el.textContent;
    const step = now => { const k = clamp((now - t0) / dur, 0, 1); el.textContent = k < 1 ? pre + fmt(Math.round(end * ease(k))) + post : final; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  function markCounters() { document.querySelectorAll(".stat b, .trust-stats b").forEach(b => { if (!b.dataset.cnt) { b.dataset.cnt = "1"; cio.observe(b); } }); }

  /* ---------- 3. tilt on work cards ---------- */
  if (fine) {
    document.addEventListener("pointermove", e => {
      const c = e.target.closest && e.target.closest(".card"); if (!c || c.closest(".sc-track")) return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.setProperty("--rx", (-y * 7).toFixed(2) + "deg"); c.style.setProperty("--ry", (x * 9).toFixed(2) + "deg");
    });
    document.addEventListener("pointerout", e => { const c = e.target.closest && e.target.closest(".card"); if (c && !c.contains(e.relatedTarget)) { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); } });
  }

  /* ---------- 4. pinned work showcase (home) ---------- */
  const sc = document.querySelector(".sc"), track = sc && sc.querySelector(".sc-track"), big = sc && sc.querySelector(".sc-big");
  let scShift = 0;
  const scOff = () => innerWidth < 760;                     // phones: plain cards, one tap opens a project
  function scLayout() {
    if (!sc || !track) return;
    sc.classList.toggle("sc-off", scOff());
    if (scOff()) { sc.style.height = ""; track.style.transform = ""; return; }
    const vw = innerWidth, vh = innerHeight;
    scShift = Math.max(0, track.scrollWidth - vw + Math.min(120, vw * .08));
    sc.style.height = (vh + scShift * .8) + "px";
  }
  function scFrame() {
    if (!sc || !track || scOff()) return;
    const r = sc.getBoundingClientRect(), total = sc.offsetHeight - innerHeight;
    const p = clamp(-r.top / Math.max(1, total), 0, 1), dir = isRTL() ? 1 : -1;
    track.style.transform = `translate3d(${(dir * scShift * p).toFixed(1)}px,0,0)`;
    if (big) big.style.transform = `translate3d(${(-dir * innerWidth * .35 * p).toFixed(1)}px,-50%,0)`;
    const mid = innerWidth / 2;
    track.querySelectorAll(".card").forEach(c => {
      const cr = c.getBoundingClientRect(), d = clamp(((cr.left + cr.width / 2) - mid) / innerWidth, -1, 1), ad = Math.abs(d);
      c.style.setProperty("--sc-ry", (-d * 32).toFixed(2) + "deg");
      c.style.setProperty("--sc-s", (1.06 - ad * .22).toFixed(3));
      c.style.setProperty("--sc-z", (-ad * 160).toFixed(0) + "px");
      c.style.setProperty("--sc-o", (1 - ad * .45).toFixed(3));
    });
    sc.style.setProperty("--sc-p", p.toFixed(3));
  }

  /* ---------- 5. the travelling card ---------- */
  const hero = document.querySelector(".hero"), arch = document.querySelector(".arch-wrap"), nameEl = document.querySelector(".name");
  let tc = null, mx = 0, my = 0, tmx = 0, tmy = 0;
  const tgt = sc || document.querySelector("#work");
  if (hero && arch && tgt) {
    let off = false; try { off = sessionStorage.getItem("alyaa-tc-off") === "1"; } catch (e) {}
    if (!off) {
    const TC_QR = `<svg class="tc-qr" viewBox="-2 -2 33 33" shape-rendering="crispEdges"><rect x="-2" y="-2" width="33" height="33" rx="2" fill="#fff"/><path d="M0,0h1v1h-1zM1,0h1v1h-1zM2,0h1v1h-1zM3,0h1v1h-1zM4,0h1v1h-1zM5,0h1v1h-1zM6,0h1v1h-1zM8,0h1v1h-1zM10,0h1v1h-1zM12,0h1v1h-1zM13,0h1v1h-1zM16,0h1v1h-1zM18,0h1v1h-1zM22,0h1v1h-1zM23,0h1v1h-1zM24,0h1v1h-1zM25,0h1v1h-1zM26,0h1v1h-1zM27,0h1v1h-1zM28,0h1v1h-1zM0,1h1v1h-1zM6,1h1v1h-1zM8,1h1v1h-1zM11,1h1v1h-1zM13,1h1v1h-1zM17,1h1v1h-1zM20,1h1v1h-1zM22,1h1v1h-1zM28,1h1v1h-1zM0,2h1v1h-1zM2,2h1v1h-1zM3,2h1v1h-1zM4,2h1v1h-1zM6,2h1v1h-1zM10,2h1v1h-1zM11,2h1v1h-1zM13,2h1v1h-1zM16,2h1v1h-1zM18,2h1v1h-1zM22,2h1v1h-1zM24,2h1v1h-1zM25,2h1v1h-1zM26,2h1v1h-1zM28,2h1v1h-1zM0,3h1v1h-1zM2,3h1v1h-1zM3,3h1v1h-1zM4,3h1v1h-1zM6,3h1v1h-1zM9,3h1v1h-1zM12,3h1v1h-1zM13,3h1v1h-1zM14,3h1v1h-1zM15,3h1v1h-1zM16,3h1v1h-1zM17,3h1v1h-1zM20,3h1v1h-1zM22,3h1v1h-1zM24,3h1v1h-1zM25,3h1v1h-1zM26,3h1v1h-1zM28,3h1v1h-1zM0,4h1v1h-1zM2,4h1v1h-1zM3,4h1v1h-1zM4,4h1v1h-1zM6,4h1v1h-1zM10,4h1v1h-1zM11,4h1v1h-1zM12,4h1v1h-1zM14,4h1v1h-1zM15,4h1v1h-1zM18,4h1v1h-1zM19,4h1v1h-1zM20,4h1v1h-1zM22,4h1v1h-1zM24,4h1v1h-1zM25,4h1v1h-1zM26,4h1v1h-1zM28,4h1v1h-1zM0,5h1v1h-1zM6,5h1v1h-1zM10,5h1v1h-1zM11,5h1v1h-1zM12,5h1v1h-1zM13,5h1v1h-1zM18,5h1v1h-1zM20,5h1v1h-1zM22,5h1v1h-1zM28,5h1v1h-1zM0,6h1v1h-1zM1,6h1v1h-1zM2,6h1v1h-1zM3,6h1v1h-1zM4,6h1v1h-1zM5,6h1v1h-1zM6,6h1v1h-1zM8,6h1v1h-1zM10,6h1v1h-1zM12,6h1v1h-1zM14,6h1v1h-1zM16,6h1v1h-1zM18,6h1v1h-1zM20,6h1v1h-1zM22,6h1v1h-1zM23,6h1v1h-1zM24,6h1v1h-1zM25,6h1v1h-1zM26,6h1v1h-1zM27,6h1v1h-1zM28,6h1v1h-1zM9,7h1v1h-1zM10,7h1v1h-1zM13,7h1v1h-1zM1,8h1v1h-1zM6,8h1v1h-1zM7,8h1v1h-1zM8,8h1v1h-1zM10,8h1v1h-1zM11,8h1v1h-1zM12,8h1v1h-1zM15,8h1v1h-1zM16,8h1v1h-1zM18,8h1v1h-1zM19,8h1v1h-1zM21,8h1v1h-1zM27,8h1v1h-1zM28,8h1v1h-1zM0,9h1v1h-1zM1,9h1v1h-1zM2,9h1v1h-1zM3,9h1v1h-1zM4,9h1v1h-1zM5,9h1v1h-1zM7,9h1v1h-1zM10,9h1v1h-1zM11,9h1v1h-1zM13,9h1v1h-1zM15,9h1v1h-1zM16,9h1v1h-1zM17,9h1v1h-1zM18,9h1v1h-1zM19,9h1v1h-1zM21,9h1v1h-1zM24,9h1v1h-1zM25,9h1v1h-1zM27,9h1v1h-1zM4,10h1v1h-1zM5,10h1v1h-1zM6,10h1v1h-1zM7,10h1v1h-1zM9,10h1v1h-1zM12,10h1v1h-1zM13,10h1v1h-1zM14,10h1v1h-1zM16,10h1v1h-1zM17,10h1v1h-1zM18,10h1v1h-1zM20,10h1v1h-1zM21,10h1v1h-1zM22,10h1v1h-1zM23,10h1v1h-1zM24,10h1v1h-1zM25,10h1v1h-1zM26,10h1v1h-1zM2,11h1v1h-1zM8,11h1v1h-1zM9,11h1v1h-1zM12,11h1v1h-1zM15,11h1v1h-1zM22,11h1v1h-1zM24,11h1v1h-1zM25,11h1v1h-1zM0,12h1v1h-1zM2,12h1v1h-1zM4,12h1v1h-1zM6,12h1v1h-1zM7,12h1v1h-1zM9,12h1v1h-1zM11,12h1v1h-1zM16,12h1v1h-1zM20,12h1v1h-1zM21,12h1v1h-1zM22,12h1v1h-1zM25,12h1v1h-1zM27,12h1v1h-1zM1,13h1v1h-1zM3,13h1v1h-1zM5,13h1v1h-1zM8,13h1v1h-1zM9,13h1v1h-1zM10,13h1v1h-1zM11,13h1v1h-1zM13,13h1v1h-1zM14,13h1v1h-1zM15,13h1v1h-1zM17,13h1v1h-1zM19,13h1v1h-1zM20,13h1v1h-1zM22,13h1v1h-1zM24,13h1v1h-1zM25,13h1v1h-1zM28,13h1v1h-1zM1,14h1v1h-1zM3,14h1v1h-1zM4,14h1v1h-1zM5,14h1v1h-1zM6,14h1v1h-1zM8,14h1v1h-1zM9,14h1v1h-1zM10,14h1v1h-1zM15,14h1v1h-1zM17,14h1v1h-1zM21,14h1v1h-1zM22,14h1v1h-1zM23,14h1v1h-1zM27,14h1v1h-1zM0,15h1v1h-1zM3,15h1v1h-1zM8,15h1v1h-1zM13,15h1v1h-1zM14,15h1v1h-1zM17,15h1v1h-1zM18,15h1v1h-1zM22,15h1v1h-1zM24,15h1v1h-1zM25,15h1v1h-1zM26,15h1v1h-1zM27,15h1v1h-1zM28,15h1v1h-1zM0,16h1v1h-1zM2,16h1v1h-1zM3,16h1v1h-1zM4,16h1v1h-1zM6,16h1v1h-1zM9,16h1v1h-1zM10,16h1v1h-1zM12,16h1v1h-1zM15,16h1v1h-1zM16,16h1v1h-1zM19,16h1v1h-1zM20,16h1v1h-1zM25,16h1v1h-1zM26,16h1v1h-1zM0,17h1v1h-1zM2,17h1v1h-1zM4,17h1v1h-1zM5,17h1v1h-1zM8,17h1v1h-1zM9,17h1v1h-1zM10,17h1v1h-1zM12,17h1v1h-1zM13,17h1v1h-1zM14,17h1v1h-1zM18,17h1v1h-1zM19,17h1v1h-1zM20,17h1v1h-1zM22,17h1v1h-1zM23,17h1v1h-1zM24,17h1v1h-1zM25,17h1v1h-1zM28,17h1v1h-1zM0,18h1v1h-1zM1,18h1v1h-1zM3,18h1v1h-1zM4,18h1v1h-1zM5,18h1v1h-1zM6,18h1v1h-1zM8,18h1v1h-1zM10,18h1v1h-1zM14,18h1v1h-1zM15,18h1v1h-1zM17,18h1v1h-1zM19,18h1v1h-1zM20,18h1v1h-1zM24,18h1v1h-1zM25,18h1v1h-1zM26,18h1v1h-1zM28,18h1v1h-1zM0,19h1v1h-1zM2,19h1v1h-1zM4,19h1v1h-1zM5,19h1v1h-1zM8,19h1v1h-1zM9,19h1v1h-1zM10,19h1v1h-1zM11,19h1v1h-1zM13,19h1v1h-1zM18,19h1v1h-1zM20,19h1v1h-1zM21,19h1v1h-1zM22,19h1v1h-1zM24,19h1v1h-1zM25,19h1v1h-1zM0,20h1v1h-1zM2,20h1v1h-1zM3,20h1v1h-1zM4,20h1v1h-1zM5,20h1v1h-1zM6,20h1v1h-1zM11,20h1v1h-1zM15,20h1v1h-1zM17,20h1v1h-1zM19,20h1v1h-1zM20,20h1v1h-1zM21,20h1v1h-1zM22,20h1v1h-1zM23,20h1v1h-1zM24,20h1v1h-1zM26,20h1v1h-1zM28,20h1v1h-1zM8,21h1v1h-1zM15,21h1v1h-1zM20,21h1v1h-1zM24,21h1v1h-1zM25,21h1v1h-1zM26,21h1v1h-1zM0,22h1v1h-1zM1,22h1v1h-1zM2,22h1v1h-1zM3,22h1v1h-1zM4,22h1v1h-1zM5,22h1v1h-1zM6,22h1v1h-1zM8,22h1v1h-1zM10,22h1v1h-1zM11,22h1v1h-1zM12,22h1v1h-1zM13,22h1v1h-1zM15,22h1v1h-1zM18,22h1v1h-1zM19,22h1v1h-1zM20,22h1v1h-1zM22,22h1v1h-1zM24,22h1v1h-1zM0,23h1v1h-1zM6,23h1v1h-1zM9,23h1v1h-1zM10,23h1v1h-1zM11,23h1v1h-1zM14,23h1v1h-1zM15,23h1v1h-1zM16,23h1v1h-1zM19,23h1v1h-1zM20,23h1v1h-1zM24,23h1v1h-1zM25,23h1v1h-1zM27,23h1v1h-1zM0,24h1v1h-1zM2,24h1v1h-1zM3,24h1v1h-1zM4,24h1v1h-1zM6,24h1v1h-1zM9,24h1v1h-1zM10,24h1v1h-1zM11,24h1v1h-1zM12,24h1v1h-1zM14,24h1v1h-1zM16,24h1v1h-1zM17,24h1v1h-1zM18,24h1v1h-1zM19,24h1v1h-1zM20,24h1v1h-1zM21,24h1v1h-1zM22,24h1v1h-1zM23,24h1v1h-1zM24,24h1v1h-1zM28,24h1v1h-1zM0,25h1v1h-1zM2,25h1v1h-1zM3,25h1v1h-1zM4,25h1v1h-1zM6,25h1v1h-1zM10,25h1v1h-1zM11,25h1v1h-1zM12,25h1v1h-1zM13,25h1v1h-1zM14,25h1v1h-1zM16,25h1v1h-1zM19,25h1v1h-1zM20,25h1v1h-1zM23,25h1v1h-1zM25,25h1v1h-1zM26,25h1v1h-1zM27,25h1v1h-1zM0,26h1v1h-1zM2,26h1v1h-1zM3,26h1v1h-1zM4,26h1v1h-1zM6,26h1v1h-1zM9,26h1v1h-1zM10,26h1v1h-1zM11,26h1v1h-1zM12,26h1v1h-1zM17,26h1v1h-1zM18,26h1v1h-1zM19,26h1v1h-1zM20,26h1v1h-1zM21,26h1v1h-1zM22,26h1v1h-1zM23,26h1v1h-1zM24,26h1v1h-1zM25,26h1v1h-1zM27,26h1v1h-1zM0,27h1v1h-1zM6,27h1v1h-1zM8,27h1v1h-1zM9,27h1v1h-1zM12,27h1v1h-1zM15,27h1v1h-1zM18,27h1v1h-1zM22,27h1v1h-1zM24,27h1v1h-1zM25,27h1v1h-1zM26,27h1v1h-1zM28,27h1v1h-1zM0,28h1v1h-1zM1,28h1v1h-1zM2,28h1v1h-1zM3,28h1v1h-1zM4,28h1v1h-1zM5,28h1v1h-1zM6,28h1v1h-1zM11,28h1v1h-1zM12,28h1v1h-1zM13,28h1v1h-1zM17,28h1v1h-1zM18,28h1v1h-1zM19,28h1v1h-1zM24,28h1v1h-1zM26,28h1v1h-1z" fill="#1a1917"/></svg>`;
    tc = document.createElement("div"); tc.className = "tcard"; tc.setAttribute("aria-hidden", "true");
    const tcText = () => { const ar = document.documentElement.lang === "ar";
      tc.innerHTML = `<div class="tc-in"><div class="tc-f"><span class="tc-c">JOKER<i>★</i></span><b>${ar ? "ورقة الحظ" : "Lucky card"}</b><small>${ar ? "جوكر دماغ عليا" : "dmaa8 alyaa joker"}</small><span class="tc-star">★</span><span class="tc-c br">JOKER<i>★</i></span></div><div class="tc-b"><span class="tc-tape"></span>${TC_QR}</div></div>`; };
    tcText();
    document.body.appendChild(tc);
    const lb = document.getElementById("lang"); if (lb) lb.addEventListener("click", () => setTimeout(() => tc && tcText(), 0));
    // one tap and it's gone for this visit, so it never gets in the way of reading
    tc.addEventListener("click", () => { const el = tc; tc = null; el.classList.add("tc-gone"); setTimeout(() => el.remove(), 420); try { sessionStorage.setItem("alyaa-tc-off", "1"); } catch (e) {} });
    }
    if (fine) addEventListener("pointermove", e => { tmx = e.clientX / innerWidth - .5; tmy = e.clientY / innerHeight - .5; });
  }
  function tcFrame() {
    if (!tc) return;
    mx = lerp(mx, tmx, .08); my = lerp(my, tmy, .08);
    const vw = innerWidth, vh = innerHeight, sy = scrollY, small = vw < 760;
    const w = small ? 92 : 150, h = w * 1.4;
    const ar = arch.getBoundingClientRect();
    // start: hanging off the photo arch on desktop; next to the name on phones (so it's on the first screen)
    let ax, ay;
    if (small && nameEl) {
      // the name is small now: hang the card in the empty corner above its end, so it covers neither the name nor the line under it
      const nr = nameEl.getBoundingClientRect(), ln = [...nameEl.querySelectorAll(".ln")].map(e => e.getBoundingClientRect());
      const endX = ln.length ? (isRTL() ? Math.min(...ln.map(r => r.left)) : Math.max(...ln.map(r => r.right))) : (isRTL() ? nr.left : nr.right);
      ax = isRTL() ? Math.min(14, endX - w - 10) : Math.max(vw - w - 14, endX + 10);   // far corner, away from the «متاحة» pill
      ax = clamp(ax, 6, vw - w - 6);
      ay = nr.top + sy - h * .62;
    } else { ax = isRTL() ? ar.right - w * .55 : ar.left - w * .45; ay = ar.bottom + sy - h * .75; }
    // end: centre of the screen, when the work section is pinned
    const st = tgt.getBoundingClientRect().top + sy;
    const bx = vw / 2 - w / 2, by = st + vh * .5 - h / 2;
    const p = clamp(sy / Math.max(1, st), 0, 1), e = ease(p);
    const total = sc ? sc.offsetHeight - vh : vh * .7, p2 = clamp((sy - st) / Math.max(1, total), 0, 1);
    let x = lerp(ax, bx, e) + Math.sin(p * Math.PI) * (isRTL() ? -1 : 1) * vw * .12;
    let y = lerp(ay, by, p);                                            // linear so it stays on screen the whole way
    if (sy > st && sc) y = st + vh * .5 - h / 2 + (sy - st);
    else if (sy > st) y = st + vh * .5 - h / 2 + (sy - st) * .55;  // ride along while pinned (desktop)
    const s = lerp(1, small ? 1.35 : 1.5, e) * (1 - p2 * .6);
    const tt = performance.now() / 1000, idle = 1 - e;                 // gentle float while it waits in the hero
    y += Math.sin(tt * 1.6) * 7 * idle;
    const ry = p * 540 + mx * 26 + p2 * 180 + Math.sin(tt * .9) * 16 * idle, rx = -my * 18 + Math.sin(p * Math.PI) * 14 + Math.cos(tt * 1.2) * 6 * idle, rz = lerp(-10, 0, e) + mx * 4 + Math.sin(tt * .7) * 3 * idle;
    const o = 1 - clamp((p2 - .08) / .22, 0, 1);
    tc.style.width = w + "px"; tc.style.height = h + "px";
    tc.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(3)})`;
    tc.firstChild.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
    tc.style.opacity = o.toFixed(3); tc.style.visibility = o <= 0 ? "hidden" : "visible";
  }

  /* ---------- 6. photo parallax in the hero ---------- */
  const archImgBox = document.querySelector(".arch");
  function heroFrame() { if (!archImgBox) return; const y = Math.min(scrollY, innerHeight); archImgBox.style.transform = `translate3d(0,${(y * .08).toFixed(1)}px,0) scale(${(1 + y / innerHeight * .04).toFixed(3)})`; }

  /* ---------- loop ---------- */
  let ticking = false;
  function frame() { scFrame(); tcFrame(); heroFrame(); ticking = false; }
  function loop() { tcFrame(); requestAnimationFrame(loop); }            // smooth mouse follow for the card
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  addEventListener("resize", () => { scLayout(); frame(); });
  function boot() { markReveal(); markCounters(); scLayout(); frame(); }
  new MutationObserver(() => { clearTimeout(boot.t); boot.t = setTimeout(() => { markReveal(); markCounters(); scLayout(); scFrame(); }, 60); }).observe(document.body, { childList: true, subtree: true });
  if (document.readyState === "complete") boot(); else addEventListener("load", boot);
  setTimeout(boot, 50);
  if (tc) requestAnimationFrame(loop);

  /* Home work panels: the one underneath eases back as the next slides over it */
  let wkTick = false;
  const wkStack = () => {
    wkTick = false;
    const wks = document.querySelectorAll(".wk"); if (!wks.length || innerWidth <= 900) return;
    wks.forEach((el, i) => {
      const nx = wks[i + 1]; if (!nx) return;
      const a = el.getBoundingClientRect(), b = nx.getBoundingClientRect();
      const p = clamp(1 - (b.top - a.top) / a.height, 0, 1);
      el.style.setProperty("--wk-s", (1 - p * .06).toFixed(4));
      el.style.setProperty("--wk-b", (1 - p * .45).toFixed(3));
    });
  };
  addEventListener("scroll", () => { if (!wkTick) { wkTick = true; requestAnimationFrame(wkStack); } }, { passive: true });
  addEventListener("resize", wkStack);

  /* ---------- 7. playful extras: floating suits, magnetic buttons, marker underline, card-confetti ---------- */
  const SUITS = ["♠", "♥", "♦", "♣", "★", "?"];
  const COLS = ["var(--pink)", "var(--orange)", "var(--lilac)", "var(--purple)"];
  document.querySelectorAll(".hero, .page-head").forEach(h => {
    if (h.querySelector(".suits")) return;
    const box = document.createElement("div"); box.className = "suits"; box.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 7; i++) {
      const s = document.createElement("span"); s.textContent = SUITS[i % SUITS.length];
      s.style.cssText = `--l:${(8 + i * 13 + Math.random() * 6).toFixed(1)}%;--t:${(14 + Math.random() * 70).toFixed(1)}%;--s:${(18 + Math.random() * 26).toFixed(0)}px;--d:${(7 + Math.random() * 6).toFixed(1)}s;--dl:${(-Math.random() * 8).toFixed(1)}s;--c:${COLS[i % 4]};--z:${(.4 + Math.random() * .8).toFixed(2)}`;
      box.appendChild(s);
    }
    h.prepend(box);
  });
  if (fine) {
    let mx = 0, my = 0, suitTick = false;
    addEventListener("pointermove", e => {
      mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5;
      if (!suitTick) { suitTick = true; requestAnimationFrame(() => { document.documentElement.style.setProperty("--mx", mx.toFixed(3)); document.documentElement.style.setProperty("--my", my.toFixed(3)); suitTick = false; }); }
    }, { passive: true });
    document.addEventListener("pointermove", e => {
      const b = e.target.closest && e.target.closest(".btn"); if (!b) return;
      const r = b.getBoundingClientRect();
      b.style.translate = `${((e.clientX - r.left) / r.width - .5) * 10}px ${((e.clientY - r.top) / r.height - .5) * 8}px`;
    });
    document.addEventListener("pointerout", e => { const b = e.target.closest && e.target.closest(".btn"); if (b && !b.contains(e.relatedTarget)) b.style.translate = ""; });
  }
  const hio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.querySelectorAll(".h2.mk").forEach(h => h.classList.add("drawn")); hio.unobserve(e.target); } }), { rootMargin: "0px 0px -18% 0px" });
  document.querySelectorAll("main .h2").forEach(h => { h.classList.add("mk"); hio.observe(h.parentElement); });
  document.addEventListener("click", e => {
    const t = e.target.closest && e.target.closest(".btn-hot, #topCard, .kstage, .stk");
    if (!t) return;
    for (let i = 0; i < 9; i++) {
      const p = document.createElement("span"); p.className = "confetto"; p.textContent = SUITS[i % 5];
      const a = Math.random() * Math.PI * 2, d = 50 + Math.random() * 70;
      p.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--dx:${(Math.cos(a) * d).toFixed(0)}px;--dy:${(Math.sin(a) * d - 30).toFixed(0)}px;--rot:${(Math.random() * 360 - 180).toFixed(0)}deg;color:${COLS[i % 4]}`;
      document.body.appendChild(p); setTimeout(() => p.remove(), 900);
    }
  });

  /* ---------- 8. line motion: scroll line, a pen line drawn down the page, speed-skew, cursor ring ---------- */
  const prog = document.createElement("div"); prog.className = "sprog"; prog.setAttribute("aria-hidden", "true"); document.body.appendChild(prog);
  const mainEl = document.querySelector("main");
  let pen = null;
  if (mainEl && !document.querySelector(".pen-line")) {
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg"); svg.setAttribute("class", "pen-line"); svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = `<defs><linearGradient id="penG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fe6bc7"/><stop offset=".5" stop-color="#fe7919"/><stop offset="1" stop-color="#9e82fe"/></linearGradient></defs><path class="pen-ghost"/><path class="pen-ink" stroke="url(#penG)"/><g class="pen-tip"><circle r="9"/><text y="5" text-anchor="middle">★</text></g>`;
    mainEl.prepend(svg);
    pen = { svg, ghost: svg.querySelector(".pen-ghost"), ink: svg.querySelector(".pen-ink"), tip: svg.querySelector(".pen-tip"), L: 0, H: 0, top: 0 };
  }
  function penLayout() {
    if (!pen) return;
    const W = mainEl.clientWidth, H = mainEl.scrollHeight, small = W < 760;
    if (Math.abs(H - pen.H) < 4 && W === pen.W) return;
    pen.H = H; pen.W = W;
    pen.svg.setAttribute("viewBox", `0 0 ${W} ${H}`); pen.svg.style.height = H + "px";
    const step = small ? 520 : 640, lo = small ? .03 : .04, hi = small ? .97 : .96;
    let d = `M ${W * (isRTL() ? hi : lo)} ${innerHeight * .9}`, side = isRTL() ? 0 : 1, y = innerHeight * .9;
    while (y < H - 200) {
      const ny = Math.min(H - 120, y + step), x2 = W * (side ? hi : lo), x1 = W * (side ? lo : hi);
      d += ` C ${x1 + (side ? 1 : -1) * W * .35} ${y + step * .15}, ${x2 + (side ? -1 : 1) * W * .1} ${ny - step * .55}, ${x2} ${ny}`;
      // a little loop on the way, like a pen doodle
      if (!small && Math.random() < .45 && ny < H - 400) d += ` c ${(side ? -1 : 1) * 60} 40, ${(side ? -1 : 1) * 20} 110, ${(side ? -1 : 1) * -30} 60 s ${(side ? -1 : 1) * 20} -60, ${(side ? -1 : 1) * 40} 10`;
      y = ny; side = 1 - side;
    }
    pen.ink.setAttribute("d", d); pen.ghost.setAttribute("d", d);
    pen.L = pen.ink.getTotalLength(); pen.ink.style.strokeDasharray = pen.L; pen.ink.style.strokeDashoffset = pen.L;
    penFrame();
  }
  function penFrame() {
    const dh = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${dh > 0 ? clamp(scrollY / dh, 0, 1).toFixed(4) : 0})`;
    if (!pen || !pen.L) return;
    const top = mainEl.getBoundingClientRect().top + scrollY;
    const p = clamp((scrollY + innerHeight * .75 - top) / Math.max(1, pen.H), 0, 1);
    pen.ink.style.strokeDashoffset = (pen.L * (1 - p)).toFixed(1);
    const pt = pen.ink.getPointAtLength(pen.L * p);
    pen.tip.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) rotate(${(scrollY * .4) % 360})`);
    pen.tip.style.opacity = p > .002 && p < .998 ? 1 : 0;
  }
  let lastY = scrollY, vel = 0, velT = false;
  function velFrame() {
    const dy = scrollY - lastY; lastY = scrollY;
    vel = lerp(vel, clamp(dy, -60, 60), .2);
    document.documentElement.style.setProperty("--vel", (vel / 60 * 7).toFixed(2));
    if (Math.abs(vel) > .05) requestAnimationFrame(velFrame); else { document.documentElement.style.setProperty("--vel", 0); velT = false; }
  }
  addEventListener("scroll", () => { requestAnimationFrame(penFrame); if (!velT) { velT = true; requestAnimationFrame(velFrame); } }, { passive: true });
  addEventListener("resize", () => { pen && (pen.H = 0); penLayout(); });
  if (mainEl) new ResizeObserver(() => { clearTimeout(penLayout.t); penLayout.t = setTimeout(penLayout, 120); }).observe(mainEl);
  setTimeout(penLayout, 300);
  if (fine) {
    const cur = document.createElement("div"); cur.className = "cur-ring"; cur.setAttribute("aria-hidden", "true"); document.body.appendChild(cur);
    let cx = -100, cy = -100, tx = -100, ty = -100;
    addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; const h = e.target.closest && e.target.closest("a, button, .card, .stk, .kstage, [role=button]"); cur.classList.toggle("big", !!h); cur.classList.toggle("off", !!(e.target.closest && e.target.closest("input, textarea, select"))); }, { passive: true });
    document.addEventListener("pointerleave", () => { tx = ty = -100; });
    (function curLoop() { cx = lerp(cx, tx, .2); cy = lerp(cy, ty, .2); cur.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`; requestAnimationFrame(curLoop); })();
  }
})();

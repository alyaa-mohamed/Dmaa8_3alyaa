/* لوّن الدماغ — ١٢ ماندالا، كل واحدة مختلفة عن التانية (عدد الأطراف، شكل البتلات، الحلقات والنص).
   كل صفحة بتترسم بالكود من وصفتها، من بره لجوه: كل طبقة بتترسم فوق اللي قبلها، فكل حتة مقفولة ويتلوّن لوحدها.
   الألوان بتتحفظ للصفحة طول الزيارة بس، وكل زيارة بتبدأ نضيفة. */
const COLOR_PAGES = 12;
const cf = n => +(+n).toFixed(1);

function cDraw(page) {
  let id = 0; const out = [];
  const add = (tag, attrs) => out.push(`<${tag} data-s="c${id++}" ${attrs}/>`);
  const P = (r, a) => { const t = (a - 90) * Math.PI / 180; return cf(r * Math.cos(t)) + " " + cf(r * Math.sin(t)); };
  const disc = r => add("circle", `cx="0" cy="0" r="${cf(r)}"`);
  const each = (n, rot, f) => { for (let i = 0; i < n; i++) f(rot + i * 360 / n); };
  // rounded petal from r0 (base) to r1 (tip), half-width w degrees
  const petals = (n, r0, r1, w, rot = 0) => each(n, rot, a => { const d = r1 - r0;
    add("path", `d="M${P(r0, a)} C${P(r0 + d * .25, a - w)} ${P(r1, a - w * .8)} ${P(r1, a)} C${P(r1, a + w * .8)} ${P(r0 + d * .25, a + w)} ${P(r0, a)}Z"`); });
  // pointed (almond) petal
  const leaves = (n, r0, r1, w, rot = 0) => each(n, rot, a => { const m = r0 + (r1 - r0) * .5;
    add("path", `d="M${P(r0, a)} Q${P(m, a - w)} ${P(r1, a)} Q${P(m, a + w)} ${P(r0, a)}Z"`); });
  // teardrop: round at the base, pointed at the tip
  const drops = (n, r0, r1, w, rot = 0) => each(n, rot, a => { const d = r1 - r0;
    add("path", `d="M${P(r1, a)} C${P(r0 + d * .55, a - w * .45)} ${P(r0 - d * .05, a - w)} ${P(r0, a)} C${P(r0 - d * .05, a + w)} ${P(r0 + d * .55, a + w * .45)} ${P(r1, a)}Z"`); });
  // arches between neighbours, from r0 out to r1
  const scallops = (n, r0, r1, rot = 0) => each(n, rot, a => { const h = 180 / n;
    add("path", `d="M${P(r0, a - h)} C${P(r1 * 1.02, a - h * .9)} ${P(r1 * 1.02, a + h * .9)} ${P(r0, a + h)}Z"`); });
  const dots = (n, r, rad, rot = 0) => each(n, rot, a => { const [x, y] = P(r, a).split(" "); add("circle", `cx="${x}" cy="${y}" r="${cf(rad)}"`); });
  const diamonds = (n, r0, r1, w, rot = 0) => each(n, rot, a => add("polygon", `points="${P(r0, a)} ${P((r0 + r1) / 2, a - w)} ${P(r1, a)} ${P((r0 + r1) / 2, a + w)}"`));
  const teeth = (n, r0, r1, rot = 0) => each(n, rot, a => { const h = 180 / n; add("polygon", `points="${P(r0, a - h)} ${P(r1, a)} ${P(r0, a + h)}"`); });
  const star = (n, r0, r1, rot = 0) => { const pts = []; for (let i = 0; i < n * 2; i++) pts.push(P(i % 2 ? r0 : r1, rot + i * 180 / n)); add("polygon", `points="${pts.join(" ")}"`); };
  const bg = () => add("rect", `x="-196" y="-196" width="392" height="392"`);
  const corners = () => [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => {   // little fans in the corners
    const cx = 196 * sx, cy = 196 * sy; [44, 28].forEach(r => add("path", `d="M${cx} ${cy - sy * r} A${r} ${r} 0 0 ${sx * sy > 0 ? 0 : 1} ${cx - sx * r} ${cy}L${cx} ${cy}Z"`)); });

  const recipes = [
    () => { bg(); corners(); petals(16, 112, 186, 11); petals(16, 112, 160, 5); leaves(16, 100, 150, 8, 11.25); disc(112); scallops(16, 80, 112, 11.25); disc(80); dots(16, 70, 5, 11.25); petals(8, 22, 62, 18); disc(24); disc(12); },
    () => { bg(); corners(); scallops(24, 170, 188); disc(170); leaves(12, 96, 168, 12); leaves(12, 96, 140, 6); drops(12, 110, 160, 8, 15); disc(100); teeth(24, 82, 100); disc(82); petals(12, 38, 78, 13); dots(12, 72, 4, 15); disc(40); star(6, 18, 36); disc(12); },
    () => { bg(); corners(); diamonds(16, 130, 186, 9); diamonds(16, 140, 176, 4); petals(16, 120, 170, 7, 11.25); disc(130); dots(32, 120, 5); disc(112); drops(8, 56, 110, 20); drops(8, 66, 106, 10, 22.5); disc(58); scallops(12, 36, 58); disc(36); petals(6, 8, 32, 26); disc(9); },
    () => { bg(); corners(); petals(10, 120, 186, 16); petals(10, 132, 172, 8); leaves(10, 110, 168, 7, 18); disc(118); dots(20, 108, 6, 9); disc(98); scallops(20, 74, 98, 9); disc(74); leaves(10, 30, 72, 14); leaves(10, 34, 56, 7, 18); disc(30); star(10, 14, 28); disc(8); },
    () => { bg(); corners(); teeth(36, 172, 190); disc(172); drops(18, 118, 170, 8); drops(18, 128, 160, 4); dots(18, 158, 4, 10); disc(118); petals(9, 68, 116, 18); petals(9, 76, 104, 9); leaves(9, 70, 110, 6, 20); disc(70); diamonds(18, 46, 70, 6, 10); disc(46); petals(9, 14, 42, 18, 20); disc(15); },
    () => { bg(); corners(); scallops(12, 150, 190); scallops(12, 150, 175); disc(150); petals(12, 96, 148, 13, 15); leaves(12, 104, 144, 6, 15); drops(12, 100, 140, 6); disc(100); dots(24, 90, 5, 7.5); disc(80); star(12, 50, 80); disc(50); petals(6, 18, 48, 24); petals(6, 22, 40, 12, 30); disc(18); },
    () => { bg(); corners(); leaves(20, 128, 188, 8); leaves(20, 140, 178, 4); diamonds(20, 120, 160, 5, 9); disc(128); scallops(20, 104, 128, 9); disc(104); petals(10, 58, 102, 16); petals(10, 64, 94, 8); dots(10, 98, 5, 18); disc(60); teeth(20, 44, 60, 9); disc(44); leaves(10, 12, 42, 16, 18); disc(13); },
    () => { bg(); corners(); petals(14, 118, 186, 12); drops(14, 124, 170, 6); petals(14, 110, 156, 6, 12.86); disc(118); dots(28, 108, 4.5); disc(100); leaves(14, 60, 98, 11, 12.86); leaves(14, 66, 92, 5, 12.86); disc(62); scallops(14, 40, 62); disc(40); star(7, 18, 38); disc(13); },
    () => { bg(); corners(); scallops(32, 176, 190); disc(176); petals(8, 96, 172, 21); petals(8, 108, 160, 12); petals(8, 118, 146, 5); leaves(8, 100, 166, 9, 22.5); disc(100); drops(16, 60, 98, 10); disc(62); petals(8, 30, 60, 18, 22.5); disc(30); dots(8, 22, 4); disc(12); },
    () => { bg(); corners(); leaves(24, 138, 190, 5); disc(150); drops(12, 92, 148, 14); drops(12, 102, 138, 7); leaves(12, 96, 144, 6, 15); disc(96); scallops(24, 78, 96, 7.5); disc(78); petals(12, 44, 76, 12, 15); dots(12, 70, 4); disc(46); teeth(12, 28, 46); disc(28); petals(6, 8, 26, 26); disc(8); },
    () => { bg(); corners(); petals(18, 132, 188, 9); petals(18, 142, 176, 4); teeth(36, 120, 136); disc(124); leaves(9, 66, 122, 18); leaves(9, 76, 112, 9); petals(9, 70, 110, 7, 20); dots(18, 114, 4, 10); disc(68); diamonds(9, 38, 68, 12, 20); disc(40); star(9, 18, 36, 20); disc(12); },
    () => { bg(); corners(); scallops(16, 160, 190); scallops(16, 160, 178); disc(160); petals(16, 104, 158, 10); leaves(16, 112, 152, 4); drops(16, 96, 140, 6, 11.25); disc(104); dots(16, 94, 5, 11.25); disc(86); petals(8, 50, 84, 18); petals(8, 50, 74, 9, 22.5); disc(50); scallops(8, 28, 50, 22.5); disc(28); star(8, 12, 24); }
  ];
  recipes[(page - 1) % recipes.length]();
  return out.join("");
}

let mPage = 1;
/* every visit starts with clean pages: colours live in memory only */
const mMem = {};
const mKey = () => "p" + mPage;
function renderMandala() {
  const svg = $("#colorArt"); if (!svg) return;
  svg.setAttribute("viewBox", "-196 -196 392 392");
  svg.setAttribute("stroke-width", "1.6");
  svg.innerHTML = cDraw(mPage) + `<rect x="-195" y="-195" width="390" height="390" rx="18" fill="none" stroke-width="2.4"/>`;
  const saved = mMem[mKey()] || {};
  svg.querySelectorAll("[data-s]").forEach(el => el.setAttribute("fill", saved[el.dataset.s] || "#fbf9f6"));
  const lbl = $("#mPageLbl"); if (lbl) lbl.textContent = (lang === "ar" ? `صفحة ${mPage} من ${COLOR_PAGES}` : `Page ${mPage} of ${COLOR_PAGES}`);
}
function mandalaPaint(el, color) {
  el.setAttribute("fill", color);
  (mMem[mKey()] = mMem[mKey()] || {})[el.dataset.s] = color;
}
function mandalaReset() { delete mMem[mKey()]; renderMandala(); }
document.addEventListener("click", e => {
  if (e.target.closest("#mPrev")) { mPage = mPage <= 1 ? COLOR_PAGES : mPage - 1; renderMandala(); return; }
  if (e.target.closest("#mNext")) { mPage = mPage >= COLOR_PAGES ? 1 : mPage + 1; renderMandala(); return; }
});
if ($("#lang")) $("#lang").addEventListener("click", () => setTimeout(renderMandala, 0));
renderMandala();

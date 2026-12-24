"""Fill the static HTML with the text the scripts render, so search engines read it without JavaScript.
Run from the repo root with a local server:  python3 -m http.server 8765  then  python3 tools/prerender.py
Only the listed containers and the data-t / data-stat texts change; everything else in the file stays as written."""
import asyncio, sys
from playwright.async_api import async_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765/repo/"
PAGES = [("index.html","en"),("ar.html","ar"),("work.html","en"),("services.html","en"),("brain.html","en"),("cv.html","en"),("contact.html","en"),("playground.html","en")]
BOXES = ["#featured","#motion-grid","#clients-rows","#svcShort","#notes3","#grid","#filters","#jobs","#brandWall","#learn","#tools1","#tools2",
         "#svc","#sectors","#steps","#diff","#notes","#markets","#dnotes","#track","#decks"]
JS = r"""async (BOXES) => {
  const src = await (await fetch(location.pathname, {cache:"no-store"})).text();
  const doc = new DOMParser().parseFromString(src, "text/html");
  try { renderHome(); renderWork(); } catch (e) {}   // fresh cards: no cover was dropped by a failed image load yet
  const inBox = el => BOXES.some(b => el.closest(b)) || el.closest("#navMore, .loader, #offerModal, .ktoss");
  for (const b of BOXES) { const live = document.querySelector(b), st = doc.querySelector(b); if (live && st) {
    const c = live.cloneNode(true); c.querySelectorAll("[style*=translate3d]").forEach(n => n.style.transform = "");
    c.querySelectorAll(".in,.rv").forEach(n => n.classList.remove("in","rv")); st.innerHTML = c.innerHTML; } }
  const pair = sel => { const L = [...document.querySelectorAll(sel)].filter(e => !inBox(e)), S = [...doc.querySelectorAll(sel)].filter(e => !inBox(e)); return [L, S]; };
  let [L, S] = pair("[data-t]"); if (L.length === S.length) S.forEach((s, i) => { if (s.hasAttribute("data-html")) s.innerHTML = L[i].innerHTML; else s.textContent = L[i].textContent; });
  [L, S] = pair("[data-stat]"); if (L.length === S.length) S.forEach((s, i) => s.textContent = L[i].textContent);
  [L, S] = pair("[data-tp]"); if (L.length === S.length) S.forEach((s, i) => s.setAttribute("placeholder", L[i].getAttribute("placeholder") || ""));
  for (const id of ["#n1","#n2","#archName","#archTop"]) { const l = document.querySelector(id), s = doc.querySelector(id); if (l && s) s.innerHTML = l.innerHTML; }
  return "<!DOCTYPE html>\n" + doc.documentElement.outerHTML + "\n";
}"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        for f, lg in PAGES:
            pg = await b.new_page(viewport={"width":1280,"height":900})
            await pg.add_init_script(f"try{{localStorage.setItem('alyaa-lang','{lg}');sessionStorage.setItem('alyaa-seen','1')}}catch(e){{}}")
            await pg.goto(BASE + f, wait_until="networkidle"); await pg.wait_for_timeout(900)
            out = await pg.evaluate(JS, BOXES)
            open(f, "w", encoding="utf-8").write(out); print("prerendered", f, len(out))
            await pg.close()
        await b.close()
asyncio.run(main())

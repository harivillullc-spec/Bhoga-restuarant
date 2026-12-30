// Everything that changes lives in menu.json: the broadcast, the dishes, the prices, the photos.
import { status } from "./hours.js";
const $ = (s) => document.querySelector(s);
const el = (tag, text, props) => Object.assign(document.createElement(tag), text == null ? {} : { textContent: text }, props);
const money = (n) => `$${n.toFixed(2)}`;
const img = (i, eager) => { const m = el("img", null, { src: `photos/${i.photo}.webp`, alt: "", loading: eager ? "eager" : "lazy" }); if (i.at) m.style.objectPosition = i.at; return m; };
const menu = await fetch("menu.json").then((r) => r.json());

/* ---------- Menu ----------
   Categories jump down the page; All / Veg / Non-veg hides dishes. A dish with no `diet` shows only under All. */
const DIETS = { nonveg: "Non-veg", veg: "Veg" };
const card = (i, priced) => {
  const li = el("li"), a = i.toast ? el("a", null, { href: `${menu.source}/${i.toast}` }) : el("div"), f = el("span", null, { className: "ph" });
  li.dataset.diet = i.diet ?? "";
  f.append(img(i)); a.append(f, el("span", i.name, { className: "n" }));
  if (i.was) { const p = el("span", null, { className: "cut" }); p.append(el("span", "Was ", { className: "sr" }), el("s", money(i.was)), el("span", " now ", { className: "sr" }), el("b", money(i.price))); a.append(p); }
  else if (priced) a.append(el("b", i.unit ? `${money(i.price)} ${i.unit}` : money(i.price), { className: i.unit ? "unit" : "" }));
  li.append(a); return li;
};
const grid = (items, priced) => { const ul = el("ul"); ul.append(...items.map((i) => card(i, priced))); return ul; };
const mark = (d) => el("i", null, { className: `mark ${d}` });
// A category with `groups` is Bandiwala's stall: its own dark panel, neon name and sub-headings.
const sections = menu.categories.map(({ name, groups, items = groups.flatMap((g) => g.items) }) => {
  const s = el("section", null, { id: name.toLowerCase(), className: groups ? "cat stall" : "cat" }), h = el("h2", name, { className: groups ? "neon" : "" });
  const same = items.length > 2 && items.every((i) => i.price === items[0].price && !i.was);
  const note = !items.length ? "Coming soon" : same ? `${money(items[0].price)} each` : "";
  if (note) h.append("  ", el("span", note));
  s.append(h);
  const split = Object.keys(DIETS).map((d) => [d, items.filter((i) => i.diet === d)]);
  if (groups) for (const of of groups) { const g = el("div", null, { className: "group" }); g.append(el("h3", of.name), grid(of.items, true)); s.append(g); }
  else if (split.every(([, of]) => of.length)) for (const [d, of] of split) { const g = el("div", null, { className: "group" }), h3 = el("h3"); g.dataset.diet = d; h3.append(mark(d), DIETS[d]); g.append(h3, grid(of, !same)); s.append(g); }
  else if (items.length) s.append(grid(items, !same));
  const a = el("a", name, { href: `#${s.id}` }); $("#cats").append(a);
  return { s, a, items };
});
$("#menu").append(...sections.map((c) => c.s), el("p", "Photos show the style of each dish. Yours may look a little different.", { className: "note" }));

const filter = (diet) => {
  document.querySelectorAll("#diet button").forEach((b) => b.setAttribute("aria-pressed", b.value === diet));
  document.querySelectorAll(".cat [data-diet]").forEach((n) => (n.hidden = diet !== "" && n.dataset.diet !== diet));
  for (const { s, a, items } of sections) s.hidden = a.hidden = items.length > 0 && diet !== "" && !items.some((i) => i.diet === diet);
};
$("#diet").onclick = (e) => {
  const b = e.target.closest("button"); if (!b) return;
  const bar = $("#filters"), stuck = bar.getBoundingClientRect().top <= 0, here = sections.find((c) => c.a.hasAttribute("aria-current"));
  filter(b.value);
  if (stuck) (here && !here.s.hidden ? here.s : $("#biryanis")).scrollIntoView(); // stay in the category being read
  spy();
};
// The broadcast's veg event opens the menu already filtered
document.addEventListener("click", (e) => { if (e.target.closest('a[href="#veg"]')) { e.preventDefault(); filter("veg"); $("#biryanis").scrollIntoView(); } });
const spy = () => {
  const line = $("#filters").offsetHeight + 60, shown = sections.filter((c) => !c.s.hidden);
  const now = shown.findLast((c) => c.s.getBoundingClientRect().top <= line);
  sections.forEach((c) => (c === now ? c.a.setAttribute("aria-current", "true") : c.a.removeAttribute("aria-current")));
};
addEventListener("scroll", spy, { passive: true });
filter("");
// A link such as /#visit: the browser jumped before the menu was built, so go there again
document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });

/* ---------- Hours ---------- */
const now = status(new Date());
$("#now").textContent = now.text;
document.querySelectorAll("[data-days]").forEach((r) => r.classList.toggle("today", r.dataset.days.split(" ").includes(String(now.day))));

/* ---------- Broadcast ----------
   A strip of events behind a window that never changes size. An event plays to the end
   (its tab line fills), then the strip moves on. After the last one it runs back to the start. */
const cast = $("#cast"), strip = $("#strip"), tabs = $("#tabs"), pause = $("#pause");
// An event with an `offer` and a `price` is painted like a shop sign, with the price as a sticker on the food.
const STAR = Array.from({ length: 36 }, (_, i) => { const a = (i * Math.PI) / 18, r = i % 2 ? 82 : 100; return `${(100 + r * Math.sin(a)).toFixed(1)},${(100 - r * Math.cos(a)).toFixed(1)}`; }).join(" ");
const paint = (b, s, copy) => {
  const h = el("h2"), price = el("p", null, { className: "burst" });
  b.title.split(" ").forEach((w, i) => h.append(i ? " " : "", el("span", w)));
  price.innerHTML = `<svg viewBox="0 0 200 200" aria-hidden="true"><polygon points="${STAR}"/></svg>`; if (b.was) price.append(el("s", b.was)); price.append(el("b", b.price));
  copy.querySelector("h2").replaceWith(h, el("p", b.offer, { className: "any" })); copy.after(price); s.classList.add("offer");
};
const events = menu.broadcast.map((b, k) => {
  const s = el("article", null, { className: "event" }), pic = el("div", null, { className: "pic" }), copy = el("div", null, { className: "copy" });
  pic.append(img(b, true)); copy.append(el("h2", b.title, { className: b.neon ? "neon" : "" }), el("p", b.text), el("a", b.link, { href: b.href })); s.append(pic, copy); if (b.offer) paint(b, s, copy); strip.append(s);
  const t = el("button", null, { type: "button" }); t.append(el("i"), el("span", b.tab)); tabs.append(t);
  t.onclick = () => go(k);
  t.onpointerenter = (e) => { if (e.pointerType === "mouse") aim = setTimeout(() => go(k), 140); }; // hovering a name browses to it
  t.onpointerleave = () => clearTimeout(aim);
  t.querySelector("i").onanimationend = () => go((at + 1) % events.length);
  return { s, t };
});
let at = -1, aim, stopped = matchMedia("(prefers-reduced-motion: reduce)").matches;
function go(k) {
  if (k === at) return;
  cast.style.setProperty("--move", `${900 + 220 * Math.max(0, Math.abs(k - at) - 1)}ms`);
  at = k; strip.style.setProperty("--at", k);
  events.forEach(({ s, t }, i) => { s.style.setProperty("--d", i - k); s.classList.toggle("on", i === k); s.inert = i !== k; t.toggleAttribute("data-done", i < k); i === k ? t.setAttribute("aria-current", "true") : t.removeAttribute("aria-current"); });
}
const sync = () => { cast.classList.toggle("stopped", stopped); pause.textContent = stopped ? "Play" : "Pause"; };
pause.onclick = () => { stopped = !stopped; sync(); };
new IntersectionObserver(([e]) => cast.classList.toggle("away", !e.isIntersecting), { threshold: 0.35 }).observe(cast);
let x0 = null;
strip.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
strip.addEventListener("touchend", (e) => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 45) go(Math.min(events.length - 1, Math.max(0, at - Math.sign(d)))); });
sync(); go(0);

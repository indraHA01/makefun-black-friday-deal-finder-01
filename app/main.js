// Deal or No Deal? — wiring. Reads the filters, sorts the board, renders the
// list and the detail pages on hash routes. Everything runs from the files
// in app/: no fetch, no network, no cookies.
//
//   #/            the board, with search + filters
//   #/deal/<id>   one deal, with the same product at every store we checked
//
// Filters can also be set from the address bar (?q=&cat=&store=&min=&sort=)
// so a link opens the board already filtered. window.__shotReady is false
// while a page renders and true once it is on screen, so a screenshot
// script knows when to capture.

import { deals } from "./deals.js";
import { discountPct, saving, verdictFor, money, boardStats } from "./verdict.js";
import { dealCard, dealDetail, missingDeal } from "./views.js";

const app = document.getElementById("app");
const statsEl = document.getElementById("stats");
const qEl = document.getElementById("q");
const catEl = document.getElementById("cat");
const storeEl = document.getElementById("store");
const minEl = document.getElementById("minoff");
const sortEl = document.getElementById("sort");

const CATEGORIES = [...new Set(deals.map((d) => d.category))].sort();
const STORES = [...new Set(deals.map((d) => d.store))].sort();

const TIER_RANK = { "REAL DEAL": 0, STRONG: 1, SOLID: 2, ROUTINE: 3 };

function option(value, label) {
  const o = document.createElement("option");
  o.value = value;
  o.textContent = label;
  return o;
}

catEl.append(option("", "All categories"));
for (const c of CATEGORIES) catEl.append(option(c, c));
storeEl.append(option("", "All stores"));
for (const s of STORES) storeEl.append(option(s, s));

// Filters from the address bar, so a shared link opens a filtered board.
const params = new URLSearchParams(location.search);
if (params.get("q")) qEl.value = params.get("q");
if (params.get("cat") && CATEGORIES.includes(params.get("cat"))) catEl.value = params.get("cat");
if (params.get("store") && STORES.includes(params.get("store"))) storeEl.value = params.get("store");
if (params.get("min") && [...minEl.options].some((o) => o.value === params.get("min"))) minEl.value = params.get("min");
if (params.get("sort") && [...sortEl.options].some((o) => o.value === params.get("sort"))) sortEl.value = params.get("sort");

function currentFilters() {
  return {
    q: qEl.value.trim().toLowerCase(),
    cat: catEl.value,
    store: storeEl.value,
    min: Number(minEl.value),
    sort: sortEl.value,
  };
}

function applyFilters(list, f) {
  let out = list.filter((d) => {
    if (f.cat && d.category !== f.cat) return false;
    if (f.store && d.store !== f.store) return false;
    if (discountPct(d) < f.min) return false;
    if (f.q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(f.q)) return false;
    return true;
  });
  const by = {
    verdict: (a, b) => TIER_RANK[verdictFor(a).tier] - TIER_RANK[verdictFor(b).tier] || discountPct(b) - discountPct(a),
    pct: (a, b) => discountPct(b) - discountPct(a),
    save: (a, b) => saving(b) - saving(a),
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
  };
  return out.sort(by[f.sort] || by.verdict);
}

function renderStats() {
  const s = boardStats(deals);
  statsEl.innerHTML = `
    <div><dt>Deals checked</dt><dd>${s.count}</dd></div>
    <div><dt>Real deals</dt><dd>${s.real}</dd></div>
    <div><dt>All-time lows</dt><dd>${s.lows}</dd></div>
    <div><dt>Median cut</dt><dd>${s.median}%</dd></div>
    <div><dt>Total saving</dt><dd>${money(Math.round(s.totalSaving))}</dd></div>`;
}

function topStrip() {
  const top = deals
    .filter((d) => verdictFor(d).tier === "REAL DEAL")
    .sort((a, b) => saving(b) - saving(a))
    .slice(0, 5);
  return `<section class="topstrip"><h2>🏆 Best real deals on the board</h2><ol>
    ${top
      .map(
        (d, i) => `<li><span class="rank">#${i + 1}</span><a href="#/deal/${d.id}">${d.title}</a>
        <span class="strip-price"><b>${money(d.price)}</b><s>${money(d.was)}</s></span>
        <span class="strip-meta">${d.store} · −${discountPct(d)}%</span></li>`,
      )
      .join("")}
  </ol></section>`;
}

function renderList() {
  const f = currentFilters();
  const shown = applyFilters(deals, f);
  const active = [f.q && `“${f.q}”`, f.cat, f.store, f.min ? `${f.min}% off or more` : ""].filter(Boolean).join(" · ");
  app.innerHTML =
    topStrip() +
    `<p class="count"><b>${shown.length}</b> of ${deals.length} deals${active ? ` — ${active}` : ""} · sorted: ${sortEl.options[sortEl.selectedIndex].text.toLowerCase()}</p>` +
    (shown.length
      ? `<div class="grid">${shown.map(dealCard).join("")}</div>`
      : `<p class="empty">No deals match those filters. Loosen the discount or clear the search — every deal on this board is a confirmed price.</p>`);
  document.title = "Deal or No Deal? — The honest Black Friday board";
}

function render() {
  window.__shotReady = false;
  renderStats();
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    if (found) {
      const same = deals.filter((d) => d.title === found.title);
      document.title = `${found.title} — ${money(found.price)} at ${found.store} | Deal or No Deal?`;
      app.innerHTML = dealDetail(found, same);
    } else {
      document.title = "No such deal | Deal or No Deal?";
      app.innerHTML = missingDeal();
    }
  } else {
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

for (const el of [qEl, catEl, storeEl, minEl, sortEl]) {
  el.addEventListener("input", () => {
    if (!location.hash.startsWith("#/deal/")) renderList();
  });
  el.addEventListener("change", () => {
    if (!location.hash.startsWith("#/deal/")) renderList();
  });
}

window.addEventListener("hashchange", render);
render();

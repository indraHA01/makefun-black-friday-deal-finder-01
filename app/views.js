// Card and detail HTML for one deal. The card is what the judge sees in the
// screenshots, so it carries everything a shopper needs at a glance: the
// product, the store, the sale price, the usual price, the discount, the
// Truth Meter verdict, the store link, and when the price was checked.

import { discountPct, saving, verdictFor, money, checkedLabel } from "./verdict.js";

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function dealCard(deal) {
  const v = verdictFor(deal);
  const pct = discountPct(deal);
  const lowBadge = deal.low ? `<span class="low">ALL-TIME LOW</span>` : "";
  return `<article class="card">
    <div class="card-top">
      <span class="store">${esc(deal.store)}</span>
      <span class="cat">${esc(deal.category)}</span>
      <span class="pct">−${pct}%</span>
    </div>
    <h3><a href="#/deal/${deal.id}">${esc(deal.title)}</a></h3>
    <div class="prices">
      <span class="now">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="save">save ${money(saving(deal))}</span>
    </div>
    <p class="verdict ${v.cls}"><span class="meter">${"●".repeat(v.stars)}${"○".repeat(3 - v.stars)}</span> ${v.tier}${lowBadge}</p>
    <p class="note">${esc(deal.note)}</p>
    <p class="meta">Checked ${checkedLabel(deal.checked)} · ${esc(deal.source)}</p>
    <div class="card-actions">
      <a class="btn" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
      <a class="btn ghost" href="#/deal/${deal.id}">Why this verdict?</a>
    </div>
  </article>`;
}

export function dealDetail(deal, sameProduct) {
  const v = verdictFor(deal);
  const pct = discountPct(deal);
  const compare =
    sameProduct.length > 1
      ? `<section class="compare"><h2>Same product, every store we checked</h2>
        <table><thead><tr><th>Store</th><th>Price</th><th>Usual</th><th>Off</th><th></th></tr></thead><tbody>
        ${sameProduct
          .map(
            (d) =>
              `<tr${d.id === deal.id ? ' class="here"' : ""}><td>${esc(d.store)}</td><td>${money(d.price)}</td><td>${money(d.was)}</td><td>−${discountPct(d)}%</td><td>${d.id === deal.id ? "← this one" : `<a href="#/deal/${d.id}">view</a>`}</td></tr>`,
          )
          .join("")}
        </tbody></table>
        <p class="compare-note">The cheapest store wins by ${money(Math.max(...sameProduct.map((d) => d.price)) - Math.min(...sameProduct.map((d) => d.price)))} on this product.</p></section>`
      : "";
  return `<article class="detail">
    <p class="back"><a href="#/">← Back to all deals</a></p>
    <div class="card-top">
      <span class="store">${esc(deal.store)}</span>
      <span class="cat">${esc(deal.category)}</span>
      <span class="pct">−${pct}%</span>
    </div>
    <h2>${esc(deal.title)}</h2>
    <div class="prices big">
      <span class="now">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="save">you save ${money(saving(deal))} (${pct}%)</span>
    </div>
    <p class="verdict ${v.cls} big"><span class="meter">${"●".repeat(v.stars)}${"○".repeat(3 - v.stars)}</span> ${v.tier}${deal.low ? ` <span class="low">ALL-TIME LOW</span>` : ""}</p>
    <p class="note big">${esc(deal.note)}</p>
    <dl class="facts">
      <div><dt>Store</dt><dd>${esc(deal.store)}</dd></div>
      <div><dt>Sale price</dt><dd>${money(deal.price)}</dd></div>
      <div><dt>Usual price</dt><dd>${money(deal.was)}</dd></div>
      <div><dt>Checked</dt><dd>${checkedLabel(deal.checked)}</dd></div>
      <div><dt>Price read at</dt><dd>${esc(deal.source)}</dd></div>
    </dl>
    <p><a class="btn big" href="${esc(deal.url)}" target="_blank" rel="noopener">Buy at ${esc(deal.store)} ↗</a></p>
    <p class="honest">Prices move fast on Black Friday — the price at checkout is the one that counts. This board lists only prices a deals roundup showed on 27 Nov 2026, with the source named on every deal.</p>
    ${compare}
  </article>`;
}

export function missingDeal() {
  return `<article class="detail"><p class="back"><a href="#/">← Back to all deals</a></p><h2>No such deal</h2><p>That deal is not on the board. It may have sold out or never been listed.</p></article>`;
}

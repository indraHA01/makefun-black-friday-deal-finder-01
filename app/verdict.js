// The Truth Meter: is this deal really a deal?
// Every verdict is computed from the two prices alone, so the badge on a
// card can never disagree with the numbers next to it. The tiers:
//
//   REAL DEAL   50% off or more, or an all-time low at 40%+ — a genuine cut
//   STRONG      30–49% off — a solid Black Friday price
//   SOLID       20–29% off — worth buying if you already wanted it
//   ROUTINE     under 20% off — the kind of cut that shows up all year
//
// The note on each deal (written in deals.js from what the roundups actually
// said) is the evidence: an all-time low, a 90-day check, or a warning that
// the headline saving overstates the real one.

export function discountPct(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function saving(deal) {
  return Math.max(0, +(deal.was - deal.price).toFixed(2));
}

export function verdictFor(deal) {
  const pct = discountPct(deal);
  if (pct >= 50 || (deal.low && pct >= 40)) {
    return { tier: "REAL DEAL", cls: "v-real", stars: 3 };
  }
  if (pct >= 30) return { tier: "STRONG", cls: "v-strong", stars: 2 };
  if (pct >= 20) return { tier: "SOLID", cls: "v-solid", stars: 1 };
  return { tier: "ROUTINE", cls: "v-routine", stars: 0 };
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${hh}:${mm} UTC`;
}

export function boardStats(list) {
  const totalSaving = list.reduce((s, d) => s + saving(d), 0);
  const real = list.filter((d) => verdictFor(d).tier === "REAL DEAL").length;
  const lows = list.filter((d) => d.low).length;
  const pcts = list.map(discountPct).sort((a, b) => a - b);
  const median = pcts.length ? pcts[Math.floor(pcts.length / 2)] : 0;
  return { totalSaving, real, lows, median, count: list.length };
}

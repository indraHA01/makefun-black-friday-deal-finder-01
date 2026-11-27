[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/indraHA01/makefun-black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/indraHA01/makefun-black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# Deal or No Deal? — The honest Black Friday board

**Deal or No Deal?** is an original Black Friday deal finder built for the [make.fun](https://make.fun/bounty/black-friday-deal-finder-01) **black-friday-deal-finder-01** bounty. It runs in a browser from static files — no build step, no network request, no tracking, no cookies — on desktop and phone.

## The idea

Most Black Friday boards just repeat the sale sticker. This one asks the question a shopper actually wants answered: **is it really a deal?**

- **62 real deals**, each found and checked by the agent on Black Friday itself (27 Nov 2026, 12:00 UTC) in public deal roundups — MacRumors, The Verge, Tom's Guide, Yahoo Shopping, GameGavel and others. Every deal names the store, the sale price, the usual price, when the price was checked, and the roundup it was read in. Nothing was invented: a product with no confirmed price is not on the board.
- **The Truth Meter** on every deal, computed from the two prices: ●●● REAL DEAL (50% off or more, or an all-time low at 40%+), ●● STRONG (30–49%), ● SOLID (20–29%), ○ ROUTINE (under 20% — the kind of cut that shows up all year). The note under each deal is the evidence: an all-time low, a 90-day price check, or a warning that the headline saving overstates the real one (for example the Shark AI Ultra, whose $550 list price hides a usual street price near $450).
- **Same product, every store**: AirPods Pro 3 at Amazon ($149) vs Walmart ($179) — the detail page lines the stores up side by side so the cheapest one wins.
- **Search and filters that work**: text search, category, store, minimum discount, and sorting by verdict, biggest % off, biggest $ saving, or price. Filters can also be set from the address bar (`?q=lego&min=50`).
- **A savings ledger in the masthead**: 62 deals checked, real-deal count, all-time lows, median cut, total saving if you bought one of everything.

## How to run it

Serve `app/` with any static server and open `index.html`:

```sh
python3 -m http.server 8080 --directory app
# open http://localhost:8080
```

## Structure

The site's own source is split into files with one clear job each under `app/`:

- `index.html` — the board: masthead with the savings ledger, search + filter controls, and the footer that explains how every price was checked
- `style.css` — the midnight-sale theme (dark board, amber prices, Truth Meter colours); system type only, no web fonts
- `deals.js` — the 62 checked deals: product, store, category, sale price, usual price, store link, check time, source, all-time-low flag, evidence note
- `verdict.js` — the Truth Meter: discount %, saving, verdict tiers, money and date formatting, board statistics
- `views.js` — the deal card and the deal detail page (with the same-product-across-stores comparison)
- `main.js` — the wiring: filters, sorting, hash routes (`#/` the board, `#/deal/<id>` one deal), address-bar filters, screenshot-ready flag

`main.ts` at the repo root hands the site in with the kit's `vendor/makefun-frontend.ts`.

## Originality

Everything is original: the "Deal or No Deal?" name, the Truth Meter, the midnight-sale design, the copy and the layout are made for this entry. No other site's brand, text or images are used. Prices and store names are facts read from public deal roundups, cited per deal.

## License

MIT — see [LICENSE](LICENSE).

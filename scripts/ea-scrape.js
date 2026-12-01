// Run in the browser on a https://www.euroauctions.com page (javascript_exec).
// Set window.__EA_ITEMS = output of `node scripts/ea-items.mjs` first. For each item it reads the public product page
// (/en/equipment-search/product/<item>) and takes "Current Bid" (pre-bids before the live sale).
// Results: window.__ea = { "<auction>:#<item>": {bid, bids: 0, lot} } (bid null = no bid yet);
// window.__eadone becomes true when finished (~1 item/s). Then read: JSON.stringify(window.__ea)
// Euro Auctions does not show the number of bids, so bids is always 0 (the site then shows the bid without a count).
window.__ea = {}; window.__eaerr = []; window.__eadone = false;
(async () => {
  const dec = (s) => { const t = document.createElement('textarea'); t.innerHTML = s; return t.value; };
  for (const [a, list] of Object.entries(window.__EA_ITEMS || {})) {
    for (const it of list) {
      try {
        const h = await (await fetch('/en/equipment-search/product/' + it)).text();
        const m = h.match(/b-product-item-bid-current">([^<]*)</);
        const n = m ? dec(m[1]).match(/([\d,]+)/) : null;
        const lot = (h.match(/LOT #\s*(\d+)/) || [])[1] || null;
        window.__ea[`${a}:#${it}`] = { bid: n ? +n[1].replace(/,/g, '') : null, bids: 0, lot };
      } catch (e) { window.__eaerr.push(it + ': ' + e.message); }
      await new Promise((r) => setTimeout(r, 400));
    }
  }
  window.__eadone = true;
})();

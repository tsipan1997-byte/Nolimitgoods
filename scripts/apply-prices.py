#!/usr/bin/env python3
"""Записує поточні ставки в lib/auction-prices.json.
Використання: python3 scripts/apply-prices.py prices.json
prices.json — {"rb-nov:62": {"bid": 27000, "bids": 28}, ...}. Лоти з 0 ставок пропускаються.
       python3 scripts/apply-prices.py --keep-zero-bids ea-prices.json
--keep-zero-bids: для Euro Auctions, де видно лише поточну ставку без кількості — записує будь-яку ставку > 0.
"""
import json, sys, datetime, pathlib
keep_zero = "--keep-zero-bids" in sys.argv
src = json.load(open([a for a in sys.argv[1:] if not a.startswith("--")][0]))
p = pathlib.Path(__file__).resolve().parent.parent / "lib" / "auction-prices.json"
# Зливаємо з наявними цінами: результати закритих торгів (інших аукціонів) не стираються.
prices = json.loads(p.read_text()).get("prices", {}) if p.exists() else {}
prices.update({k: {"bid": v["bid"], "bids": v["bids"]} for k, v in src.items() if v.get("bid") and (keep_zero or v.get("bids", 0) > 0)})
out = {"updatedAt": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"), "prices": prices}
p.write_text(json.dumps(out, ensure_ascii=False, indent=0) + "\n")
print(f"{len(prices)} lots written, updatedAt {out['updatedAt']}")

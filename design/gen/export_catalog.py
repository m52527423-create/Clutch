# Writes src/catalog.json for the server economy (prices, rarities, case contents, wheel, daily rewards, coin packs).
# Exec'd by build_app.py after the screens are built, so the server and the app use the same numbers.
import json as _cj
_FRAMES = [[n, r, p] for _u, n, r, p in CAT_FRAMES]
_BANNERS = [[n, r, p] for _u, n, r, p in CAT_BANNERS]
_SKINS = [[s[0], s[1], s[3]] for s in SKINS]
_CASES = [list(c) for c in CASE_LIST]
_PACKS = [list(p) for p in [(1000, 100, ""), (5500, 450, "+10%"), (12000, 900, "+20%"), (32000, 2200, "ВЫГОДНО")]]
_cat = {
  "frames": _FRAMES, "banners": _BANNERS, "skins": _SKINS, "cases": _CASES, "named": sorted(NAMED.keys()), "noCase": {"frames": FRAME_NOCASE}, "premFrame": FRAME_PREM,
  "rarityWeights": {"common": 55, "rare": 28, "epic": 13, "legend": 4},
  "coinMult": {"common": 0.3, "rare": 0.7, "epic": 1.4, "legend": 3},
  "dupCoins": 2000,
  "wheel": {"prizes": [["coin", 50, "common"], ["case", 0, "epic"], ["coin", 100, "common"], ["boost", 0, "rare"], ["coin", 25, "common"], ["frame", -1, "rare"], ["coin", 200, "rare"], ["coin", 500, "epic"]],
            "weights": [25, 1, 18, 10, 30, 5, 8, 3]},
  "daily": [25, 50, 75, 100, 150, 200],
  "packs": _PACKS,
  "startBal": 1000, "startSpins": 1, "importCap": 100000,
}
open('/home/claude/clutch/src/catalog.json', 'w').write(_cj.dumps(_cat, ensure_ascii=False, indent=1))

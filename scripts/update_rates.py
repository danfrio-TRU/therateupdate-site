"""Daily rate refresh for therateupdate.com calculators and /todays-rates.
Source (since Dec 29, 2026): Optimal Blue Mortgage Market Indices (OBMMI), published daily on FRED
(Federal Reserve Bank of St. Louis). OBMMI averages actual rate locks in Optimal Blue's pricing engine.
Replaces the Mortgage News Daily Rate Index (Dan, Dec 29, 2026: don't reproduce data from Matt Graham's sites).
Writes data/rates.json. Rates shown on the site are for demonstration purposes only."""
import csv, io, json, sys, datetime, urllib.request

SERIES = [
    ("OBMMIC30YF", "30 Yr. Fixed"),
    ("OBMMIC15YF", "15 Yr. Fixed"),
    ("OBMMIFHA30YF", "30 Yr. FHA"),
    ("OBMMIVA30YF", "30 Yr. VA"),
    ("OBMMIJUMBO30YF", "30 Yr. Jumbo"),
    ("OBMMIUSDA30YF", "30 Yr. USDA"),
]


def fetch(sid, start):
    url = "https://fred.stlouisfed.org/graph/fredgraph.csv?id=%s&cosd=%s" % (sid, start)
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (TRU rates bot; dan@therateupdate.com)"})
    raw = urllib.request.urlopen(req, timeout=60).read().decode("utf-8", "replace")
    out = []
    for r in csv.reader(io.StringIO(raw)):
        if len(r) < 2 or r[0].startswith("observation") or r[0] == "DATE":
            continue
        try:
            out.append((datetime.date.fromisoformat(r[0]), float(r[1])))
        except ValueError:
            continue  # holidays are blank
    return sorted(out)


def at_or_before(series, day):
    best = None
    for d, v in series:
        if d <= day:
            best = (d, v)
    return best


def main():
    start = (datetime.date.today() - datetime.timedelta(days=60)).isoformat()
    rows, dates = [], []
    for sid, name in SERIES:
        s = fetch(sid, start)
        if len(s) < 2:
            sys.exit("no data for " + sid)
        d, rate = s[-1]
        if not 2 < rate < 15:
            sys.exit("rate out of range: %s %s" % (sid, rate))
        prev = s[-2][1]
        wk = at_or_before(s, d - datetime.timedelta(days=7))
        mo = at_or_before(s, d - datetime.timedelta(days=30))
        rows.append({"program": name, "rate": round(rate, 2), "day": round(rate - prev, 2),
                     "week": round(rate - wk[1], 2) if wk else 0.0, "month": round(rate - mo[1], 2) if mo else 0.0,
                     "series": sid})
        dates.append(d)
    asof_d = max(dates)
    asof = "%d/%d/%d" % (asof_d.month, asof_d.day, asof_d.year)
    out = {
        "asof": asof,
        "source": "Optimal Blue Mortgage Market Indices (OBMMI) via FRED, Federal Reserve Bank of St. Louis",
        "source_url": "https://fred.stlouisfed.org/series/OBMMIC30YF",
        "note": "For demonstration purposes only. Not a quote or a commitment to lend. Rates change daily.",
        "fetched_utc": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%MZ"),
        "rows": rows,
        "ROWS": "|".join("%s~%.2f~%+.2f~%+.2f~%+.2f" % (r["program"], r["rate"], r["day"], r["week"], r["month"]) for r in rows),
    }
    old = {}
    try:
        old = json.load(open("data/rates.json"))
    except Exception:
        pass
    if old.get("asof") == out["asof"] and old.get("ROWS") == out["ROWS"] and old.get("source") == out["source"]:
        print("unchanged", asof); return
    json.dump(out, open("data/rates.json", "w"), indent=1)
    print("updated", asof, out["ROWS"])


if __name__ == "__main__":
    main()

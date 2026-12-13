"""Daily rate refresh for therateupdate.com calculators and /todays-rates.
Reads Mortgage News Daily's Rate Index page and writes data/rates.json.
Rates shown on the site are for demonstration purposes only."""
import json, re, sys, html, urllib.request, datetime

URL = "https://www.mortgagenewsdaily.com/mortgage-rates/mnd"
PROGRAMS = ["30 Yr. Fixed", "15 Yr. Fixed", "30 Yr. FHA", "30 Yr. VA", "30 Yr. Jumbo", "7/6 SOFR ARM"]

def main():
    req = urllib.request.Request(URL, headers={
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
        "Accept": "text/html", "Accept-Language": "en-US,en;q=0.9"})
    raw = urllib.request.urlopen(req, timeout=60).read().decode("utf-8", "replace")
    text = html.unescape(re.sub(r"<[^>]+>", " ", raw))
    text = re.sub(r"\s+", " ", text)
    num = r"([+-]?\d+\.\d+)%"
    rows = []
    for p in PROGRAMS:
        m = re.search(re.escape(p) + r" " + num + r" " + num + r" " + num + r" " + num, text)
        if not m:
            sys.exit("program not found: " + p)
        rate, d, w, mo = (float(x) for x in m.groups())
        if not 2 < rate < 15:
            sys.exit("rate out of range: %s %s" % (p, rate))
        rows.append({"program": p, "rate": rate, "day": d, "week": w, "month": mo})
    lu = re.search(r"Last Updated:?\s*(\d{1,2})/(\d{1,2})/(\d{2,4})", text)
    if not lu:
        sys.exit("last updated date not found")
    mm, dd, yy = lu.groups()
    yy = int(yy) + (2000 if len(yy) == 2 else 0)
    asof = "%d/%d/%d" % (int(mm), int(dd), yy)
    out = {
        "asof": asof,
        "source": "Mortgage News Daily Rate Index",
        "note": "For demonstration purposes only. Not a commitment to lend. Rates change daily.",
        "fetched_utc": datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%MZ"),
        "rows": rows,
        "ROWS": "|".join("%s~%.2f~%+.2f~%+.2f~%+.2f" % (r["program"], r["rate"], r["day"], r["week"], r["month"]) for r in rows),
    }
    old = {}
    try:
        old = json.load(open("data/rates.json"))
    except Exception:
        pass
    if old.get("asof") == out["asof"] and old.get("ROWS") == out["ROWS"]:
        print("unchanged", asof); return
    json.dump(out, open("data/rates.json", "w"), indent=1)
    print("updated", asof, out["ROWS"])

if __name__ == "__main__":
    main()

"""TRU-10Y Levels: daily 10-year Treasury ceilings/floors and the TRU Lock Call.
Source: U.S. Treasury daily par yield curve (public, home.treasury.gov). No Mortgage News Daily / MBS Live data.
Writes data/levels.json, read by the website (todays-rates, homepage), the daily blog and MBS Pulse.

Method (Dan Frio, Dec 29, 2026):
 - Last ~120 trading days of 10-year closing yields.
 - Swing high = a close that is the highest of the 3 days before and after it; swing low = lowest.
 - Ceilings = swing highs above today's close (nearest first); floors = swing lows below it. Levels within
   0.03 of each other are merged (the more recent one kept, "tested N times" counted).
 - Lock call: closed above a ceiling in the last 2 sessions -> LOCK (breakout); within 0.05 under the nearest
   ceiling -> LOCK if closing within 30 days (testing the ceiling); closed below a floor in the last 2 sessions ->
   FLOAT WATCH (room to improve); otherwise MONITOR. Dec 15 - Jan 5 adds a thin-holiday-trading caution.
 Educational market commentary, not a rate quote or commitment to lend."""
import csv, io, json, sys, datetime, urllib.request

YEARS_BACK = 1
WINDOW = 3
MERGE = 0.035
NEAR = 0.05


def fetch_year(y):
    url = ("https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/"
           "%d/all?type=daily_treasury_yield_curve&field_tdr_date_value=%d&page&_format=csv" % (y, y))
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (TRU levels bot; dan@therateupdate.com)"})
    raw = urllib.request.urlopen(req, timeout=60).read().decode("utf-8", "replace")
    rows = list(csv.DictReader(io.StringIO(raw)))
    out = []
    for r in rows:
        d = r.get("Date") or ""
        v = r.get("10 Yr") or ""
        try:
            m, dd, yy = d.split("/")
            out.append((datetime.date(int(yy), int(m), int(dd)), float(v),
                        {k: float(r[k]) for k in ("2 Yr", "5 Yr", "30 Yr") if r.get(k)}))
        except Exception:
            continue
    return out


def swings(series):
    hi, lo = [], []
    v = [x[1] for x in series]
    for i in range(WINDOW, len(v) - WINDOW):
        w = v[i - WINDOW:i + WINDOW + 1]
        if v[i] == max(w):
            hi.append((series[i][0], v[i]))
        if v[i] == min(w):
            lo.append((series[i][0], v[i]))
    return hi, lo


def merge(levels, kind):
    """levels: list of (date, value). Merge values within MERGE; keep the most recent date, count touches."""
    out = []
    for d, v in sorted(levels, key=lambda x: x[1]):
        if out and abs(v - out[-1]["level"]) <= MERGE:
            g = out[-1]
            g["touches"] += 1
            if d > g["_d"]:
                g["_d"], g["date"] = d, d.isoformat()
            g["level"] = round(max(g["level"], v) if g["kind"] == "ceiling" else min(g["level"], v), 2)
        else:
            out.append({"level": round(v, 2), "date": d.isoformat(), "_d": d, "touches": 1, "kind": kind})
    return out


def build(series):
    series = sorted(series)[-120:]
    today_d, close = series[-1][0], series[-1][1]
    prev = series[-2][1] if len(series) > 1 else close
    hi, lo = swings(series)
    ceil_raw = [(d, v) for d, v in hi if v > close]
    floor_raw = [(d, v) for d, v in lo if v < close]
    ceilings = merge(ceil_raw, "ceiling")
    floors = merge(floor_raw, "floor")
    # round numbers (x.00 / x.50) act as lines too; add the nearest one on each side if no swing level is near it
    import math
    up_r = math.floor(close * 2 + 1e-9) / 2 + 0.5
    dn_r = math.floor(close * 2 + 1e-9) / 2
    if dn_r >= close:
        dn_r -= 0.5
    if all(abs(c["level"] - up_r) > MERGE for c in ceilings):
        ceilings.append({"level": round(up_r, 2), "date": None, "touches": 0, "kind": "ceiling", "round": True})
    if close - dn_r > 0.005 and all(abs(f["level"] - dn_r) > MERGE for f in floors):
        floors.append({"level": round(dn_r, 2), "date": None, "touches": 0, "kind": "floor", "round": True})
    ceilings = sorted(ceilings, key=lambda x: x["level"])[:4]
    floors = sorted(floors, key=lambda x: -x["level"])[:4]
    # breakout: today's close is through a prior swing level that the close 2 sessions ago had not crossed
    base = series[-3][1] if len(series) > 2 else prev
    old_hi = [(d, v) for d, v in hi if d < series[-3][0]]
    old_lo = [(d, v) for d, v in lo if d < series[-3][0]]
    broke_up = [(None, z["level"]) for z in merge(old_hi, "ceiling") if close > z["level"] + 0.005 and base <= z["level"]]
    broke_dn = [(None, z["level"]) for z in merge(old_lo, "floor") if close < z["level"] - 0.005 and base >= z["level"]]
    near_c = ceilings[0]["level"] if ceilings else None
    near_f = floors[0]["level"] if floors else None
    if broke_up:
        lvl = max(v for _, v in broke_up)
        call, tone = "LOCK", "up"
        why = "The 10-year closed above its %.2f%% ceiling: rates have broken higher. Lock if you are closing in the next 30-45 days." % lvl
    elif broke_dn:
        lvl = min(v for _, v in broke_dn)
        call, tone = "FLOAT WATCH", "down"
        why = "The 10-year closed below its %.2f%% floor: rates have room to improve. If you can live with risk, floating may pay; next floor %s." % (
            lvl, ("%.2f%%" % near_f) if near_f else "not set")
    elif near_c is not None and near_c - close <= NEAR:
        call, tone = "LOCK", "test"
        why = "The 10-year (%.2f%%) is testing its %.2f%% ceiling. Lock if you are closing within 30 days; a close above %.2f%% confirms it." % (close, near_c, near_c)
    elif near_f is not None and close - near_f <= NEAR:
        call, tone = "MONITOR", "test-down"
        why = "The 10-year (%.2f%%) is sitting on its %.2f%% floor. A close below it opens room for lower rates; until then, lock if closing within 30 days." % (close, near_f)
    else:
        call, tone = "MONITOR", "range"
        why = "The 10-year (%.2f%%) is between its %s ceiling and %s floor. Lock if closing within 30 days; otherwise watch these levels." % (
            close, ("%.2f%%" % near_c) if near_c else "-", ("%.2f%%" % near_f) if near_f else "-")
    md = (today_d.month, today_d.day)
    holiday = md >= (12, 15) or md <= (1, 5)
    if holiday:
        why += " Holiday trading is thin, so one-day jumps mean less than usual."
    for x in ceilings + floors:
        x.pop("_d", None)
        x.setdefault("round", False)
    curve = series[-1][2]
    return {
        "asof": today_d.isoformat(),
        "ten_year": round(close, 3),
        "change_bp": round((close - prev) * 100),
        "curve": {"2y": curve.get("2 Yr"), "5y": curve.get("5 Yr"), "10y": round(close, 3), "30y": curve.get("30 Yr")},
        "ceilings": ceilings,
        "floors": floors,
        "range_90d": {"high": max(x[1] for x in series[-63:]), "low": min(x[1] for x in series[-63:])},
        "call": call,
        "tone": tone,
        "why": why,
        "holiday_caution": holiday,
        "source": "U.S. Treasury daily par yield curve (home.treasury.gov); levels and call by TRU (Dan Frio)",
        "note": "Educational market commentary only. Not a rate quote, rate lock or commitment to lend.",
        "updated_utc": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%MZ"),
    }


def main():
    if len(sys.argv) > 1:  # offline test: CSV of date,10y
        series = []
        for r in csv.reader(open(sys.argv[1])):
            m, d, y = r[0].split("/")
            series.append((datetime.date(int(y), int(m), int(d)), float(r[1]), {}))
    else:
        y = datetime.date.today().year
        series = []
        for yy in range(y - YEARS_BACK, y + 1):
            try:
                series += fetch_year(yy)
            except Exception as e:
                print("warn: year %d: %s" % (yy, e))
        if len(series) < 40:
            sys.exit("not enough Treasury data")
    out = build(series)
    if len(sys.argv) > 1:
        print(json.dumps(out, indent=1))
        return
    try:
        old = json.load(open("data/levels.json"))
        if old.get("asof") == out["asof"] and old.get("call") == out["call"] and old.get("ten_year") == out["ten_year"]:
            print("unchanged")
            return
    except Exception:
        pass
    json.dump(out, open("data/levels.json", "w"), indent=1)
    print(out["asof"], out["ten_year"], out["call"])


if __name__ == "__main__":
    main()

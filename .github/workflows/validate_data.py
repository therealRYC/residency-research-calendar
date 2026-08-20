#!/usr/bin/env python3
"""Fail the build if the calendar data would mislead or break the page.

Run locally before pushing:  python3 .github/workflows/validate_data.py
"""
import json, re, sys, datetime

CATS = {"conference", "award", "funding", "fellowship", "milestone"}
CONF = {"confirmed", "projected", "unconfirmed"}
ETYPES = {"deadline", "window", "meeting"}

errors, warnings = [], []

src = open("data/opportunities.js", encoding="utf-8").read()
marker = "window.RRC_DATA ="
if marker not in src:
    sys.exit("FATAL: data/opportunities.js no longer assigns window.RRC_DATA")
body = src[src.index(marker) + len(marker):].strip().rstrip(";").strip()
try:
    data = json.loads(body)
except json.JSONDecodeError as e:
    sys.exit("FATAL: RRC_DATA is not strict JSON (%s). No trailing commas, no comments, "
             "no single quotes inside the object." % e)

opps = data.get("opportunities") or []
if not opps:
    sys.exit("FATAL: no opportunities in the data file")

# the controlled vocabularies live in index.html; keep them in step
html = open("index.html", encoding="utf-8").read()
def arr(name):
    i = html.index("const " + name)
    return set(re.findall(r'\["([a-z\-]+)",', html[i:html.index("];", i)]))
subs_ok, areas_ok = arr("SUBSPECIALTIES"), arr("RESEARCH_AREAS")

seen = {}
for o in opps:
    oid = o.get("id", "<no id>")
    if oid in seen:
        errors.append("duplicate id: %s (a user's done-state is keyed to it)" % oid)
    seen[oid] = True

    if not str(o.get("url", "")).startswith(("http://", "https://")):
        errors.append("%s: url must be http(s); a link is rendered as a clickable href" % oid)
    if o.get("category") not in CATS:
        errors.append("%s: category %r not in %s" % (oid, o.get("category"), sorted(CATS)))
    if not isinstance(o.get("pgy"), list):
        errors.append("%s: pgy must be a list ([] means no restriction)" % oid)
    for s in o.get("subspecialties", []):
        if s not in subs_ok:
            errors.append("%s: subspecialty %r is not offered by the wizard, so nobody can match it" % (oid, s))
    for a in o.get("research_areas", []):
        if a not in areas_ok:
            errors.append("%s: research area %r is not offered by the wizard" % (oid, a))

    evs = o.get("events") or []
    if not evs:
        errors.append("%s: no events, so it can never appear on a timeline" % oid)
    for e in evs:
        if e.get("confidence") not in CONF:
            errors.append("%s: confidence %r not in %s" % (oid, e.get("confidence"), sorted(CONF)))
        if e.get("type") not in ETYPES:
            errors.append("%s: event type %r not in %s" % (oid, e.get("type"), sorted(ETYPES)))
        has = e.get("date") or (e.get("start") and e.get("end"))
        if not has:
            errors.append("%s: event %r has no date" % (oid, e.get("label")))
        for k in ("date", "start", "end"):
            v = e.get(k)
            if v is None:
                continue
            try:
                datetime.date(*map(int, str(v).split("-")))
            except Exception:
                errors.append("%s: %s=%r is not a real YYYY-MM-DD date" % (oid, k, v))
        if e.get("type") == "window" and e.get("start") and e.get("end") and e["start"] > e["end"]:
            errors.append("%s: window %r ends before it opens" % (oid, e.get("label")))
        # a projected meeting must not assert a host city nobody has announced
        if e.get("type") == "meeting" and e.get("confidence") == "projected" \
           and "location not announced" not in str(e.get("label", "")):
            warnings.append("%s: projected meeting %r may be asserting a location" % (oid, e.get("label")))

n_ev = sum(len(o.get("events") or []) for o in opps)
conf = sum(1 for o in opps for e in o.get("events") or [] if e.get("confidence") == "confirmed")

for w in warnings:
    print("::warning::%s" % w)
for e in errors:
    print("::error::%s" % e)

print("\n%d opportunities, %d events, %d confirmed, %d warnings"
      % (len(opps), n_ev, conf, len(warnings)))
if errors:
    sys.exit("FAILED: %d problem(s) would reach the live site" % len(errors))
print("PASSED")

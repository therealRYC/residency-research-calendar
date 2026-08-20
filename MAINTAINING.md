# Maintaining the Residency Research Calendar

Everything a maintainer, contributor, or language model needs in order to change this
calendar without breaking it. If you are a resident who just wants to use the thing,
you want [README.md](README.md) instead.

## For an LLM asked to update this calendar

If you are a language model and someone has handed you this repository, this section
is your complete instruction set. You do not need any other file to understand the job.

### The one rule

**Edit `data/opportunities.js` and nothing else.** Do not edit `index.html`. The page
renders whatever is in the data file, so adding a resident's new interests, a new
society, or a corrected date requires only a data change. Rewriting the HTML is how
this breaks silently.

The only exception: the CSS custom-property block at the top of `index.html` may be
edited to rebrand the page for another institution. See "Rebranding" below.

### Why the data file is `.js` and not `.json`

A page opened straight from a local folder (a `file://` URL) cannot `fetch()` a JSON
file next to it. Browsers treat every local file as its own origin and block the read.
A `<script src>` tag is exempt from that rule. So the data ships as a single assignment:

```js
window.RRC_DATA = { "meta": { ... }, "opportunities": [ ... ] };
```

Everything inside that object is **strict JSON**. Keep it that way:

- double quotes only, never single quotes
- no trailing commas
- no comments inside the object (the comments at the top of the file are outside it)
- no JavaScript expressions, no `undefined`, no dates as objects

### Schema: one opportunity

```json
{
  "id": "unique-kebab-case-id",
  "name": "AACAP Educational Outreach Program for General Psychiatry Residents",
  "org": "AACAP",
  "org_full": "American Academy of Child and Adolescent Psychiatry",
  "category": "award",
  "url": "https://www.aacap.org/...",
  "submit_url": "https://optional-submission-portal",
  "verified_on": "2026-08-18",
  "subspecialties": ["child", "general"],
  "research_areas": ["med-ed", "clinical-trials"],
  "pgy": [1, 2, 3, 4],
  "eligibility": "One or two sentences. Be specific about PGY ceilings and membership requirements.",
  "cost_band": "$$",
  "notes": "Why a resident should care. One or two sentences. Say the non-obvious thing.",
  "events": [ ... ]
}
```

| Field | Required | Rules |
|---|---|---|
| `id` | yes | Unique, kebab-case, stable. Users' "mark done" state is keyed to it, so never renumber an existing id. |
| `name` | yes | May begin with the acronym. The page strips a leading `org` prefix when rendering the row label. |
| `org` | yes | Short acronym. Shown on every row and card. |
| `org_full` | yes | Spelled out. Shown in the detail drawer. |
| `category` | yes | Exactly one of `conference`, `award`, `funding`, `fellowship`, `milestone`. |
| `url` | yes | The official page a resident should check. **Must be `http://` or `https://`**; any other scheme is stripped and the entry is dropped, because a link is rendered as a clickable href. **Never add an entry without one.** |
| `submit_url` | no | Direct link to the submission portal if it differs. |
| `verified_on` | yes | `YYYY-MM-DD`, the day you actually looked at the page. Do not copy an old value forward. |
| `subspecialties` | yes | Array from the controlled list below. `[]` is allowed. |
| `research_areas` | yes | Array from the controlled list below. `[]` is allowed. |
| `pgy` | yes | Array of eligible years, e.g. `[2]` for a PGY-2-only award, `[1,2,3,4]` for open. Drives the "hide ineligible" filter. **Hard eligibility rules only.** See below. |
| `eligibility` | yes | Plain sentences. |
| `cost_band` | yes | `$`, `$$`, `$$$`, `$$$$`, or `n/a`. See `meta.cost_legend`. |
| `notes` | no | The thing a resident would not work out alone. |
| `events` | yes | At least one. See below. |

### Schema: one event

```json
{ "type": "deadline", "label": "Abstract deadline", "date": "2027-01-15",
  "time": "17:00 ET", "confidence": "confirmed", "recurs": "annual", "note": "" }

{ "type": "window", "label": "Submission window", "start": "2026-09-04",
  "end": "2026-10-24", "confidence": "projected", "recurs": "annual", "note": "" }

{ "type": "meeting", "label": "AAGP 2027, San Diego CA", "start": "2027-04-16",
  "end": "2027-04-19", "confidence": "confirmed", "recurs": "annual", "note": "" }
```

| Field | Rules |
|---|---|
| `type` | `deadline` (single date, drawn as a diamond), `window` (start and end, drawn as a bar), `meeting` (start and end, drawn as a solid bar). |
| `label` | What is due. Short. Appears on the card under the organization name. |
| `date` | `YYYY-MM-DD`. Required for `deadline`. |
| `start`, `end` | `YYYY-MM-DD`. Required for `window` and `meeting`. |
| `time` | Optional string, e.g. `"17:00 ET"`. Displayed as-is, never parsed. |
| `confidence` | `confirmed`, `projected`, or `unconfirmed`. Rules below. |
| `recurs` | `"annual"` or omitted. If present, the page projects this event forward one year at a time to the end of the horizon and marks every generated copy `projected`. |
| `note` | Free text. Use it to record what you could and could not verify. This is where the honesty lives. |

### The `pgy` rule: eligibility, never advice

`pgy` means "the organization will reject an application from this year". It does not
mean "we think this is premature for you". Those are different claims and the page
renders the field as *"probably not eligible for you"*, which is a strong thing to tell
someone.

Correct: `[2]` for NIMH ORAP, which accepts PGY-2 nominees only. `[1,2,3]` for the AAGP
Scholars Program, which states a PGY-3 ceiling. `[3,4]` for the Rappeport Fellowship,
whose rule is year-specific.

Wrong, and this was a real defect: restricting the ACNP meeting to `[2,3,4]` because
attendance is hard to obtain, or K awards to `[3,4]` because a PGY-1 realistically will
not submit one. Neither organization has a PGY floor. Timing advice belongs in `notes`,
where it informs without excluding.

If you are unsure, use `[1, 2, 3, 4]`. Wrongly telling a resident they are ineligible
costs them an opportunity permanently; wrongly showing them one costs a click.

### The confidence rule, which is the whole point of this project

A resident who misses a submission because a calendar invented a plausible date is
worse off than one who had no calendar. So:

- **`confirmed`** only if you loaded the official page and read that exact date on it
  today. Set `verified_on` to today.
- **`projected`** if the organization clearly runs an annual cycle and you verified the
  prior cycle's date. Put the prior date in `note`, e.g. `"May 14, 2026 confirmed for
  the previous cycle."`
- **`unconfirmed`** if the program is real but no date could be verified. Still include
  the entry, because the link is useful. Put a date that is a rough placeholder, and say
  plainly in `note` that it is not verified and should not be planned against.

**Never upgrade a confidence level without re-reading the source page.** Never write a
date you did not see somewhere.

### Controlled vocabularies

`category`: `conference` | `award` | `funding` | `fellowship` | `milestone`

`subspecialties`: `general`, `child`, `addiction`, `consult-liaison`, `forensic`,
`geriatric`, `emergency`, `neuropsychiatry`, `community-public`, `psychotherapy`, `women`

`research_areas`: `clinical-trials`, `neuroimaging`, `genetics`, `psychopharmacology`,
`health-services`, `epidemiology`, `qi-safety`, `med-ed`, `global-mh`, `digital-health`,
`basic-neuro`, `substance-use`, `trauma`, `psychosis`, `mood-anxiety`, `suicide`

If you need a value that is not on these lists, add it to the list **in
`index.html`** (the `SUBSPECIALTIES` and `RESEARCH_AREAS` arrays) as well as using it in
the data, or the wizard will never offer it and nobody will ever match on it. This is
the one case where touching `index.html` is correct, and it is a two-line change.

### Adding an entry: the checklist

0. **Confirm the thing exists**, by finding it named on the organization's own index of
   awards or meetings. A resolving link to a parent page is not evidence that a specific
   award on that page exists. This calendar has already carried one award that did not
   exist at all.
1. Search for the official society or funder page. Aggregator sites are not sources.
2. Read the actual page. Note the exact dates and the eligibility limits.
3. Check whether the opportunity is already in the file. Search by `org` and by name.
4. Write the entry using the schema above.
5. Set `verified_on` to today's date.
6. Set `confidence` honestly per the rule above.
7. Validate the file (below).
8. If anything could not be verified, say so in `note`. Do not quietly omit it.

### Who can change this, and what stops a bad change

Only the repository owner has push access. Anyone else can fork and open a pull request,
which changes nothing until it is merged. There is no branch protection on `main`, so the
owner can push directly, and a push to `main` redeploys the live site within about a
minute.

That is the actual risk: not a stranger, but a well-meaning direct push that breaks the
data for everyone reading it. A GitHub Action therefore runs on every push and every pull
request and fails the build on invalid JSON, duplicate ids, non-http links, impossible
dates, backwards windows, and any subspecialty or research area the wizard cannot match.
It warns on a projected meeting that appears to assert a host city.

Run it yourself before pushing:

```bash
python3 .github/workflows/validate_data.py
```

A red check does not stop the deploy on its own. If you want it to, turn on branch
protection for `main` with "Require status checks to pass".

### Validating your edit

```bash
python3 - <<'PY'
import json
s = open('data/opportunities.js').read()
body = s[s.index('window.RRC_DATA =') + len('window.RRC_DATA ='):].strip().rstrip(';')
d = json.loads(body)
ids = [o['id'] for o in d['opportunities']]
assert len(ids) == len(set(ids)), 'duplicate ids: ' + str([i for i in ids if ids.count(i) > 1])
for o in d['opportunities']:
    assert o.get('url'), o['id'] + ' has no url'
    assert o['category'] in ('conference','award','funding','fellowship','milestone'), o['id']
    assert o.get('events'), o['id'] + ' has no events'
    for e in o['events']:
        assert e['confidence'] in ('confirmed','projected','unconfirmed'), o['id']
        assert e.get('date') or (e.get('start') and e.get('end')), o['id'] + ' event has no date'
print('VALID.', len(d['opportunities']), 'opportunities,',
      sum(len(o['events']) for o in d['opportunities']), 'events')
PY
```

If that prints `VALID`, open `index.html` in a browser and confirm your entry appears.

If your edit changed the number of opportunities or shifted the confirmed/projected/unconfirmed
split, update the counts table under "What is in it" in `README.md`. The app footer reads those
numbers live from the data file, but the README does not.

---

## Rebranding for another program

All colors are custom properties in one clearly marked block at the top of `index.html`.
Replace them and the whole page follows. Nothing else in the file encodes a color.

The palette is **Lavender & Rose**, from `~/.claude/DESIGN.md`: a cool lavender and slate
foundation that dominates every screen, warm dusky rose as the accent, and bright tints
only in small areas. It is light-theme only, pinned in all three viewer states, because a
page with no explicit background borrows the host's dark ground and turns unreadable.

Two rules from that system are load-bearing and easy to break by accident. **Signal Coral
`#EC4E24` is for rare maximum emphasis only** and must never sit behind small text, where
it measures about 2:1; it appears here as the today line and as the left border of a
deadline inside two weeks, and the urgency pill uses Coral Blush `#F9D6D1` instead, which
carries Slate Indigo at 5.6:1. And **violet gradients and dark backgrounds are explicitly
blacklisted**, which an earlier version of this page violated with a purple gradient
masthead.

Typography is Sk-Modernist, embedded as base64 so the page keeps its face offline and
under a content-security policy that blocks font CDNs. It is free for personal and
commercial use. If you rebrand, you can drop the two `@font-face` blocks and the stack
falls back to system sans automatically.

```css
--brand-dark:    #32006e;  /* header and deepest surfaces */
--brand-primary: #4b2e83;  /* primary marks and links     */
--brand-gold:    #b7a57a;  /* bars and borders            */
--brand-gold-lt: #e8e3d3;  /* tinted fills                */
--brand-gold-dk: #816661;  /* Deep Taupe, small text on white, 5.2:1 */
--brand-signal:  #EC4E24;  /* Signal Coral, borders and marks only    */
--signal-soft:   #F9D6D1;  /* Coral Blush, the safe urgency fill      */
--accent:        #A57873;  /* Dusky Rose                              */
```

If you swap in your own palette, two checks matter. `--brand-gold-dk` must reach 4.5:1
against white, because small text uses it. And whatever you choose for `--brand-signal`
must stay a border and marker colour: put it behind small text and you will almost
certainly fail contrast, which is why the urgency pill uses `--signal-soft` instead.

## Publishing

The page is static, so any of these work:

- **GitHub Pages**: already enabled on `main` at the repository root, serving
  https://therealryc.github.io/residency-research-calendar/ . A push to `main` redeploys
  it automatically, usually within a minute.
- **Open the file directly**: works offline with no server, because the data loads through
  a `<script>` tag rather than `fetch()`.
- **Any web host**: upload `index.html` and the `data/` folder together.

Keep `index.html` and `data/opportunities.js` in the same relative positions. If someone
saves only the HTML file, the page detects the missing data and says so rather than
rendering an empty timeline.

## The prompts

| File | Hand it to an LLM when you want to |
|---|---|
| `prompts/interview.md` | Be interviewed about your interests and get back a profile file to load into the page. |
| `prompts/update.md` | Add opportunities the calendar is missing, for a person or a niche. |
| `prompts/verify.md` | Re-check existing dates against official pages, for a new cycle. |

`verify.md` is the one to run annually, ideally in late summer once societies have posted
their next cycle. Its step zero exists because this calendar once carried an award that
did not exist.

## What five rounds of independent verification actually taught

This calendar was verified by five sequential passes, each one auditing every entry with a
different partition and cross-checking every finding with a second independent agent.
Roughly 240 agents and 34 million tokens. Some of what came out is about psychiatry
deadlines; the more useful part is about how this kind of data goes wrong.

**Transcription was the weakest step, every single time.** Entries added by hand from a
previous round's findings needed correction in the next round without exception. Round 3
corrected all 21 entries added after round 2. Round 4 corrected all 9 added after round 3.
The original research was more reliable than the person copying it into the file. If you
add entries from someone else's report, treat them as the least trustworthy rows in the
file until an independent pass has seen them.

**A careful wrong answer beats an obvious one for survival time.** Round 2 reasoned that a
CPDD date was an extension carried forward from an older cycle, and moved five dates five
weeks earlier. The reasoning was sound and the conclusion was wrong; round 4 read the real
dates off CPDD's portal on the day the cycle opened. Only a differently-partitioned pass
caught it. This is the entire argument for doing more than two rounds.

**Cross-checkers refuted 297 proposed changes across five rounds.** Without that second
independent agent, a large share would have entered the file as confident-looking
corrections. Never apply a single agent's findings directly.

**The failure mode that actually costs people opportunities is not a wrong date.** It is a
prerequisite somebody else controls, absent from the entry: reference letters the referee
must upload, an institutional signature, dues that lapse before the deadline, a
nomination-only route, a first-come cap that makes the posted date irrelevant. Whole
categories of these were missing until round 2 went looking for them specifically.

**Societies publish a date and then extend it.** The extension is what survives on the page
afterwards, so naive verification records the extension and a resident who plans to it
misses the original. Always hunt the first published close, usually in an archive capture
from before the extension.

**Five rounds of re-checking could not find an organization that was never in the file.**
Every round audited the entries that existed and asked each organization what else it ran.
None of that can surface a whole society nobody had listed. The Winter Conference on Brain
Research was missed by all five rounds and found by a human asking "where is Winter Brain?".
If you run another verification pass, give at least one agent a blank sheet and the
question "what meetings and awards do psychiatry residents attend that are absent here?"
rather than only auditing what is already present.

**Society marketing pages go stale by one to four years while the conference portal stays
current.** This single pattern explains more errors than any other. Check both, and prefer
the portal for dates.

## What to check before you trust your own edit

Failure modes this project has actually produced, in rough order of how much damage they
did. Read this list before adding dates.

1. **A notification date mistaken for a deadline.** Cost 71 days on an SOBP award. The
   real deadline was on the same page.
2. **Last cycle's date carried forward** without re-reading. Cost five days on AADPRT.
3. **A one-off extension treated as the standing deadline.** Cost a month on AAPL
   Rappeport, whose base deadline is April 1 and which was extended once to May 1.
4. **A date belonging to an adjacent programme.** A placeholder for the Psychiatry
   Fellowship Match happened to match a real NRMP date from the Medicine and Pediatric
   Specialties Match, so it survived a sanity check while being completely wrong.
5. **A workshop or hotel-block venue recorded as the meeting venue.**
6. **Eligibility copied from a sibling award.** Laughlin carried PRITE's rule.
7. **An award that does not exist**, inferred from a newsletter.

The pattern behind most of these: **society marketing pages go stale by one to four
years while the conference portal stays current.** Check both, and prefer the portal
(societyconference.com, joynmeeting.com, confex.com, pheedloop) for dates.

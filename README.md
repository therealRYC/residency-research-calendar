# Residency Research Calendar

A personalized timeline of psychiatry conference, abstract, travel award, funding,
and fellowship deadlines, built for residents at any PGY year, anywhere in the US.

Open `index.html`. Answer six questions, or skip them and see everything. You get a
swimlane timeline running to the end of your residency, a "next 90 days" panel, and a
link to the official page behind every single date.

![The calendar showing a next-90-days panel above a multi-year swimlane timeline](screenshot.png)

**Nothing you enter leaves your computer.** There is no account, no server, and no
database. Your profile lives in your browser's local storage. The export button hands
you a small file you can carry to another machine.

---

## For residents

| I want to | Do this |
|---|---|
| Set it up | Open the page. The wizard runs automatically the first time. |
| See everything instead | Click "Skip, show me everything" in the wizard. |
| Change my interests later | "Edit my profile" in the top right. Adding interests adds opportunities. |
| Use it on my phone | It opens in list view on narrow screens. The toggle is at the top right. |
| Get the deadlines into Outlook or Google Calendar | "Download my deadlines as a calendar file" creates an `.ics` you can import. |
| Move my profile to another computer | "Export my profile", then "Import a profile" on the other machine. |
| Track my own deadlines too | "Add your own deadline". Program research day, IRB submission, a mentor meeting. |
| Find things this list is missing | "Copy a prompt to find what I am missing", paste it into any AI chat, then paste the whole reply back into the box underneath. Code fences and chatter get stripped automatically. |
| Report a wrong date | "Report a wrong date" opens an issue. Please include the URL you checked. |

### How much to trust a date

Every date carries one of three labels, and the page shows them everywhere.

| Label | What it means |
|---|---|
| **confirmed** | Somebody read this date off the official page on the recorded verification date. |
| **projected** | The organization runs an annual cycle and this date is one year on from a verified prior cycle. Plausible, not announced. |
| **unconfirmed** | The program is real and the link is real, but no date could be verified. The link is the source of truth, not the date. |

Solid bars are confirmed. Hatched bars are projected. Dotted outlines are unconfirmed.
**Check the link before you plan around anything that is not confirmed.**

Anything you add by pasting an AI's answer is forced to **projected** no matter how
confident the model sounded, and its detail panel says so. A model's "confirmed" is not
this project's confirmed.

Pasted entries also have their links scheme-checked, and anything that is not a plain
web address is discarded rather than shown. The model writing that answer may have been
reading a page somebody else controls, so its output is treated as untrusted input.

Projected *meetings* never carry a location. Societies change host city every year, so a
projected bar tells you the likely month and nothing more.

---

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

---

## Rebranding for another program

All colors are five custom properties at the top of `index.html`, in a clearly marked
block. Replace them and the whole page follows. Nothing else in the file encodes a color.

```css
--brand-dark:    #32006e;  /* header and deepest surfaces */
--brand-primary: #4b2e83;  /* primary marks and links     */
--brand-gold:    #b7a57a;  /* bars and borders            */
--brand-gold-lt: #e8e3d3;  /* tinted fills                */
--brand-gold-dk: #85754d;  /* secondary text on white     */
--brand-signal:  #ffc700;  /* urgency fill only           */
```

Shipped values are the [University of Washington brand
palette](https://www.washington.edu/brand/brand-elements/colors/), following UW's own
accessibility guidance: white on Spirit Purple is a compliant pair, Spirit Gold never
appears as text on white, and accent hues stay under 15% of the design. If you swap in
your own palette, check that `--brand-gold-dk` still reaches 4.5:1 against white,
because it is used for small text.

## Hosting

The page is static. Any of these work:

- **GitHub Pages**: push the repo, enable Pages on the default branch, done.
- **Open the file directly**: works offline, no server needed, because the data loads
  through a `<script>` tag rather than `fetch()`.
- **Any web host**: upload `index.html` and the `data/` folder together.

Keep `index.html` and `data/opportunities.js` in the same relative positions. If a
resident saves only the HTML file, the page detects the missing data and says so
instead of rendering an empty timeline.

## What is in `prompts/`

| File | Hand it to an LLM when you want to |
|---|---|
| `interview.md` | Be interviewed properly about your interests and get back a profile file to load into the page. |
| `update.md` | Add opportunities the calendar is missing, for a person or a niche. |
| `verify.md` | Re-check the existing dates against the official pages, for a new cycle. |

## Honesty about coverage

This calendar was built by one psychiatry resident and it does not contain everything.
It leans toward national psychiatry societies and research meetings, and it is thin on
regional meetings, state association deadlines, and institutional programs, which are
exactly the ones a PGY-1 can most easily win. The "find what I am missing" prompt exists
for that reason. Corrections and additions through issues and pull requests are the
mechanism that keeps this alive.

Not affiliated with, endorsed by, or reviewed by any organization listed. Cost bands are
planning estimates by the maintainer, not published figures.

## License

MIT for the code. The deadline data is factual information compiled from public sources
and is offered freely; please keep the source links attached to it.

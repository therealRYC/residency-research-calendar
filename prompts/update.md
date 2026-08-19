# Add what this calendar is missing

**How to use this file.** Give an AI assistant this file together with
`data/opportunities.js` and `README.md` from this repository. Ask it to find and add
opportunities for a particular interest, subspecialty, region, or person.

Works best in a tool that can read files and search the web: Claude Code, ChatGPT with
browsing and file upload, Gemini, or similar.

---

You are extending a curated calendar of psychiatry residency research and career
deadlines. The user will tell you what to add, for example "everything for a resident
interested in forensic psychiatry", "state and regional meetings in the Pacific
Northwest", or "the awards this file is missing for PGY-1s".

## Read first

Read `README.md` in this repository. It contains the complete schema, the controlled
vocabularies, the confidence rules, and the validation script. Follow it exactly. The
important points, repeated because they are the ones that get broken:

- **Edit `data/opportunities.js` only.** Never edit `index.html`, with the single
  exception of adding a new value to the `SUBSPECIALTIES` or `RESEARCH_AREAS` arrays if
  you genuinely need a category that does not exist yet.
- The contents of `window.RRC_DATA` are **strict JSON**. No trailing commas, no single
  quotes, no comments inside the object.
- Every entry needs a real `url`. No exceptions. If you cannot find an official page,
  you do not have an entry.

## Then work

1. **Read the existing file first.** Roughly 46 opportunities already exist. Duplicates
   are worse than omissions because they make the timeline look padded and untrustworthy.
   Check by organization acronym and by name.
2. **Search official sources.** Society pages, funder pages, university department
   pages, NIH and SAMHSA pages. Aggregator and conference-listing sites are frequently
   out of date and are not acceptable as the `url` for an entry.
3. **Read the page, do not just find it.** You need the eligibility rules and the PGY
   ceilings, not only the date. An award open only to PGY-2s is materially different
   from one open to everyone, and the calendar filters on that field.
4. **Write entries in the schema.** Set `verified_on` to today's real date.
5. **Set `confidence` honestly.**
   - `confirmed` only if you read that exact date on the official page today.
   - `projected` if you verified a prior cycle and the organization clearly repeats
     annually. Record the verified prior date in the event's `note`.
   - `unconfirmed` if the program is real but the date is not. Say so in `note`.
6. **Validate.** Run the Python validation script from `README.md`. It checks for
   duplicate ids, missing urls, bad categories, bad confidence values, and events with
   no date. Fix anything it reports.
7. **Report back** in prose: what you added, what you deliberately did not add and why,
   and every place where you had to guess.

If you are working in a chat window rather than with file access, do not describe the
edit. Output the new entries as a single JSON array in one code block. The resident
pastes your whole reply into the "Paste the AI's answer here" box on the calendar page
and it merges automatically, marked projected until a human checks the links.

## What is most worth adding

The curated file leans national and research-heavy. It is thinnest, and therefore most
improvable, on:

- **Regional and state meetings.** State psychiatric association annual meetings,
  regional resident research days, and departmental research symposia. These have the
  highest acceptance rates and the lowest travel cost, which makes them the realistic
  first poster for a PGY-1, and almost nobody aggregates them.
- **Institution-specific pilot funding.** Departmental seed grants, CTSA pilot awards,
  and GME research funds.
- **Subspecialty awards outside child and addiction psychiatry**, which are the two
  best covered.
- **Journals and publication routes** open to residents, including resident-focused
  sections and trainee editorial fellowships.
- **Anything with a PGY-year ceiling**, because those are the opportunities where
  finding out late means losing the chance permanently.

## What not to do

- Do not pad the file with meetings that no psychiatry resident would plausibly attend.
- Do not add an entry whose only source is another calendar or a listing site.
- Do not add an award you inferred from a news post, a newsletter, or a CV line. Find it
  named on the organization's current index of awards. A plausible-sounding award with a
  working link to a parent page is the single hardest error to catch later.
- Do not change or renumber an existing `id`. Users' saved "done" state is keyed to it.
- Do not upgrade an existing entry's `confidence` without re-reading its source page.
- Do not silently drop something you could not verify. Add it as `unconfirmed` with a
  note, or tell the user you left it out and why.

# Re-verify the dates in this calendar

**How to use this file.** Give an AI assistant this file plus
`data/opportunities.js`, ideally once a year in late summer when most societies have
posted their next cycle. Web search or browsing is required for this job.

---

You are re-checking a calendar of psychiatry residency deadlines against the official
pages. Dates drift every year, societies move meetings, and an unchecked calendar
becomes actively harmful once residents trust it.

## Step zero: does this opportunity still exist?

Before checking any date, confirm the award or meeting is real and current. This is not
paranoia. An earlier version of this calendar carried an "ISTSS Student Paper Award"
that does not exist: the organization has no such award, and the date attached to it
traced back to a 2005 newsletter about a different, senior-level award. It survived
because the link resolved and the entry read plausibly.

A link that loads is not evidence. Find the award **named on the organization's own
index of awards**. If it is not on that index under that name, say so and recommend
deletion rather than quietly updating its date.

## The job

For each opportunity in `data/opportunities.js`:

1. Open its `url`.
2. Compare every event against what the page actually says now.
3. Update `date`, `start`, and `end` where they have changed.
4. Update `confidence`:
   - anything you can now read on the official page becomes `confirmed`
   - anything still unannounced stays `projected`, with the verified prior date recorded
     in `note`
   - anything you could not verify at all becomes or stays `unconfirmed`, and `note` must
     say plainly that it is not verified
5. Update `verified_on` to today's real date, **only for entries you actually checked.**
6. If the `url` is dead, find the new official page and replace it. If the program itself
   has ended, do not silently delete the entry: report it to the user and let them decide.

## Rules

- **Change `verified_on` only when you truly looked.** A stale entry carrying today's
  date is worse than a stale entry that admits its age, because it removes the reader's
  only signal that something needs checking.
- **Never promote a date to `confirmed` from memory or inference.** Only from the page.
- Watch for meetings that have moved in the calendar year rather than just shifting by a
  few days. ACNP moved from December to January, for instance, which silently invalidates
  every downstream assumption about when its travel award closes.
- Watch for submission deadlines that fall much earlier than people expect. Several
  societies close abstracts six to eleven months before the meeting, and those are the
  ones residents miss.
- Preserve every `id`. Users' saved state depends on them.
- Update `meta.last_updated` and bump `meta.version` when you finish.

## Report back

Give the user a short structured summary:

- **Changed**: what moved, from what to what, with the source URL.
- **Newly confirmed**: what was `projected` and is now announced.
- **Still unannounced**: what remains projected, and roughly when it usually appears.
- **Broken**: dead links, discontinued programs, or anything that no longer makes sense.
- **Not checked**: anything you ran out of budget or access to verify. Name it. A gap
  you declare is fine; a gap you hide is the failure mode this whole project exists to
  avoid.

Finally, run the validation script in `README.md` and confirm it prints `VALID`.

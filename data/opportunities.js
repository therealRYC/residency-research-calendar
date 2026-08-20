/* ==========================================================================
   Residency Research Calendar — curated opportunity data
   --------------------------------------------------------------------------
   THIS IS THE ONLY FILE AN LLM SHOULD EDIT. Do not edit index.html.

   Why .js and not .json: a page opened from a local folder (file://) cannot
   fetch() a .json file — browsers block it as a cross-origin read. A <script>
   tag is exempt. So the data lives here as one assignment, and the contents of
   RRC_DATA below are strict JSON. Keep it that way: no comments, no trailing
   commas, no single quotes inside the object.

   Schema and editing rules: see README.md
   ========================================================================== */

window.RRC_DATA = {
  "meta": {
    "version": "2.1.0",
    "last_updated": "2026-08-20",
    "maintainer": "Robert Chen, UW Psychiatry Research Chief",
    "contribute_url": "https://github.com/therealRYC/residency-research-calendar/issues/new",
    "confidence_legend": {
      "confirmed": "Date was read off the official page on the verified_on date.",
      "projected": "The organization runs an annual cycle. Date projected from a verified prior cycle. Check before relying on it.",
      "unconfirmed": "The program is real and linked, but no date could be verified. Treat the link as the source of truth."
    },
    "cost_legend": {
      "$": "Under about $500 all in. Usually virtual, regional, or free for trainees.",
      "$$": "Roughly $1,000-$2,000 all in for a domestic meeting: resident registration, flights, 3 nights.",
      "$$$": "Roughly $2,000-$3,500 all in. Large meeting, expensive host city, or 5 days.",
      "$$$$": "Over about $3,500. International travel.",
      "n/a": "No attendance cost. Grant, award, or administrative deadline."
    },
    "cost_disclaimer": "Cost bands are planning estimates by the maintainer, not figures published by the societies. Always check the registration page."
  },
  "opportunities": [
    {
      "id": "apa-annual",
      "name": "APA Annual Meeting",
      "org": "APA",
      "org_full": "American Psychiatric Association",
      "category": "conference",
      "url": "https://www.psychiatry.org/psychiatrists/meetings/annual-meeting",
      "submit_url": "https://www.psychiatry.org/psychiatrists/education/meeting-submission-and-guidelines",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "child",
        "addiction",
        "consult-liaison",
        "forensic",
        "geriatric",
        "emergency",
        "community-public",
        "psychotherapy"
      ],
      "research_areas": [
        "clinical-trials",
        "health-services",
        "med-ed",
        "qi-safety",
        "psychopharmacology",
        "global-mh",
        "digital-health"
      ],
      "pgy": [],
      "eligibility": "Open to all, no membership needed to submit. But the hard rules bite residents: single case studies are NOT accepted, all data must be complete at submission (no preliminary data), encore posters already presented or published are rejected, one person may appear on at most five submissions, and every presenter must register before their presentation. Residents are asked to have a faculty mentor review the proposal.",
      "cost_band": "$$$",
      "notes": "NEW FOR 2027 AND EASY TO MISS: initial review is BLINDED. No presenter names in the title, abstract or agenda, and institutions must be anonymised (\"a large academic medical center\"). Residents recycling an abstract that names their program will be rejected on a rule that did not exist last cycle. The widest net for a resident poster, taking general sessions (which now absorb workshops, symposia, case conferences and forums), posters, four-hour courses, and innovation-zone panels. A QI project or a case SERIES fits; a single case report does not. Resident registration ran $194 to $283 in 2026 and you must upload proof of residency.",
      "events": [
        {
          "type": "deadline",
          "label": "Abstract and proposal deadline for the 2027 meeting",
          "date": "2026-09-10",
          "time": "17:00 ET",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "EVERY presenter's financial disclosure and release form must also be complete by this same 5:00 pm ET deadline or that presenter is dropped, and the submission is not graded until all forms are in. An attending co-author who never clicks the link kills the poster. Separately: APA's FAQ still shows a New Research window from Nov 2024 to Jan 2025 and was already stale in Jan 2026, so APA appears to have stopped running it. There is no confirmation it runs for 2027. Treat this date as your only deadline."
        },
        {
          "type": "meeting",
          "label": "APA 2027, New York City",
          "start": "2027-05-01",
          "end": "2027-05-05",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "2026 was May 16-20 in San Francisco. 2028 Chicago, 2029 San Francisco."
        },
        {
          "type": "meeting",
          "label": "APA 2028, Chicago IL",
          "start": "2028-05-06",
          "end": "2028-05-10",
          "confidence": "confirmed"
        },
        {
          "type": "meeting",
          "label": "APA 2029, San Francisco CA",
          "start": "2029-05-05",
          "end": "2029-05-09",
          "confidence": "confirmed"
        }
      ]
    },
    {
      "id": "apa-resident-recognition",
      "name": "APA Resident Recognition Award",
      "org": "APA",
      "org_full": "American Psychiatric Association",
      "category": "award",
      "url": "https://www.psychiatry.org/membership/awards-leadership-opportunities/awards",
      "submit_url": "",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general"
      ],
      "research_areas": [],
      "pgy": [],
      "cost_band": "n/a",
      "eligibility": "One resident or fellow per department, nominated by the department. Presented at the annual meeting.",
      "notes": "One nominee per department, so the internal deadline is the one that matters.",
      "events": [
        {
          "type": "deadline",
          "label": "Nomination deadline",
          "date": "2027-03-31",
          "confidence": "projected",
          "recurs": "annual",
          "note": "March 31 per the APA awards page."
        }
      ]
    },
    {
      "id": "apa-scholars-program",
      "name": "APA Scholars Program",
      "org": "APA",
      "org_full": "American Psychiatric Association",
      "category": "award",
      "url": "https://www.psychiatry.org/psychiatrists/meetings/annual-meeting/learning-opportunities/apa-scholars-program",
      "submit_url": "",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general"
      ],
      "research_areas": [],
      "pgy": [],
      "cost_band": "n/a",
      "eligibility": "Active APA Resident-Fellow Member or Medical Student Member. You must REGISTER AND PAY for the Annual Meeting before you can apply; APA refunds the fee within 30 days of your submitting session report cards. The free registration is a refund, not a waiver, so you need the money up front.",
      "notes": "Funding goes to the FIRST 100 applicants, first come first served, and APAF may close it early, so the posted deadline is a ceiling rather than a plan. The award is worth over $1,000: complimentary registration PLUS up to three nights of lodging in the APA room block. You may hold only ONE APA travel benefit, so this and the Ambassadors Program are mutually exclusive; pick one.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-02-23",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Deliberate early floor. No 2027 date is published and the observed range is bounded by patchy archive coverage rather than by APA's actual history."
        }
      ]
    },
    {
      "id": "apaf-ambassadors",
      "name": "APAF Ambassadors Program (free APA registration and lodging)",
      "org": "APA Foundation",
      "org_full": "American Psychiatric Association Foundation",
      "category": "award",
      "url": "https://www.psychiatry.org/psychiatrists/meetings/annual-meeting/psychiatry-ambassadors-and-student-scholarships",
      "submit_url": "",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general"
      ],
      "research_areas": [],
      "pgy": [],
      "cost_band": "n/a",
      "eligibility": "APA Resident-Fellow Members and medical students. First 500 to apply AND complete the program requirements.",
      "notes": "Free in-person or virtual registration for the Annual Meeting plus up to three nights of lodging, well over $1,000. It is NOT a form-only award: you must actually deliver a presentation about the APA Foundation and submit documentation by the deadline with no extensions, including a verification form signed by you AND your program or training director, plus at least two photographs. First 500 only, and it may close early, so apply well before December. You may hold only ONE APA travel benefit, so this and the APA Scholars Program are mutually exclusive. It is also a TWO-STEP application: an interest form and APAF vetting come before the main submission.",
      "events": [
        {
          "type": "window",
          "label": "Application window",
          "start": "2026-07-01",
          "end": "2026-12-01",
          "time": "23:59 ET",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "May close early if 500 applications arrive first."
        }
      ]
    },
    {
      "id": "aacap-annual",
      "name": "AACAP Annual Meeting",
      "org": "AACAP",
      "org_full": "American Academy of Child and Adolescent Psychiatry",
      "category": "conference",
      "url": "https://www.aacap.org/aacap/CME_and_Meetings/Future_Annual_Meetings.aspx",
      "submit_url": "https://aacap.confex.com/aacap/2026/cfp.cgi",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "child",
        "general"
      ],
      "research_areas": [
        "clinical-trials",
        "health-services",
        "med-ed",
        "epidemiology",
        "mood-anxiety",
        "trauma",
        "digital-health"
      ],
      "pgy": [],
      "eligibility": "Open to all. Strong resident and medical student presence, plus dedicated resident travel programs (see the Educational Outreach Program entries).",
      "cost_band": "$$$",
      "notes": "Meeting locations are published years ahead, which makes it easy to plan. The main call for papers closes in mid-February for that October's meeting, with a late new research poster deadline in early June. AACAP explicitly welcomes trainee submissions but requires a senior co-author or mentor to review them first.",
      "events": [
        {
          "type": "meeting",
          "label": "AACAP 2026, Atlanta GA",
          "start": "2026-10-26",
          "end": "2026-10-31",
          "confidence": "confirmed",
          "note": "Hyatt Regency Atlanta and Atlanta Marriott Marquis."
        },
        {
          "type": "meeting",
          "label": "AACAP 2027, New York NY",
          "start": "2027-10-25",
          "end": "2027-10-30",
          "confidence": "confirmed",
          "note": "New York Hilton Midtown and Sheraton New York Times Square."
        },
        {
          "type": "meeting",
          "label": "AACAP 2028, Philadelphia PA",
          "start": "2028-10-23",
          "end": "2028-10-28",
          "confidence": "confirmed",
          "note": "Pennsylvania Convention Center."
        },
        {
          "type": "meeting",
          "label": "AACAP 2029, Toronto ON",
          "start": "2029-10-15",
          "end": "2029-10-20",
          "confidence": "confirmed",
          "note": "Metro Toronto Convention Centre."
        },
        {
          "type": "meeting",
          "label": "AACAP 2030, Honolulu HI",
          "start": "2030-10-14",
          "end": "2030-10-19",
          "confidence": "confirmed",
          "note": "Hawai'i Convention Center."
        },
        {
          "type": "meeting",
          "label": "AACAP 2031, Chicago IL",
          "start": "2031-10-20",
          "end": "2031-10-25",
          "confidence": "confirmed",
          "note": "Hyatt Regency Chicago and Swissotel Chicago."
        },
        {
          "type": "deadline",
          "label": "Main call for papers deadline",
          "date": "2027-02-11",
          "time": "23:59 ET",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Reported prior closes (unverified; the submission portal serves the current cycle at every archive URL, so older dates could not be re-read): Feb 15 2022, Feb 15 2023, Feb 15 2024, Feb 13 2025, Feb 12 2026. The 2027 call had not opened as of 2026-08-18. Covers posters, symposia, workshops, clinical case conferences, institutes, and more."
        },
        {
          "type": "deadline",
          "label": "Late new research poster deadline",
          "date": "2027-06-03",
          "time": "23:59 ET",
          "confidence": "projected",
          "recurs": "annual",
          "note": "June 4 confirmed for the 2026 cycle. AACAP asks you to use the February deadline if your data are ready."
        },
        {
          "type": "deadline",
          "label": "Scheduling conflict requests due",
          "date": "2027-03-31",
          "confidence": "projected",
          "recurs": "annual",
          "note": "March 31 confirmed for the 2026 cycle."
        }
      ]
    },
    {
      "id": "aaap-annual",
      "name": "AAAP Annual Meeting and Scientific Symposium",
      "org": "AAAP",
      "org_full": "American Academy of Addiction Psychiatry",
      "category": "conference",
      "url": "https://www.aaap.org/training-events/annual-meeting/",
      "submit_url": "https://aaap.societyconference.com/conference/abstracts",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "addiction",
        "general",
        "consult-liaison"
      ],
      "research_areas": [
        "substance-use",
        "clinical-trials",
        "health-services",
        "psychopharmacology",
        "med-ed"
      ],
      "pgy": [],
      "eligibility": "Submissions are open to clinicians, researchers, health professionals, and students, and AAAP membership is not required to submit. One category is trainee-only: Case Conference submissions are limited to fellows, residents, and medical students. All presenters must attend in person.",
      "cost_band": "$$",
      "notes": "AAAP does not run one abstract deadline, it runs six staggered by category, and the poster deadline in mid-July is the one most residents need. Resident registration was $275 for members in 2026. Note the Sheldon Miller Early Career Award is restricted to rising PGY-3s nominated by their program director.",
      "events": [
        {
          "type": "meeting",
          "label": "AAAP 2026 (37th), Memphis TN",
          "start": "2026-11-12",
          "end": "2026-11-15",
          "confidence": "confirmed",
          "note": "The Peabody Memphis. Registration is open. 2026 abstract and award applications have closed."
        },
        {
          "type": "meeting",
          "label": "AAAP 2027 (38th), Washington DC",
          "start": "2027-11-11",
          "end": "2027-11-14",
          "confidence": "confirmed",
          "note": "JW Marriott. AAAP says further detail arrives in early 2027."
        },
        {
          "type": "deadline",
          "label": "Poster abstract deadline (the one most residents need)",
          "date": "2027-07-16",
          "confidence": "projected",
          "recurs": "annual",
          "note": "July 17 in the 2026 cycle."
        },
        {
          "type": "deadline",
          "label": "Symposium proposal deadline",
          "date": "2027-03-10",
          "confidence": "projected",
          "recurs": "annual",
          "note": "March 10 was the ORIGINAL published close, confirmed in AAAP's own submission timeline PDF which is still linked from the live abstracts page. The portal's current 'March 24th' carries no year and no other category changed, so plan for March 10."
        },
        {
          "type": "deadline",
          "label": "Workshop and film/media deadline",
          "date": "2027-05-27",
          "confidence": "projected",
          "recurs": "annual",
          "note": "May 27 in the 2026 cycle."
        },
        {
          "type": "deadline",
          "label": "Case conference deadline (trainees only)",
          "date": "2027-08-04",
          "confidence": "projected",
          "recurs": "annual",
          "note": "August 4 in the 2026 cycle. Restricted to fellows, residents, and medical students."
        },
        {
          "type": "deadline",
          "label": "Travel and education award applications close",
          "date": "2027-06-23",
          "confidence": "projected",
          "recurs": "annual",
          "note": "June 23 in the 2025 cycle, covering six awards at once including the John Renner Travel Award and the Early Career Research Award. The 2026 award page has since 404'd."
        },
        {
          "type": "deadline",
          "label": "Member early bird registration deadline",
          "date": "2026-10-01",
          "confidence": "confirmed",
          "recurs": "annual"
        },
        {
          "type": "deadline",
          "label": "Paper session deadline (oral, 8 minutes plus Q&A)",
          "date": "2027-06-02",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Jun 2 in 2025, Jun 5 in 2026."
        },
        {
          "type": "deadline",
          "label": "Sheldon Miller Early Career Award nominations",
          "date": "2027-06-02",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Closed three weeks before every other AAAP award. AAAP defines the eligible group as RISING PGY-3s, meaning residents starting PGY-3 that July, so you are still a PGY-2 on the day you apply. Nomination-only: your residency director submits it."
        }
      ]
    },
    {
      "id": "aclp-annual",
      "name": "ACLP Annual Meeting",
      "org": "ACLP",
      "org_full": "Academy of Consultation-Liaison Psychiatry",
      "category": "conference",
      "url": "https://clpsychiatry.org/annual-meetings/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "consult-liaison",
        "general",
        "emergency",
        "neuropsychiatry"
      ],
      "research_areas": [
        "health-services",
        "qi-safety",
        "med-ed",
        "clinical-trials",
        "digital-health"
      ],
      "pgy": [],
      "eligibility": "Open to all. Runs a Developing Scholarship and Research Colloquium plus trainee mentoring programs.",
      "cost_band": "$$",
      "notes": "The April 1 deadline sits seven and a half months before a November meeting and there is no late-breaking window, so a missed April costs you the whole year. Trainee registration was $195 for members in 2026 and resident ACLP membership is $55, which is the cheapest route in. Medical students register free.",
      "events": [
        {
          "type": "deadline",
          "label": "Abstract deadline: general sessions, posters, brief oral papers, preconference skills course",
          "date": "2027-04-01",
          "confidence": "projected",
          "recurs": "annual",
          "note": "April 1 was the confirmed deadline for the 2026 meeting. ACLP has used April 1 consistently.",
          "time": "23:59 EDT"
        },
        {
          "type": "meeting",
          "label": "ACLP 2026, San Diego CA",
          "start": "2026-11-18",
          "end": "2026-11-21",
          "confidence": "confirmed",
          "note": "Town and Country Resort. Theme: Expanding the Vision of C-L Psychiatry."
        },
        {
          "type": "deadline",
          "label": "Presenter registration deadline",
          "date": "2026-08-03",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Binds every presenter of an accepted general session, preconference course, poster, or brief oral paper. Co-authors of posters and brief orals are encouraged but not required to register."
        },
        {
          "type": "deadline",
          "label": "E-poster upload deadline to be considered for the trainee poster award",
          "date": "2026-10-14",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Non-competing posters may upload later, by Nov 16."
        }
      ]
    },
    {
      "id": "aapl-young-investigator",
      "name": "AAPL Young Investigator Award",
      "org": "AAPL",
      "org_full": "American Academy of Psychiatry and the Law",
      "category": "award",
      "url": "https://aapl.org/awards/",
      "submit_url": "",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "forensic",
        "general"
      ],
      "research_areas": [
        "health-services",
        "epidemiology"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "eligibility": "AAPL member in residency training, or within one year of finishing if the research was done during training, at any PGY year. ONLY Scientific Paper and Research-in-Progress submissions qualify: a poster or flash talk does not, so choosing the wrong submission type silently disqualifies you.",
      "notes": "No separate application. It goes to the highest rated scientific paper or research-in-progress submitted to the annual meeting by a trainee, so submitting the abstract is the entry. Certificate plus $250.",
      "events": [
        {
          "type": "deadline",
          "label": "Tied to the AAPL abstract deadline",
          "date": "2027-03-01",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Follows AAPL's March 1 call for papers."
        }
      ]
    },
    {
      "id": "aclp-webb-fellowship",
      "name": "ACLP Webb Fellowship",
      "org": "ACLP",
      "org_full": "Academy of Consultation-Liaison Psychiatry",
      "category": "fellowship",
      "url": "https://clpsychiatry.org/about-aclp/awards/webb-fship/",
      "submit_url": "",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "consult-liaison"
      ],
      "research_areas": [
        "health-services",
        "med-ed"
      ],
      "pgy": [
        3,
        4,
        5
      ],
      "cost_band": "n/a",
      "eligibility": "PGY-4 or above, a C-L psychiatry fellow or related subspecialty fellow, or in the first year of practice after fellowship, judged AT THE TIME THE AWARD IS RECEIVED rather than when you apply. Academy membership required, and you must already have attended at least one ACLP Annual Meeting. Because eligibility is judged when the award is RECEIVED in November, a PGY-3 applying in the spring qualifies: they become PGY-4 on July 1, before the deadline itself.",
      "notes": "Up to eight a year, $2,000 honorarium spread over two years. Academy membership is required and joining as a resident is NOT instant: the online application will not complete without a statement on your institution's letterhead. Start that weeks ahead.",
      "events": [
        {
          "type": "window",
          "label": "Application window",
          "start": "2027-05-01",
          "end": "2027-07-01",
          "confidence": "projected",
          "recurs": "annual",
          "note": "May 1 to July 1 confirmed for the 2026 cycle."
        }
      ]
    },
    {
      "id": "aclp-trainee-travel",
      "name": "ACLP Trainee Travel Award",
      "org": "ACLP",
      "org_full": "Academy of Consultation-Liaison Psychiatry",
      "category": "award",
      "url": "https://clpsychiatry.org/about-aclp/awards/travel-grant/",
      "submit_url": "",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "consult-liaison",
        "general"
      ],
      "research_areas": [
        "health-services",
        "qi-safety",
        "clinical-trials"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "eligibility": "Medical student, psychiatry resident, or C-L fellow at the time of the meeting. No PGY restriction. You MUST attend in person. Webb Fellowship recipients are not eligible. An abstract is not required but is preferred, and preference goes to senior trainees.",
      "notes": "$750 honorarium plus complimentary registration, and twenty were granted in 2026, so the odds are unusually good. The packet is a 500-word essay AND an online letter of recommendation, both due on the closing date: from your program director if you are a fellow or resident, or from a C-L division director or faculty member for medical students. Chasing that letter is on you.",
      "events": [
        {
          "type": "window",
          "label": "Application window",
          "start": "2027-04-01",
          "end": "2027-07-01",
          "confidence": "projected",
          "recurs": "annual",
          "note": "April 1 to July 1 confirmed for the 2026 cycle."
        }
      ]
    },
    {
      "id": "aapl-annual",
      "name": "AAPL Annual Meeting",
      "org": "AAPL",
      "org_full": "American Academy of Psychiatry and the Law",
      "category": "conference",
      "url": "https://aapl.org/annual-meeting/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "forensic",
        "general"
      ],
      "research_areas": [
        "health-services",
        "epidemiology",
        "med-ed"
      ],
      "pgy": [],
      "eligibility": "Open to all. The Rappeport Fellowship is the main resident pathway and is listed separately.",
      "cost_band": "$$",
      "notes": "Abstracts close about eight months before the meeting, in early March, which is the easiest AAPL date to miss. The Forensic Psychiatry Review Course runs in the three days immediately before the meeting at the same hotel, so one trip covers both. AAPL's own pages disagree on some dates; the annual meeting page is the reliable one. Disclosure trap, and it is a hard reject rather than a warning: EVERY author and co-author must file a financial disclosure for each presentation. The abstract deadline is also, silently, the Young Investigator Award deadline, since that award has no separate application.",
      "events": [
        {
          "type": "meeting",
          "label": "AAPL 2026, Tampa FL",
          "start": "2026-10-29",
          "end": "2026-11-01",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Tampa Marriott Water Street. An earlier version of this entry started this on Oct 26, which is the review course, not the meeting."
        },
        {
          "type": "meeting",
          "label": "Forensic Psychiatry Review Course 2026, Tampa FL",
          "start": "2026-10-26",
          "end": "2026-10-28",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Same hotel, immediately before the meeting."
        },
        {
          "type": "meeting",
          "label": "AAPL 2027, San Antonio TX",
          "start": "2027-10-28",
          "end": "2027-10-31",
          "confidence": "confirmed",
          "note": "Save the date."
        },
        {
          "type": "meeting",
          "label": "AAPL 2028, Salt Lake City UT",
          "start": "2028-10-26",
          "end": "2028-10-29",
          "confidence": "confirmed",
          "note": "Save the date."
        },
        {
          "type": "deadline",
          "label": "Abstract submission deadline",
          "date": "2027-03-01",
          "confidence": "projected",
          "recurs": "annual",
          "note": "March 1 confirmed for the 2026 cycle from AAPL's printed call for papers. The 2027 call was not posted as of 2026-08-18."
        },
        {
          "type": "deadline",
          "label": "Early bird registration ends",
          "date": "2026-08-31",
          "confidence": "confirmed",
          "recurs": "annual"
        },
        {
          "type": "meeting",
          "label": "AAPL 2029, Baltimore MD",
          "start": "2029-10-25",
          "end": "2029-10-28",
          "confidence": "confirmed",
          "note": "Save the date."
        }
      ]
    },
    {
      "id": "aagp-annual",
      "name": "AAGP Annual Meeting",
      "org": "AAGP",
      "org_full": "American Association for Geriatric Psychiatry",
      "category": "conference",
      "url": "https://aagponline.org/meeting-hub/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "geriatric",
        "general",
        "neuropsychiatry",
        "consult-liaison"
      ],
      "research_areas": [
        "clinical-trials",
        "neuroimaging",
        "health-services",
        "epidemiology",
        "psychopharmacology",
        "med-ed"
      ],
      "pgy": [],
      "eligibility": "Open to all. The Scholars Program is specifically for medical students and PGY 1-3 residents.",
      "cost_band": "$$",
      "notes": "AAGP publishes several distinct submission deadlines: general sessions close about eleven days before posters, and there is a late-breaking poster window from late November to January. Trainee registration was $150 early bird in 2026, one of the cheapest on this calendar. Both Member-in-Training awards also depend on letters someone else writes. Every AAGP nomination packet needs a letter of recommendation, and the Future Clinician-Educator Award needs TWO references, one of which must come from an AAGP member, which is the same find-a-member problem ACNP has.",
      "events": [
        {
          "type": "window",
          "label": "General sessions, clinical case, data blitz, power symposia",
          "start": "2026-06-15",
          "end": "2026-09-14",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Submissions opened June 15, 2026."
        },
        {
          "type": "deadline",
          "label": "Poster submission deadline",
          "date": "2026-09-25",
          "confidence": "confirmed",
          "recurs": "annual"
        },
        {
          "type": "deadline",
          "label": "Late-breaking poster deadline",
          "date": "2027-01-11",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "The safety net if your data are not ready in September."
        },
        {
          "type": "meeting",
          "label": "AAGP 2027, San Diego CA",
          "start": "2027-04-16",
          "end": "2027-04-19",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "San Diego and the dates are announced. AAGP has not named a venue; a portal page still shows a 2026 hotel by copy-paste error, so do not book on it."
        },
        {
          "type": "window",
          "label": "AAGP annual awards nominations (includes two Member-in-Training awards)",
          "start": "2026-07-06",
          "end": "2026-09-04",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Two of the ten awards are open to medical students, psychiatry residents, and geriatric psychiatry fellows: the Member-in-Training Research Award and the Member-in-Training Future Clinician-Educator Award. Research awards want an example of your scientific work. BOTH Member-in-Training awards require CURRENT AAGP membership, which is a binary gate: assembling a packet as a non-member loses the cycle."
        },
        {
          "type": "meeting",
          "label": "AAGP 2028, Orlando FL",
          "start": "2028-03-02",
          "end": "2028-03-06",
          "confidence": "confirmed",
          "note": "AAGP returns to MARCH in 2028, about six weeks earlier than 2027. The whole 2028 submission cycle pulls forward with it, so do not project a September poster deadline by analogy with this year."
        }
      ]
    },
    {
      "id": "adaa-annual",
      "name": "ADAA Annual Conference",
      "org": "ADAA",
      "org_full": "Anxiety and Depression Association of America",
      "category": "conference",
      "url": "https://adaa.societyconference.com/v2/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "child",
        "psychotherapy",
        "women"
      ],
      "research_areas": [
        "mood-anxiety",
        "clinical-trials",
        "trauma",
        "digital-health",
        "neuroimaging",
        "suicide"
      ],
      "pgy": [],
      "eligibility": "No PGY bar. The Career Development Leadership Program takes graduate degree students, interns, residents, and postdoctoral fellows. The Donald F. Klein Early Career Investigator Award requires a completed terminal degree at assistant professor rank or below, so an MD-holding resident qualifies but an MD/PhD student still in training does not.",
      "cost_band": "$$",
      "notes": "Submissions for 2027 opened in mid-August 2026 and every deadline is already published, with session types closing two months before posters. Resident registration is $295 for members and $395 for non-members, and non-members need an institutional letter to get the reduced rate. Note ADAA's own 2027 page contains a copy-paste error calling Atlanta 'the heart of Chicago'. THE OCTOBER DEADLINE IS NOT A ONE-PERSON DEADLINE. Symposia, workshops, roundtables and state-of-the-art sessions are chair-assembled: the chair creates the shell and adds presenters, and each presenter then gets a system email and must log in and complete their own part before the close. If you are a presenter rather than the chair, someone else's inaction can sink your submission. Two of the four November routes also need a document someone else writes: both Career Development Leadership Program tracks require a CV and a reference letter, and the Klein Award requires a letter from a current or previous mentor.",
      "events": [
        {
          "type": "meeting",
          "label": "ADAA 2027, Atlanta GA",
          "start": "2027-04-01",
          "end": "2027-04-03",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Atlanta Marriott Marquis."
        },
        {
          "type": "deadline",
          "label": "Symposia, workshops, roundtables, state-of-the-art clinician sessions",
          "date": "2026-10-15",
          "time": "17:00 ET",
          "confidence": "confirmed",
          "recurs": "annual"
        },
        {
          "type": "deadline",
          "label": "CDLP research and clinical tracks, Klein Early Career Award, Early Career Membership Award",
          "date": "2026-11-12",
          "time": "17:00 ET",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "One date covers all four. The Early Career Membership Award requires that you are NOT already a member."
        },
        {
          "type": "deadline",
          "label": "Poster submission deadline",
          "date": "2026-12-10",
          "time": "17:00 ET",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "The Poster Spotlight Award is selected from these; there is no separate application."
        },
        {
          "type": "deadline",
          "label": "Registration fee increase",
          "date": "2027-02-01",
          "confidence": "confirmed"
        }
      ]
    },
    {
      "id": "istss-annual",
      "name": "ISTSS Annual Meeting",
      "org": "ISTSS",
      "org_full": "International Society for Traumatic Stress Studies",
      "category": "conference",
      "url": "https://istss.org/annual-meeting-hub/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "child",
        "psychotherapy",
        "women",
        "community-public"
      ],
      "research_areas": [
        "trauma",
        "clinical-trials",
        "epidemiology",
        "global-mh",
        "health-services"
      ],
      "pgy": [],
      "eligibility": "No PGY or membership bar on submitting. Watch the membership class though: ISTSS Student membership means enrolled in a degree-granting program, which a residency is not, so a resident is Early Career (if within three years of the MD) or Regular. That matters because several ISTSS awards are student-only.",
      "cost_band": "$$",
      "notes": "ISTSS publishes one deadline per submission type, all falling together in mid-to-late February, plus a genuine second chance: a late-breaking poster deadline in late July. Early Career member registration was $410 early bird in 2026. The 2027 meeting has not been announced. Two traps sit AT the deadline rather than before it. For a panel, workshop or symposium the proposal is not complete until every presenter has separately submitted their own individual abstract AND their financial disclosure. One unresponsive co-presenter voids the whole submission.",
      "events": [
        {
          "type": "meeting",
          "label": "ISTSS 2026, San Antonio TX",
          "start": "2026-09-23",
          "end": "2026-09-26",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "San Antonio Marriott Rivercenter on the River Walk."
        },
        {
          "type": "deadline",
          "label": "Main deadline: panels, workshops, symposia, posters, papers, flash talks",
          "date": "2027-02-11",
          "time": "23:59 ET",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Original published closes were Feb 13 in both 2024 and 2025; the Feb 27 2025 date sometimes cited is an EXTENSION, not the real close. This sits at the original. All presenters, chairs and discussants must also attach CVs to the submission."
        },
        {
          "type": "deadline",
          "label": "Late-breaking poster deadline",
          "date": "2027-07-26",
          "time": "23:59 ET",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Late-July window in recent cycles, but ISTSS's portal blackout means none of these dates could be confirmed on an official page. Treat as a planning signal only."
        }
      ]
    },
    {
      "id": "asam-annual",
      "name": "ASAM Annual Conference",
      "org": "ASAM",
      "org_full": "American Society of Addiction Medicine",
      "category": "conference",
      "url": "https://annualconference.asam.org/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "addiction",
        "general"
      ],
      "research_areas": [
        "substance-use",
        "health-services",
        "qi-safety",
        "clinical-trials",
        "med-ed"
      ],
      "pgy": [],
      "eligibility": "Open to all. ASAM gives an Abstract Award for Residents to a poster primary author enrolled in a residency program. Flag your resident status on the abstract form.",
      "cost_band": "$$",
      "notes": "Two submission windows; the autumn one takes posters, focus sessions and workshops, January is posters only. Presenting IN PERSON is mandatory, there is no virtual option. Re-submitting any abstract previously sent to ASAM is banned whether or not it was accepted. Cap of 3 abstracts per submitter. Resident member registration was $275 and you must join ASAM to get it. ASAM has published nothing about the 2027 conference on any of its own domains: if nothing appears around Sept 4 2026, the April-meeting assumption is probably wrong and these dates need re-doing.",
      "events": [
        {
          "type": "window",
          "label": "First submission window (all types)",
          "start": "2026-09-04",
          "end": "2026-10-16",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Deliberate safety floor, not a projection. The stored Oct 24 was an EXTENSION date ASAM itself labels as extended. Original published closes were Oct 11 2024 and Oct 17 2025, and there is no fixed rule. Never plan on an extension."
        },
        {
          "type": "window",
          "label": "Second submission window (posters only)",
          "start": "2027-01-01",
          "end": "2027-01-23",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Confirmed as Jan 1 to Jan 23 for the prior cycle."
        }
      ]
    },
    {
      "id": "aadprt-annual",
      "name": "AADPRT Annual Meeting",
      "org": "AADPRT",
      "org_full": "American Association of Directors of Psychiatric Residency Training",
      "category": "conference",
      "url": "https://www.aadprt.org/annual-meeting",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general"
      ],
      "research_areas": [
        "med-ed",
        "qi-safety",
        "health-services"
      ],
      "pgy": [],
      "eligibility": "Attending has no PGY rule and there is a discounted resident rate. But you CANNOT submit an abstract in your own name: AADPRT does not extend membership to trainees, so a dues-current faculty AADPRT member has to submit it for you, noting that trainees produced the content with a faculty mentor. Find that person before the deadline, not after.",
      "cost_band": "$$",
      "notes": "The meeting for clinician-educator careers. Residents most often attend as award or fellowship recipients, but a resident registration rate exists ($620 early for 2027) and there is a resident-only Future Training Director Forum. 2027 is in Nashville.",
      "events": [
        {
          "type": "window",
          "label": "Early registration",
          "start": "2026-06-08",
          "end": "2026-08-31",
          "confidence": "confirmed"
        },
        {
          "type": "window",
          "label": "Regular registration",
          "start": "2026-12-04",
          "end": "2027-01-07",
          "confidence": "confirmed"
        },
        {
          "type": "meeting",
          "label": "AADPRT 2027, Nashville TN",
          "start": "2027-02-28",
          "end": "2027-03-04",
          "confidence": "confirmed",
          "note": "Gaylord Opryland Resort and Convention Center."
        },
        {
          "type": "meeting",
          "label": "AADPRT 2028, National Harbor MD",
          "start": "2028-03-06",
          "end": "2028-03-10",
          "confidence": "confirmed",
          "note": "Gaylord National Resort."
        },
        {
          "type": "window",
          "label": "Abstract submission window (posters, workshops, innovations showcase)",
          "start": "2026-08-04",
          "end": "2026-09-22",
          "time": "23:59 CT",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Must be submitted by a dues-current AADPRT faculty member on your behalf."
        },
        {
          "type": "window",
          "label": "Late registration",
          "start": "2027-01-08",
          "end": "2027-02-02",
          "time": "23:59 CT",
          "confidence": "confirmed",
          "note": "Registration closes entirely on Feb 2."
        },
        {
          "type": "deadline",
          "label": "Accepted poster PDF due to the Program Committee",
          "date": "2027-01-14",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Applies only if your abstract was accepted. Six months after the abstract deadline and easy to forget."
        },
        {
          "type": "deadline",
          "label": "All presentation slides due to AADPRT",
          "date": "2027-02-05",
          "time": "17:00 ET",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Accreditation requirement, about three weeks before the meeting."
        }
      ]
    },
    {
      "id": "aap-annual",
      "name": "AAP Annual Meeting",
      "org": "AAP",
      "org_full": "Association for Academic Psychiatry",
      "category": "conference",
      "url": "https://aap.joynmeeting.com/conference/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general"
      ],
      "research_areas": [
        "med-ed",
        "qi-safety",
        "health-services"
      ],
      "pgy": [],
      "eligibility": "No PGY restriction on attending or presenting. Residents and fellows present posters, workshops, and works-in-progress directly, and there is a resident rate ($370 early for 2026).",
      "cost_band": "$$",
      "notes": "The natural home for medical education scholarship, and it publishes the journal Academic Psychiatry. Watch the presenter registration deadline, which falls well before the meeting and is a common trap.",
      "events": [
        {
          "type": "meeting",
          "label": "AAP 2026, Salt Lake City UT",
          "start": "2026-09-16",
          "end": "2026-09-19",
          "confidence": "confirmed",
          "note": "The Little America Hotel."
        },
        {
          "type": "meeting",
          "label": "AAP 2027, Indianapolis IN",
          "start": "2027-09-22",
          "end": "2027-09-25",
          "confidence": "confirmed",
          "note": "The Westin Indianapolis."
        },
        {
          "type": "meeting",
          "label": "AAP 2028, St. Louis MO",
          "start": "2028-09-13",
          "end": "2028-09-16",
          "confidence": "confirmed",
          "note": "Hilton St. Louis at the Ballpark."
        },
        {
          "type": "deadline",
          "label": "Call for abstracts opens for the 2027 meeting",
          "date": "2026-12-15",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "AAP publishes the opening date but not the closing date. Check the conference site once it opens."
        },
        {
          "type": "deadline",
          "label": "Workshop, work-in-progress, and media and arts submissions close",
          "date": "2027-01-29",
          "confidence": "projected",
          "recurs": "annual",
          "note": "AAP publishes closing dates on its conference portal even though the award page shows only an opening date. The prior cycle closed Jan 30."
        },
        {
          "type": "deadline",
          "label": "Poster and educator showcase submissions close",
          "date": "2027-03-05",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Caution: the most recent cycle advertised ONE close in late January covering posters and the educators' showcase, rather than a separate March date. If AAP has consolidated, March is five weeks late and costs the cycle. Plan against late January until AAP republishes per-type dates."
        },
        {
          "type": "deadline",
          "label": "Presenter registration deadline",
          "date": "2026-07-27",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "An accepted session does not go on the program without it."
        }
      ]
    },
    {
      "id": "acnp-annual",
      "name": "ACNP Annual Meeting",
      "org": "ACNP",
      "org_full": "American College of Neuropsychopharmacology",
      "category": "conference",
      "url": "https://acnp.org/annual-meeting/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "addiction",
        "neuropsychiatry"
      ],
      "research_areas": [
        "psychopharmacology",
        "basic-neuro",
        "clinical-trials",
        "neuroimaging",
        "genetics",
        "substance-use"
      ],
      "pgy": [],
      "eligibility": "Closed meeting: only ACNP members and invited guests attend. The ordinary invited-guest route requires being at least a 3rd or 4th year resident on a research track. ACNP states ONE explicit exception to that career-stage rule: participants on a panel, mini-panel or study group, which is therefore the documented route for a PGY-1 or PGY-2. A Promising Targets acceptance also carries an invitation. Travel awards have no PGY floor of their own, but ACNP does not say in words that winning one waives the career-stage rule, so do not rely on that reading.",
      "cost_band": "$$$",
      "notes": "One of the leading neuropsychopharmacology forums, roughly 2,000 attendees. Getting IN is the hard part, not the abstract. CRITICAL for January 2027: the invitation supply is capped and partly exhausted. The General Invitation Bank has hit its cap of 50 and is CLOSED. That leaves member personal guest invitations, a Promising Targets acceptance, or being a panel participant. ACNP does not accept late-breaking abstracts under any circumstances and does not extend the poster deadline. Meeting month is not stable: January in 2026, 2027 and 2028, then December 2028.",
      "events": [
        {
          "type": "meeting",
          "label": "ACNP 2027, San Diego CA",
          "start": "2027-01-10",
          "end": "2027-01-13",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Manchester Grand Hyatt. Room block about $289 per night."
        },
        {
          "type": "deadline",
          "label": "Poster abstract deadline",
          "date": "2026-08-27",
          "time": "17:00 Central",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "ACNP states this will not be extended under any circumstances. You must already be registered for the meeting to submit a poster. Notifications in October."
        },
        {
          "type": "deadline",
          "label": "Promising Targets abstract deadline",
          "date": "2026-10-28",
          "time": "17:00 Central",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "The one route that needs no prior invitation. Anyone may submit, no ACNP member chair required, and acceptance carries an invitation to the meeting. Notifications late November. If your institution or company requires management approval, get it BEFORE you submit: withdrawing after acceptance for lack of approval bars you from submitting to ACNP the following year."
        },
        {
          "type": "deadline",
          "label": "Invitation request deadline",
          "date": "2026-08-24",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "The FAQ says Aug 24 and the meeting home page says Aug 26. Two official pages disagree, so use the earlier date."
        },
        {
          "type": "meeting",
          "label": "ACNP 2028, Paradise Island, Bahamas",
          "start": "2028-01-10",
          "end": "2028-01-13",
          "confidence": "confirmed",
          "note": "Atlantis Paradise Island Resort. International travel pushes the cost band up."
        },
        {
          "type": "meeting",
          "label": "ACNP 2028 (December), Las Vegas NV",
          "start": "2028-12-04",
          "end": "2028-12-07",
          "confidence": "confirmed",
          "note": "ACNP returns to December in late 2028."
        },
        {
          "type": "deadline",
          "label": "Panel, mini-panel, and study group proposal deadline",
          "date": "2027-05-11",
          "confidence": "projected",
          "recurs": "annual",
          "note": "THE route in for a PGY-1 or PGY-2, since the invited-guest career-stage rule does not apply to panel participants. But you CANNOT open a proposal yourself: an ACNP member chair must create the submission and add you as a presenter, then you complete your own part, then the chair finalises. Three steps, and the first one is not yours. Find your member chair months ahead."
        }
      ],
      "submit_url": "https://acnp.org/annual-meeting/submissions/"
    },
    {
      "id": "sobp-annual",
      "name": "SOBP Annual Meeting",
      "org": "SOBP",
      "org_full": "Society of Biological Psychiatry",
      "category": "conference",
      "url": "https://sobp.org/2026-sobp-annual-meeting/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "neuropsychiatry"
      ],
      "research_areas": [
        "basic-neuro",
        "neuroimaging",
        "genetics",
        "psychopharmacology",
        "clinical-trials",
        "psychosis",
        "mood-anxiety"
      ],
      "pgy": [],
      "eligibility": "Registration is open to anyone. SUBMISSION is not: a non-member must name an SOBP member sponsor for the abstract (the sponsor need not be a co-author, and sobp@sobp.org will help you find one), and there is a $40 abstract fee. Accepted presenters must register and pay.",
      "cost_band": "$$",
      "notes": "The travel fellowship closes Oct 5, about six weeks BEFORE the Nov 20 abstract deadline, so apply for the award first. Submission needs an SOBP member sponsor if you are not a member, plus a $40 fee. Symposium presenters must be added by their chair on Sept 18. Honorific awards and special projects funding both close Oct 23. Late-breaking posters run Jan 8 to Feb 5.",
      "events": [
        {
          "type": "meeting",
          "label": "SOBP 2027, Chicago IL",
          "start": "2027-05-06",
          "end": "2027-05-08",
          "confidence": "confirmed"
        },
        {
          "type": "meeting",
          "label": "SOBP 2028, San Francisco CA",
          "start": "2028-04-20",
          "end": "2028-04-22",
          "confidence": "confirmed"
        },
        {
          "type": "meeting",
          "label": "SOBP 2029, Boston MA",
          "start": "2029-04-19",
          "end": "2029-04-21",
          "confidence": "confirmed",
          "note": "Boston Marriott Copley Place."
        },
        {
          "type": "deadline",
          "label": "Oral and poster abstract deadline",
          "date": "2026-11-20",
          "time": "17:00 Central",
          "confidence": "projected",
          "recurs": "annual",
          "note": "SOBP has NOT published a 2027 date. Its submission page still renders the 2025 cycle. This is projected from SOBP's own prior closes (Nov 21 2025, Nov 22 2024). An earlier version of this entry said December 15, which was wrong in the dangerous direction."
        },
        {
          "type": "deadline",
          "label": "Late-breaking poster abstract deadline",
          "date": "2027-02-05",
          "time": "17:00 Central",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Opens Jan 8, closes Feb 5 2027. Late-breaking qualifies for a poster only, is not published in Biological Psychiatry, and every late-breaking poster is scheduled on the Saturday."
        },
        {
          "type": "deadline",
          "label": "Symposium: chair starts proposal and must ADD presenters by this date",
          "date": "2026-09-18",
          "time": "17:00 Central",
          "confidence": "projected",
          "recurs": "annual",
          "note": "SOBP has published nothing for 2027. This is the prior chain walked forward: chair starts and adds presenters, presenter abstracts about six days later, chair finalises the day after. If you are a presenter in someone else's symposium, the chair's step gates you."
        },
        {
          "type": "deadline",
          "label": "Honorific award nominations, including the A.E. Bennett awards ($5,000, early career)",
          "date": "2026-10-23",
          "time": "17:00 Central",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Your DEPARTMENT CHAIR must nominate you, so the internal lead time is much longer than the posted date. Eligibility: under 45 as of Jan 1 of the award year, or within 10 years of your terminal degree or fellowship."
        },
        {
          "type": "deadline",
          "label": "Special projects funding",
          "date": "2026-10-23",
          "time": "17:00 Central",
          "confidence": "projected",
          "recurs": "annual"
        },
        {
          "type": "deadline",
          "label": "Travel Fellowship Award application deadline (ECI North America and Predoctoral)",
          "date": "2026-10-05",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "$2,000 plus waived registration for this meeting and the next two. Closes about six weeks BEFORE the abstract deadline, so the award is the first thing in the cycle."
        },
        {
          "type": "deadline",
          "label": "Symposium: YOUR individual speaker abstract, if you are a presenter rather than the chair",
          "date": "2026-09-24",
          "time": "17:00 Central",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "The file previously carried only the chair's step, leaving a resident speaker with no entry for the one deadline they personally control."
        }
      ]
    },
    {
      "id": "ascp-annual",
      "name": "ASCP Annual Meeting",
      "org": "ASCP",
      "org_full": "American Society of Clinical Psychopharmacology",
      "category": "conference",
      "url": "https://ascpp.org/meeting-hub/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "geriatric",
        "child"
      ],
      "research_areas": [
        "psychopharmacology",
        "clinical-trials",
        "digital-health"
      ],
      "pgy": [],
      "eligibility": "No published career-stage bar on submission. ASCP membership dues are WAIVED for residents and fellows, and the trainee registration rate needs a letter from your training director confirming a training program with a specified end date.",
      "cost_band": "$$",
      "notes": "Every ASCP deadline closes at 5:00 PM CENTRAL, not midnight, and that footnote appears only on the scientific content page rather than the hub table most people read. That is a seven-hour trap. Five separate deadlines: panels and workshops close in mid-November, about two months before posters. Trainee registration was $135 and membership is free for residents.",
      "events": [
        {
          "type": "meeting",
          "label": "ASCP 2027, Chicago IL",
          "start": "2027-06-01",
          "end": "2027-06-04",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "June 1-4 per ASCP's New Investigator page. An earlier version of this entry said May 25-28 and named the Chicago Marriott as the venue; ASCP names that hotel only for the New Investigator workshop, not the meeting."
        },
        {
          "type": "meeting",
          "label": "ASCP 2028, Scottsdale AZ",
          "start": "2028-05-30",
          "end": "2028-06-02",
          "confidence": "confirmed",
          "note": "Fairmont Scottsdale Princess."
        },
        {
          "type": "window",
          "label": "Panel and workshop proposals",
          "start": "2026-09-01",
          "end": "2026-11-17",
          "confidence": "confirmed",
          "recurs": "annual",
          "time": "17:00 CT"
        },
        {
          "type": "window",
          "label": "Posters and individual research reports",
          "start": "2026-09-01",
          "end": "2027-01-27",
          "confidence": "confirmed",
          "recurs": "annual",
          "time": "17:00 CT"
        },
        {
          "type": "window",
          "label": "Late-breaking posters",
          "start": "2027-02-24",
          "end": "2027-03-12",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Runs only if ASCP opens it.",
          "time": "17:00 CT"
        }
      ]
    },
    {
      "id": "sirs-congress",
      "name": "SIRS Annual Congress",
      "org": "SIRS",
      "org_full": "Schizophrenia International Research Society",
      "category": "conference",
      "url": "https://sirs.societyconference.com/v2/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "neuropsychiatry",
        "community-public"
      ],
      "research_areas": [
        "psychosis",
        "neuroimaging",
        "genetics",
        "clinical-trials",
        "basic-neuro",
        "health-services",
        "global-mh"
      ],
      "pgy": [],
      "eligibility": "No membership requirement to submit an abstract. The Early Career Award explicitly names 'a resident or fellow in specialty (residency) training' as eligible, at any PGY year, provided you are under 40 by April 2027 and within five years of completing your terminal degree or specialist training. SIRS honours the STUDENT registration rate for anyone in medical residency, with a supervisor letter, which roughly halves the cost. Note the two awards use DIFFERENT tests: the Early Career Award requires under 40 AND within five years, while the Poster Award on the same submission uses OR. So a resident over 40 who is within five years of their MD still qualifies for the Poster Award. Previous Early Career Award recipients may not apply again.",
      "cost_band": "$$$$",
      "notes": "Six separate deadlines. The Early Career Award and Poster Award applications live INSIDE the poster/oral submission, so one submission covers all three. Note that the society's own abstract-submissions page still shows 2023 Toronto dates and should be ignored; the conference portal is the live source. The Early Career Award is not a form you can finish alone: it needs a one-page supporting letter from your supervisor, training director or department chair confirming your career stage, plus a CV and a personal statement. Ask for that letter in October.",
      "events": [
        {
          "type": "meeting",
          "label": "SIRS 2027, Montreal QC",
          "start": "2027-04-10",
          "end": "2027-04-14",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Palais des Congres de Montreal."
        },
        {
          "type": "deadline",
          "label": "Symposia and workshops",
          "date": "2026-09-29",
          "time": "17:00 ET",
          "confidence": "confirmed",
          "recurs": "annual"
        },
        {
          "type": "deadline",
          "label": "Digital media screenings",
          "date": "2026-10-08",
          "time": "17:00 ET",
          "confidence": "confirmed",
          "recurs": "annual"
        },
        {
          "type": "deadline",
          "label": "Poster and oral presentations (includes Early Career Award and Poster Award)",
          "date": "2026-12-01",
          "time": "17:00 ET",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Notifications go out in late January. The ECA page says 11:59 pm CST while the portal says 5:00 pm ET; use the earlier."
        },
        {
          "type": "deadline",
          "label": "Late-breaking posters",
          "date": "2027-01-19",
          "time": "17:00 ET",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Opens Jan 5."
        }
      ]
    },
    {
      "id": "wcpg-congress",
      "name": "World Congress of Psychiatric Genetics (WCPG)",
      "org": "ISPG",
      "org_full": "International Society of Psychiatric Genetics",
      "category": "conference",
      "url": "https://ispg.net/wcpg-2026/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "child",
        "neuropsychiatry"
      ],
      "research_areas": [
        "genetics",
        "basic-neuro",
        "epidemiology",
        "psychosis",
        "mood-anxiety"
      ],
      "pgy": [],
      "eligibility": "Open submission. The Early Career Investigator Program explicitly includes medical students and anyone within five years of a doctoral degree, so most residents qualify.",
      "cost_band": "$$$$",
      "notes": "Symposium deadlines fall about two months before the oral and poster deadline, so organising a session means moving much earlier. WCPG 2027 has not been announced at all, so the projected dates below have no host city or schedule behind them. These 2027 dates are one prior cycle projected forward and nothing more. ISPG sets deadlines relative to the congress and the congress moves: the same deadlines fell in mid-April in an earlier cycle. Note also that staffed help stops at 5:00 PM ET, so a portal problem after that is your problem.",
      "events": [
        {
          "type": "deadline",
          "label": "Symposia proposal deadline",
          "date": "2027-03-19",
          "confidence": "projected",
          "recurs": "annual",
          "note": "March 19 for chairs and March 26 for participants were confirmed for the 2026 congress.",
          "time": "23:59 ET"
        },
        {
          "type": "deadline",
          "label": "Oral and poster abstract deadline (and ECIP award)",
          "date": "2027-05-14",
          "confidence": "projected",
          "recurs": "annual",
          "note": "May 14 confirmed for the 2026 congress. The ECIP travel award application closes with the abstract.",
          "time": "23:59 ET"
        },
        {
          "type": "meeting",
          "label": "WCPG 2026, Glasgow, Scotland",
          "start": "2026-09-29",
          "end": "2026-10-03",
          "confidence": "confirmed",
          "note": "City and dates confirmed. ISPG has not published a venue name anywhere we could verify."
        },
        {
          "type": "deadline",
          "label": "Symposia participant deadline",
          "date": "2027-03-26",
          "confidence": "projected",
          "recurs": "annual",
          "note": "March 26 in the 2026 cycle. Separate from the chair deadline a week earlier.",
          "time": "23:59 ET"
        },
        {
          "type": "deadline",
          "label": "Theodore Reich Early Career Award nominations",
          "date": "2027-05-31",
          "confidence": "projected",
          "recurs": "annual",
          "note": "May 31 in the 2026 cycle.",
          "time": "23:59 ET"
        }
      ]
    },
    {
      "id": "cpdd-annual",
      "name": "CPDD Annual Scientific Meeting",
      "org": "CPDD",
      "org_full": "College on Problems of Drug Dependence",
      "category": "conference",
      "url": "https://cpdd.org/meetings/future-meetings/",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "addiction",
        "general"
      ],
      "research_areas": [
        "substance-use",
        "basic-neuro",
        "clinical-trials",
        "epidemiology",
        "psychopharmacology"
      ],
      "pgy": [],
      "eligibility": "No career-stage or PGY restriction. There is a submission FEE of $50 for members and $75 for non-members, and only one submission per presenter. Residents qualify for CPDD's Member-In-Training category, which is $50 a year.",
      "cost_band": "$$",
      "notes": "Spans preclinical through health services, roughly 1,300 attendees. The travel award closes a week AFTER the abstract and requires a submitted abstract, so finish the abstract first. Submission costs $50 for members and $75 otherwise, one per presenter, separate from registration. All deadlines are 11:59 pm Eastern.",
      "events": [
        {
          "type": "meeting",
          "label": "CPDD 2027 (89th), Toronto ON",
          "start": "2027-06-26",
          "end": "2027-06-30",
          "confidence": "confirmed",
          "note": "Sheraton Toronto Centre. International travel from the US."
        },
        {
          "type": "meeting",
          "label": "CPDD 2028 (90th), Milwaukee WI",
          "start": "2028-06-17",
          "end": "2028-06-21",
          "confidence": "confirmed",
          "note": "Baird Center and Hilton."
        },
        {
          "type": "window",
          "label": "Poster and oral abstract window",
          "start": "2026-08-19",
          "end": "2027-01-07",
          "time": "23:59 ET",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Read off CPDD's own submission portal on the day submissions opened for this cycle, so it is the ORIGINAL published close with no extension applied, and corroborated by CPDD's call document. An earlier pass of this calendar moved it to December on the theory it was an extension carried forward; that inference was wrong."
        },
        {
          "type": "deadline",
          "label": "Symposium, mini-symposium, and workshop proposals",
          "date": "2026-10-22",
          "time": "23:59 ET",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Portal value for this cycle. Note the call-for-proposals PDF CPDD links from the card is the PRIOR cycle's and is internally inconsistent; ignore it."
        },
        {
          "type": "window",
          "label": "Late-breaking research abstracts",
          "start": "2027-03-03",
          "end": "2027-04-08",
          "time": "23:59 ET",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Published closes: Mar 17 2023, Mar 15 2024, Mar 14 2025, Mar 19 2026. Set at or below the minimum."
        },
        {
          "type": "window",
          "label": "Awards for Excellence nominations",
          "start": "2026-10-05",
          "end": "2026-12-03",
          "time": "23:59 ET",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Includes the Joseph Cochin Young Investigator Award."
        },
        {
          "type": "deadline",
          "label": "Travel award deadline",
          "date": "2027-01-14",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Opens Oct 1. Requires an abstract already submitted, and the abstract closes a week earlier on Jan 7.",
          "time": "23:59 ET"
        }
      ],
      "submit_url": "https://cpdd.societyconference.com/"
    },
    {
      "id": "sfn-neuroscience",
      "name": "Neuroscience (SfN Annual Meeting)",
      "org": "SfN",
      "org_full": "Society for Neuroscience",
      "category": "conference",
      "url": "https://www.sfn.org/meetings",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "neuropsychiatry",
        "general"
      ],
      "research_areas": [
        "basic-neuro",
        "neuroimaging",
        "genetics",
        "psychopharmacology"
      ],
      "pgy": [],
      "eligibility": "You must BE an SfN member to sign an abstract: membership in another neuroscience society does not let you submit, and there is no route where a member sponsors a non-member's abstract. Joining needs a member sponsor, or a committee review that takes up to 30 days if you know nobody. Budget about six weeks. One scientific abstract per member. All presenters must register.",
      "cost_band": "$$$",
      "notes": "Realistic first-time cost before travel is about $1,110: $245 regular membership (a resident fits none of the discounted categories), a $175 abstract fee, and $690 advance registration. The Trainee Professional Development Award is SfN's main travel award but its eligible categories are students and postdocs, and a medical resident is not listed, so check with SfN before planning around it.",
      "events": [
        {
          "type": "window",
          "label": "Late-breaking abstract window",
          "start": "2026-09-08",
          "end": "2026-09-15",
          "confidence": "confirmed",
          "time": "17:00 EDT",
          "note": "Capped at 2,500 and the site closes early once the cap is hit. SfN states outright that this deadline will NOT be extended and there is no editing period afterwards, which is the opposite of its habit on the regular call. Note this September window belongs to a NOVEMBER meeting; the October 2027 meeting runs its late-breaking window in summer instead."
        },
        {
          "type": "window",
          "label": "Regular call for abstracts",
          "start": "2027-04-23",
          "end": "2027-05-07",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Neuroscience 2027 is an OCTOBER meeting. The last October meeting published April 23 to May 7 and only afterwards extended to May 9, so May 7 is the real close. The stored May 27 came from a November-meeting cycle and would have been about five weeks late.",
          "time": "17:00 EDT"
        },
        {
          "type": "meeting",
          "label": "Neuroscience 2026, Washington DC",
          "start": "2026-11-14",
          "end": "2026-11-18",
          "confidence": "confirmed",
          "note": "Walter E. Washington Convention Center."
        },
        {
          "type": "meeting",
          "label": "Neuroscience 2027, Chicago IL",
          "start": "2027-10-23",
          "end": "2027-10-27",
          "confidence": "confirmed"
        },
        {
          "type": "deadline",
          "label": "Session and symposium proposal deadline",
          "date": "2027-01-21",
          "time": "17:00 EST",
          "confidence": "projected",
          "recurs": "annual",
          "note": "SfN publishes a date and then extends it, so the published date is the one that binds you. Verified published opens: Jan 23 2024 (later extended to Jan 29), Jan 22 2025 (extended), Jan 21 2026. Plan for the third week of January and never plan on an extension. A nanosymposium is a second route to organising a session and it rides the ABSTRACT deadline instead."
        },
        {
          "type": "window",
          "label": "Late-breaking abstract window for the October 2027 meeting",
          "start": "2027-07-23",
          "end": "2027-08-01",
          "confidence": "projected",
          "note": "The last October meeting ran late-breaking Jul 23 to Aug 1, six to seven weeks earlier than the September window that belongs to a November meeting. Reading the September dates for 2027 would make you badly late."
        }
      ]
    },
    {
      "id": "nih-lrp",
      "name": "NIH Loan Repayment Program (LRP)",
      "org": "NIH",
      "org_full": "National Institutes of Health",
      "category": "funding",
      "url": "https://grants.nih.gov/funding/funding-categories/lrp",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "child",
        "addiction",
        "consult-liaison",
        "forensic",
        "geriatric",
        "emergency",
        "neuropsychiatry",
        "community-public"
      ],
      "research_areas": [
        "clinical-trials",
        "health-services",
        "basic-neuro",
        "neuroimaging",
        "genetics",
        "epidemiology",
        "substance-use",
        "global-mh",
        "digital-health",
        "psychopharmacology",
        "suicide",
        "trauma"
      ],
      "pgy": [],
      "eligibility": "An MD or DO, US citizen or permanent resident, employed by a domestic nonprofit or government institution, with qualified educational debt of at least 20 percent of your institutional base salary, doing qualifying research an average of 20 hours a week (260 hours per 13-week quarter). No PGY floor. Two things quietly disqualify residents: research salary or funding from a for-profit entity, and federal employment above 20 hours a week, which can include a heavy VA appointment.",
      "cost_band": "n/a",
      "notes": "Repays one quarter of your total eligible debt per year up to $50,000, so you need about $200,000 in debt to reach the maximum. NIH also pays the IRS 39 percent of the repayment, making the real ceiling closer to $69,500 a year. NIH restructured the extramural programs in 2026 into three: L30 clinical research, L40 pediatric, L70 FOCUS. L32, L50 and L60 are gone. Most psychiatry residents doing patient-oriented work belong in L30. Your reference letters AND your institutional business official's certification are due on the same day as the application, and that certification must promise you paid protected research time for two years, so start the institutional conversation in September. LETTERS ARE THE USUAL KILLER: you need a MINIMUM of three and a maximum of five referees, and if you apply as a mentored research scientist one must be your mentor. All of them, plus the institutional certification, are due on the application date itself. Fewer than three received and the application is administratively dead. Ask in September. NEW FOR THIS CYCLE AND NOT A FORM YOU CONTROL: the NIH Biographical Sketch Common Form is now mandatory, is built in SciENcv, and requires an ORCID iD. You must upload your MENTOR'S biosketch in that format too, so your mentor needs a SciENcv account and an ORCID before you can finish your application.",
      "events": [
        {
          "type": "window",
          "label": "FY2027 application window",
          "start": "2026-09-01",
          "end": "2026-11-19",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Reference letters and the institutional certification are due on this same date, not later. The FY2026 cycle was extended by two weeks, but NIH gave no reason and you should not count on a repeat. NIH publishes no closing time of day; do not assume midnight."
        },
        {
          "type": "deadline",
          "label": "Award start date",
          "date": "2027-07-01",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "You are committing to protected research time starting almost a year after you apply."
        }
      ]
    },
    {
      "id": "bbrf-young-investigator",
      "name": "BBRF Young Investigator Grant",
      "org": "BBRF",
      "org_full": "Brain and Behavior Research Foundation",
      "category": "funding",
      "url": "https://bbrfoundation.org/grants-prizes/bbrf-young-investigator-grants",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "child",
        "addiction",
        "geriatric",
        "neuropsychiatry"
      ],
      "research_areas": [
        "basic-neuro",
        "neuroimaging",
        "genetics",
        "clinical-trials",
        "psychopharmacology",
        "psychosis",
        "mood-anxiety",
        "suicide"
      ],
      "pgy": [
        4,
        5
      ],
      "eligibility": "Requires a doctoral degree AND, for an MD, a MINIMUM OF PGY-IV TRAINING, plus employment in a research training or faculty research position. BBRF states it is intended for advanced post-doctoral fellows, instructors, and assistant professors, and its FAQ says first-year post-docs are ineligible. A PGY-1, PGY-2, or PGY-3 cannot receive this. An on-site mentor is mandatory. Anyone who has been PI on an R01 or VA Merit is out. You may make at most THREE applications for an initial Young Investigator grant, and associate professors are excluded, not only R01 principal investigators.",
      "cost_band": "n/a",
      "notes": "Up to $35,000 a year for one or two years, so $70,000 is a ceiling and a one-year $35,000 award is a normal outcome. No institutional overhead is paid. The research must bear on serious psychiatric disorders such as schizophrenia, bipolar, mood and anxiety disorders, or early onset brain and behavior disorders, so health-services or forensic work outside those categories is out of scope. Money does not arrive until mid-January of the following year, roughly ten months after you apply. The application also needs an Institutional Assurance Letter signed by your Grants and Contracts or Sponsored Research office, a three-page face sheet declaring Scientific Council conflicts, and a five-page mentor CV. That institutional signature is a multi-week external dependency, not a form you fill in.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline (early March, exact day unpublished)",
          "date": "2027-02-24",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Deliberate err-early buffer, NOT a published date. Verified closes: Mar 22 2022, Mar 23 2023 (extended to Mar 31), Mar 12 2024, Mar 12 2025, Mar 4 2026. The trend is earlier but not monotone. Windows opened Jan 23, Jan 31, Feb 4 and Feb 22, so watch the BBRF page from mid-January."
        }
      ]
    },
    {
      "id": "nih-k-awards",
      "name": "NIH K08 and K23 mentored career development awards",
      "org": "NIH",
      "org_full": "National Institutes of Health",
      "category": "funding",
      "url": "https://grants.nih.gov/grants/how-to-apply-application-guide/due-dates-and-submission-policies/due-dates.htm",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "child",
        "addiction",
        "consult-liaison",
        "geriatric",
        "neuropsychiatry"
      ],
      "research_areas": [
        "clinical-trials",
        "health-services",
        "basic-neuro",
        "neuroimaging",
        "genetics",
        "epidemiology",
        "substance-use",
        "psychopharmacology"
      ],
      "pgy": [],
      "eligibility": "No PGY floor, but the binding rule makes this a post-residency award in practice: at the time of award you must hold a full-time academic appointment and commit at least 75 percent of full-time professional effort (nine person-months) to career development. That is incompatible with ACGME clinical duties, so a resident plans a K, they do not submit one. Clinical doctoral degree required, plus citizenship or permanent residence. Prior R01 or major K holders are ineligible. One important exception, explicit in both K23 announcements and absent from the K08 ones: candidates may submit an application BEFORE completing clinical training. So a PGY-4 finishing in June with a faculty appointment lined up can legitimately submit on the October date.",
      "cost_band": "n/a",
      "notes": "Listed for lead time. NIMH funds K08 and K23 at up to $100,000 salary plus $50,000 research costs a year, typically four years. A mentor is mandatory and must be named before submission. NIH eliminated the dedicated AIDS due dates in 2026, so HIV-related applications now use the standard dates. All applications are due 5:00 pm local time at your institution, and a date falling on a weekend or federal holiday shifts to the next business day. THE PREREQUISITE THAT KILLS K APPLICATIONS: three to five reference letters, submitted by the referees themselves through a separate system, not bundled into your application. Start eight weeks out.",
      "events": [
        {
          "type": "deadline",
          "label": "New application due date",
          "date": "2026-10-13",
          "time": "17:00 local",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "The standard date is Oct 12, but that is Columbus Day in 2026 so it shifts to the next business day."
        },
        {
          "type": "deadline",
          "label": "Resubmission and revision due date",
          "date": "2026-11-12",
          "time": "17:00 local",
          "confidence": "confirmed",
          "recurs": "annual"
        },
        {
          "type": "deadline",
          "label": "New application due date",
          "date": "2027-02-12",
          "time": "17:00 local",
          "confidence": "confirmed"
        },
        {
          "type": "deadline",
          "label": "New application due date",
          "date": "2027-06-14",
          "time": "17:00 local",
          "confidence": "projected",
          "note": "Standard date is June 12, a Saturday in 2027, so it shifts to Monday. Also note the current parent K08 and K23 announcements expire in May 2027, so a June 2027 date depends on NIH reissuing them."
        },
        {
          "type": "deadline",
          "label": "Resubmission and revision due date",
          "date": "2027-03-12",
          "time": "17:00 local",
          "confidence": "confirmed",
          "recurs": "annual"
        }
      ]
    },
    {
      "id": "apaf-fellowships",
      "name": "APA/APAF Fellowships (all tracks)",
      "org": "APA Foundation",
      "org_full": "American Psychiatric Association Foundation",
      "category": "fellowship",
      "url": "https://www.psychiatry.org/residents-medical-students/residents/fellowships",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "child",
        "addiction",
        "forensic",
        "community-public"
      ],
      "research_areas": [
        "health-services",
        "med-ed",
        "global-mh",
        "clinical-trials",
        "epidemiology"
      ],
      "pgy": [],
      "eligibility": "You must be in an accredited US or Canadian PSYCHIATRY residency for the full duration of the fellowship. PGY rules differ by track: most accept PGY-1 or PGY-2 with two years of training remaining, but Diversity Leadership and Community Diversity require PGY-2 or above, and Psychiatric Research wants PGY-3 or later with protected research time. PGY-3s and PGY-4s qualify if a subspecialty fellowship will cover the remaining years. IMGs are eligible; only the SAMHSA and Spurlock tracks require US citizenship or permanent residency. Two tracks accept post-residency applicants and a graduating PGY-4 should not rule them out: Spurlock Congressional (resident or early career, 1 to 7 years beyond residency) and Psychiatric Research.",
      "cost_band": "n/a",
      "notes": "Nine fellowships, one application window: Leadership, Child and Adolescent, Diversity Leadership, Community Diversity (offered every other year), Public Psychiatry, Edwin Valdiserri Correctional, Psychiatric Research, Jeanne Spurlock Congressional, and Vanguard/SAMHSA Minority. Two catches. Vanguard runs on a different cycle and its next deadline is not posted. And the first 500 resident members to submit a completed application get free 2027 Annual Meeting registration plus three nights of lodging, so applying early is worth real money. Spurlock pays $100,000. Email fellowships@psych.org. TWO tracks are nomination-only with one nominee per residency program, the APA/APAF Leadership Fellowship (the flagship, up to 20 awards) and the Psychiatric Research Fellowship, so for those the real deadline is your program's internal selection months earlier. Two further catches. APAF reserves the right to CLOSE THE APPLICATION EARLY if it receives its maximum number of applications, and it does not publish what that maximum is, so March 15 is a ceiling and not a plan. And six of the nine tracks need THREE online references submitted by the referees themselves, one of them from your training director or department chair.",
      "events": [
        {
          "type": "window",
          "label": "2026-2027 application window",
          "start": "2026-11-01",
          "end": "2027-03-15",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Terms for six of the nine run July 2027 to June 2029. Community Diversity is one year, Spurlock starts in August, and Vanguard/SAMHSA is on a separate cycle entirely.",
          "time": "23:59 HST"
        }
      ]
    },
    {
      "id": "apa-research-colloquium",
      "name": "APA Research Colloquium for Junior Psychiatrist Investigators",
      "org": "APA",
      "org_full": "American Psychiatric Association",
      "category": "fellowship",
      "url": "https://www.psychiatry.org/psychiatrists/research/research-colloquium-for-junior-psychiatrist-invest",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general"
      ],
      "research_areas": [
        "clinical-trials",
        "health-services",
        "neuroimaging",
        "genetics",
        "basic-neuro",
        "epidemiology",
        "psychopharmacology"
      ],
      "pgy": [],
      "eligibility": "Residents, fellows, or junior faculty at a beginner or intermediate research career stage, with NO PGY floor. You must be training in the US or Canada (international applicants use a separate form and need institutional nomination), be an APA member or eligible to become one, and you are NOT eligible if you already hold a federal research award such as an R01 or R03.",
      "cost_band": "n/a",
      "notes": "Pays a $3,600 stipend in three instalments, and it is genuinely mentored. The commitment is the catch: attendance is mandatory at the two-day colloquium, a webinar before and after, an early research career breakfast, a six-month booster at ACNP in January, and a twelve-month booster at SOBP in the spring. Getting leave for ACNP in January is the part to check before applying. Contact colloquium@psych.org. The packet needs a letter of recommendation from your research mentor or another faculty member, plus a CV or biosketch (5 pages max), a 500-word abstract, a two-page research statement and a 250-word personal statement. Ask for the letter well before the January close.",
      "events": [
        {
          "type": "window",
          "label": "Application window",
          "start": "2026-09-01",
          "end": "2027-01-01",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Deliberately the EARLIER end of the observed range. Published deadlines were Jan 1 for the 2024 cohort and Jan 5 in both 2025 and 2026, so the real date is very likely Jan 1 to Jan 5. Do not assume you have until Jan 5. Applications open in September; notification is in February."
        }
      ]
    },
    {
      "id": "nimh-orap",
      "name": "NIMH Outstanding Resident Award Program (ORAP)",
      "org": "NIMH",
      "org_full": "National Institute of Mental Health",
      "category": "award",
      "url": "https://www.nimh.nih.gov/research/research-conducted-at-nimh/scientific-director/office-of-fellowship-and-training/outstanding-resident-award-program",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general"
      ],
      "research_areas": [
        "clinical-trials",
        "basic-neuro",
        "neuroimaging",
        "genetics",
        "health-services",
        "epidemiology"
      ],
      "pgy": [
        2
      ],
      "eligibility": "PGY-2 residents only, and your training director may nominate only ONE resident per program. Running since 1988.",
      "cost_band": "n/a",
      "notes": "Because it is one nominee per program, the real deadline is internal and months earlier than the NIMH date. If you want this, talk to your training director in the autumn, not in March. Requires a training director letter, your CV, and a one-page research statement. One caution: in 2023 this ran as TWO steps, with the training director's nomination-intent email due about four weeks before the application itself. NIMH combined them from 2024. If they revert, this single window would be a month late.",
      "events": [
        {
          "type": "window",
          "label": "Nomination and application window",
          "start": "2027-03-09",
          "end": "2027-04-15",
          "confidence": "projected",
          "recurs": "annual",
          "note": "March 9 to April 15 confirmed for the 2026 cycle."
        }
      ]
    },
    {
      "id": "laughlin-fellowship",
      "name": "Laughlin Fellowship",
      "org": "ACP",
      "org_full": "The American College of Psychiatrists",
      "category": "award",
      "url": "https://www.acpsych.org/resident-fellowships/the-laughlin-fellowship-program",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "child"
      ],
      "research_areas": [
        "med-ed",
        "clinical-trials",
        "health-services"
      ],
      "pgy": [
        2,
        3,
        4
      ],
      "eligibility": "Must be a current PGY-2, PGY-3, or PGY-4 at the time of application AND entering the final two years of training that July, which can include a fellowship. Nomination comes from the residency training director and each INSTITUTION may submit only one. You cannot be nominated for both Laughlin and PRITE in one year, and holding either bars you from the other permanently.",
      "cost_band": "n/a",
      "notes": "Twelve selected across the US and Canada. It is a TWO-year fellowship with a leadership curriculum, and the College funds travel and hotel for two February annual meetings, not one. An outgoing fellow joins the selection committee, which is a further CV line. Needs a 750-word personal statement and a CV.",
      "events": [
        {
          "type": "deadline",
          "label": "Nomination deadline",
          "date": "2027-05-15",
          "confidence": "projected",
          "recurs": "annual",
          "note": "May 15 confirmed for the 2026 cycle."
        }
      ]
    },
    {
      "id": "aacap-systems-of-care",
      "name": "AACAP Systems of Care Fellowship",
      "org": "AACAP",
      "org_full": "American Academy of Child and Adolescent Psychiatry",
      "category": "fellowship",
      "url": "https://www.aacap.org/AACAP/Awards/Resident_and_ECP_Awards/Home.aspx",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "child"
      ],
      "research_areas": [
        "health-services",
        "qi-safety",
        "global-mh"
      ],
      "pgy": [
        4,
        5
      ],
      "eligibility": "Child and adolescent psychiatry fellows (first or second year), triple board trainees in their fourth or fifth year, or post-pediatric-portal fellows in their second or third year, at the time of the Annual Meeting. NOT open to general psychiatry residents or to early career psychiatrists. AACAP membership required or pending.",
      "cost_band": "n/a",
      "notes": "$2,000, paid only on completion, so it will not fund your travel up front. The commitment is two consecutive Annual Meetings, monthly seminars from November to September, and a required in-person poster. The packet needs a program director form, a letter of recommendation, a named mentor and their letter, a CV, a personal statement and a project idea, all inside a window that has shrunk to about seven weeks. Funding is not guaranteed. You may apply alongside an Educational Outreach award but cannot hold both.",
      "events": [
        {
          "type": "window",
          "label": "Application window",
          "start": "2026-07-13",
          "end": "2026-08-31",
          "time": "17:00 EDT",
          "confidence": "confirmed",
          "note": "Opens Jul 13, closes 5:00 pm EDT Aug 31 2026. The close has moved every single cycle: Jul 30 2023, Jul 29 2024, Aug 4 2025, Aug 31 2026, and the window has contracted from 16 weeks to 7. No 2027 window is projected here on purpose, because a projected one would be about five weeks later than the earliest close ever recorded. Plan for late July 2027 and watch the page."
        }
      ]
    },
    {
      "id": "aacap-eop-general",
      "name": "AACAP Educational Outreach Program for General Psychiatry Residents",
      "org": "AACAP",
      "org_full": "American Academy of Child and Adolescent Psychiatry",
      "category": "award",
      "url": "https://www.aacap.org/AACAP/Awards/Resident_and_ECP_Awards/Home.aspx",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "child",
        "general"
      ],
      "research_areas": [
        "med-ed",
        "clinical-trials",
        "health-services"
      ],
      "pgy": [
        1,
        2,
        3
      ],
      "eligibility": "General psychiatry residents in their FIRST, SECOND, or THIRD year of training as of the July before the meeting. A PGY-4 is not eligible. Triple boarders at PGY1 to PGY3 also qualify. Must be a US program. AACAP membership required or pending.",
      "cost_band": "n/a",
      "notes": "Stipend up to $1,200 paid after the meeting. You must attend Tuesday through Friday and sign up as an Annual Meeting monitor, and you need a program director verification form plus a letter of support, so start two months out. AACAP will not give you two awards in one year. If you are even mildly considering child psychiatry, this is the cheapest way to find out.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-06-02",
          "confidence": "projected",
          "recurs": "annual",
          "note": "June 2 confirmed for the 2026 cycle, but the 2025 deadline was June 27, so this date moves by weeks between cycles. AACAP's own 2026 flyer said June 1 while the award page said June 2. Treat the month as reliable and the day as not."
        }
      ]
    },
    {
      "id": "aacap-eop-cap",
      "name": "AACAP Educational Outreach Program for Child and Adolescent Residents",
      "org": "AACAP",
      "org_full": "American Academy of Child and Adolescent Psychiatry",
      "category": "award",
      "url": "https://www.aacap.org/AACAP/Awards/Resident_and_ECP_Awards/Home.aspx",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "child"
      ],
      "research_areas": [
        "med-ed",
        "clinical-trials",
        "health-services"
      ],
      "pgy": [
        4,
        5
      ],
      "eligibility": "Child and adolescent psychiatry fellows in their first OR second year, triple boarders at PGY4 or PGY5, and post-pediatric-portal residents at PGY4 and above. AACAP membership required or pending.",
      "cost_band": "n/a",
      "notes": "Stipend up to $1,200 after the meeting. The trap is the required Letter of Shared Funding: your institution must commit at least $300 and an authorised signer has to sign it, which is not something you arrange in the last week. You must also attend Tuesday through Friday and serve as a meeting monitor. Cannot be held alongside the Systems of Care Fellowship. There are TWO prerequisites other people control, not one: the Letter of Shared Funding from your institution, AND your program director's good-standing form plus letter of support.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-06-01",
          "confidence": "projected",
          "recurs": "annual",
          "note": "June 1 is the date AACAP's own 2026 awards flyer gives for both Educational Outreach awards. The award page said June 2; use the earlier."
        }
      ]
    },
    {
      "id": "aacap-hamburg-award",
      "name": "AACAP Beatrix A. Hamburg Award for the Best New Research Poster",
      "org": "AACAP",
      "org_full": "American Academy of Child and Adolescent Psychiatry",
      "category": "award",
      "url": "https://www.aacap.org/AACAP/Awards/Resident_and_ECP_Awards/Home.aspx",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "child"
      ],
      "research_areas": [
        "clinical-trials",
        "epidemiology",
        "neuroimaging",
        "genetics",
        "health-services"
      ],
      "pgy": [
        4,
        5
      ],
      "eligibility": "Child and adolescent psychiatry fellows who are AACAP members and who attend and present a new research poster in person at the Annual Meeting. Not open to general psychiatry residents.",
      "cost_band": "n/a",
      "notes": "There is no application. The Program Committee reviews every new research poster submitted by a child and adolescent psychiatry fellow and picks the winner, and non-recipients are never notified. So the only action is submitting the poster itself. $1,000 honorarium plus a plaque at the Junior Research Scholar Luncheon. A disclosure of financial relationships form is required for ALL presenters and authors, and AACAP rejects the submission outright if those disclosures do not arrive.",
      "events": [
        {
          "type": "deadline",
          "label": "New research poster deadline, main call for papers (this is how you enter)",
          "date": "2027-02-11",
          "time": "23:59 ET",
          "confidence": "projected",
          "recurs": "annual",
          "note": "AACAP's main call has closed on Feb 15 2022, Feb 15 2023, Feb 15 2024, Feb 13 2025, and Feb 12 2026. The 2027 date is not posted."
        },
        {
          "type": "deadline",
          "label": "Late new research poster deadline (use only if data were not ready in February)",
          "date": "2027-06-03",
          "time": "23:59 ET",
          "confidence": "projected",
          "recurs": "annual",
          "note": "June 4 confirmed for the 2026 cycle. AACAP asks you to use the February deadline if the data exist."
        }
      ]
    },
    {
      "id": "aacap-benoit-award",
      "name": "AACAP Marilyn B. Benoit, MD, Child Maltreatment Mentorship Award",
      "org": "AACAP",
      "org_full": "American Academy of Child and Adolescent Psychiatry",
      "category": "award",
      "url": "https://www.aacap.org/AACAP/Awards/Resident_and_ECP_Awards/Home.aspx",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "child"
      ],
      "research_areas": [
        "trauma",
        "health-services",
        "epidemiology"
      ],
      "pgy": [
        4,
        5
      ],
      "eligibility": "Child and adolescent psychiatry residents or fellows, or early career psychiatrists within seven years of finishing fellowship. General psychiatry residents are not named in AACAP's eligibility list, so they are very likely out, but AACAP does not publish an explicit exclusion. AACAP membership required.",
      "cost_band": "n/a",
      "notes": "Up to $8,000 per recipient across two disbursements, for a 12 to 16 week project, one or two awardees a year. A named mentor is a scored requirement. Deliverables include preliminary and final reports and an AACAP News article with your mentor as second author. This is child welfare and maltreatment work, not forensic psychiatry. TWO letters written by other people are mandatory: one from your residency training director (or a professional reference if you have no supervisor) and one from your proposed mentor, each two pages maximum. Missing either kills the application.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-04-04",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Work-backwards planning floor, not a real date: April 4 2027 is a SUNDAY so it cannot literally be the deadline. The deadline has moved every year (Apr 4 2023, Apr 19 2024, Apr 7 2025, Apr 20 2026) and no 2027 flyer exists yet. Re-check in January 2027."
        }
      ]
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "child"
      ],
      "research_areas": [
        "clinical-trials",
        "epidemiology",
        "health-services",
        "neuroimaging"
      ],
      "pgy": [
        4,
        5
      ],
      "cost_band": "n/a",
      "notes": "$15,000. The child-fellow counterpart to the general psychiatry Pilot Research Award. Endorser trap: TWO letters of support must be uploaded BY THE ENDORSERS THEMSELVES, your section chief or department chair and your mentor, not by you. Start asking in February.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-04-01",
          "confidence": "projected",
          "recurs": "annual",
          "note": "April 1 confirmed for the 2026 cycle."
        }
      ],
      "id": "aacap-pilot-research-cap",
      "name": "AACAP Pilot Research Award for Early Career Faculty and CAP Fellows",
      "org": "AACAP",
      "org_full": "American Academy of Child and Adolescent Psychiatry",
      "category": "funding",
      "url": "https://www.aacap.org/AACAP/Awards/Resident_and_ECP_Awards/Pilot_Research_Award_Early_Career_Faculty_and_Child_and_Adolescent_Psychiatry_Fellows.aspx",
      "eligibility": "Board eligible or certified in child and adolescent psychiatry, or enrolled in a child psychiatry residency or fellowship."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "child"
      ],
      "research_areas": [
        "psychopharmacology",
        "clinical-trials"
      ],
      "pgy": [
        4,
        5
      ],
      "cost_band": "n/a",
      "notes": "$20,000 across two years. The deadline moved from May 1 in 2025 to April 1 in 2026, so check the page. ENDORSER TRAP: your mentor's letter must be uploaded BY THE MENTOR, not by you, and an incomplete application is never forwarded for scientific review. Start asking in January.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-04-01",
          "confidence": "projected",
          "recurs": "annual",
          "note": "April 1 2026 confirmed. The deadline was May 1 for the three prior cycles and moved a full month EARLIER in 2026, so this is deliberately the earlier of the two dates ever used. If it drifts again, assume earlier. Re-check January 2027."
        }
      ],
      "id": "aacap-carlson-psychopharm",
      "name": "AACAP Drs. Gabrielle and Harold Carlson Psychopharmacology Research Award",
      "org": "AACAP",
      "org_full": "American Academy of Child and Adolescent Psychiatry",
      "category": "funding",
      "url": "https://www.aacap.org/AACAP/Awards/Resident_and_ECP_Awards/AACAP_Drs._Gabrielle_and_Harold_Carlson_Psychopharmacology_Research_Award.aspx",
      "eligibility": "Child and adolescent psychiatry fellows at least in their SECOND year of fellowship, or child psychiatrists within seven years of finishing fellowship."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "child",
        "community-public"
      ],
      "research_areas": [
        "health-services"
      ],
      "pgy": [
        4,
        5
      ],
      "cost_band": "n/a",
      "notes": "$100,000 plus up to $3,500, for a year on Capitol Hill. A serious career pivot, not a side project. One document is written by someone else: a trainee applicant needs a letter of recommendation from their department chair or training director. Ask in September.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2026-11-13",
          "time": "23:59 ET",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Term runs Aug 2027 to May 2028."
        }
      ],
      "id": "aacap-congressional-fellowship",
      "name": "AACAP Congressional Fellowship",
      "org": "AACAP",
      "org_full": "American Academy of Child and Adolescent Psychiatry",
      "category": "fellowship",
      "url": "https://www.aacap.org/AACAP/Awards/Congressional_Fellowship.aspx",
      "eligibility": "Must have completed, or be scheduled to complete, child and adolescent psychiatry training (CAP, integrated, triple board, or post-pediatric portal) by the fellowship start. US citizen or permanent resident."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "child",
        "community-public"
      ],
      "research_areas": [
        "health-services"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "Four-week advocacy elective in Washington DC with a $2,000 stipend. Notification in December. Two of the four required documents are written by other people and neither is optional: a letter of recommendation FROM AN AACAP MEMBER, and a letter of support from your program director. Finding an AACAP-member recommender is the same find-a-member problem ACNP has. Warning: a separate AACAP advocacy PDF still advertises the previous cohort's deadline, so trust the award page.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2026-09-25",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Confirmed for the 2027 cohort."
        }
      ],
      "id": "aacap-resident-advocacy-scholar",
      "name": "AACAP Resident Advocacy Scholar",
      "org": "AACAP",
      "org_full": "American Academy of Child and Adolescent Psychiatry",
      "category": "fellowship",
      "url": "https://www.aacap.org/AACAP/Medical_Students_and_Residents/Residents_and_Fellows/AACAP_Resident_Scholar_Fellowship.aspx",
      "eligibility": "Current or rising child and adolescent psychiatry fellows."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "child",
        "addiction"
      ],
      "research_areas": [
        "substance-use",
        "clinical-trials",
        "health-services"
      ],
      "pgy": [
        2,
        3,
        4,
        5
      ],
      "cost_band": "n/a",
      "notes": "Up to $10,000 for a year of support plus a $2,000 mentor stipend, and it funds travel to both the AACAP Annual Meeting and the NIDA Clinical Trials Network annual meeting. THREE letters, EMAILED SEPARATELY BY THE WRITERS rather than uploaded by you: your mentor, your department chair or program director, and a co-mentor if applicable. That is three other people's calendars sitting between you and this award.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2026-09-02",
          "confidence": "unconfirmed",
          "recurs": "annual",
          "note": "NO 2026 DATE IS PUBLISHED. AACAP's only statement is its flyer line 'APPLICATION DEADLINE: FALL 2026'. Sept 2 is the earliest ORIGINAL published close on record and is a deliberate floor, not a prediction. The award page is frozen on the prior cycle and its submit link points at a closed form."
        }
      ],
      "id": "aacap-sud-training-award",
      "name": "AACAP Resident Training Award in Substance Use Disorders",
      "org": "AACAP",
      "org_full": "American Academy of Child and Adolescent Psychiatry",
      "category": "funding",
      "url": "https://www.aacap.org/AACAP/Awards/Resident_and_ECP_Awards/AACAP_Resident_Training_Award_in_SUDs.aspx",
      "eligibility": "General AND child and adolescent psychiatry residents. Requires a mentor."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "child"
      ],
      "research_areas": [
        "clinical-trials",
        "health-services",
        "neuroimaging",
        "genetics",
        "epidemiology"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "NIMH-supported. Two-day institute at the Annual Meeting plus monthly webinars from November to June, with travel reimbursement up to $2,000. Explicitly open to general psychiatry residents, which most AACAP research programming is not. Materials go to research@aacap.org. Only up to 12 scholars are taken, and the two-day institute opens a TWO-YEAR commitment with monthly webinars from November to June. Travel reimbursement up to $2,000. A letter of support is required.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-04-01",
          "confidence": "projected",
          "recurs": "annual",
          "note": "April 1 confirmed for the 2026 cycle."
        }
      ],
      "id": "aacap-capri",
      "name": "Child and Adolescent Psychiatry Research Institute (CAPRI)",
      "org": "AACAP",
      "org_full": "American Academy of Child and Adolescent Psychiatry",
      "category": "fellowship",
      "url": "https://www.aacap.org/AACAP/Awards/Resident_and_ECP_Awards/CAPRI/home.aspx",
      "eligibility": "Child and adolescent psychiatrists, triple board trainees, OR general psychiatry residents with a strong interest in child and adolescent psychiatry research. Current trainees or within five years of finishing fellowship. You must intend to submit a K award or equivalent within three years."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "child"
      ],
      "research_areas": [
        "clinical-trials",
        "basic-neuro",
        "epidemiology"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "$15,000. Elaine Schlosser Lewis Fund. Open to general psychiatry residents. Endorser trap: TWO letters of support must be uploaded BY THE ENDORSERS THEMSELVES, your section chief or department chair and your mentor, not by you. Start asking in February.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-04-01",
          "confidence": "projected",
          "recurs": "annual",
          "note": "April 1 confirmed for the 2026 cycle."
        }
      ],
      "id": "aacap-pilot-research-learning",
      "name": "AACAP Pilot Research Award for Learning Deficits",
      "org": "AACAP",
      "org_full": "American Academy of Child and Adolescent Psychiatry",
      "category": "funding",
      "url": "https://www.aacap.org/AACAP/Awards/Resident_and_ECP_Awards/AACAP_Pilot_Research_Award_for_Learning_Disabilities.aspx",
      "eligibility": "Enrolled in a general OR child psychiatry residency or fellowship, or board eligible/certified in child and adolescent psychiatry. Project must address learning problems, ADHD, or cognitive functioning. You must already be an AACAP member or have an application pending at the time you apply (the award does not pay the dues), and you must agree to present a poster on the work at the following year's Annual Meeting."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "child"
      ],
      "research_areas": [
        "clinical-trials",
        "psychopharmacology",
        "basic-neuro"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "$15,000. Supported by the Elaine Schlosser Lewis Fund. Open to general psychiatry residents. Endorser trap: TWO letters of support must be uploaded BY THE ENDORSERS THEMSELVES, your section chief or department chair and your mentor, not by you. Start asking in February.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-04-01",
          "confidence": "projected",
          "recurs": "annual",
          "note": "April 1 confirmed for the 2026 cycle."
        }
      ],
      "id": "aacap-pilot-research-adhd",
      "name": "AACAP Pilot Research Award for Attention Disorders",
      "org": "AACAP",
      "org_full": "American Academy of Child and Adolescent Psychiatry",
      "category": "funding",
      "url": "https://www.aacap.org/AACAP/Awards/Resident_and_ECP_Awards/AACAP_Pilot_Research_Award_for_Attention_Disorders.aspx",
      "eligibility": "Enrolled in a general OR child psychiatry residency or fellowship, or board eligible/certified in child and adolescent psychiatry. The project must involve attentional dysfunction."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "child"
      ],
      "research_areas": [
        "clinical-trials",
        "epidemiology",
        "health-services",
        "neuroimaging",
        "genetics",
        "mood-anxiety"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "$15,000 over roughly 15 months, plus travel support to present at the following year's Annual Meeting. This is the largest research award on this calendar that is aimed specifically at general psychiatry residents rather than child fellows, and it does not require you to be going into child psychiatry. Endorser trap: TWO letters of support must be uploaded BY THE ENDORSERS THEMSELVES, your section chief or department chair and your mentor, not by you. Start asking in February.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-04-01",
          "confidence": "projected",
          "recurs": "annual",
          "note": "April 1 confirmed for the 2026 cycle."
        }
      ],
      "id": "aacap-pilot-research-general",
      "name": "AACAP Pilot Research Award for General Psychiatry Residents",
      "org": "AACAP",
      "org_full": "American Academy of Child and Adolescent Psychiatry",
      "category": "funding",
      "url": "https://www.aacap.org/AACAP/Awards/Resident_and_ECP_Awards/AACAP_Pilot_Research_Award.aspx",
      "eligibility": "Must be enrolled in a GENERAL psychiatry residency. You must not hold significant prior individual research funding, though T32 support does not disqualify you. Previous recipients cannot reapply. You must already be an AACAP member or have an application pending (the award does not pay for it), you must agree to present a poster on the work at the following year's Annual Meeting, and you must never have received ANY AACAP Pilot Research Award, so winning the ADHD or Learning award closes this one off."
    },
    {
      "id": "acnp-travel-award",
      "name": "ACNP Travel Award",
      "org": "ACNP",
      "org_full": "American College of Neuropsychopharmacology",
      "category": "award",
      "url": "https://acnp.org/annual-meeting/travel-awards/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "addiction",
        "neuropsychiatry"
      ],
      "research_areas": [
        "psychopharmacology",
        "basic-neuro",
        "clinical-trials",
        "neuroimaging",
        "genetics",
        "substance-use"
      ],
      "pgy": [],
      "eligibility": "Junior level means below Assistant Professor with a terminal doctoral degree. Medical residents and fellows are explicitly named as eligible, at ANY PGY year. The five-year limit is a ceiling counted AFTER training ends, so it never bites a current resident. ACNP members and previous Travel Awardees cannot apply.",
      "cost_band": "n/a",
      "notes": "The real barrier is not the form. Your supporting letter must come from an ACNP member of any membership category, and letters from non-members are not accepted, so an unconnected resident needs to find a member first. Each member may nominate two people. The award covers waived registration, up to five nights lodging, economy airfare, meals, a member mentor, and automatic invitations to two further meetings with reduced registration and a poster slot at each.",
      "events": [
        {
          "type": "deadline",
          "label": "Travel award application deadline (mid-May, exact day posted in spring)",
          "date": "2027-05-06",
          "time": "17:00 Central",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Every ACNP deadline sits about eight months before its meeting: Apr 18 2024 fed a December 2024 meeting, May 8 2025 fed January 2026, May 14 2026 feeds January 2027. All Thursdays at 5:00 pm Central. Notification is late July. The April date cannot recur while the meeting stays in January. New since the 2026 cycle: the ACNP member enters the supporting letter directly into the submission system as confidential text, so they must be at a computer inside the window. That is a dependency on someone else's calendar, not just their goodwill."
        }
      ]
    },
    {
      "id": "sobp-travel-predoc",
      "name": "SOBP Travel Fellowship Award, Predoctoral Scholars (students, not residents)",
      "org": "SOBP",
      "org_full": "Society of Biological Psychiatry",
      "category": "award",
      "url": "https://sobp.org/travel-fellowship-award-predoctoral-scholars/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "neuropsychiatry"
      ],
      "research_areas": [
        "basic-neuro",
        "neuroimaging",
        "genetics",
        "clinical-trials",
        "psychosis",
        "mood-anxiety"
      ],
      "pgy": [],
      "eligibility": "Predoctoral scholars only: students CURRENTLY ENROLLED in an academic program (MD, MD/PhD, PhD, PsyD, PharmD, MA, MS), at any year of it. A resident is not currently enrolled in a degree program, so RESIDENTS SHOULD APPLY TO THE EARLY CAREER INVESTIGATOR TRACK INSTEAD. Past SOBP travel fellowship recipients may not reapply. Up to 16 selected. Geography: SOBP's two official pages disagree, one limiting to US/Canada/Mexico plus five IBRO regions and the other saying anywhere in the world. Email sobp@sobp.org rather than ruling yourself out.",
      "cost_band": "n/a",
      "notes": "Listed here so residents do not waste time on it, and because medical students you mentor are eligible. $2,000 plus waived registration for the award year and the two following meetings, and the $40 abstract fee and member-sponsor requirement are waived. Two of the four required documents are written by other people: a faculty letter of support and a SEPARATE letter confirming good academic standing, usually from a registrar or dean's office, which can take weeks.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2026-10-05",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Read off the official award page. Decisions by end of December, then awardees submit a late-breaking poster."
        }
      ]
    },
    {
      "id": "sobp-travel-eci",
      "name": "SOBP Travel Fellowship Award, Early Career Investigator (the resident track)",
      "org": "SOBP",
      "org_full": "Society of Biological Psychiatry",
      "category": "award",
      "url": "https://sobp.org/travel-fellowship-award-early-career-investigator-domestic/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "neuropsychiatry"
      ],
      "research_areas": [
        "basic-neuro",
        "neuroimaging",
        "genetics",
        "clinical-trials",
        "psychosis",
        "mood-anxiety"
      ],
      "pgy": [],
      "eligibility": "Within ten years of completing a terminal research degree OR of completing medical residency, at the time of application. Academic rank no higher than Assistant Professor, and no established independent R-type funding. SOBP never names residents explicitly: a current resident completed the MD within ten years so the first clause plausibly covers them, but confirm with sobp@sobp.org before investing in the packet. Separate North America and International tracks. No SOBP membership required. The ten-year limit is WAIVABLE if your path to research was prolonged, on a written request submitted with the application.",
      "cost_band": "n/a",
      "notes": "Application closes in EARLY OCTOBER, seven months before the meeting. This is the earliest AWARD deadline in SOBP's cycle (the symposium chain closes earlier) and the one most likely to be missed. Unlike ACNP, the letter of support may come from your department chair, program chair, or faculty mentor and need not be from a society member, which is a much lower bar for an unconnected resident. $2,000 plus waived registration for three years. Up to 34 North American awards.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2026-10-05",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Read off the official award page. Decisions by early December. The abstract is a post-award step, not part of the application. An earlier version of this entry said December 15, which was 71 days late."
        }
      ]
    },
    {
      "id": "istss-student-travel",
      "name": "ISTSS Student Travel Award (student membership required)",
      "org": "ISTSS",
      "org_full": "International Society for Traumatic Stress Studies",
      "category": "award",
      "url": "https://istss.org/awards/student-and-mentor-awards/student-travel-award/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "child",
        "psychotherapy"
      ],
      "research_areas": [
        "trauma",
        "clinical-trials",
        "epidemiology",
        "global-mh"
      ],
      "pgy": [],
      "eligibility": "ISTSS publishes three criteria: current ISTSS member OR a student member last year, nominated by an ISTSS member, with priority to those who have a presentation accepted. Read the first one carefully: it says current MEMBER, not current STUDENT member, which is looser than the award's name suggests and may admit a resident holding regular or early career membership. ISTSS does not address the case directly, so ask info@istss.org before assuming either way.",
      "cost_band": "n/a",
      "notes": "$2,000 travel grant plus complimentary registration and a plaque. Listed with the eligibility caveat rather than removed, because medical students you mentor clearly do qualify. Package needs a statement of need, a two-page CV, and a letter of recommendation.",
      "events": [
        {
          "type": "deadline",
          "label": "Nomination deadline",
          "date": "2027-03-01",
          "time": "23:59 ET",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Deliberate safety floor. ISTSS runs ONE nomination deadline across every award it offers, so they all move together. Confirmed closes: Mar 1 2024, Mar 17 2025, Mar 17 2026."
        }
      ]
    },
    {
      "id": "istss-putnam-award",
      "name": "ISTSS Frank W. Putnam Trauma Research Scholars Award",
      "org": "ISTSS",
      "org_full": "International Society for Traumatic Stress Studies",
      "category": "funding",
      "url": "https://istss.org/awards/student-and-mentor-awards/frank-w-putnam-trauma-research-scholars-award/",
      "submit_url": "",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "child",
        "psychotherapy"
      ],
      "research_areas": [
        "trauma",
        "clinical-trials",
        "epidemiology"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "eligibility": "Requires ISTSS student membership AND enrolment in a postgraduate program relevant to traumatic stress, with Medicine named among the eligible professions. That clause is the only opening for a physician resident, since ISTSS otherwise defines student membership as a degree-granting program. Contested; confirm with info@istss.org.",
      "notes": "Two awards of $1,000 each. This is the real written-work award at ISTSS, and it replaces a 'Student Paper Award' this calendar previously listed that does not exist. Needs a three-page research proposal, a budget, a two-page CV, and an advisor letter.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-03-01",
          "time": "23:59 ET",
          "confidence": "projected",
          "recurs": "annual",
          "note": "March 17 confirmed for the 2026 cycle, shared with every other ISTSS student and mentor award."
        }
      ]
    },
    {
      "id": "ispg-ecip",
      "name": "ISPG Early Career Investigator Program (ECIP)",
      "org": "ISPG",
      "org_full": "International Society of Psychiatric Genetics",
      "category": "award",
      "url": "https://ispg.net/ecip-program/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "child",
        "neuropsychiatry"
      ],
      "research_areas": [
        "genetics",
        "basic-neuro",
        "epidemiology",
        "psychosis",
        "mood-anxiety"
      ],
      "pgy": [],
      "eligibility": "An early career investigator is an undergraduate, graduate or medical student, a post-doctoral researcher, or anyone less than five years out of a DOCTORAL PROGRAM. For a physician the clock runs from the MD, not from PGY-1, so gap years count against you and a PGY-5 or fellow may already be outside it. ISPG's pages disagree on prior awardees: the ECIP page bars anyone funded in the last four congresses, while the congress page states a lifetime bar. Email info@ispg.net if you have won before.",
      "cost_band": "n/a",
      "notes": "Travel stipend (amount not published, awarded on merit AND need) plus an assigned senior mentor. The application needs a CV and a letter of recommendation on top of the abstract, and both are due together, so this needs more lead time than a bare abstract.",
      "events": [
        {
          "type": "deadline",
          "label": "ECIP application and abstract deadline",
          "date": "2027-04-30",
          "confidence": "projected",
          "recurs": "annual",
          "note": "May 14 confirmed for the 2026 congress."
        }
      ]
    },
    {
      "id": "ascp-new-investigator",
      "name": "ASCP New Investigator Award Program",
      "org": "ASCP",
      "org_full": "American Society of Clinical Psychopharmacology",
      "category": "award",
      "url": "https://ascpp.org/ascp-meetings/ascp-annual-meeting/new-investigator-program/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "child",
        "geriatric"
      ],
      "research_areas": [
        "psychopharmacology",
        "clinical-trials",
        "digital-health"
      ],
      "pgy": [],
      "eligibility": "Designed for people new to the field who have not yet been PI on an R01. Psychiatric residents and fellows are explicitly named, at any PGY year. Any established investigator may nominate someone.",
      "cost_band": "n/a",
      "notes": "Six-component program: a full-day closed workshop with NIMH, NIDA, NIAAA and FDA experts the day before the meeting, an assigned mentor, a presentation slot, and round tables. Travel and lodging stipend, amount not published. Abstracts not selected for the award are still considered for general poster sessions without resubmitting, so there is no downside to applying. THIS IS NOT JUST AN ABSTRACT. It is a checkbox on a Poster or Individual Research Report submission, so choose that submission type and then select the award option. Step 5 uploads three documents: a letter of recommendation from your department chair or mentor, a current CV, and a personal statement of research and career goals. The letter is somebody else's calendar.",
      "events": [
        {
          "type": "window",
          "label": "New Investigator Award submissions",
          "start": "2026-09-01",
          "end": "2027-01-27",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "The award page's own footer still shows a stale Jan 28, 2026 date; the meeting hub table is the reliable source.",
          "time": "17:00 CT"
        },
        {
          "type": "window",
          "label": "ASCP award nominations (four awards, including Nina Schooler)",
          "start": "2026-11-01",
          "end": "2027-01-27",
          "confidence": "confirmed",
          "recurs": "annual",
          "time": "17:00 CT"
        }
      ]
    },
    {
      "id": "ascp-schooler-award",
      "name": "ASCP Nina Schooler Early Career Research Award",
      "org": "ASCP",
      "org_full": "American Society of Clinical Psychopharmacology",
      "category": "funding",
      "url": "https://ascpp.org/nina-schooler-award/",
      "submit_url": "",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general"
      ],
      "research_areas": [
        "psychopharmacology",
        "clinical-trials"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "eligibility": "Psychiatry residents and fellows are named explicitly, as are doctoral-level psychologists and pharmacists in training. ASCP membership is required, and membership is FREE for residents and trainees. No prior research experience is required.",
      "notes": "$7,500, one award a year. The 'no prior research experience required' line is unusual and makes this one of the few funded awards a resident can win on a good idea rather than a track record. Needs a CV, a one-page mentor letter, and a proposal under 1,000 words. The project must start within six months and finish within eighteen, and you present it at the following year's meeting.",
      "events": [
        {
          "type": "window",
          "label": "Application window",
          "start": "2026-11-01",
          "end": "2027-01-27",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Per the ASCP meeting hub. The award's own page says only 'opens Fall 2026, deadline to be announced'.",
          "time": "17:00 CT"
        }
      ]
    },
    {
      "id": "asam-resident-abstract-award",
      "name": "ASAM Abstract Award for Residents",
      "org": "ASAM",
      "org_full": "American Society of Addiction Medicine",
      "category": "award",
      "url": "https://www.asam.org/membership/asam-award-programs/asam-abstract-submission-awards",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "addiction",
        "general"
      ],
      "research_areas": [
        "substance-use",
        "health-services",
        "qi-safety"
      ],
      "pgy": [],
      "eligibility": "Primary author of a poster who is currently enrolled in a medical residency program. You must indicate resident status on the abstract form.",
      "cost_band": "n/a",
      "notes": "No separate application: it is a checkbox on the poster abstract form. But ticking it makes you eligible, not selected. The awards are judged on novelty, methodology, and clarity. The prize includes annual conference registration, which offsets most of the $275 resident rate. Winners are notified around the end of February.",
      "events": [
        {
          "type": "deadline",
          "label": "Round 1, tied to the autumn poster deadline",
          "date": "2026-10-16",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Original published close for this cycle, read off ASAM's conference site."
        },
        {
          "type": "deadline",
          "label": "Round 2, tied to the January poster window",
          "date": "2027-01-22",
          "time": "23:59 ET",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Posters are accepted in BOTH windows, so missing October does not cost you the award. An earlier version of this entry implied it did."
        }
      ]
    },
    {
      "id": "aagp-scholars",
      "name": "AAGP Scholars Program",
      "org": "AAGP",
      "org_full": "American Association for Geriatric Psychiatry",
      "category": "fellowship",
      "url": "https://aagponline.org/meeting-hub/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "geriatric",
        "general"
      ],
      "research_areas": [
        "clinical-trials",
        "health-services",
        "neuroimaging",
        "epidemiology",
        "med-ed"
      ],
      "pgy": [
        1,
        2,
        3
      ],
      "eligibility": "Medical students and residents in PGY 1 through 3 who are considering a geriatric psychiatry fellowship. Note the explicit PGY-3 ceiling. You may complete the Scholars Program only once during residency, though someone who did it as a medical student may apply again as a resident.",
      "cost_band": "n/a",
      "notes": "Covers your meeting registration, $300 toward travel, and two nights at the meeting hotel, plus a paired mentor and a route into AAGP committees. Open right now.",
      "events": [
        {
          "type": "window",
          "label": "Application window for the 2027 meeting",
          "start": "2026-08-03",
          "end": "2026-10-05",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Read off AAGP's conference portal, which is where the date lives; the public scholars page says only 'now open'. An earlier version of this entry guessed Oct 15, which would have told you the window was still open ten days after it shut."
        }
      ]
    },
    {
      "id": "aapl-rappeport",
      "name": "AAPL Rappeport Fellowship",
      "org": "AAPL",
      "org_full": "American Academy of Psychiatry and the Law",
      "category": "fellowship",
      "url": "https://aapl.org/rappeport-fellowship/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "forensic",
        "general"
      ],
      "research_areas": [
        "health-services",
        "med-ed",
        "epidemiology"
      ],
      "pgy": [
        3,
        4,
        5
      ],
      "eligibility": "US residents who are PGY-3 in a general program, or PGY-4 in a child or geriatric subspecialty program, and who begin their FINAL year of training that July. Canadian PGY-4 general and PGY-5 child residents also qualify. Each residency program may submit two nominations. Up to six awarded.",
      "cost_band": "n/a",
      "notes": "Worth more than $3,000 including travel, lodging and a per diem. THIS AWARD CANNOT BE SELF-APPLIED: it needs a nomination letter from your residency training director plus a second letter from a supervising psychiatrist, bundled as one PDF, and only two nominations per program are accepted. Your real deadline is your program's internal selection. Winners must attend both the Annual Meeting and the Review Course.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-04-01",
          "confidence": "projected",
          "recurs": "annual",
          "note": "April 1 is the standing deadline, confirmed for both the 2025 and 2026 cycles. AAPL extended the 2026 cycle to May 1 as a one-off; an earlier version of this entry treated that extension as the real date, which would have cost you a month."
        }
      ]
    },
    {
      "id": "aadprt-ginsberg",
      "name": "AADPRT George Ginsberg Fellowship",
      "org": "AADPRT",
      "org_full": "American Association of Directors of Psychiatric Residency Training",
      "category": "fellowship",
      "url": "https://www.aadprt.org/annual-meeting/awards-fellowships",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general"
      ],
      "research_areas": [
        "med-ed",
        "qi-safety"
      ],
      "pgy": [],
      "eligibility": "PGY 1, 2, 3, a CAP1 fellow or PGY-4, or committed to a full-time fellowship during which the project can be completed. Your TRAINING DIRECTOR submits the nomination through the member portal, and BOTH their individual dues AND your institution's dues must be current. AADPRT renewal runs Jul 1 to Aug 31 and accounts auto-expire on Aug 31, three weeks before this deadline, so confirm both are renewed in August or the nomination cannot be submitted at all. One nomination per institution across all its programs. An institution whose nominee WON the Ginsberg cannot nominate again for two cycles. Previous winners cannot reapply.",
      "cost_band": "n/a",
      "notes": "Up to five awarded a year. This is not a CV-and-letter award: the application requires a proposal for an educational innovation project, scored on gap analysis, goals, methodology, evaluation, and dissemination. Budget real time for it. Awardees get a year-long assigned AADPRT mentor plus registration, travel, two hotel nights, and meals. Because it is one nominee per institution, your internal deadline is the one that matters.",
      "events": [
        {
          "type": "deadline",
          "label": "Nomination deadline",
          "date": "2026-09-22",
          "time": "23:59 CT",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Confirmed against the award page's own live date check. An earlier version of this entry said Sept 17, which was the previous cycle's date."
        }
      ]
    },
    {
      "id": "aadprt-henderson-award",
      "name": "AADPRT Peter Henderson MD Memorial Award",
      "org": "AADPRT",
      "org_full": "American Association of Directors of Psychiatric Residency Training",
      "category": "award",
      "url": "https://www.aadprt.org/annual-meeting/awards-fellowships/award-detail?awardsid=99",
      "submit_url": "",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "child",
        "general"
      ],
      "research_areas": [
        "med-ed",
        "clinical-trials"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "eligibility": "A current general psychiatry resident, a child and adolescent psychiatry fellow, or someone who graduated within the past two years from a general or child training program. If the paper is co-authored you must be first author, it must have been written while you were a trainee, and your program director must review it. Your PD and institution must be AADPRT members in good standing. YOU DO NOT SUBMIT THIS YOURSELF: the nomination goes through your training director.",
      "notes": "The best fit on this calendar for work you have already done: it takes a published OR unpublished manuscript in child and adolescent psychiatry, up to 40 pages, and the committee weights your own role in conceiving and executing it above everything else. Papers on psychiatric education are strongly encouraged. $500 honorarium plus registration, airfare, two hotel nights, and meals. Up to 40 pages excluding bibliography. Note AADPRT membership renewal closes Aug 31 and expired institutional dues block submission, the same trap the Ginsberg Fellowship has. Upload the manuscript as a WORD PROCESSING file. AADPRT states outright that pre-publication or publication proofs are not accepted, so do not send the journal PDF even if the paper is already in press.",
      "events": [
        {
          "type": "deadline",
          "label": "Submission deadline",
          "date": "2026-09-22",
          "time": "23:59 CT",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Same AADPRT awards cycle as the Ginsberg Fellowship, but a separate award you can enter as well."
        }
      ]
    },
    {
      "id": "acp-prite-fellowship",
      "name": "PRITE and CHILD PRITE Fellowship",
      "org": "ACP",
      "org_full": "The American College of Psychiatrists",
      "category": "fellowship",
      "url": "https://www.acpsych.org/resident-fellowships/the-prite-fellowship-program/application-process",
      "submit_url": "",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general",
        "child"
      ],
      "research_areas": [
        "med-ed"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "eligibility": "PGY-2 or PGY-3 in general psychiatry (PRITE), or a first-year child fellow (CHILD PRITE), judged AS OF JULY 1. That reference point matters: the year you are in when your program director submits is one lower than the number ACP quotes. PGY-4s not entering a fellowship and second-year child fellows are excluded. ACP's own two statements of the rule cannot be fully reconciled, so no PGY filter is applied here rather than risk hiding an eligible resident. Program director submits. Cannot be combined with Laughlin.",
      "notes": "Only four per year, two general and two child, so the field is far narrower than Laughlin's twelve. Also by far the heaviest application here: you must write five original board-style questions with answer keys, rationales and references as part of applying. If selected, you write 10 to 15 new exam questions a year and revise about ten more, and the College says plainly that your program director must approve the time. Covers the July editorial board meeting and the February annual meeting for two years. Cannot be combined with Laughlin.",
      "events": [
        {
          "type": "deadline",
          "label": "Nomination deadline",
          "date": "2027-05-15",
          "confidence": "projected",
          "recurs": "annual",
          "note": "May 15 is confirmed for the 2026, 2024 and 2022 cycles and the programme page states a bare 'Due Date: May 15th' with no year, so it reads as a fixed annual date. Note May 15 2027 falls on a Saturday, so treat Friday May 14 as the working deadline."
        }
      ]
    },
    {
      "id": "aap-resident-educator",
      "name": "AAP Resident Psychiatric Educator Award",
      "org": "AAP",
      "org_full": "Association for Academic Psychiatry",
      "category": "award",
      "url": "https://www.academicpsychiatry.org/cms/resident-psychiatric-educator-award",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "general"
      ],
      "research_areas": [
        "med-ed",
        "qi-safety"
      ],
      "pgy": [
        3,
        4,
        5
      ],
      "eligibility": "Trainees must be PGY-3 or above and in training at the time of the award; subspecialty fellows are explicitly included. Nomination may come from the department chair, vice-chair for education, director of residency education, OR any faculty member. Only one nomination per institution, so programs run an internal selection first.",
      "cost_band": "n/a",
      "notes": "Maximum of eight a year. Two-year award: complimentary registration for two annual meetings, hotel and meals reimbursed in year one, AAP mentoring, complimentary membership and Academic Psychiatry subscription for two years. Year-two registration is conditional, not automatic: you must present a poster, workshop, or work-in-progress to keep it. The application needs a 500-word statement plus two or three letters of about two pages, one confirming the department will part-fund you.",
      "events": [
        {
          "type": "deadline",
          "label": "Applications open (closing date not published)",
          "date": "2027-01-02",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "AAP publishes the opening date on this page. The closing date lives on its conference portal."
        },
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-04-01",
          "confidence": "projected",
          "recurs": "annual",
          "note": "April 1 is this award's own long-standing deadline on AAP's conference portal, and AAP has published Apr 1 2027 for two sibling awards. The award page itself shows only the opening date."
        }
      ]
    },
    {
      "id": "cpdd-travel-awards",
      "name": "CPDD Travel Awards",
      "org": "CPDD",
      "org_full": "College on Problems of Drug Dependence",
      "category": "award",
      "url": "https://cpdd.org/awards/travel-award-descriptions/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "addiction",
        "general"
      ],
      "research_areas": [
        "substance-use",
        "basic-neuro",
        "clinical-trials",
        "epidemiology"
      ],
      "pgy": [],
      "eligibility": "Four programs share one application route: Holtzman (preclinical), Early Career Investigators, International, and NIDA Director's (which requires existing NIDA support). Only one award per person per year. IMPORTANT AMBIGUITY: Holtzman and Early Career both say 'not more than 5 years beyond their doctorate or residency', which can be read as either including or excluding someone currently in residency. CPDD does not resolve it. Email info@cpdd.org before investing in a packet. TWO PREREQUISITES OTHER PEOPLE CONTROL: you cannot apply without an abstract already in the system, and you need a mentor's SIGNED letter on institutional letterhead. CPDD states outright that applications missing an actual signature will not be reviewed.",
      "cost_band": "n/a",
      "notes": "Seven travel awards exist, each with distinct criteria, and only four run through the consolidated portal route. Only one award per person per year. A separate MySafeRx award of $2,000 defines early career as within ten years of the terminal clinical degree, which cleanly includes a current resident, but it is not in the portal so its deadline is unknown. Values: $1,000 plus comped registration for Holtzman, up to $1,500 Early Career, up to $2,500 International, up to $1,000 NIDA Director's.",
      "events": [
        {
          "type": "window",
          "label": "Travel award application window",
          "start": "2026-10-01",
          "end": "2027-01-14",
          "time": "23:59 ET",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Single consolidated window on CPDD's portal for this cycle."
        }
      ]
    },
    {
      "id": "eras-fellowship-apps",
      "name": "ERAS subspecialty fellowship applications open",
      "org": "AAMC",
      "org_full": "Association of American Medical Colleges",
      "category": "milestone",
      "url": "https://students-residents.aamc.org/eras-tools-and-worksheets-fellowship-applicants/2027-eras-fellowship-application-timeline",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "child",
        "addiction",
        "consult-liaison",
        "forensic"
      ],
      "research_areas": [],
      "pgy": [],
      "eligibility": "Which match you are in depends on the subspecialty. Child and adolescent, consultation-liaison, and forensic are in NRMP matches; ADDICTION PSYCHIATRY IS IN THE MEDICINE AND PEDIATRIC SPECIALTIES MATCH, not the Psychiatry Fellowship Match. Geriatric psychiatry is in neither ERAS nor an NRMP match. Child fellowship can begin in the PGY-4 year, so CAP applicants apply during PGY-3, a year earlier than everyone else. ERAS runs TWO fellowship cycles with different dates. All four psychiatry subspecialties are in the JULY cycle, so ignore the December-cycle dates on AAMC's timeline. Pain medicine, by contrast, is December cycle.",
      "cost_band": "n/a",
      "notes": "The ERAS season opens in early June and tokens go out the next day, so letters and a personal statement must exist in May. Nothing is auto-released: programs may begin reviewing in mid-July, but only what you have already submitted. If you are applying this cycle the live deadlines are the NRMP rank order list dates, not ERAS ones.",
      "events": [
        {
          "type": "deadline",
          "label": "ERAS season begins, tokens distributed",
          "date": "2027-06-04",
          "time": "09:00 ET",
          "confidence": "projected",
          "recurs": "annual",
          "note": "June 4 2026 confirmed for the season now running. Without a token you cannot open MyERAS."
        },
        {
          "type": "deadline",
          "label": "Applicants may begin submitting to programs",
          "date": "2027-07-01",
          "time": "09:00 ET",
          "confidence": "projected",
          "recurs": "annual",
          "note": "July 1 2026 confirmed for the current season."
        },
        {
          "type": "deadline",
          "label": "Programs may begin reviewing applications",
          "date": "2027-07-15",
          "time": "09:00 ET",
          "confidence": "projected",
          "recurs": "annual",
          "note": "July 15 2026 confirmed for the current season."
        }
      ]
    },
    {
      "id": "forensic-match-day",
      "name": "Forensic Psychiatry Fellowship Match",
      "org": "NRMP",
      "org_full": "National Resident Matching Program",
      "category": "milestone",
      "url": "https://www.nrmp.org/fellowship/forensic-psychiatry/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "forensic"
      ],
      "research_areas": [],
      "pgy": [
        3,
        4
      ],
      "eligibility": "NRMP requires that you have completed a psychiatry residency, so the operative year is PGY-4 applying for a fellowship starting after graduation. Forensic programs have voluntarily adopted the All In policy, meaning participating programs must place every position in the match, so there is no legitimate route around it.",
      "cost_band": "n/a",
      "notes": "Forensic matches six weeks before addiction and eleven weeks before the main psychiatry match. The rank order list certification in early October is the last NRMP date, but it is NOT the last date that ends your ability to act: applying to programs is a separate and earlier process, and you cannot rank a program that never received your application. Program-level application deadlines are set per program and fall before Oct 7. REGISTERING FOR THE MATCH IS NOT APPLYING. Every date in this entry is an NRMP administrative step. You apply to programs separately and earlier, through ERAS, and you cannot rank a program that never received your application. Registration is also not complete until the fee is actually paid: an unpaid fee withdraws you from the match no matter how good your rank list is. NRMP's participation agreement allows you to register in only ONE match at a time, so if you are weighing subspecialties that sit in different matches, that is a real either/or decision and not something you can hedge.",
      "events": [
        {
          "type": "deadline",
          "label": "Match opens, registration",
          "date": "2026-08-05",
          "time": "12:00 ET",
          "confidence": "confirmed"
        },
        {
          "type": "deadline",
          "label": "Ranking opens",
          "date": "2026-09-02",
          "time": "12:00 ET",
          "confidence": "confirmed"
        },
        {
          "type": "deadline",
          "label": "Rank order list certification deadline",
          "date": "2026-10-07",
          "time": "21:00 ET",
          "confidence": "confirmed",
          "note": "This is the real deadline. Miss it and you are out of the match."
        },
        {
          "type": "deadline",
          "label": "Match Day",
          "date": "2026-10-21",
          "time": "12:00 ET",
          "confidence": "confirmed"
        }
      ]
    },
    {
      "id": "psychiatry-fellowship-match",
      "name": "NRMP Psychiatry Fellowship Match",
      "org": "NRMP",
      "org_full": "National Resident Matching Program",
      "category": "milestone",
      "url": "https://www.nrmp.org/fellowship/psychiatry/",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "child",
        "consult-liaison"
      ],
      "research_areas": [],
      "pgy": [
        3,
        4
      ],
      "eligibility": "Covers exactly two subspecialties: child and adolescent psychiatry, and consultation-liaison psychiatry. Child fellowship can begin in the PGY-4 year, so CAP applicants apply during PGY-3. C-L requires a completed psychiatry residency, so those applicants are PGY-4. Geriatric psychiatry is NOT in this match and is not in ERAS either. Addiction psychiatry is in the Medicine and Pediatric Specialties Match.",
      "cost_band": "n/a",
      "notes": "The CAP-applies-a-year-early asymmetry is the thing residents most often get wrong. Dates below are for July 2027 appointments and NRMP shifts them every year, so re-check rather than assuming they recur. REGISTERING FOR THE MATCH IS NOT APPLYING. Every date in this entry is an NRMP administrative step. You apply to programs separately and earlier, through ERAS, and you cannot rank a program that never received your application. Registration is also not complete until the fee is actually paid: an unpaid fee withdraws you from the match no matter how good your rank list is. NRMP's participation agreement allows you to register in only ONE match at a time, so if you are weighing subspecialties that sit in different matches, that is a real either/or decision and not something you can hedge.",
      "events": [
        {
          "type": "deadline",
          "label": "Match opens, registration",
          "date": "2026-10-14",
          "time": "12:00 ET",
          "confidence": "confirmed"
        },
        {
          "type": "deadline",
          "label": "Ranking opens",
          "date": "2026-11-04",
          "time": "12:00 ET",
          "confidence": "confirmed"
        },
        {
          "type": "deadline",
          "label": "Rank order list certification deadline",
          "date": "2026-12-16",
          "time": "21:00 ET",
          "confidence": "confirmed",
          "note": "An earlier version of this entry guessed Nov 18, which is a real NRMP date but belongs to the Medicine and Pediatric Specialties Match. Certifying on the wrong date would have put you out of this one."
        },
        {
          "type": "deadline",
          "label": "Match Day",
          "date": "2027-01-06",
          "time": "12:00 ET",
          "confidence": "confirmed"
        }
      ]
    },
    {
      "id": "mps-addiction-match",
      "name": "Medicine and Pediatric Specialties Match (addiction, sleep, palliative, addiction medicine)",
      "org": "NRMP",
      "org_full": "National Resident Matching Program",
      "category": "milestone",
      "url": "https://www.nrmp.org/fellowship/medicine-and-pediatric-specialties-match/",
      "submit_url": "",
      "verified_on": "2026-08-18",
      "subspecialties": [
        "addiction",
        "general"
      ],
      "research_areas": [],
      "pgy": [
        3,
        4
      ],
      "cost_band": "n/a",
      "eligibility": "Requires a completed general psychiatry residency for most tracks, so PGY-4 is the operative year. FOUR fellowships in this match are open to psychiatry residents, not just one: Addiction Psychiatry, Addiction Medicine, Sleep Medicine, and Hospice and Palliative Medicine. Hospice and Palliative is unusual in requiring only three clinical years rather than a completed residency.",
      "notes": "Addiction psychiatry does not run in the Psychiatry Fellowship Match, which catches people out every year. It has its own calendar, and it matches five weeks before the psychiatry match. REGISTERING FOR THE MATCH IS NOT APPLYING. Every date in this entry is an NRMP administrative step. You apply to programs separately and earlier, through ERAS, and you cannot rank a program that never received your application. Registration is also not complete until the fee is actually paid: an unpaid fee withdraws you from the match no matter how good your rank list is. Most residents know only about addiction psychiatry here. Sleep medicine, hospice and palliative medicine, and addiction medicine all run in this same match on these same dates, and all four are genuinely open to psychiatry. If you are weighing any of them, this is one calendar, not four. NRMP's participation agreement allows you to register in only ONE match at a time, so if you are weighing subspecialties that sit in different matches, that is a real either/or decision and not something you can hedge. THE FIRST DATE HERE IS NOT THE FIRST DATE THAT BINDS YOU. All four of these fellowships sit in the ERAS JULY cycle, so tokens go out in early June and you submit to programs from July, roughly two months before this match even opens. Correction worth stating plainly: addiction PSYCHIATRY is the only psychiatry subspecialty in this match. Consultation-liaison sits in the Psychiatry Fellowship Match with a December rank deadline, so do not use this entry's calendar for it.",
      "events": [
        {
          "type": "deadline",
          "label": "Match opens, registration",
          "date": "2026-08-26",
          "time": "12:00 ET",
          "confidence": "confirmed"
        },
        {
          "type": "deadline",
          "label": "Ranking opens",
          "date": "2026-09-30",
          "time": "12:00 ET",
          "confidence": "confirmed"
        },
        {
          "type": "deadline",
          "label": "Rank order list certification deadline",
          "date": "2026-11-18",
          "time": "21:00 ET",
          "confidence": "confirmed"
        },
        {
          "type": "deadline",
          "label": "Match Day",
          "date": "2026-12-02",
          "time": "12:00 ET",
          "confidence": "confirmed"
        }
      ]
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "general"
      ],
      "research_areas": [
        "health-services"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "A seat on the APA Board of Trustees, which is the most senior national leadership role open to a resident in American psychiatry. Nationally elected.",
      "events": [
        {
          "type": "deadline",
          "label": "Nomination deadline",
          "date": "2026-09-01",
          "confidence": "confirmed",
          "recurs": "annual"
        }
      ],
      "id": "apa-rfm-trustee",
      "name": "APA Resident-Fellow Member Trustee-Elect",
      "org": "APA",
      "org_full": "American Psychiatric Association",
      "category": "fellowship",
      "url": "https://www.psychiatry.org/residents-medical-students/residents/leadership-positions",
      "eligibility": "Any APA Resident-Fellow Member who will still be in training for the full two-year term (one year as non-voting Trustee-Elect, one as a voting Trustee). Self-nomination is allowed. Requires letters of recommendation."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "general"
      ],
      "research_areas": [
        "clinical-trials",
        "basic-neuro",
        "neuroimaging",
        "genetics",
        "epidemiology",
        "health-services"
      ],
      "pgy": [
        3,
        4,
        5
      ],
      "cost_band": "n/a",
      "notes": "The 'skip the postdoc' award, for someone finishing training who is ready to run their own lab. TWO HARD GATES THAT ARE NOT YOURS TO CONTROL. (1) THREE TO FIVE REFERENCE LETTERS must be submitted by your referees THEMSELVES through a separate eRA Commons portal, not uploaded by you. Late letters are refused and fewer than three means the application is never reviewed, so check eRA Commons yourself to confirm receipt. (2) NIH caps this at TWO APPLICATIONS PER INSTITUTION, so your university runs an internal selection that closes well before the NIH date. Ask your research office for the internal limited-submission deadline now. Your institution must also file a letter guaranteeing you an independent research position. No letter of intent, no late applications.",
      "events": [
        {
          "type": "window",
          "label": "Reference letters submitted by your referees via eRA Commons",
          "start": "2026-08-10",
          "end": "2026-09-10",
          "time": "17:00 local",
          "confidence": "confirmed",
          "note": "You cannot upload these. Your referees must, through a separate system. This window is open NOW."
        },
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2026-09-10",
          "time": "17:00 local",
          "confidence": "confirmed",
          "note": "This announcement expires the following day, so do not roll this date forward a year without re-verifying that NIH issued a new one."
        }
      ],
      "id": "nih-dp5-early-independence",
      "name": "NIH Director's Early Independence Award (DP5)",
      "org": "NIH",
      "org_full": "National Institutes of Health Common Fund",
      "category": "funding",
      "url": "https://commonfund.nih.gov/earlyindependence",
      "eligibility": "You must complete a terminal doctoral degree OR your post-graduate clinical training (residency and fellowship both count) within the announcement's window, which for this cycle covers residents graduating June 2027. You must also still be NON-INDEPENDENT at application: no institutionally assigned research space, research direction still requiring mentor approval, and unable to apply for an R01 without an institutional waiver. Holding a mentored fellowship such as an F31 or F32 does NOT disqualify you. Requires 80 percent effort, about 9.6 person-months a year."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "general"
      ],
      "research_areas": [
        "clinical-trials",
        "basic-neuro",
        "neuroimaging",
        "genetics"
      ],
      "pgy": [
        2,
        3
      ],
      "cost_band": "n/a",
      "notes": "Spend your PGY-4 year doing research inside the NIMH intramural program. The year is ACGME-accredited and you formally TRANSFER to the NIMH residency program to finish residency there. Understand the real shape before applying: residents generally roll straight into the allied NIMH clinical fellowship, so this is in practice a one-plus-two, three-year commitment rather than a single year away. December 1 is a PRIORITY date with rolling review afterwards, so earlier is genuinely better. December 1 is a priority date with rolling review afterwards, and NIMH says late applications may be accepted until January 15 subject to availability. A missed December 1 is not necessarily fatal.",
      "events": [
        {
          "type": "deadline",
          "label": "Priority consideration deadline",
          "date": "2026-12-01",
          "confidence": "confirmed",
          "recurs": "annual"
        }
      ],
      "id": "nimh-pgy4-residency",
      "name": "NIMH PGY-4 Psychiatry Residency Research Program",
      "org": "NIMH",
      "org_full": "National Institute of Mental Health",
      "category": "fellowship",
      "url": "https://www.nimh.nih.gov/research/research-conducted-at-nimh/scientific-director/office-of-fellowship-and-training",
      "eligibility": "Psychiatry residents who will have completed all ACGME clinical rotation requirements before starting, so in practice you apply as a PGY-3 for your PGY-4 year. An allied three-year NIMH clinical fellowship also exists."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "general"
      ],
      "research_areas": [
        "health-services",
        "med-ed"
      ],
      "pgy": [
        2,
        3,
        4,
        5
      ],
      "cost_band": "$$",
      "notes": "Two-year fellowship embedding you in a GAP committee alongside senior psychiatrists. NOT cost-free: it requires attendance at four mandatory three-day meetings that GAP does not fund, so budget for travel and lodging before applying. The fellowship page body is stale; GAP's annual call memo is the live document.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2026-10-01",
          "confidence": "confirmed",
          "recurs": "annual"
        }
      ],
      "id": "gap-fellowship",
      "name": "GAP Fellowship",
      "org": "GAP",
      "org_full": "Group for the Advancement of Psychiatry",
      "category": "fellowship",
      "url": "https://www.ourgap.org/gap-fellowship",
      "eligibility": "NOMINATION ONLY, and the binding step is your program's internal selection months before the October deadline. Any accredited US or Canadian program may nominate ONE second- or third-year resident. PGY-2 or PGY-3, PGY-4s entering a fellowship, or first-year fellows in a two-year fellowship, with at least two years of training remaining."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "general"
      ],
      "research_areas": [
        "med-ed",
        "health-services"
      ],
      "pgy": [
        1,
        2,
        3,
        4,
        5
      ],
      "cost_band": "n/a",
      "notes": "Up to five awarded. Requires an educational innovation project proposal, like the Ginsberg. Same awards cycle and deadline as the Ginsberg and Henderson awards, and you may be nominated for more than one.",
      "events": [
        {
          "type": "deadline",
          "label": "Nomination deadline",
          "date": "2026-09-22",
          "time": "23:59 CT",
          "confidence": "confirmed",
          "recurs": "annual"
        }
      ],
      "id": "aadprt-img-fellowship",
      "name": "AADPRT Nyapati Rao and Francis Lu IMG Fellowship",
      "org": "AADPRT",
      "org_full": "American Association of Directors of Psychiatric Residency Training",
      "category": "fellowship",
      "url": "https://www.aadprt.org/annual-meeting/awards-fellowships/award-detail?awardsid=97",
      "eligibility": "INTERNATIONAL MEDICAL GRADUATE psychiatry residents and fellows only: PGY-1, 2, 3, CAP1 fellows, and PGY-4s committed to a full-time fellowship. Training-director nominated, and your PD and institution must have current AADPRT dues (they expire Aug 31)."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "child",
        "general"
      ],
      "research_areas": [
        "med-ed",
        "health-services"
      ],
      "pgy": [
        4,
        5
      ],
      "cost_band": "n/a",
      "notes": "Two-year fellowship placing you on AACAP Council, JAACAP, or the Program Committee. Up to $2,000. Letters are NOT uploaded by you: at least two letters of recommendation or support are required, one from your program director, and the writers submit them directly.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2026-11-20",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Nov 20 comes from AACAP's 2026 awards flyer, NOT the award page, which is still on the previous cycle and prints Nov 21 2025. Two official AACAP sources disagree; use the flyer and check the page."
        }
      ],
      "id": "aacap-emerging-leaders",
      "name": "AACAP Emerging Leaders Fellowship",
      "org": "AACAP",
      "org_full": "American Academy of Child and Adolescent Psychiatry",
      "category": "fellowship",
      "url": "https://www.aacap.org/AACAP/Awards/Resident_and_ECP_Awards/Emerging_Leaders_Fellowship.aspx",
      "eligibility": "CAP fellows, PGY-4 GENERAL psychiatry residents, and triple board or post-pediatric-portal residents in their final year. Note general psychiatry PGY-4s are explicitly included, which most AACAP programming does not do."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "general",
        "neuropsychiatry"
      ],
      "research_areas": [
        "psychosis",
        "neuroimaging",
        "genetics",
        "clinical-trials"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "A research grant rather than a travel award, and the OR test means a resident within five years of the MD qualifies regardless of age.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2026-10-09",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Opens Aug 3."
        }
      ],
      "id": "sirs-research-fund",
      "name": "SIRS Research Fund Award",
      "org": "SIRS",
      "org_full": "Schizophrenia International Research Society",
      "category": "funding",
      "url": "https://schizophreniaresearchsociety.org/join/research-fund-award/",
      "eligibility": "Early career researchers: under 40 by the congress OR within five years post-doc of your terminal degree, career breaks taken into account."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "general",
        "neuropsychiatry"
      ],
      "research_areas": [
        "psychosis",
        "neuroimaging",
        "genetics"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "Rare among honorific awards in accepting self-nomination, which removes the usual barrier for a resident with no senior sponsor. NOT a standalone application: the packet requires a PDF of your CV and a supporting statement, so self-nomination removes the nominator problem but not the paperwork.",
      "events": [
        {
          "type": "deadline",
          "label": "Nomination deadline",
          "date": "2026-12-01",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Opens Sept 1. SIRS is redesigning its award structure, so re-check in September that this category still exists."
        }
      ],
      "id": "sirs-rising-star",
      "name": "SIRS Rising Star Award (honorific)",
      "org": "SIRS",
      "org_full": "Schizophrenia International Research Society",
      "category": "award",
      "url": "https://schizophreniaresearchsociety.org/meetings/awards-and-grants/",
      "eligibility": "Current SIRS members. SELF-NOMINATION IS EXPLICITLY ALLOWED, so unlike most honorific awards you do not need to find a senior nominator."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "general"
      ],
      "research_areas": [
        "psychopharmacology",
        "clinical-trials"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "No career-stage bar at all, so a resident who publishes there is eligible on the same terms as a full professor.",
      "events": [
        {
          "type": "window",
          "label": "Nomination window",
          "start": "2026-11-01",
          "end": "2027-01-27",
          "time": "17:00 CT",
          "confidence": "confirmed",
          "recurs": "annual"
        }
      ],
      "id": "ascp-wender-paper",
      "name": "ASCP Paul Wender Best Paper Award",
      "org": "ASCP",
      "org_full": "American Society of Clinical Psychopharmacology",
      "category": "award",
      "url": "https://ascpp.org/paul-wender-best-paper-in-the-journal-of-clinical-psychiatry-award/",
      "eligibility": "Anyone who published an original report or meta-analysis in The Journal of Clinical Psychiatry in the qualifying year. No career-stage bar and no membership requirement."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "general",
        "neuropsychiatry"
      ],
      "research_areas": [
        "basic-neuro",
        "psychopharmacology"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "Biomedical Research Awareness Day fellowship, focused on science communication and advocacy for animal research rather than on doing the research itself. A distinct route into ACNP. PREREQUISITE SOMEONE ELSE CONTROLS: the packet needs TWO LETTERS OF RECOMMENDATION on top of your own letter of interest, your written ideas, and a CV. Ask referees by mid-April.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-06-01",
          "confidence": "projected",
          "recurs": "annual",
          "note": "June 1 has been unusually stable across cycles."
        }
      ],
      "id": "acnp-brad-fellowship",
      "name": "ACNP/AMP BRAD Fellowship",
      "org": "ACNP",
      "org_full": "American College of Neuropsychopharmacology",
      "category": "fellowship",
      "url": "https://acnp.org/annual-meeting/travel-awards/",
      "eligibility": "Any early career scientist holding an MD, with direct or indirect experience of animal research, who is a US legal resident. ACNP does not name psychiatry residents specifically for this award, so do not assume the travel award's explicit resident language carries over."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "general",
        "child",
        "psychotherapy"
      ],
      "research_areas": [
        "trauma",
        "clinical-trials",
        "global-mh"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "Unlike the ISTSS student awards, this one does not depend on student membership, so it is the cleaner ISTSS route for a physician resident.",
      "events": [
        {
          "type": "deadline",
          "label": "Nomination deadline",
          "date": "2027-03-01",
          "time": "23:59 ET",
          "confidence": "projected",
          "recurs": "annual",
          "note": "ISTSS runs one nomination deadline across all its awards; safety floor set at the earliest observed close."
        }
      ],
      "id": "istss-danieli-award",
      "name": "ISTSS Bela and Chaim Danieli Early Career Professional Award",
      "org": "ISTSS",
      "org_full": "International Society for Traumatic Stress Studies",
      "category": "award",
      "url": "https://istss.org/awards/professional-awards/bela-and-chaim-danieli-early-career-professional-award/",
      "eligibility": "Any psychiatry resident within eight years of the MD, at any PGY level, including PGY-4 and fellows. SELF-NOMINATION IS EXPLICITLY ALLOWED."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "general",
        "child",
        "community-public"
      ],
      "research_areas": [
        "trauma",
        "epidemiology",
        "global-mh"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "Ten-year window and a broad definition of underrepresentation make this reachable for most residents who qualify.",
      "events": [
        {
          "type": "deadline",
          "label": "Nomination deadline",
          "date": "2027-03-01",
          "time": "23:59 ET",
          "confidence": "projected",
          "recurs": "annual"
        }
      ],
      "id": "istss-underrepresented-scholars",
      "name": "ISTSS Underrepresented Scholars Award",
      "org": "ISTSS",
      "org_full": "International Society for Traumatic Stress Studies",
      "category": "award",
      "url": "https://istss.org/awards/professional-awards/underrepresented-scholars-award/",
      "eligibility": "Within ten years of your highest degree, and identifying with a group underrepresented in academia or in traumatic stress, which ISTSS defines broadly."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "child",
        "psychotherapy"
      ],
      "research_areas": [
        "med-ed",
        "health-services"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "Up to $4,000 per applicant, with two awards made. The absence of any career-stage bar is unusual and makes it winnable early. Prerequisites the entry previously omitted: TWO letters of support written by other people, plus a cover letter, CV, detailed budget, and a proposal of no more than ten pages, all emailed to cpawards@aacap.org. Line up the letter-writers in February.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-04-16",
          "confidence": "projected",
          "recurs": "annual",
          "note": "April 17 confirmed for the 2026 cycle."
        }
      ],
      "id": "aacap-ldrf-grant",
      "name": "AACAP Leatherman-Drell-Ritvo Fund Grant Award",
      "org": "AACAP",
      "org_full": "American Academy of Child and Adolescent Psychiatry",
      "category": "funding",
      "url": "https://www.aacap.org/AACAP/Awards/Leatherman-Drell-Ritvo_Fund_Grant_Award/Home.aspx",
      "eligibility": "Any AACAP member or pending applicant. NO CAREER-STAGE BAR, so a resident or fellow member qualifies on the published rule."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "general",
        "neuropsychiatry"
      ],
      "research_areas": [
        "basic-neuro",
        "neuroimaging",
        "genetics",
        "clinical-trials"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "There is NO application and no deadline: the journals select from what they publish. Listed because it changes where you send a paper. A resident who first-authors in Biological Psychiatry is automatically in the running.",
      "events": [
        {
          "type": "deadline",
          "label": "No application; selected from published papers",
          "date": "2027-05-06",
          "confidence": "unconfirmed",
          "note": "No deadline exists. Dated to the annual meeting only so it appears on the timeline as a reminder when choosing a journal."
        }
      ],
      "id": "sobp-journal-awards",
      "name": "SOBP journal paper awards (Somerfeld-Ziskind and siblings)",
      "org": "SOBP",
      "org_full": "Society of Biological Psychiatry",
      "category": "award",
      "url": "https://sobp.org/awards/current-awards/",
      "eligibility": "Any FIRST AUTHOR of a top-ranked paper in Biological Psychiatry, or its sister journals CNNI and GOS. No career-stage bar, no membership requirement."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "general",
        "consult-liaison"
      ],
      "research_areas": [],
      "pgy": [
        3,
        4
      ],
      "cost_band": "n/a",
      "notes": "Almost no psychiatry resident knows this is open to them, and it runs on its own calendar. REGISTERING FOR THE MATCH IS NOT APPLYING: both NRMP dates below are administrative steps for a cycle whose applications closed roughly a year earlier. The only forward-looking date you can act on is the ERAS December cycle opening. NRMP's participation agreement allows you to register in only ONE match at a time, so if you are weighing subspecialties that sit in different matches, that is a real either/or decision and not something you can hedge.",
      "events": [
        {
          "type": "deadline",
          "label": "ERAS December-cycle applications open to programs",
          "date": "2026-11-12",
          "time": "09:00 ET",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Pain medicine is an ERAS DECEMBER-cycle specialty, unlike the psychiatry subspecialties which are July cycle. Programs may begin reviewing in early December."
        },
        {
          "type": "deadline",
          "label": "Rank order list certification deadline",
          "date": "2026-09-09",
          "time": "21:00 ET",
          "confidence": "confirmed"
        },
        {
          "type": "deadline",
          "label": "Match Day",
          "date": "2026-09-23",
          "time": "12:00 ET",
          "confidence": "confirmed"
        }
      ],
      "id": "pain-medicine-match",
      "name": "Pain Medicine Fellowship Match",
      "org": "NRMP",
      "org_full": "National Resident Matching Program",
      "category": "milestone",
      "url": "https://www.nrmp.org/fellowship/pain-medicine/",
      "eligibility": "Psychiatry residency graduates; ABPN issues the pain medicine certificate to psychiatrists, so this is a genuine psychiatry route. The APPLICATION is a PGY-3 action: pain medicine is an ERAS DECEMBER-cycle specialty, so you apply in the winter of your PGY-3 year for a fellowship starting after graduation."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "neuropsychiatry",
        "general",
        "consult-liaison"
      ],
      "research_areas": [],
      "pgy": [
        3,
        4
      ],
      "cost_band": "n/a",
      "notes": "A neuropsychiatry-adjacent route that runs in the Rehabilitation Medicine Match, a third calendar distinct from both the psychiatry and MPS matches. NRMP's participation agreement allows you to register in only ONE match at a time, so if you are weighing subspecialties that sit in different matches, that is a real either/or decision and not something you can hedge.",
      "events": [
        {
          "type": "deadline",
          "label": "Match opens, registration",
          "date": "2026-09-16",
          "time": "12:00 ET",
          "confidence": "confirmed"
        },
        {
          "type": "deadline",
          "label": "Rank order list certification deadline",
          "date": "2026-12-02",
          "time": "21:00 ET",
          "confidence": "confirmed"
        }
      ],
      "id": "brain-injury-match",
      "name": "Brain Injury Medicine Fellowship (Rehabilitation Medicine Match)",
      "org": "NRMP",
      "org_full": "National Resident Matching Program",
      "category": "milestone",
      "url": "https://www.nrmp.org/fellowship/rehabilitation-medicine/",
      "eligibility": "Psychiatry residents who have completed residency, so PGY-4 is the application year."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "addiction",
        "general",
        "community-public"
      ],
      "research_areas": [
        "substance-use",
        "health-services"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "Two more checkboxes on the SAME form as the resident abstract award, so one submission can enter three awards at zero extra effort. Ticking makes you eligible, not selected.",
      "events": [
        {
          "type": "deadline",
          "label": "Tied to whichever ASAM poster round you submit in",
          "date": "2026-10-09",
          "confidence": "unconfirmed",
          "recurs": "annual",
          "note": "Safety floor matching the resident abstract award."
        }
      ],
      "id": "asam-abstract-award-family",
      "name": "ASAM abstract awards: Representation in Research and Underserved Population",
      "org": "ASAM",
      "org_full": "American Society of Addiction Medicine",
      "category": "award",
      "url": "https://www.asam.org/membership/asam-award-programs/asam-abstract-submission-awards",
      "eligibility": "Any poster primary author, residents included. Representation in Research is for authors from listed backgrounds; Underserved Population is for abstracts addressing underserved populations."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "consult-liaison",
        "general"
      ],
      "research_areas": [
        "health-services",
        "qi-safety",
        "clinical-trials"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "TWO STEPS, AND THE FIRST ONE IS THE TRAP. At the ABSTRACT deadline in April the submission form asks a trainee-involvement question, and your answer there is what puts you in the running. Answer it wrong in April and the October e-poster upload cannot rescue you. First, second and third place, plus a separate best case report award. Note presenters must also be registered by the presenter deadline in early August.",
      "events": [
        {
          "type": "deadline",
          "label": "E-poster upload to be JUDGED for an award",
          "date": "2026-10-14",
          "confidence": "confirmed",
          "recurs": "annual",
          "time": "23:59 ET"
        },
        {
          "type": "deadline",
          "label": "Abstract deadline: answer the trainee-involvement question here or you are not in the running",
          "date": "2027-04-01",
          "time": "23:59 ET",
          "confidence": "projected",
          "recurs": "annual",
          "note": "This is the real gate. The October upload cannot rescue a wrong answer given in April."
        },
        {
          "type": "deadline",
          "label": "All accepted posters must be uploaded (separate from the award cutoff)",
          "date": "2026-11-16",
          "confidence": "confirmed",
          "recurs": "annual"
        }
      ],
      "id": "aclp-trainee-poster-award",
      "name": "ACLP Best Trainee Poster Award",
      "org": "ACLP",
      "org_full": "Academy of Consultation-Liaison Psychiatry",
      "category": "award",
      "url": "https://clpsychiatry.org/about-aclp/awards/",
      "eligibility": "You must be FIRST AUTHOR on the abstract, a substantial contributor to the work, AND the person presenting the poster. All three, not just presenting. Trainee means students, residents and fellows."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "consult-liaison",
        "general"
      ],
      "research_areas": [
        "health-services",
        "clinical-trials",
        "qi-safety"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "Runs on the Wednesday of the Annual Meeting. Capped, and the non-competitive tracks close when the cap fills rather than on the posted date, so apply early rather than on time.",
      "events": [
        {
          "type": "window",
          "label": "Independent Investigator track deadline (the competitive, funded research track)",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Applications open April 1 and the competitive track takes about six people, so waiting until August can lose the window even before the date.",
          "start": "2027-04-01",
          "end": "2027-08-01"
        },
        {
          "type": "deadline",
          "label": "Registration deadline, Primary Clinicians and Program Developers tracks (or earlier when the 35-per-track cap fills)",
          "date": "2026-11-01",
          "confidence": "confirmed",
          "recurs": "annual"
        },
        {
          "type": "deadline",
          "label": "Registration OPENS for the two non-competitive tracks (first-come to a 35-per-track cap, so this date binds, not the November close)",
          "date": "2027-06-15",
          "confidence": "projected",
          "recurs": "annual",
          "note": "The posted November close may never be reached because the cap fills first."
        }
      ],
      "id": "aclp-research-colloquium",
      "name": "ACLP Developing Scholarship and Research Colloquium",
      "org": "ACLP",
      "org_full": "Academy of Consultation-Liaison Psychiatry",
      "category": "fellowship",
      "url": "https://clpsychiatry.org/aclp-developing-scholars-research-colloquium/",
      "eligibility": "ACLP members at ANY stage of clinical training, with residents explicitly named. You must be registered for the Annual Meeting and able to attend the full day in person. Capped at about 35 people."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "addiction",
        "general"
      ],
      "research_areas": [
        "substance-use",
        "clinical-trials"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "Explicitly aimed at people who do NOT already have NIH funding, which is exactly the resident this calendar is for. Pairs you with a mentor. If it does reopen, the binding prerequisite is not yours: YOUR MENTOR writes the letter of support.",
      "events": [
        {
          "type": "deadline",
          "label": "Check whether a new cycle has opened (nothing posted since the last close)",
          "date": "2026-09-01",
          "confidence": "unconfirmed",
          "note": "This programme looks DORMANT: the page is frozen on a cycle that closed in 2024 and no recent awardee is listed. The entry is kept because the award is real and may reopen, but the annual projection was removed so it does not paint years of phantom deadlines across your timeline. Treat this as a prompt to check, not a deadline."
        }
      ],
      "id": "aaap-nida-mentor-award",
      "name": "NIDA-AAAP Mentor-Facilitated Training Award",
      "org": "AAAP",
      "org_full": "American Academy of Addiction Psychiatry",
      "category": "funding",
      "url": "https://www.aaap.org/training-events/nida-aaap-mentor-facilitated-training-award/",
      "eligibility": "Any resident or clinical fellow in an approved training program, with NO PGY floor, provided you hold no NIH research fellowship, research award, or career development award."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "child",
        "psychotherapy"
      ],
      "research_areas": [
        "med-ed"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "A paper award for a case report, which is one of the few formats a junior resident can produce without data or a lab.",
      "events": [
        {
          "type": "deadline",
          "label": "Submission deadline",
          "date": "2027-04-16",
          "confidence": "projected",
          "recurs": "annual",
          "note": "April 17 confirmed for the 2026 cycle."
        }
      ],
      "id": "aacap-rieger-award",
      "name": "AACAP Norbert and Charlotte Rieger Psychodynamic Psychotherapy Award",
      "org": "AACAP",
      "org_full": "American Academy of Child and Adolescent Psychiatry",
      "category": "award",
      "url": "https://www.aacap.org/AACAP/Awards/Academic_Paper_Awards/Home.aspx",
      "eligibility": "AACAP members at any level of experience, with trainees explicitly named, so a resident qualifies. The paper must be a psychodynamic psychotherapy case report."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "geriatric",
        "general"
      ],
      "research_areas": [
        "clinical-trials",
        "neuroimaging",
        "epidemiology"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "The packet needs a CV and a letter of recommendation. One of only two AAGP awards aimed squarely at trainees.",
      "events": [
        {
          "type": "deadline",
          "label": "Nomination deadline",
          "date": "2026-09-04",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Opens in early July."
        }
      ],
      "id": "aagp-mit-research-award",
      "name": "AAGP Member-in-Training Research Award",
      "org": "AAGP",
      "org_full": "American Association for Geriatric Psychiatry",
      "category": "award",
      "url": "https://aagponline.org/about-aagp/awards/",
      "eligibility": "AAGP Member-in-Training or Student Member specifically, not generic AAGP membership. Medical students, psychiatry residents, or geriatric psychiatry fellows. SELF-NOMINATION IS EXPLICITLY WELCOME, so you do not need to find a senior nominator."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "geriatric",
        "general"
      ],
      "research_areas": [
        "med-ed"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "Needs a current CV, a short essay, AND two reference letters, one of which must come from an AAGP member. That member requirement is the part to start early.",
      "events": [
        {
          "type": "deadline",
          "label": "Nomination deadline",
          "date": "2026-09-04",
          "confidence": "unconfirmed",
          "recurs": "annual",
          "note": "AAGP does not publish this date on any public page; it comes from the conference portal. Treat as a planning signal and confirm with AAGP."
        }
      ],
      "id": "aagp-mit-educator-award",
      "name": "AAGP Member-in-Training Future Clinician-Educator Award",
      "org": "AAGP",
      "org_full": "American Association for Geriatric Psychiatry",
      "category": "award",
      "url": "https://aagponline.org/about-aagp/awards/",
      "eligibility": "Medical students, psychiatry residents, or geriatric psychiatry fellows, holding AAGP Member-in-Training or Student Member status specifically; self-nomination is welcome."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "consult-liaison",
        "general"
      ],
      "research_areas": [
        "health-services",
        "clinical-trials"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "Pairs you with a research mentor through the ACLP Foundation. Open right now.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2026-08-31",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Window is open as of the last data refresh."
        }
      ],
      "id": "aclp-eary-career-mentee",
      "name": "ACLP Early Career Researcher Mentee Award",
      "org": "ACLP",
      "org_full": "Academy of Consultation-Liaison Psychiatry",
      "category": "fellowship",
      "url": "https://clpsychiatry.org/about-aclp/awards/",
      "eligibility": "ACLP members with current research activity. ACLP does not publish a precise career-stage rule, so a resident should confirm with the Academy rather than self-exclude."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "consult-liaison",
        "general"
      ],
      "research_areas": [
        "med-ed"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "For educational innovation in consultation-liaison psychiatry, which is a realistic category for a resident who has built a curriculum or teaching tool.",
      "events": [
        {
          "type": "deadline",
          "label": "Submission deadline",
          "date": "2027-04-30",
          "confidence": "projected",
          "recurs": "annual",
          "note": "April 30 confirmed for the prior cycle."
        }
      ],
      "id": "aclp-stoudemire-award",
      "name": "ACLP Alan Stoudemire Innovations in Education Award",
      "org": "ACLP",
      "org_full": "Academy of Consultation-Liaison Psychiatry",
      "category": "award",
      "url": "https://clpsychiatry.org/about-aclp/awards/",
      "eligibility": "ACLP does NOT publish a membership requirement for this award. The stated criteria describe the PROGRAM being submitted, not the applicant's seniority, so a resident who built the innovation can submit it. Self-nomination is allowed."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "consult-liaison",
        "general"
      ],
      "research_areas": [
        "clinical-trials",
        "health-services"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "You cannot apply for this. The only lever you control is submitting clinical research good enough to be programmed as an oral paper.",
      "events": [
        {
          "type": "deadline",
          "label": "Entry is the ACLP abstract deadline",
          "date": "2027-04-01",
          "time": "23:59 EDT",
          "confidence": "projected",
          "recurs": "annual"
        }
      ],
      "id": "aclp-dlin-fischer-award",
      "name": "ACLP Dlin/Fischer Clinical Research Award",
      "org": "ACLP",
      "org_full": "Academy of Consultation-Liaison Psychiatry",
      "category": "award",
      "url": "https://clpsychiatry.org/about-aclp/awards/",
      "eligibility": "INVITATION ONLY: ACLP selects from among live oral paper presentations at the Annual Meeting, so you cannot apply directly. ACLP membership is NOT required to submit an abstract, so the route in is simply submitting strong clinical research and being selected for an oral slot."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "general",
        "neuropsychiatry"
      ],
      "research_areas": [
        "basic-neuro",
        "neuroimaging",
        "genetics",
        "psychosis",
        "mood-anxiety"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "Listed separately because it is a distinct application from the North American track, on the same date. $2,000 plus waived registration.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2026-10-05",
          "confidence": "confirmed",
          "recurs": "annual"
        }
      ],
      "id": "sobp-travel-eci-intl",
      "name": "SOBP Travel Fellowship Award, Early Career Investigator (International)",
      "org": "SOBP",
      "org_full": "Society of Biological Psychiatry",
      "category": "award",
      "url": "https://sobp.org/travel-fellowship-awards-early-career-investigator-international/",
      "eligibility": "Applicants at institutions in the five IBRO regions outside North America, which is broader than simply 'not North America'. Same ten-year rule as the North American track. Up to 10 awarded, with priority to less well-funded countries."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "addiction",
        "general"
      ],
      "research_areas": [
        "substance-use",
        "health-services"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "ASAM's membership page and its conference call for abstracts list DIFFERENT award sets, and the conference document is the operative one. Check which categories exist in the cycle you are submitting to rather than assuming last year's list.",
      "events": [
        {
          "type": "deadline",
          "label": "Tied to whichever ASAM poster round you submit in",
          "date": "2026-10-09",
          "confidence": "unconfirmed",
          "recurs": "annual"
        },
        {
          "type": "deadline",
          "label": "Round 2 poster window (second chance at the same checkboxes)",
          "date": "2027-01-22",
          "confidence": "projected",
          "recurs": "annual"
        }
      ],
      "id": "asam-abstract-awards-other",
      "name": "ASAM abstract award checkboxes: what a resident can actually tick",
      "org": "ASAM",
      "org_full": "American Society of Addiction Medicine",
      "category": "award",
      "url": "https://www.asam.org/membership/asam-award-programs/asam-abstract-submission-awards",
      "eligibility": "Read the categories carefully. Associated Professionals EXPLICITLY EXCLUDES MD and DO holders. Young Investigator does not appear on the conference's operative award list at all and may be retired. Representation in Research IS on the operative form and IS open to residents, alongside the Resident award and Underserved Population."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "addiction",
        "general"
      ],
      "research_areas": [
        "substance-use"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "NOT the low-barrier CV line an earlier version of this entry claimed. Three gates: a $25 processing fee paid IN ADVANCE before you submit anything, a minimum number of documented activities, and a committee declaration step after the window closes. AAAP has never published an exact closing date, saying only 'mid January to the end of March', so the date here is a floor.",
      "events": [
        {
          "type": "deadline",
          "label": "Enrollment window closes",
          "date": "2027-03-24",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Window runs roughly mid-January to end of March."
        }
      ],
      "id": "aaap-distinguished-trainee",
      "name": "AAAP Distinguished Physician Trainee Program",
      "org": "AAAP",
      "org_full": "American Academy of Addiction Psychiatry",
      "category": "award",
      "url": "https://www.aaap.org/membership/distinguished-trainee-program/",
      "eligibility": "Current AAAP members who are MD or DO residents or fellows in an accredited program, or health-professional students."
    },
    {
      "submit_url": "",
      "verified_on": "2026-08-19",
      "subspecialties": [
        "general",
        "child",
        "psychotherapy",
        "community-public"
      ],
      "research_areas": [
        "trauma",
        "health-services"
      ],
      "pgy": [],
      "cost_band": "n/a",
      "notes": "Most ISTSS awards share a single March nomination round, but NOT all of them, which is the trap. The Sarah Haley Memorial Award is for clinical excellence and needs no research record, making it one of the few trauma awards a clinically-focused resident can win.",
      "events": [
        {
          "type": "deadline",
          "label": "Nomination deadline (shared across all ISTSS awards)",
          "date": "2027-03-01",
          "time": "23:59 ET",
          "confidence": "projected",
          "recurs": "annual"
        },
        {
          "type": "deadline",
          "label": "FAIR Data Award ONLY: claimed on the annual meeting abstract form, not the March round",
          "date": "2027-02-11",
          "time": "23:59 ET",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Its only entry route is the abstract submission, weeks before the nomination round. Planning it for March means you have already missed it."
        }
      ],
      "id": "istss-clinical-awards",
      "name": "ISTSS clinical and service awards (Sarah Haley, Allwood, FAIR Data)",
      "org": "ISTSS",
      "org_full": "International Society for Traumatic Stress Studies",
      "category": "award",
      "url": "https://istss.org/awards/professional-awards/",
      "eligibility": "Vary by award. The Sarah Haley Memorial Award is for clinical excellence and does not require a research record, which makes it one of the few trauma awards reachable by a clinically-focused resident."
    },
    {
      "id": "wcbr-winter-brain",
      "name": "Winter Conference on Brain Research (Winter Brain)",
      "org": "WCBR",
      "org_full": "Winter Conference on Brain Research",
      "category": "conference",
      "url": "https://winterbrain.org/conference-hub/",
      "submit_url": "https://winterbrain.org/travel-fellowships/fellowships/",
      "verified_on": "2026-08-20",
      "subspecialties": [
        "general",
        "neuropsychiatry",
        "addiction"
      ],
      "research_areas": [
        "basic-neuro",
        "neuroimaging",
        "psychopharmacology",
        "genetics",
        "substance-use",
        "clinical-trials"
      ],
      "pgy": [],
      "eligibility": "Open submission. The travel fellowships are the resident-relevant part and the wording is unusually generous: Panel Travel Fellows must be 'within 10 years since receipt of Ph.D., M.D., or equivalent advanced degree', and Poster Travel Fellows within 5 years, or in a program leading to such a degree. A psychiatry resident holds the MD, so most residents qualify for both. Extensions are considered for special circumstances. You cannot win the same fellowship twice, and there is a lifetime cap of two free registrations across all WCBR awards.",
      "cost_band": "$$$",
      "notes": "A small, famously informal neuroscience meeting held at a ski resort, with sessions morning and evening and the afternoons free. The format means far more contact with senior investigators than a large meeting gives you. TWO TRAPS IN THE CALENDAR. First, the travel fellowship closes on the SAME DAY as panel proposals, a month before posters, so if you want the larger Panel fellowship you must already be listed as a speaker on someone's accepted panel by mid-September. Start asking a mentor to include you in the summer. Second, the Poster fellowship pays $625 and the Panel one $1,250, both plus free registration, so the choice is worth real money. Student presenter registration was $385.",
      "events": [
        {
          "type": "meeting",
          "label": "Winter Brain 2027, Breckenridge CO",
          "start": "2027-01-30",
          "end": "2027-02-04",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Beaver Run Resort. Opening reception Saturday, closing banquet Thursday."
        },
        {
          "type": "deadline",
          "label": "Panel, short course and perspectives proposals",
          "date": "2026-09-15",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Same day as the travel fellowship deadline, which is why panel membership has to be arranged well before this."
        },
        {
          "type": "deadline",
          "label": "Travel fellowship applications (Panel and Poster tracks)",
          "date": "2026-09-15",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Free registration plus $1,250 (Panel) or $625 (Poster) toward travel, contingent on attending the whole meeting."
        },
        {
          "type": "deadline",
          "label": "Poster submissions",
          "date": "2026-10-13",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "A month AFTER the travel fellowship deadline, so a poster alone cannot rescue a missed fellowship application."
        },
        {
          "type": "window",
          "label": "Early bird registration",
          "start": "2026-08-12",
          "end": "2026-12-16",
          "confidence": "confirmed",
          "recurs": "annual"
        },
        {
          "type": "window",
          "label": "Pioneer Award nominations",
          "start": "2027-05-28",
          "end": "2027-07-08",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Senior award, listed for completeness rather than as a resident target."
        }
      ]
    }
  ]
};

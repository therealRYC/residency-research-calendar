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
    "version": "1.0.0",
    "last_updated": "2026-08-18",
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
      "subspecialties": ["general", "child", "addiction", "consult-liaison", "forensic", "geriatric", "emergency", "community-public", "psychotherapy"],
      "research_areas": ["clinical-trials", "health-services", "med-ed", "qi-safety", "psychopharmacology", "global-mh", "digital-health"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Open to all. Residents may submit posters, new research, workshops, and courses. Trainee registration rate available.",
      "cost_band": "$$$",
      "notes": "The largest psychiatry meeting in the world and the widest net for a resident poster. Accepts a broad range of submission types, so a QI project or a case series has somewhere to go.",
      "events": [
        {
          "type": "deadline",
          "label": "Abstract and proposal deadline for the 2027 meeting",
          "date": "2026-09-10",
          "time": "17:00 ET",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "All submission types close together. The submission site is open now."
        },
        {
          "type": "meeting",
          "label": "APA 2027, New York City",
          "start": "2027-05-01",
          "end": "2027-05-05",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "2026 was May 16-20 in San Francisco. 2028 Chicago, 2029 San Francisco."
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
      "submit_url": "https://aacap.confex.com/aacap/",
      "verified_on": "2026-08-18",
      "subspecialties": ["child", "general"],
      "research_areas": ["clinical-trials", "health-services", "med-ed", "epidemiology", "mood-anxiety", "trauma", "digital-health"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Open to all. Strong resident and medical student presence, plus dedicated resident travel programs (see the Educational Outreach Program entries).",
      "cost_band": "$$$",
      "notes": "Meeting locations are published years ahead, which makes it easy to plan. The call for papers usually opens in the winter for the following October meeting.",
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
          "confidence": "confirmed"
        },
        {
          "type": "deadline",
          "label": "Call for papers deadline (projected)",
          "date": "2027-03-01",
          "confidence": "unconfirmed",
          "recurs": "annual",
          "note": "AACAP had not posted the 2027 call for papers deadline as of 2026-08-18. Watch aacap.confex.com and email meetings@aacap.org. Do not plan against this date."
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
      "subspecialties": ["addiction", "general", "consult-liaison"],
      "research_areas": ["substance-use", "clinical-trials", "health-services", "psychopharmacology", "med-ed"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Open to all. AAAP runs trainee travel and education awards alongside the meeting.",
      "cost_band": "$$",
      "notes": "Smaller and friendlier than APA, which makes it one of the better first meetings for a resident with an addiction interest. Faculty are accessible.",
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
          "label": "Abstract deadline for the 2027 meeting (projected)",
          "date": "2027-06-01",
          "confidence": "unconfirmed",
          "recurs": "annual",
          "note": "AAAP had not posted the 2027 abstract window as of 2026-08-18. The 2026 window had already closed by mid-August 2026, so expect a spring or early summer deadline."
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
      "subspecialties": ["consult-liaison", "general", "emergency", "neuropsychiatry"],
      "research_areas": ["health-services", "qi-safety", "med-ed", "clinical-trials", "digital-health"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Open to all. Runs a Developing Scholarship and Research Colloquium plus trainee mentoring programs.",
      "cost_band": "$$",
      "notes": "The April 1 proposal deadline is unusually early relative to a November meeting, so this one is easy to miss by a whole year.",
      "events": [
        {
          "type": "deadline",
          "label": "Abstract and proposal deadline",
          "date": "2027-04-01",
          "confidence": "projected",
          "recurs": "annual",
          "note": "April 1 was the confirmed deadline for the 2026 meeting. ACLP has used April 1 consistently."
        },
        {
          "type": "meeting",
          "label": "ACLP 2026, San Diego CA",
          "start": "2026-11-18",
          "end": "2026-11-21",
          "confidence": "confirmed",
          "note": "Town and Country Resort. Theme: Expanding the Vision of C-L Psychiatry."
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
      "subspecialties": ["forensic", "general"],
      "research_areas": ["health-services", "epidemiology", "med-ed"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Open to all. The Rappeport Fellowship is the main resident pathway and is listed separately.",
      "cost_band": "$$",
      "notes": "The Forensic Psychiatry Review Course runs immediately before the meeting and is worth stacking onto the same trip.",
      "events": [
        {
          "type": "meeting",
          "label": "AAPL 2026, Tampa FL",
          "start": "2026-10-26",
          "end": "2026-11-01",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Tampa Marriott Water Street. Forensic Psychiatry Review Course Oct 23-25."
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
      "subspecialties": ["geriatric", "general", "neuropsychiatry", "consult-liaison"],
      "research_areas": ["clinical-trials", "neuroimaging", "health-services", "epidemiology", "psychopharmacology", "med-ed"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Open to all. The Scholars Program is specifically for medical students and PGY 1-3 residents.",
      "cost_band": "$$",
      "notes": "AAGP publishes several distinct submission deadlines. The general session deadline is nearly two weeks before the poster deadline, and there is a late-breaking poster window in January.",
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
          "note": "Sheraton San Diego Hotel and Marina."
        }
      ]
    },
    {
      "id": "adaa-annual",
      "name": "ADAA Annual Conference",
      "org": "ADAA",
      "org_full": "Anxiety and Depression Association of America",
      "category": "conference",
      "url": "https://adaa.org/resources-professionals/conference/overview",
      "verified_on": "2026-08-18",
      "subspecialties": ["general", "child", "psychotherapy", "women"],
      "research_areas": ["mood-anxiety", "clinical-trials", "trauma", "digital-health", "neuroimaging", "suicide"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Open to all. ADAA runs career development travel awards for trainees alongside the conference.",
      "cost_band": "$$",
      "notes": "Unusually strong mix of clinicians and researchers for a mid-sized meeting, and a good venue for psychotherapy research.",
      "events": [
        {
          "type": "deadline",
          "label": "Abstract, poster, and award submission deadline (projected)",
          "date": "2026-10-15",
          "confidence": "unconfirmed",
          "recurs": "annual",
          "note": "ADAA states submissions open each year after Labor Day but had not posted the 2027 closing date as of 2026-08-18. Check the conference overview page in September."
        },
        {
          "type": "meeting",
          "label": "ADAA 2027, Atlanta GA",
          "start": "2027-04-01",
          "end": "2027-04-03",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Atlanta Marriott Marquis."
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
      "subspecialties": ["general", "child", "psychotherapy", "women", "community-public"],
      "research_areas": ["trauma", "clinical-trials", "epidemiology", "global-mh", "health-services"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Open to all. Separate student travel award and student paper award, both listed individually.",
      "cost_band": "$$",
      "notes": "Submission opens in mid-January for a September meeting, which is one of the earlier cycles in this calendar.",
      "events": [
        {
          "type": "window",
          "label": "Abstract submission window",
          "start": "2027-01-15",
          "end": "2027-03-01",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Opening date of January 15 is confirmed for the 2026 cycle. The closing date was not posted; check in January."
        },
        {
          "type": "meeting",
          "label": "ISTSS 2026, San Antonio TX",
          "start": "2026-09-23",
          "end": "2026-09-26",
          "confidence": "confirmed",
          "recurs": "annual"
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
      "subspecialties": ["addiction", "general"],
      "research_areas": ["substance-use", "health-services", "qi-safety", "clinical-trials", "med-ed"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Open to all. ASAM gives an Abstract Award for Residents to a poster primary author enrolled in a residency program. Flag your resident status on the abstract form.",
      "cost_band": "$$",
      "notes": "Two submission windows. The autumn window is the main one; the January window is posters only and is the practical option if your data are late.",
      "events": [
        {
          "type": "window",
          "label": "First submission window (all types)",
          "start": "2026-09-04",
          "end": "2026-10-24",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Dates confirmed for the prior cycle (Sept 4 to Oct 24). ASAM has repeated this window."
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
      "subspecialties": ["general"],
      "research_areas": ["med-ed", "qi-safety", "health-services"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Primarily program directors and faculty. Residents attend mainly through the George Ginsberg Fellowship, listed separately.",
      "cost_band": "$$",
      "notes": "The meeting to know if you are interested in a clinician-educator career. Going as a Ginsberg Fellow is far more valuable than attending on your own.",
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
          "label": "AADPRT 2027, Gaylord Opryland",
          "start": "2027-03-04",
          "end": "2027-03-06",
          "confidence": "unconfirmed",
          "note": "Venue confirmed as Gaylord Opryland Resort. Exact 2027 dates were not posted as of 2026-08-18; AADPRT typically meets in late February or early March."
        }
      ]
    },
    {
      "id": "aap-annual",
      "name": "AAP Annual Meeting",
      "org": "AAP",
      "org_full": "Association for Academic Psychiatry",
      "category": "conference",
      "url": "https://www.academicpsychiatry.org/cms/",
      "verified_on": "2026-08-18",
      "subspecialties": ["general"],
      "research_areas": ["med-ed", "qi-safety", "health-services"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Open to all. The Resident Psychiatric Educator Award is the dedicated resident pathway and is listed separately.",
      "cost_band": "$$",
      "notes": "The natural home for medical education scholarship. Publishes the journal Academic Psychiatry, which is a realistic first-publication target for a resident.",
      "events": [
        {
          "type": "deadline",
          "label": "Abstract deadline",
          "date": "2027-04-01",
          "confidence": "unconfirmed",
          "recurs": "annual",
          "note": "Not verified. Check academicpsychiatry.org for the current call."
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
      "subspecialties": ["general", "addiction", "neuropsychiatry"],
      "research_areas": ["psychopharmacology", "basic-neuro", "clinical-trials", "neuroimaging", "genetics", "substance-use"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Open to residents at any PGY year. Attendance is by invitation or through the travel award program rather than open registration, so the travel award is the usual route in for a trainee. That is an access limit, not an eligibility limit.",
      "cost_band": "$$$",
      "notes": "The premier US neuropsychopharmacology meeting and heavily attended by K-award and R01 investigators. Note ACNP now meets in January, not December. If you are aiming at a research career, the travel award is one of the highest-yield applications on this calendar.",
      "events": [
        {
          "type": "meeting",
          "label": "ACNP 2027, San Diego CA",
          "start": "2027-01-10",
          "end": "2027-01-13",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Manchester Grand Hyatt. Room block about $289 per night."
        }
      ]
    },
    {
      "id": "sobp-annual",
      "name": "SOBP Annual Meeting",
      "org": "SOBP",
      "org_full": "Society of Biological Psychiatry",
      "category": "conference",
      "url": "https://sobp.org/meetings/",
      "verified_on": "2026-08-18",
      "subspecialties": ["general", "neuropsychiatry"],
      "research_areas": ["basic-neuro", "neuroimaging", "genetics", "psychopharmacology", "clinical-trials", "psychosis", "mood-anxiety"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Open submission. Several travel fellowship tracks for predoctoral scholars and early career investigators, listed separately.",
      "cost_band": "$$",
      "notes": "Runs immediately before the APA Annual Meeting in some years, which can make a single trip cover both. Check the two sets of dates before booking.",
      "events": [
        {
          "type": "deadline",
          "label": "Abstract deadline for the 2027 meeting",
          "date": "2026-12-15",
          "confidence": "projected",
          "recurs": "annual",
          "note": "SOBP states abstracts are due mid-December with award decisions in early to late December. Exact 2027 date was not posted as of 2026-08-18."
        },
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
      "subspecialties": ["general", "geriatric", "child"],
      "research_areas": ["psychopharmacology", "clinical-trials", "digital-health"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Open submission. The New Investigator Award program is a dedicated early career pathway and is listed separately.",
      "cost_band": "$$",
      "notes": "Tightly focused on clinical trials and drug development. If your project is a trial, a pharmacoepidemiology analysis, or a treatment algorithm, this is a better fit than a general meeting.",
      "events": [
        {
          "type": "window",
          "label": "Abstract submissions open",
          "start": "2026-09-01",
          "end": "2027-01-15",
          "confidence": "projected",
          "recurs": "annual",
          "note": "ASCP confirms submissions open September 2026. The closing date was not posted as of 2026-08-18."
        },
        {
          "type": "meeting",
          "label": "ASCP 2027, Chicago IL",
          "start": "2027-05-25",
          "end": "2027-05-28",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Chicago Marriott Downtown Magnificent Mile."
        }
      ]
    },
    {
      "id": "sirs-congress",
      "name": "SIRS Annual Congress",
      "org": "SIRS",
      "org_full": "Schizophrenia International Research Society",
      "category": "conference",
      "url": "https://schizophreniaresearchsociety.org/meetings/general-information/",
      "verified_on": "2026-08-18",
      "subspecialties": ["general", "neuropsychiatry", "community-public"],
      "research_areas": ["psychosis", "neuroimaging", "genetics", "clinical-trials", "basic-neuro", "health-services", "global-mh"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Open submission. Early Career Awards and Poster Awards run alongside the abstract submission.",
      "cost_band": "$$$$",
      "notes": "Submissions for the 2027 Montreal congress were open as of 2026-08-18, covering symposia, poster and oral presentations, Early Career Awards, and Poster Awards. Check the deadline now rather than later.",
      "events": [
        {
          "type": "deadline",
          "label": "Abstract, symposia, and Early Career Award deadline",
          "date": "2026-10-15",
          "confidence": "unconfirmed",
          "recurs": "annual",
          "note": "Submissions confirmed open as of 2026-08-18 but SIRS had not published the closing date in a place we could verify. Check the general information and deadlines page."
        },
        {
          "type": "meeting",
          "label": "SIRS 2027, Montreal QC",
          "start": "2027-04-10",
          "end": "2027-04-14",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Palais des Congres de Montreal."
        }
      ]
    },
    {
      "id": "wcpg-congress",
      "name": "World Congress of Psychiatric Genetics (WCPG)",
      "org": "ISPG",
      "org_full": "International Society of Psychiatric Genetics",
      "category": "conference",
      "url": "https://ispg.net/abstract-submissions/",
      "verified_on": "2026-08-18",
      "subspecialties": ["general", "child", "neuropsychiatry"],
      "research_areas": ["genetics", "basic-neuro", "epidemiology", "psychosis", "mood-anxiety"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Open submission. The Early Career Investigator Program explicitly includes medical students and anyone within five years of a doctoral degree, so most residents qualify.",
      "cost_band": "$$$$",
      "notes": "Symposium deadlines fall roughly two months before the oral and poster deadline, so if you want to organize a session you have to move much earlier.",
      "events": [
        {
          "type": "deadline",
          "label": "Symposia proposal deadline",
          "date": "2027-03-19",
          "confidence": "projected",
          "recurs": "annual",
          "note": "March 19 for chairs and March 26 for participants were confirmed for the 2026 congress."
        },
        {
          "type": "deadline",
          "label": "Oral and poster abstract deadline (and ECIP award)",
          "date": "2027-05-14",
          "confidence": "projected",
          "recurs": "annual",
          "note": "May 14 confirmed for the 2026 congress. The ECIP travel award application closes with the abstract."
        },
        {
          "type": "meeting",
          "label": "WCPG 2026, Glasgow, Scotland",
          "start": "2026-09-29",
          "end": "2026-10-03",
          "confidence": "confirmed",
          "note": "Scottish Event Campus."
        }
      ]
    },
    {
      "id": "cpdd-annual",
      "name": "CPDD Annual Scientific Meeting",
      "org": "CPDD",
      "org_full": "College on Problems of Drug Dependence",
      "category": "conference",
      "url": "https://cpdd.org/meetings/current-meeting/",
      "verified_on": "2026-08-18",
      "subspecialties": ["addiction", "general"],
      "research_areas": ["substance-use", "basic-neuro", "clinical-trials", "epidemiology", "psychopharmacology"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Open submission. Seven distinct travel awards exist, but only one may be held per year.",
      "cost_band": "$$",
      "notes": "The main scientific meeting for substance use research, spanning preclinical through health services. Travel awards include the NIDA Director's Travel Award and the Stephen G. Holtzman Travel Award.",
      "events": [
        {
          "type": "deadline",
          "label": "Abstract deadline",
          "date": "2027-02-01",
          "confidence": "unconfirmed",
          "recurs": "annual",
          "note": "Not verified. CPDD publishes submission dates on the current meeting page. Contact info@cpdd.org."
        }
      ]
    },
    {
      "id": "sfn-neuroscience",
      "name": "Neuroscience (SfN Annual Meeting)",
      "org": "SfN",
      "org_full": "Society for Neuroscience",
      "category": "conference",
      "url": "https://www.sfn.org/meetings",
      "verified_on": "2026-08-18",
      "subspecialties": ["neuropsychiatry", "general"],
      "research_areas": ["basic-neuro", "neuroimaging", "genetics", "psychopharmacology"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Open submission but abstracts require an SfN member sponsor. Plan the membership step before the deadline.",
      "cost_band": "$$$",
      "notes": "Enormous and basic-science weighted. Most useful for residents in a bench or imaging lab. The late-breaking window in September is the practical route if summer data came in late.",
      "events": [
        {
          "type": "window",
          "label": "Late-breaking abstract window",
          "start": "2026-09-08",
          "end": "2026-09-15",
          "confidence": "confirmed",
          "recurs": "annual"
        },
        {
          "type": "window",
          "label": "Regular call for abstracts",
          "start": "2027-05-27",
          "end": "2027-06-10",
          "confidence": "projected",
          "recurs": "annual",
          "note": "May 27 to June 10 with an extension to June 11 was the confirmed 2026 window."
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
        }
      ]
    },
    {
      "id": "nih-lrp",
      "name": "NIH Loan Repayment Program (LRP)",
      "org": "NIH",
      "org_full": "National Institutes of Health",
      "category": "funding",
      "url": "https://www.lrp.nih.gov/apply",
      "verified_on": "2026-08-18",
      "subspecialties": ["general", "child", "addiction", "consult-liaison", "forensic", "geriatric", "emergency", "neuropsychiatry", "community-public"],
      "research_areas": ["clinical-trials", "health-services", "basic-neuro", "neuroimaging", "genetics", "epidemiology", "substance-use", "global-mh", "digital-health", "psychopharmacology", "suicide", "trauma"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Requires a qualifying research commitment of at least 20 hours per week over two years and educational debt above a threshold relative to income. Residents in a research track are frequently eligible. Not tied to holding an NIH grant.",
      "cost_band": "n/a",
      "notes": "Repays up to $50,000 per year of qualifying educational debt. For most residents this is the single highest-dollar application on this calendar, and the application is far shorter than a grant. Talk to your research mentor and your GME office early because the institutional pieces take time.",
      "events": [
        {
          "type": "window",
          "label": "FY2027 application window",
          "start": "2026-09-01",
          "end": "2026-11-19",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "The FY2026 cycle was extended to Dec 4, 2025 because of the government shutdown, so do not assume a late extension will happen again."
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
      "subspecialties": ["general", "child", "addiction", "geriatric", "neuropsychiatry"],
      "research_areas": ["basic-neuro", "neuroimaging", "genetics", "clinical-trials", "psychopharmacology", "psychosis", "mood-anxiety", "suicide"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Doctoral degree holders in research training or a faculty position. Residents apply with a mentor. Formerly the NARSAD Young Investigator Award.",
      "cost_band": "n/a",
      "notes": "Up to $70,000 over two years. Widely used as pilot funding that later supports a K application, so the timing matters as much as the money.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-03-05",
          "confidence": "confirmed",
          "recurs": "annual"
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
      "subspecialties": ["general", "child", "addiction", "consult-liaison", "geriatric", "neuropsychiatry"],
      "research_areas": ["clinical-trials", "health-services", "basic-neuro", "neuroimaging", "genetics", "epidemiology", "substance-use", "psychopharmacology"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "For the transition to independent research after residency or fellowship. K08 is laboratory or translational, K23 is patient-oriented. No PGY floor, but a competitive application needs pilot data and a mentorship team, so the preparation starts years before the submission date.",
      "cost_band": "n/a",
      "notes": "Listed here for the lead time, not because a resident submits one next month. A competitive K needs pilot data, a mentorship team, and usually a full year of preparation. If you are a PGY-3 planning a research career, the October or February date after your graduation is the realistic first target, and the work starts now.",
      "events": [
        {
          "type": "deadline",
          "label": "New application due date",
          "date": "2026-10-12",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Standard new-application dates are Feb 12, Jun 12, and Oct 12 each year."
        },
        {
          "type": "deadline",
          "label": "New application due date",
          "date": "2027-02-12",
          "confidence": "confirmed"
        },
        {
          "type": "deadline",
          "label": "New application due date",
          "date": "2027-06-12",
          "confidence": "confirmed"
        },
        {
          "type": "deadline",
          "label": "Resubmission and revision due date",
          "date": "2026-11-12",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Standard resubmission dates are Mar 12, Jul 12, and Nov 12 each year."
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
      "subspecialties": ["general", "child", "addiction", "forensic", "community-public"],
      "research_areas": ["health-services", "med-ed", "global-mh", "clinical-trials", "epidemiology"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Psychiatry residents. Individual tracks have their own eligibility, and several are two-year commitments beginning the following July.",
      "cost_band": "n/a",
      "notes": "One application window covers many distinct fellowships: Diversity Leadership, SAMHSA Minority (Vanguard), Public Psychiatry, Edwin Valdiserri Correctional Public Psychiatry, Jeanne Spurlock Congressional, Psychiatric Research, and APA/APAF Leadership. The Diversity Leadership Fellowship alone awards up to 20 places and sponsors attendance at four APA meetings. Email fellowships@psych.org.",
      "events": [
        {
          "type": "window",
          "label": "2026-2027 application window",
          "start": "2026-11-01",
          "end": "2027-03-15",
          "confidence": "confirmed",
          "recurs": "annual",
          "note": "Terms for the 2027 cohort run July 1, 2027 through June 30, 2029."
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
      "subspecialties": ["general"],
      "research_areas": ["clinical-trials", "health-services", "neuroimaging", "genetics", "basic-neuro", "epidemiology", "psychopharmacology"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Residents, fellows, and junior faculty at a beginner or intermediate research career stage. Separate applications for US/Canada and international applicants.",
      "cost_band": "n/a",
      "notes": "Mentored career development built around the APA Annual Meeting, with booster sessions at ACNP (January) and SOBP (spring). One of the few structured research-mentorship programs that will take a PGY-2. Contact colloquium@psych.org.",
      "events": [
        {
          "type": "window",
          "label": "Application window",
          "start": "2026-09-01",
          "end": "2027-01-15",
          "confidence": "projected",
          "recurs": "annual",
          "note": "APA states the application opens in September with a January deadline. The exact 2027 date was not posted as of 2026-08-18."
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
      "subspecialties": ["general"],
      "research_areas": ["clinical-trials", "basic-neuro", "neuroimaging", "genetics", "health-services", "epidemiology"],
      "pgy": [2],
      "eligibility": "PGY-2 residents only, and your training director may nominate only ONE resident per program. Running since 1988.",
      "cost_band": "n/a",
      "notes": "Because it is one nominee per program, the real deadline is internal and months earlier than the NIMH date. If you want this, talk to your training director in the autumn, not in March. Requires a training director letter, your CV, and a one-page research statement.",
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
      "subspecialties": ["general", "child"],
      "research_areas": ["med-ed", "clinical-trials", "health-services"],
      "pgy": [2, 3],
      "eligibility": "PGY-2 and PGY-3 general psychiatry residents and first-year child fellows in the US and Canada. Nominated through your program. If you receive a Laughlin you may not later apply for the PRITE Fellowship, and vice versa.",
      "cost_band": "n/a",
      "notes": "Twelve fellows selected nationally and the College pays for attendance at its annual meeting. One of the most recognizable lines a resident can put on a CV, and it is a nomination, so the internal deadline comes first.",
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
      "subspecialties": ["child", "community-public", "general"],
      "research_areas": ["health-services", "qi-safety", "global-mh"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Residents, fellows, and early career psychiatrists.",
      "cost_band": "n/a",
      "notes": "Deadline is imminent as of the last data refresh. Confirm on the AACAP awards page before assuming it is still open.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2026-08-31",
          "confidence": "confirmed",
          "recurs": "annual"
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
      "subspecialties": ["child", "general"],
      "research_areas": ["med-ed", "clinical-trials", "health-services"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "General psychiatry residents. A parallel program exists for child and adolescent residents and for pediatric residents.",
      "cost_band": "n/a",
      "notes": "This is the standard route for a general psychiatry resident to get funded attendance at the AACAP Annual Meeting. If you are even mildly considering child psychiatry, this is the cheapest way to find out.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-06-02",
          "confidence": "projected",
          "recurs": "annual",
          "note": "June 2 confirmed for the 2026 cycle."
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
      "subspecialties": ["child"],
      "research_areas": ["med-ed", "clinical-trials", "health-services"],
      "pgy": [4],
      "eligibility": "Child and adolescent psychiatry residents (fellows).",
      "cost_band": "n/a",
      "notes": "The child-fellow counterpart of the general psychiatry outreach award.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-06-02",
          "confidence": "projected",
          "recurs": "annual",
          "note": "June 2 confirmed for the 2026 cycle."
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
      "subspecialties": ["child"],
      "research_areas": ["clinical-trials", "epidemiology", "neuroimaging", "genetics", "health-services"],
      "pgy": [4],
      "eligibility": "Child and adolescent psychiatry residents. Supported by the Klingenstein Third Generation Foundation.",
      "cost_band": "n/a",
      "notes": "Tied to a new research poster at the annual meeting, so the abstract has to exist first. Sequence the poster submission ahead of this.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-06-04",
          "confidence": "projected",
          "recurs": "annual",
          "note": "June 4, 2026 confirmed for the prior cycle."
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
      "subspecialties": ["child", "forensic"],
      "research_areas": ["trauma", "health-services", "epidemiology"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Residents and early career psychiatrists with an interest in child maltreatment.",
      "cost_band": "n/a",
      "notes": "Mentorship award, so a named mentor and a defined interest area matter more than a finished project.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-04-20",
          "confidence": "projected",
          "recurs": "annual",
          "note": "April 20, 2026 confirmed for the prior cycle."
        }
      ]
    },
    {
      "id": "acnp-travel-award",
      "name": "ACNP Travel Award",
      "org": "ACNP",
      "org_full": "American College of Neuropsychopharmacology",
      "category": "award",
      "url": "https://acnp.org/annual-meeting/travel-awards/",
      "verified_on": "2026-08-18",
      "subspecialties": ["general", "addiction", "neuropsychiatry"],
      "research_areas": ["psychopharmacology", "basic-neuro", "clinical-trials", "neuroimaging", "genetics", "substance-use"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Junior-level applicants are defined as anyone below Assistant Professor with a terminal doctoral degree, which explicitly includes medical residents and fellows at any PGY year, within five years of finishing terminal training. Requires a mentor component.",
      "cost_band": "n/a",
      "notes": "ACNP is largely a closed meeting, so for a resident the travel award is not just funding, it is the admission ticket. High value if you are aiming at a neuroscience or psychopharmacology research career.",
      "events": [
        {
          "type": "deadline",
          "label": "Travel award application deadline",
          "date": "2027-05-14",
          "confidence": "projected",
          "recurs": "annual",
          "note": "May 14, 2026 confirmed for the January 2027 meeting cycle. Note the roughly eight-month lead time before the meeting."
        }
      ]
    },
    {
      "id": "sobp-travel-predoc",
      "name": "SOBP Travel Fellowship Award, Predoctoral Scholars",
      "org": "SOBP",
      "org_full": "Society of Biological Psychiatry",
      "category": "award",
      "url": "https://sobp.org/travel-fellowship-award-predoctoral-scholars/",
      "verified_on": "2026-08-18",
      "subspecialties": ["general", "neuropsychiatry"],
      "research_areas": ["basic-neuro", "neuroimaging", "genetics", "clinical-trials", "psychosis", "mood-anxiety"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Predoctoral scholars. Awardees are then invited to submit a late-breaking poster abstract and receive a waiver of the abstract fee and the member sponsor requirement.",
      "cost_band": "n/a",
      "notes": "The fee and sponsor waiver matters more than it sounds: it removes the two practical barriers that stop a resident with no SOBP connections from submitting at all.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2026-12-15",
          "confidence": "projected",
          "recurs": "annual",
          "note": "SOBP notifies predoctoral awardees by end of December, implying a deadline around mid-December. Exact date not posted as of 2026-08-18."
        }
      ]
    },
    {
      "id": "sobp-travel-eci",
      "name": "SOBP Travel Fellowship Award, Early Career Investigator",
      "org": "SOBP",
      "org_full": "Society of Biological Psychiatry",
      "category": "award",
      "url": "https://sobp.org/travel-fellowship-awards/",
      "verified_on": "2026-08-18",
      "subspecialties": ["general", "neuropsychiatry"],
      "research_areas": ["basic-neuro", "neuroimaging", "genetics", "clinical-trials", "psychosis", "mood-anxiety"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Early career investigators. Separate North American and International tracks.",
      "cost_band": "n/a",
      "notes": "Award decisions land in early December, so this runs on a tighter and earlier cycle than most spring meetings.",
      "events": [
        {
          "type": "deadline",
          "label": "Application and abstract deadline",
          "date": "2026-12-15",
          "confidence": "projected",
          "recurs": "annual",
          "note": "SOBP states abstracts must be submitted by mid-December for the International ECI award, with decisions by early December for other tracks."
        }
      ]
    },
    {
      "id": "istss-student-travel",
      "name": "ISTSS Student Travel Award",
      "org": "ISTSS",
      "org_full": "International Society for Traumatic Stress Studies",
      "category": "award",
      "url": "https://istss.org/awards/student-and-mentor-awards/student-travel-award/",
      "verified_on": "2026-08-18",
      "subspecialties": ["general", "child", "psychotherapy"],
      "research_areas": ["trauma", "clinical-trials", "epidemiology", "global-mh"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Student and trainee members. Nomination based.",
      "cost_band": "n/a",
      "notes": "Nominations close in March for a September meeting, which is one of the longer lead times on this calendar.",
      "events": [
        {
          "type": "deadline",
          "label": "Nomination deadline",
          "date": "2027-03-17",
          "time": "23:59 ET",
          "confidence": "projected",
          "recurs": "annual",
          "note": "March 17, 11:59 pm ET confirmed for the 2026 cycle."
        }
      ]
    },
    {
      "id": "istss-student-paper",
      "name": "ISTSS Student Paper Awards",
      "org": "ISTSS",
      "org_full": "International Society for Traumatic Stress Studies",
      "category": "award",
      "url": "https://istss.org/awards/student-and-mentor-awards/",
      "verified_on": "2026-08-18",
      "subspecialties": ["general", "child", "psychotherapy"],
      "research_areas": ["trauma", "clinical-trials", "epidemiology"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Students and trainees submitting a paper for the student award categories.",
      "cost_band": "n/a",
      "notes": "Distinct from the travel award and requires an actual written paper rather than an abstract.",
      "events": [
        {
          "type": "deadline",
          "label": "Student paper submission deadline",
          "date": "2027-06-01",
          "confidence": "projected",
          "recurs": "annual",
          "note": "June 1 confirmed for the 2026 cycle."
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
      "subspecialties": ["general", "child", "neuropsychiatry"],
      "research_areas": ["genetics", "basic-neuro", "epidemiology", "psychosis", "mood-anxiety"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Undergraduate, graduate, or medical students, postdocs, or anyone less than five years past a doctoral degree in a field relevant to psychiatric genetics. Not eligible if you received a funded travel award at any of the last four congresses.",
      "cost_band": "n/a",
      "notes": "Travel stipend plus an assigned senior mentor for the congress. The application must be submitted together with a scientific abstract, so both pieces are due at once.",
      "events": [
        {
          "type": "deadline",
          "label": "ECIP application and abstract deadline",
          "date": "2027-05-14",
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
      "subspecialties": ["general", "child", "geriatric"],
      "research_areas": ["psychopharmacology", "clinical-trials", "digital-health"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Emerging researchers, competitively selected. Awardees get a structured program at the annual meeting.",
      "cost_band": "n/a",
      "notes": "Distinct from the general ASCP award nominations, which run November 1 to January 27.",
      "events": [
        {
          "type": "window",
          "label": "New Investigator Award submissions",
          "start": "2026-09-01",
          "end": "2027-01-15",
          "confidence": "projected",
          "recurs": "annual",
          "note": "ASCP confirms submissions open September 2026. Closing date not posted as of 2026-08-18."
        },
        {
          "type": "window",
          "label": "ASCP award nominations (all awards)",
          "start": "2026-11-01",
          "end": "2027-01-27",
          "confidence": "confirmed",
          "recurs": "annual"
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
      "subspecialties": ["addiction", "general"],
      "research_areas": ["substance-use", "health-services", "qi-safety"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Primary author of a poster who is currently enrolled in a medical residency program. You must indicate resident status on the abstract form.",
      "cost_band": "n/a",
      "notes": "No separate application. It is a checkbox on the abstract, which means the only way to lose it is to forget to tick it. Deadline is the abstract deadline.",
      "events": [
        {
          "type": "deadline",
          "label": "Tied to the ASAM abstract deadline",
          "date": "2026-10-24",
          "confidence": "projected",
          "recurs": "annual",
          "note": "Follows the first ASAM submission window, confirmed as Sept 4 to Oct 24 in the prior cycle."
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
      "subspecialties": ["geriatric", "general"],
      "research_areas": ["clinical-trials", "health-services", "neuroimaging", "epidemiology", "med-ed"],
      "pgy": [1, 2, 3],
      "eligibility": "Medical students and residents in PGY 1 through 3 who are considering a geriatric psychiatry fellowship. Note the explicit PGY-3 ceiling.",
      "cost_band": "n/a",
      "notes": "Mentorship, career development, committee participation, and meeting attendance. Applications for the 2027 meeting opened in August 2026, so this is live now.",
      "events": [
        {
          "type": "window",
          "label": "Application window for the 2027 meeting",
          "start": "2026-08-01",
          "end": "2026-10-15",
          "confidence": "unconfirmed",
          "recurs": "annual",
          "note": "AAGP confirms applications open in August 2026 but did not post a closing date. Check the meeting hub now."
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
      "subspecialties": ["forensic", "general"],
      "research_areas": ["health-services", "med-ed", "epidemiology"],
      "pgy": [3, 4],
      "eligibility": "Residents who are PGY-3 in a general program, or PGY-4 in a child or geriatric subspecialty program, and who will begin their final year of training the following July. Up to six awarded.",
      "cost_band": "n/a",
      "notes": "Fellows also attend the Forensic Psychiatry Review Course immediately before the annual meeting. The eligibility window is narrow and year-specific, so a PGY-2 interested in forensics should diary this for next spring.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-05-01",
          "confidence": "projected",
          "recurs": "annual",
          "note": "May 1, 2026 was the confirmed extended deadline for the 2026 cycle. Applications go to office@aapl.org."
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
      "subspecialties": ["general"],
      "research_areas": ["med-ed", "qi-safety"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Outstanding residents interested in education and teaching who are pursuing clinician-educator or academic administrator careers. Nominated through your program.",
      "cost_band": "n/a",
      "notes": "The clearest early signal you can send that you are serious about a clinician-educator track. Because it is a nomination, the internal program deadline precedes the national one.",
      "events": [
        {
          "type": "deadline",
          "label": "Submission deadline",
          "date": "2026-09-17",
          "confidence": "confirmed",
          "recurs": "annual"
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
      "subspecialties": ["general"],
      "research_areas": ["med-ed", "qi-safety"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Residents and fellows interested in medical education careers.",
      "cost_band": "n/a",
      "notes": "Two-year award: free registration for two annual meetings, hotel and meals reimbursed in year one, AAP faculty mentoring, a poster slot, free AAP membership, and an online subscription to Academic Psychiatry. Unusually generous package for a resident award.",
      "events": [
        {
          "type": "deadline",
          "label": "Application deadline",
          "date": "2027-04-01",
          "confidence": "unconfirmed",
          "recurs": "annual",
          "note": "Not verified. Check the AAP award page for the current cycle."
        }
      ]
    },
    {
      "id": "cpdd-travel-awards",
      "name": "CPDD Travel Awards (seven programs)",
      "org": "CPDD",
      "org_full": "College on Problems of Drug Dependence",
      "category": "award",
      "url": "https://cpdd.org/awards/travel-award-descriptions/",
      "verified_on": "2026-08-18",
      "subspecialties": ["addiction", "general"],
      "research_areas": ["substance-use", "basic-neuro", "clinical-trials", "epidemiology"],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Varies by award. Includes the NIDA Director's Travel Award, the Stephen G. Holtzman Travel Award for preclinical investigators, and the International Committee Travel Awards. Only one award per person per year.",
      "cost_band": "n/a",
      "notes": "Seven separate programs with separate criteria, so read the descriptions page rather than assuming one application covers them.",
      "events": [
        {
          "type": "deadline",
          "label": "Travel award deadlines (varies by program)",
          "date": "2027-02-15",
          "confidence": "unconfirmed",
          "recurs": "annual",
          "note": "CPDD does not publish a single consolidated deadline. Check the travel award descriptions page and contact info@cpdd.org."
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
      "subspecialties": ["child", "addiction", "consult-liaison", "forensic", "geriatric"],
      "research_areas": [],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Residents applying to subspecialty fellowship. Which match you are in depends on the subspecialty, and this trips people up: addiction psychiatry sits in the Medicine and Pediatric Specialties Match, not the Psychiatry Fellowship Match.",
      "cost_band": "n/a",
      "notes": "Applications open July 1 and are released to programs July 15, which means letters of recommendation and a personal statement need to exist in June. For a PGY-2 applying to child psychiatry, that is the practical start of the season.",
      "events": [
        {
          "type": "deadline",
          "label": "ERAS fellowship applications open to applicants",
          "date": "2027-07-01",
          "confidence": "projected",
          "recurs": "annual",
          "note": "July 1, 2026 confirmed for the 2027-2028 cycle. Addiction psychiatry opened July 2, 2026."
        },
        {
          "type": "deadline",
          "label": "Applications released to programs",
          "date": "2027-07-15",
          "confidence": "projected",
          "recurs": "annual",
          "note": "July 15, 2026 confirmed for the 2027-2028 cycle."
        }
      ]
    },
    {
      "id": "forensic-match-day",
      "name": "Forensic Psychiatry Fellowship Match Day",
      "org": "NRMP",
      "org_full": "National Resident Matching Program",
      "category": "milestone",
      "url": "https://www.nrmp.org/fellowship-applicants/participating-fellowships/psychiatry-fellowship-match/",
      "verified_on": "2026-08-18",
      "subspecialties": ["forensic"],
      "research_areas": [],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Residents applying to forensic psychiatry fellowship.",
      "cost_band": "n/a",
      "notes": "Forensic runs on its own calendar and matches earlier than several other psychiatry subspecialties.",
      "events": [
        {
          "type": "deadline",
          "label": "Match Day",
          "date": "2026-10-21",
          "confidence": "confirmed",
          "recurs": "annual"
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
      "subspecialties": ["child", "consult-liaison", "geriatric"],
      "research_areas": [],
      "pgy": [1, 2, 3, 4],
      "eligibility": "Covers child and adolescent, consultation-liaison, and geriatric psychiatry. Addiction psychiatry is in a different match.",
      "cost_band": "n/a",
      "notes": "Check the NRMP fellowship calendar for the exact registration, rank order list, and match dates in your cycle. They shift year to year.",
      "events": [
        {
          "type": "deadline",
          "label": "Rank order list and Match Day (check NRMP calendar)",
          "date": "2026-11-18",
          "confidence": "unconfirmed",
          "recurs": "annual",
          "note": "Not verified. NRMP publishes exact dates on its fellowship match calendars page."
        }
      ]
    }
  ]
};

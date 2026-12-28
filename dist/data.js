// Generated from ideas.json by scripts/build-data.mjs.
window.IDEAS = [
  {
    "id": "sentrik",
    "name": "Sentrik",
    "title": "An overnight exception desk for robot fleets",
    "category": "Robotics",
    "model": "B2B",
    "type": "Managed service",
    "summary": "Keep commercial robots moving when autonomy stalls, without making the engineering team carry the pager.",
    "buyer": "Small indoor robot vendors with 20–200 deployed robots and an overnight support burden.",
    "problem": "A short autonomy failure can produce a long operational interruption when nobody is available to recover the robot. The buyer needs dependable exception handling, but may not have enough deployments to justify an internal round-the-clock team.",
    "solution": "Operate a remote exception desk using approved vendor control tools. Diagnose incidents, perform permitted resets or rerouting, verify recovery, and escalate physical or hardware failures to onsite staff. Start with one platform rather than promising universal integration.",
    "revenue": "Test a paid integration fee plus a monthly coverage retainer with included interventions and usage limits. The supplied $99 and $1,000 fleet plans are hypotheses; price only after measuring total operator time and peak incident load.",
    "gap": "Staffed alternatives already exist: InOrbit Total Support (24/7 roboteers with its fleet platform), Cognicept (remote operator center), OBI (staffed monitoring and teleoperation), and in-house night-shift teams at robot vendors (Dexory, Nomagic, Cobalt, Vecna). A dashboard alone is insufficient differentiation, and a pure service without the control software competes with vendors who own both.",
    "risks": [
      "A robot stuck on a physical threshold may need an onsite person. Remote recovery rate is the central assumption.",
      "Correlated incidents can overwhelm a pooled operator even when average utilization is low.",
      "Vendor permissions, local safety controls, command auditing, and escalation procedures must be agreed before intervention.",
      "Cross-customer data rights and transferable failure patterns are unproven.",
      "Incumbents bundle 24/7 remote support with their fleet software (InOrbit), and robot vendors hire night-shift operators directly."
    ],
    "pilot": [
      "Recruit three paying customers using the same indoor robot platform.",
      "Observe the existing overnight incident queue and classify remote versus physical recoveries.",
      "Run a bounded off-hours service with approved runbooks and onsite escalation.",
      "Measure remote resolution rate, operator minutes per incident, response time during bursts, downtime avoided, and renewal intent."
    ],
    "evidence": "Sources included",
    "status": "Vendors pay for overnight robot support, but mostly in-house or through fleet-software vendors",
    "timing": "Vendors with growing deployments may need coverage before they can justify a dedicated operations team. Validate that staffing gap in customer interviews rather than relying on a broad robot-market forecast.",
    "sources": [
      [
        "OBI: staffed robot monitoring and teleoperation",
        "https://obi.services/remote-robot-operators-monitoring-services/"
      ],
      [
        "InOrbit: remote operations capabilities",
        "https://www.inorbit.ai/operations"
      ],
      [
        "OTTO: remote customer support",
        "https://ottomotors.com/blog/enabling-customers-and-partners-remotely/"
      ],
      [
        "Formant: operations platform",
        "https://www.formant.ai/operations"
      ],
      [
        "Vecna Robotics: 24/7/365 monitoring and support",
        "https://www.vecnarobotics.com/?p=1604"
      ],
      [
        "Robotics 24/7: InOrbit adds Total Support for comprehensive remote robot operations",
        "https://www.robotics247.com/article/inorbit_adds_total_support_comprehensive_remote_robot_operations/"
      ],
      [
        "CACM: Humans are needed in the robotic loop",
        "https://cacm.acm.org/news/humans-are-needed-in-the-robotic-loop"
      ],
      [
        "Avidbots: Feature highlight - Remote Assistance",
        "https://avidbots.com/resources/feature-highlight-remote-assistance/"
      ],
      [
        "Dexory careers: Remote Support Engineer, night shift",
        "https://job-boards.eu.greenhouse.io/dexory/jobs/4961066101"
      ],
      [
        "Nomagic careers: Remote Robot Operator, night shift",
        "https://jobs.khoslaventures.com/companies/nomagic/jobs/65727901-remote-robot-operator-night-shift"
      ],
      [
        "Wellfound: Cobalt Robotics, Robot Operations Specialist (Overnight)",
        "https://wellfound.com/jobs/3037598-robot-operations-specialist-overnight"
      ]
    ],
    "sourceNote": "Refreshed 2026-12-07. All page fetches failed in this refresh (WebFetch could not resolve hosts outside the session allowlist), so new entries rely on search-result summaries and the four original entries were not re-checked. Job posts show vendors staffing overnight support in-house; none shows a vendor buying it from a third party. Sources do not establish Sentrik’s demand, recovery rate, or unit economics.",
    "addedAt": "2026-10-07",
    "reviewedAt": "2026-12-07",
    "evidenceLog": [
      {
        "observation": "OBI markets staffed remote monitoring and teleoperation for robot fleets.",
        "label": "OBI: staffed robot monitoring and teleoperation",
        "url": "https://obi.services/remote-robot-operators-monitoring-services/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-07",
        "supports": "Staffed remote robot operations already exist as a service.",
        "level": "context",
        "limitations": "Seller marketing. Shows the capability exists, not how many vendors buy it or at what price. Observed 2026-10-07; this 2026-12-07 refresh could not re-fetch the page (host not on the session allowlist)."
      },
      {
        "observation": "InOrbit markets remote operations capabilities for managing robot fleets.",
        "label": "InOrbit: remote operations capabilities",
        "url": "https://www.inorbit.ai/operations",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-07",
        "supports": "Fleet operations software already covers monitoring and remote control.",
        "level": "context",
        "limitations": "Seller marketing. Shows the capability exists, not how many vendors buy it or at what price. Observed 2026-10-07; this 2026-12-07 refresh could not re-fetch the page (host not on the session allowlist)."
      },
      {
        "observation": "OTTO describes supporting customers and partners remotely.",
        "label": "OTTO: remote customer support",
        "url": "https://ottomotors.com/blog/enabling-customers-and-partners-remotely/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-07",
        "supports": "Robot vendors already provide some remote support themselves.",
        "level": "context",
        "limitations": "Seller marketing. Shows the capability exists, not how many vendors buy it or at what price. Observed 2026-10-07; this 2026-12-07 refresh could not re-fetch the page (host not on the session allowlist)."
      },
      {
        "observation": "Formant markets an operations platform for robot fleets.",
        "label": "Formant: operations platform",
        "url": "https://www.formant.ai/operations",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-07",
        "supports": "Operations platforms compete for the same workflow.",
        "level": "context",
        "limitations": "Seller marketing. Shows the capability exists, not how many vendors buy it or at what price. Observed 2026-10-07; this 2026-12-07 refresh could not re-fetch the page (host not on the session allowlist)."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "Vecna runs a 24/7/365 command center that monitors its fleets and intervenes remotely, claiming 99.9% uptime and a local-assist rate under 1%.",
        "label": "Vecna Robotics: 24/7/365 monitoring and support",
        "url": "https://www.vecnarobotics.com/?p=1604",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Larger robot vendors build round-the-clock remote recovery in-house.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Vendor claims; not independently verified."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "InOrbit’s Total Support bundle adds 24/7 remote robot support by its roboteer team, incident response and root-cause analysis for robot developers and companies with growing multi-site or multi-vendor fleets; offered with its Enterprise Edition; pricing on request.",
        "label": "Robotics 24/7: InOrbit adds Total Support for comprehensive remote robot operations",
        "url": "https://www.robotics247.com/article/inorbit_adds_total_support_comprehensive_remote_robot_operations/",
        "sourceType": "news",
        "publishedAt": "2023-03-01",
        "supports": "A staffed overnight exception service for robot fleets is already sold (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Syndicated press release; customer counts and price not seen."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "Cognicept runs a teleoperation center in Singapore where a team of 14 remote operators is alerted when a robot hits a problem and views its cameras to help.",
        "label": "CACM: Humans are needed in the robotic loop",
        "url": "https://cacm.acm.org/news/humans-are-needed-in-the-robotic-loop",
        "sourceType": "news",
        "publishedAt": null,
        "supports": "Outsourced remote robot operators exist as a business.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Date not seen; team size may be outdated."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "Avidbots describes its remote assistance team stepping in when a cleaning robot enters an aisle blocked by pallets, to minimize downtime.",
        "label": "Avidbots: Feature highlight - Remote Assistance",
        "url": "https://avidbots.com/resources/feature-highlight-remote-assistance/",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Robot vendors bundle remote recovery into their own support.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Vendor marketing; staffing hours not seen."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "Dexory advertised a remote night-shift role on its Client Operations team to monitor autonomous robots, diagnose issues and support them in real time on a 4-on, 4-off rota.",
        "label": "Dexory careers: Remote Support Engineer, night shift",
        "url": "https://job-boards.eu.greenhouse.io/dexory/jobs/4961066101",
        "sourceType": "job",
        "publishedAt": null,
        "supports": "A robot vendor budgets for overnight remote robot support staff.",
        "level": "existing-spend",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. A job post shows intent to spend, not a hire; the spend is on in-house staff, which competes with outsourcing."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "Nomagic posted a remote night-shift role in Poland overseeing pick-and-place robots; the posting is no longer accepting applications.",
        "label": "Nomagic careers: Remote Robot Operator, night shift",
        "url": "https://jobs.khoslaventures.com/companies/nomagic/jobs/65727901-remote-robot-operator-night-shift",
        "sourceType": "job",
        "publishedAt": "2026-01",
        "supports": "Another robot company staffs overnight remote operations itself.",
        "level": "existing-spend",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Closed posting; intent to spend, not a confirmed hire; manipulation robots rather than indoor mobile robots."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "Cobalt Robotics listed an overnight robot operations specialist role, about five months old at the time of the search.",
        "label": "Wellfound: Cobalt Robotics, Robot Operations Specialist (Overnight)",
        "url": "https://wellfound.com/jobs/3037598-robot-operations-specialist-overnight",
        "sourceType": "job",
        "publishedAt": null,
        "supports": "Overnight robot operations is a recurring staffing need.",
        "level": "existing-spend",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Few details in the snippet; remote versus on-site unknown."
      }
    ],
    "level": "existing-spend",
    "verdict": "Pass",
    "verdictRationale": "The December 2026 refresh found the need is real: robot companies (Dexory, Nomagic, Cobalt) post night-shift remote operator and support roles, and Vecna runs its own 24/7 command center. That is budget for overnight coverage, but it is spent in-house. Where it is outsourced, InOrbit sells 24/7 roboteer support with its fleet platform and Cognicept runs a remote operator center, so the proposed wedge is already offered by companies that also own the control software. A staffed round-the-clock service also needs vendor permissions and on-call labor that do not suit a solo software builder. Confidence is limited: every page fetch failed and no small vendor was asked. This would move to Interview if several vendors with 20-200 robots said they rejected in-house staffing and InOrbit-style bundles on cost or platform lock-in.",
    "nextStep": "Shelve the idea. If revisiting, ask three small indoor-robot vendors who covered their last overnight incident and whether they priced InOrbit Total Support or a night-shift hire.",
    "assumptions": [
      "Most overnight stalls can be recovered remotely.",
      "Small vendors lack, and would pay for, overnight coverage.",
      "The supplied $99 and $1,000 fleet plans are placeholders.",
      "That small vendors would outsource rather than hire night-shift operators is contradicted by the job posts found and remains unproven."
    ],
    "fit": "Unconfirmed: assumes access to robot vendors and comfort operating a staffed, on-call service."
  },
  {
    "id": "permit-desk",
    "name": "Permit Desk",
    "title": "A permit and inspection tracker for small contractors working across neighboring jurisdictions",
    "category": "Construction",
    "model": "B2B",
    "type": "Workflow software",
    "summary": "One shared list of each job's permits, plan-review corrections, inspections and expiry dates for small contractors who pull permits in several nearby cities.",
    "buyer": "Owner-operators of small residential remodeling or specialty-trade firms (roughly 5-20 active jobs) pulling permits in several adjacent jurisdictions. The owner pays, and an office manager or project manager would use it day to day. This segment is a hypothesis. No buyer in it was observed asking for this tool.",
    "problem": "Permitting rules, portals, inspection scheduling and fees vary by jurisdiction. In Minnesota, for example, about 66 cities run their own electrical inspections with their own forms and fees. Review times in neighboring cities can range from weeks to months. Applicants report inconsistent review comments, repeated resubmittals and slow responses, and one Denver respondent put the cost of delay above $24,000. The available evidence shows that permitting is slow and painful. It does not show that contractors struggle to keep track of status, which is the problem this product would solve.",
    "solution": "Start manual. Run a shared tracker in a spreadsheet or Airtable for 3-5 contractors, with one row per permit, a separate row per required inspection, an owner and next action for each correction, and expiry dates. Send a weekly status email. Build software only if contractors pay for the concierge version and keep using it.",
    "revenue": "Hypothesis, untested: $49-99/month per company for software, or $150-300/month for a concierge version where someone else updates the tracker. Price anchors come from offers, not purchases: Plotwise lists $49/month for 3 permits up to $399/month for 30 (Capterra, rechecked December 2026), a $9.99 Excel tracker plus a free tool from NextPermit, Procore at about $10,000/year (per Projul citing Capterra), PermitFlow on custom quotes, and residential expediting at about $500-2,500 per project (expediter guide). ClearedNo’s $79/month offer could not be found again in December. No source shows how many small contractors pay for any of these.",
    "gap": "Every tier already has alternatives. Expediters and PermitFlow ($54M Series B, Dec 2025, targeting home-services contractors among others) handle the work itself. Plotwise, ClearedNo and NextPermit offer cheap tracking. Spreadsheet templates, Airtable/Softr and Zapier recipes are free or nearly free. Construction PM suites such as Projul argue small contractors should track permits inside the suite. The only gap left is a narrow one: a lightweight tracker that handles correction and resubmittal loops plus per-jurisdiction inspection rules for contractors too small for PermitFlow and not on a PM suite. No customer evidence collected here shows that this segment is unserved or would pay.",
    "timing": "Timing evidence is weak. PermitFlow's funding shows investor interest in permitting software, but that interest favors well-funded competitors as much as a new entrant. Audits and news reports show permitting backlogs persisting, though the evidence for a recent change is thin.",
    "fit": "Unconfirmed assumptions. The builder can ship a simple CRUD tracker quickly. The builder has no confirmed construction or permitting experience and no confirmed access to contractors. Selling to small contractors usually takes in-person or phone outreach, local trade associations or supplier counters, and that channel is not confirmed. Maintaining jurisdiction-specific templates is ongoing operational work, not just software.",
    "risks": [
      "Crowded market at every price point: PermitFlow is funded ($54M Series B, about $500M valuation) and lists home-services contractors as a target, cheap trackers already exist at $49-79/month, and free templates are everywhere.",
      "PM-suite vendors (e.g. Projul) tell small contractors with 5-20 projects to skip dedicated permit software, and many will track permits in a tool or spreadsheet they already have.",
      "Most of the observed pain is municipal slowness and inconsistent review, which a tracker cannot fix. The tracking part may be too small a problem to pay for.",
      "No customer or forum voice was found that specifically complains about losing track of permit status or wants a tracker. Reddit, ContractorTalk and several forums could not be accessed.",
      "Jurisdiction rules change (scheduling windows, expiry periods, local authority), and templates need someone to maintain them. Presenting a checklist as authoritative creates liability.",
      "The founder has no confirmed path to reach small contractors."
    ],
    "pilot": [
      "Interview 8-10 small contractors (remodelers, HVAC, electrical) who work in 2 or more jurisdictions. Ask about the last permit delay, how they found out about it, what they track today, and what it cost. Continue if at least 4 describe a missed correction, inspection or expiry that a tracker would have caught. Stop if most say the delays come from the city and their spreadsheet or PM suite is good enough.",
      "Offer a 30-day concierge tracker (you maintain the sheet and send weekly status) to those who report a tracking failure. Continue if 3 or more pay $150 or more for month two. Stop if fewer than 2 pay.",
      "Before writing code, compare 5 interviewees' workflows against Plotwise, ClearedNo and their existing PM suite's permit fields. If those cover what they need, Pass."
    ],
    "assumptions": [
      "The 5-20 active-job remodeler and specialty-trade segment is underserved. Not evidenced.",
      "Contractors would pay $49-99/month for software or $150-300/month for a concierge version. These are guesses based on competitor list prices.",
      "Lost corrections and missed inspections are common and costly for small contractors, as distinct from slow city review. Not evidenced beyond anecdotes.",
      "Competitor prices from Capterra and search snippets (Plotwise $49, ClearedNo $79) are current. The pages could not be fetched to confirm.",
      "Job-posting pay ranges for permit coordinators come from search snippets only. The postings could not be fetched."
    ],
    "level": "repeated-pain",
    "verdict": "Watch",
    "verdictRationale": "Several independent sources show that permitting is slow, inconsistent and different in every jurisdiction (Denver audit survey, BiggerPockets thread, Minnesota rules). Employers post coordinator jobs whose duties include tracking permit status, which suggests labor budgets exist at larger firms. But no evidence came from small contractors saying that tracking, as opposed to city delay, is their problem. The space has a well-funded entrant (PermitFlow), cheap trackers ($49-79/month), free templates, and PM suites telling the target segment not to buy dedicated tools. With no confirmed customer access, it should not move to Interview yet. It would move to Interview if the builder can reach a group of small contractors (a trade association, supplier or personal network) and if a few of them describe recent missed corrections, inspections or expiries that cost money. It would move to Pass if early conversations say spreadsheets or existing PM suites are good enough. December 2026 recheck: no new demand evidence was found. Plotwise now sells per-permit tiers sized for small contractors, PermitFlow still sells only on custom quotes and is described as a weak fit for small remodelers, and ClearedNo no longer appears in searches. The picture is unchanged, so the verdict stays Watch; with a second review and still no customer access, the next recheck should default to Pass unless contractor interviews have happened.",
    "nextStep": "Find out whether you can reach 8-10 small contractors this week (personal network, a local builders' association, or a supply-house counter). If you can, run the last-delay interview script. If you can't, park this idea.",
    "evidence": "Researched report",
    "status": "Permitting pain is real; tracker demand unverified; crowded",
    "evidenceLog": [
      {
        "observation": "A Denver auditor found residential permit reviews were late 76% of the time in 2022. Among 55 survey respondents, 11 were frustrated by inconsistent review comments and 14 reported resubmittals that brought new comments or repeated requests. One respondent said delays added more than $24,000 to a project. A contractor said they pass added costs on to clients.",
        "label": "CBS Colorado: Denver permitting audit",
        "url": "https://www.cbsnews.com/colorado/news/denvers-city-auditor-slow-permitting-process-costs-homeowners/",
        "sourceType": "news",
        "publishedAt": "2024-01-18",
        "observedAt": "2026-10-08",
        "supports": "Applicants repeatedly report correction and resubmittal pain and the costs of delay.",
        "level": "repeated-pain",
        "limitations": "Covers one city. The pain is mainly slow city review, not contractors losing track of status. The respondents are homeowners and contractors together, and the $24k figure is one anecdote."
      },
      {
        "observation": "On a 2026 BiggerPockets thread about construction delays, one participant said one city may issue a residential permit in three weeks while a neighboring city in the same county takes four months for the same scope. Another said permits often take 6-12 months. No one described a system for tracking permit status.",
        "label": "BiggerPockets forum: what's causing construction delays in 2026",
        "url": "https://www.biggerpockets.com/forums/44/topics/1278460-what-s-causing-the-most-construction-delays-in-2026?page=1",
        "sourceType": "community",
        "publishedAt": "2026",
        "observedAt": "2026-10-08",
        "supports": "Permit timelines vary across neighboring jurisdictions, which is the multi-jurisdiction premise.",
        "level": "attention",
        "limitations": "Small thread (112 views) with mostly investors and a lender, not small GCs. It says nothing about wanting a tracking tool."
      },
      {
        "observation": "Minnesota DLI says about 66 cities have adopted local electrical inspection authority and may have their own forms and fee schedules. DLI inspections must be scheduled by calling the inspector between 7 and 8:30 a.m. Permits become void 12 months after filing, and the installer is responsible for scheduling all inspections.",
        "label": "Minnesota DLI: electrical permit instructions",
        "url": "https://dli.mn.gov/sites/default/files/pdf/ele-permit-instr.pdf",
        "sourceType": "government",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "Rules, scheduling methods and expiry vary by jurisdiction, and the contractor carries the burden of scheduling and tracking.",
        "level": "context",
        "limitations": "Describes the rules, not how many contractors fail to follow them or what that costs. Covers one state and one trade."
      },
      {
        "observation": "PermitFlow sells permitting, inspections and closeouts, and license management, with five AI agents. It lists home services contractors, commercial contractors, home builders, developers and architects as customers. It claims coverage of 7K+ jurisdictions and shows no public pricing (demo only).",
        "label": "PermitFlow: vendor homepage",
        "url": "https://www.permitflow.com/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "A well-funded incumbent already covers permit and inspection tracking, including for trade contractors.",
        "level": "context",
        "limitations": "The outcome numbers are vendor claims. It is unclear how far down-market PermitFlow sells in practice."
      },
      {
        "observation": "PermitFlow raised a $54M Series B led by Accel on December 3, 2025, at a valuation of roughly $500M. Named clients include Amazon, Ikea and Lennar.",
        "label": "Foundamental: PermitFlow Series B announcement",
        "url": "https://www.foundamental.com/perspectives/permitflow-raises-54m-in-series-b-to-automate-construction-permitting",
        "sourceType": "news",
        "publishedAt": "2025-12-03",
        "observedAt": "2026-10-08",
        "supports": "Counterevidence: a heavily funded competitor exists, and investors are interested in permitting software.",
        "level": "context",
        "limitations": "An investor's post, not proof of revenue or of small-contractor adoption."
      },
      {
        "observation": "A PM-software vendor's roundup says PermitFlow suits firms pulling dozens of permits a month and is harder to justify at 5-10 permits a year. It cites Procore at about $10,000/year and recommends that small and mid-size contractors with 5-20 projects track permits in a PM platform instead of dedicated permit software.",
        "label": "Projul blog: best construction permit tracking software",
        "url": "https://projul.com/blog/best-construction-permit-tracking-software/",
        "sourceType": "vendor",
        "publishedAt": "2025-04-02",
        "observedAt": "2026-10-08",
        "supports": "Counterevidence: a PM-suite vendor tells the target segment not to buy dedicated permit software. Also supplies price anchors.",
        "level": "context",
        "limitations": "Written by a competitor promoting its own suite. The page appears to have been updated after its byline date."
      },
      {
        "observation": "NextPermit promotes a free permit-tracking web tool (currently unavailable for maintenance) and a $9.99 Excel permit tracker aimed at GCs, permit coordinators and small construction companies. It argues that spreadsheets break down once a firm has multiple permits and jurisdictions.",
        "label": "NextPermit: track construction permits without spreadsheets",
        "url": "https://nextpermit.org/2026/08/03/track-construction-permits-without-spreadsheets/",
        "sourceType": "vendor",
        "publishedAt": "2026-08-03",
        "observedAt": "2026-10-08",
        "supports": "Counterevidence: free and near-free trackers already target this segment, which limits pricing power.",
        "level": "context",
        "limitations": "Vendor content, with no adoption data. The tool's unavailability may indicate low traction, but that is unknown."
      },
      {
        "observation": "Search results described ClearedNo as a contractor tool that checks city portals several times a day for permit status changes, at $79/month after a free first month and only in supported cities. Capterra lists Plotwise permit tracking from $49 (flat rate).",
        "label": "ClearedNo / Plotwise: low-cost permit trackers (via search)",
        "url": "https://www.clearedno.com/blog/permit-tracking-software-for-contractors",
        "sourceType": "vendor",
        "publishedAt": "2026",
        "observedAt": "2026-10-08",
        "supports": "Price anchors of $49-79/month for small-contractor permit tracking. Counterevidence that cheap alternatives exist.",
        "level": "context",
        "limitations": "Both the ClearedNo page and Plotwise's Capterra page returned 403 when fetched, so the prices come from search summaries only. List prices are offers, not evidence of customers. December 2026 recheck: searches no longer returned ClearedNo at all, so its offer and price may be stale or discontinued."
      },
      {
        "observation": "An expediter-industry guide puts residential permit expediting at about $500-2,500 per project, with hourly rates also common.",
        "label": "PermitPlace: permit expediter cost guide (via search)",
        "url": "https://permitplace.com/permit-expediter-cost-guide/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "Upper anchor for spend on outsourcing permit work, as an adjacent service.",
        "level": "context",
        "limitations": "Seen only in search results and not fetched. The seller sets the prices. It does not show that small contractors outsource tracking, as opposed to submission."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "Plotwise lists flat monthly tiers by permit-tracking slots: Starter $49 (3 permits, 1 user), Professional $149 (10 permits, 2 users), Agency $299 (20 permits, 5 users), Enterprise $399 (30 permits, 10 users), with a free trial.",
        "label": "Capterra: Plotwise pricing",
        "url": "https://www.capterra.com/p/10038054/Plotwise/",
        "sourceType": "vendor",
        "publishedAt": "2026",
        "supports": "Cheap trackers sized for small contractors exist; a contractor with 10 active permits would pay about $149 a month (counterevidence and price anchor).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Third-party listing; buyers and adoption not seen."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "PermitFlow does not publish self-serve pricing and sells through custom quotes; the profile describes it as a weaker fit for small contractors or remodelers who pull only a handful of permits a year.",
        "label": "fieldservicesoftware.io: PermitFlow profile",
        "url": "https://fieldservicesoftware.io/software/permitflow/",
        "sourceType": "vendor",
        "publishedAt": "2026",
        "supports": "The funded leader is not aimed at the small-contractor segment, but cheap trackers are.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Directory profile, not PermitFlow’s own statement."
      }
    ],
    "sourceNote": "The sources establish that permitting is slow, inconsistent and jurisdiction-specific, and that both well-funded and cheap tracking tools already exist. They do not establish that small contractors struggle to track status or would pay for a new tracker. Contractor forums (Reddit, ContractorTalk, Mike Holt, Fine Homebuilding) were blocked, so direct customer voice is thin. December 2026 refresh: page fetches failed (WebFetch could not resolve hosts outside the session allowlist), so new entries rely on search-result summaries. Older entries were not re-fetched.",
    "sources": [
      [
        "CBS Colorado: Denver permitting audit",
        "https://www.cbsnews.com/colorado/news/denvers-city-auditor-slow-permitting-process-costs-homeowners/"
      ],
      [
        "BiggerPockets forum: what's causing construction delays in 2026",
        "https://www.biggerpockets.com/forums/44/topics/1278460-what-s-causing-the-most-construction-delays-in-2026?page=1"
      ],
      [
        "Minnesota DLI: electrical permit instructions",
        "https://dli.mn.gov/sites/default/files/pdf/ele-permit-instr.pdf"
      ],
      [
        "PermitFlow: vendor homepage",
        "https://www.permitflow.com/"
      ],
      [
        "Foundamental: PermitFlow Series B announcement",
        "https://www.foundamental.com/perspectives/permitflow-raises-54m-in-series-b-to-automate-construction-permitting"
      ],
      [
        "Projul blog: best construction permit tracking software",
        "https://projul.com/blog/best-construction-permit-tracking-software/"
      ],
      [
        "NextPermit: track construction permits without spreadsheets",
        "https://nextpermit.org/2026/08/03/track-construction-permits-without-spreadsheets/"
      ],
      [
        "ClearedNo / Plotwise: low-cost permit trackers (via search)",
        "https://www.clearedno.com/blog/permit-tracking-software-for-contractors"
      ],
      [
        "PermitPlace: permit expediter cost guide (via search)",
        "https://permitplace.com/permit-expediter-cost-guide/"
      ],
      [
        "Capterra: Plotwise pricing",
        "https://www.capterra.com/p/10038054/Plotwise/"
      ],
      [
        "fieldservicesoftware.io: PermitFlow profile",
        "https://fieldservicesoftware.io/software/permitflow/"
      ]
    ],
    "addedAt": "2026-10-07",
    "reviewedAt": "2026-12-14"
  },
  {
    "id": "renewal-radar",
    "name": "Renewal Radar",
    "title": "Catch software renewals before the notice deadline",
    "category": "Operations",
    "model": "B2B",
    "type": "Workflow software",
    "summary": "Turn vendor contracts into a calendar of notice deadlines with a named decision owner; the generic version faces free, bundled competitors.",
    "buyer": "Operations or finance leads at small companies (roughly 10-200 staff) without a procurement team; the same person usually feels the pain and approves the spend. A possibly sharper segment is offline-heavy small businesses (e.g. medical practices, multi-site services) whose evergreen contracts are leases, maintenance and service agreements rather than SaaS.",
    "problem": "Many B2B contracts auto-renew and require written notice of non-renewal 30-120 days before term end. A vendor dataset reports that 72% of contracts it processed in Q2 2026 contained auto-renewal clauses. Public accounts describe companies missing the notice window and being billed for another full term, sometimes tens of thousands of dollars, and practices tracking these dates in spreadsheets and calendar reminders. Independent first-hand customer reports found in this research were few and hard to verify.",
    "solution": "If pursued at all: a manual-first contract inventory service for a narrow vertical, where the builder abstracts notice deadlines from the customer's contracts, has the customer confirm each date, and delivers a shared calendar plus owner reminders. Software follows only if paid inventories repeat.",
    "revenue": "Hypothesis, unvalidated: a one-time inventory fee (assumption: $300-$1,000) plus an annual reminder subscription. Anchors: Ramp bundles contract extraction and renewal reminders (its pricing page listed this on the Free plan in October 2026; not reconfirmed in December); Renewly listings now show a free 5-contract tier and $99/month Pro (previously $149-$499 tiers); directory listings show RenewalWatch, RenewQ from $19, Termora from $19.99, Contracko and Expiro; ContractSafe lists plans from $450/month. Generic pricing is squeezed between free bundles and many sub-$100 tools.",
    "gap": "The generic gap is closed and more crowded than in October. Spend platforms (Ramp, Cledara), contract repositories (ContractSafe) and a growing set of small renewal trackers (Renewly, RenewalWatch, RenewQ, Termora, Contracko, Expiro, PactAlert) already extract dates and send notice-deadline reminders. The only plausible underserved slice is small businesses whose important renewals are non-software contracts that never pass through a spend platform and who want the inventory done for them; this was not verified.",
    "timing": "Timing evidence is weak. The rising share of auto-renewal clauses reported by Vertice and cheap AI extraction cut both ways: they increase the problem slightly but also made the feature a commodity that spend platforms now include for free.",
    "fit": "Unconfirmed assumptions: the builder can build extraction and reminders quickly, but has no confirmed access to small-company ops/finance buyers, no confirmed procurement or legal domain experience, and no confirmed capital for paid acquisition in a crowded category. Handling confidential contracts also requires security practices a solo developer would need to demonstrate.",
    "risks": [
      "Free and bundled alternatives: Ramp's free plan lists contract extraction, and Cledara is reported to have a free plan with renewal alerts.",
      "Crowded indie market: Renewly, RenewalWatch, RenewQ and Termora already sell this exact workflow at $19-$499/month, and a free tracker (Stitchflow) was shut down, suggesting weak willingness to pay.",
      "Companies with few vendors can use a spreadsheet and calendar, which is the method advisors and practitioners already recommend.",
      "Incorrect notice-period extraction can cause a costly missed deadline; review sites report AI extraction accuracy complaints even for established tools.",
      "Contracts are confidential; small buyers may not upload them to an unknown solo vendor.",
      "Vendors can change notice terms through linked online terms, so a one-time extraction can go stale."
    ],
    "pilot": [
      "Before building, interview 10 ops/finance leads at companies without procurement. Ask about the last renewal that surprised them, its cost, and how they track dates today. Stop if fewer than 3 describe a missed notice deadline in the last 2 years that cost over $2,000 (assumption threshold).",
      "Ask each interviewee whether they already use Ramp, Brex, Cledara or a contract repository with reminders. Stop if most already have reminders available and the failure was ownership, not tooling.",
      "If a vertical shows pain, offer a paid manual contract inventory (assumption: $500) to 5 businesses in that vertical. Success: 2 paid within 30 days. Stop: none paid."
    ],
    "assumptions": [
      "Inventory fee of $300-$1,000 is an untested assumption.",
      "Offline-heavy small businesses being underserved by spend platforms is a hypothesis, not observed.",
      "The $2,000 missed-renewal threshold and 10/5-company pilot sizes are arbitrary decision rules.",
      "Vertice's auto-renewal share comes from its own mid-market/enterprise customer data and may not reflect small companies."
    ],
    "level": "repeated-pain",
    "verdict": "Pass",
    "verdictRationale": "The problem is real and repeatedly described, but the generic solution is bundled into spend platforms and sold by a growing number of small vendors, several under $100 a month, and the December 2026 refresh found more entrants rather than fewer. Customer voices remain few and partly unverifiable, and none show willingness to pay a new vendor. For a solo developer with unconfirmed buyer access, this is a crowded, low-price category. This would change to Interview if conversations in one vertical (e.g. medical practices or multi-site service businesses) showed repeated costly missed renewals on non-software contracts that existing tools miss, and buyers asked for a done-for-you inventory.",
    "nextStep": "Do not build. If curious, spend one hour asking 3 small-business operators in one vertical how they caught their last auto-renewing contract, and only revisit if 2+ report a recent costly miss with no existing tool.",
    "evidence": "Researched report",
    "status": "Pain acknowledged; market crowded with free and cheap tools",
    "evidenceLog": [
      {
        "observation": "Vertice reports that the average share of contracts with auto-renewal clauses rose from 60.6% in Q1 2026 to 72.3% in Q2 2026, with CRM at 96.1%, based on its own processed spend data.",
        "label": "Vertice: auto-renewal clause insights",
        "url": "https://www.vertice.one/insights/auto-renewal-clauses",
        "sourceType": "vendor",
        "publishedAt": "2026-07",
        "observedAt": "2026-10-08",
        "supports": "Auto-renewal clauses are prevalent, so notice deadlines are a widespread exposure.",
        "level": "context",
        "limitations": "Vendor data from its own customer base; no sample size or methodology disclosed; likely skewed to mid-market and enterprise, not small companies. Prevalence of clauses is not evidence of missed deadlines. Not re-fetched on 2026-12-28 (this session’s network settings blocked page fetches); kept from the 2026-10-08 review."
      },
      {
        "observation": "A poster identifying as an operations director describes a $48k/year SaaS contract the company stopped using; the vendor invoiced a renewal because the company missed a 90-day written non-renewal notice by 14 days.",
        "label": "terms.law forum: SaaS MSA auto-renewal thread",
        "url": "https://terms.law/forum/thread/saas-msa-auto-renewal-trap-2026.html",
        "sourceType": "community",
        "publishedAt": "2026-04-28",
        "observedAt": "2026-10-08",
        "supports": "Missing a notice deadline can cost a full annual term.",
        "level": "repeated-pain",
        "limitations": "Single anonymous post on a forum labelled members-only; identity and facts cannot be verified, and the forum is operated by a legal services site. Does not show willingness to pay for a tracking tool. Not re-fetched on 2026-12-28 (this session’s network settings blocked page fetches); kept from the 2026-10-08 review."
      },
      {
        "observation": "A long-time small/medium business customer of 8x8 describes difficulty confirming an auto-renewal and an early-termination fee demand of more than half a year, waived only after many calls and a legal threat.",
        "label": "Hacker News comment: 8x8 auto-renewal dispute",
        "url": "https://hn.algolia.com/api/v1/items/22855947",
        "sourceType": "customer",
        "publishedAt": "2020-04-13",
        "observedAt": "2026-10-08",
        "supports": "Small businesses experience costly auto-renewal disputes with software vendors.",
        "level": "repeated-pain",
        "limitations": "Old (2020) anecdote; the customer says they gave notice, so the problem was a vendor dispute rather than a forgotten deadline. One person. Not re-fetched on 2026-12-28 (this session’s network settings blocked page fetches); kept from the 2026-10-08 review."
      },
      {
        "observation": "A healthcare practice consultant writes that many practice contracts are evergreen and that no one reviews them annually, so practices lose chances to renegotiate, cancel or rebid; recommends an Excel list with a notification trigger date plus Outlook reminders sent to more than one person.",
        "label": "Physicians Practice: tracking medical practice contracts",
        "url": "https://www.physicianspractice.com/view/simple-steps-better-track-medical-practice-contracts",
        "sourceType": "news",
        "publishedAt": "2015-01-14",
        "observedAt": "2026-10-08",
        "supports": "Small offline businesses face the problem with non-software contracts, and the standard workaround is a spreadsheet plus calendar.",
        "level": "repeated-pain",
        "limitations": "Advisor opinion from 2015, not a customer report; no cost figures; shows a free workaround is considered adequate. Not re-fetched on 2026-12-28 (this session’s network settings blocked page fetches); kept from the 2026-10-08 review."
      },
      {
        "observation": "Ramp's pricing page lists 'Automated vendor tracking and contract extraction' on its $0/user Free plan; Plus is $15/user/month plus a platform fee.",
        "label": "Ramp: pricing page",
        "url": "https://ramp.com/pricing",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "Contract extraction is available free inside a widely used spend platform, which undercuts a standalone tool.",
        "level": "context",
        "limitations": "Pricing page does not mention renewal alerts explicitly; full renewal features may need other plans or add-ons. Requires adopting Ramp cards/spend management. Not re-fetched on 2026-12-28 (this session’s network settings blocked page fetches); kept from the 2026-10-08 review."
      },
      {
        "observation": "Ramp's Contracts & renewals help article describes contract upload, bulk upload, email forwarding, Ironclad import, company-wide reminder defaults and per-contract reminders tied to end date and 'Last date to action', with renewal requests needing the Procurement add-on.",
        "label": "Ramp Support: Contracts & renewals",
        "url": "https://support.ramp.com/contracts-renewals",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "Incumbent spend platforms already cover notice-deadline reminders and owners.",
        "level": "context",
        "limitations": "Product documentation, not proof of adoption or that reminders prevent misses. Not re-fetched on 2026-12-28 (this session’s network settings blocked page fetches); kept from the 2026-10-08 review."
      },
      {
        "observation": "In Ramp's community wishlist (2024), a Ramp product lead asked procurement teams how they handle renewals; one user asked for extraction of subscription terms from receipts and invoices, and Ramp replied that contract parsing and renewal notifications already existed.",
        "label": "Ramp Community: Renewals Management thread",
        "url": "https://community.ramp.com/t/renewals-management/127",
        "sourceType": "community",
        "publishedAt": "2024-02-26",
        "observedAt": "2026-10-08",
        "supports": "Some users want automatic extraction of renewal terms; incumbents respond by shipping it.",
        "level": "attention",
        "limitations": "One user request, no cost or pain described; no other users replied to the product lead's question. Not re-fetched on 2026-12-28 (this session’s network settings blocked page fetches); kept from the 2026-10-08 review."
      },
      {
        "observation": "ContractSafe advertises automated reminders for renewals, expirations and notice deadlines (30/60/90 days or custom), with plans listed from $450/month and a claim of 1,900+ organizations.",
        "label": "ContractSafe: contract date reminders page",
        "url": "https://www.contractsafe.com/contract-date-reminders",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "A budget exists among some organizations for contract repositories with notice-deadline reminders.",
        "level": "context",
        "limitations": "Customer count is a vendor claim; buyers likely want a broader contract repository, not just renewal reminders; price is an offer, not proof of spend by small companies. Not re-fetched on 2026-12-28 (this session’s network settings blocked page fetches); kept from the 2026-10-08 review."
      },
      {
        "observation": "Renewly, aimed at 11-500 person teams tracking contracts in spreadsheets, extracts renewal date, auto-renewal clause, notice window and value from PDFs and alerts at 90/60/30/7 days; listed with a free 5-contract plan and $149-$499/month paid tiers, with 0 likes and no reviews on the listing.",
        "label": "AlternativeTo: Renewly listing",
        "url": "https://alternativeto.net/software/renewly/about/",
        "sourceType": "review",
        "publishedAt": "2026-07-09",
        "observedAt": "2026-10-08",
        "supports": "The proposed product already exists nearly feature-for-feature for the same buyer.",
        "level": "context",
        "limitations": "Listing added by the vendor; no evidence of customers or revenue. Not re-fetched on 2026-12-28 (this session’s network settings blocked page fetches); kept from the 2026-10-08 review."
      },
      {
        "observation": "Search results showed directory listings for several small renewal trackers: RenewalWatch (Capterra, from US$29, flat rate, aimed at small businesses tracking notice periods), RenewQ (Capterra, from US$19) and Termora (PeerPush, from $19.99). The Stitchflow free SaaS renewal tracker page now states the tool has been sunset.",
        "label": "Capterra/PeerPush listings and Stitchflow tracker page",
        "url": "https://stitchflow.com/tools/renewal-tracker",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "The category is crowded with low-priced tools and at least one free tool was discontinued, suggesting weak monetization.",
        "level": "context",
        "limitations": "Capterra pages returned 403 on fetch; RenewalWatch/RenewQ/Termora prices come from search result snippets only. Stitchflow's reason for sunsetting is not stated. Not re-fetched on 2026-12-28 (this session’s network settings blocked page fetches); kept from the 2026-10-08 review."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "Directory listings describe Renewly with a free tier of about 5 contracts and a Pro plan at $99 a month for unlimited contracts, with alerts timed to the last day to give notice rather than the renewal date. GetApp’s own page showed no pricing.",
        "label": "Slashdot: Renewly listing",
        "url": "https://slashdot.org/software/p/Renewly/",
        "sourceType": "review",
        "supports": "Low-priced renewal trackers persist; the listed paid price appears lower than the $149-$499 seen in October.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Listings disagree with each other and with the October figures; the price change is unconfirmed."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "Capterra describes RenewalWatch as aimed at small businesses, operations teams and freelancers tracking renewal dates, notice periods and auto-renewal deadlines, extracting them from PDFs or links with AI. Results also showed Contracko (entry tier about 50 a month for 100 contracts), Expiro (90/60/30/7-day alerts by email, SMS or chat) and PactAlert.",
        "label": "Capterra: RenewalWatch",
        "url": "https://www.capterra.ca/software/1240389/RenewalWatch",
        "sourceType": "review",
        "supports": "More small renewal trackers have appeared since October; the category keeps getting more crowded.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. RenewalWatch price not shown; Contracko’s currency not shown; vendor descriptions."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "Ramp’s blog says customers can upload vendor contracts and Ramp uses AI to extract key details into a vendor record and set 30- or 60-day renewal reminders. A third-party write-up citing Ramp’s pricing page in September 2026 lists Free at $0 and Plus at $15 per user per month.",
        "label": "Ramp blog: Introducing vendor management",
        "url": "https://ramp.com/blog/introducing-vendor-management",
        "sourceType": "vendor",
        "supports": "Spend platforms still bundle renewal reminders.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Which tier includes contract extraction could not be reconfirmed this run; blog date not seen."
      }
    ],
    "sourceNote": "Refreshed on 2026-12-28 from search-result summaries only; page fetches were blocked in this run, so October entries could not be re-fetched and new entries are unverified. Sources establish that auto-renewal clauses are common and that reminder and extraction tools are widely offered free or cheaply; they do not establish small-company willingness to pay a new vendor, and first-hand customer reports were few, dated or unverifiable.",
    "sources": [
      [
        "Vertice: auto-renewal clause insights",
        "https://www.vertice.one/insights/auto-renewal-clauses"
      ],
      [
        "terms.law forum: SaaS MSA auto-renewal thread",
        "https://terms.law/forum/thread/saas-msa-auto-renewal-trap-2026.html"
      ],
      [
        "Hacker News comment: 8x8 auto-renewal dispute",
        "https://hn.algolia.com/api/v1/items/22855947"
      ],
      [
        "Physicians Practice: tracking medical practice contracts",
        "https://www.physicianspractice.com/view/simple-steps-better-track-medical-practice-contracts"
      ],
      [
        "Ramp: pricing page",
        "https://ramp.com/pricing"
      ],
      [
        "Ramp Support: Contracts & renewals",
        "https://support.ramp.com/contracts-renewals"
      ],
      [
        "Ramp Community: Renewals Management thread",
        "https://community.ramp.com/t/renewals-management/127"
      ],
      [
        "ContractSafe: contract date reminders page",
        "https://www.contractsafe.com/contract-date-reminders"
      ],
      [
        "AlternativeTo: Renewly listing",
        "https://alternativeto.net/software/renewly/about/"
      ],
      [
        "Capterra/PeerPush listings and Stitchflow tracker page",
        "https://stitchflow.com/tools/renewal-tracker"
      ],
      [
        "Slashdot: Renewly listing",
        "https://slashdot.org/software/p/Renewly/"
      ],
      [
        "Capterra: RenewalWatch",
        "https://www.capterra.ca/software/1240389/RenewalWatch"
      ],
      [
        "Ramp blog: Introducing vendor management",
        "https://ramp.com/blog/introducing-vendor-management"
      ]
    ],
    "addedAt": "2026-10-07",
    "reviewedAt": "2026-12-28"
  },
  {
    "id": "change-order",
    "name": "Scope Ledger",
    "title": "Signed change orders for small trades already using field-service software",
    "category": "Construction",
    "model": "B2B",
    "type": "Workflow software",
    "summary": "A phone-first way for small residential trade contractors to get a client's signed approval on extra work before doing it, attached to the job they already track elsewhere.",
    "buyer": "Owner-operators of 1-10 person residential electrical, plumbing, and remodeling shops; the owner both feels the loss and approves the spend. Sharpened candidate: shops already on Jobber or Housecall Pro whose software lacks a signed change order on an existing job.",
    "problem": "Homeowners ask for extras mid-job ('while you're here'), the crew does the work on a verbal or texted OK, and the owner later cannot prove approval or price. Contractor Q&A sites and trade forums show the same question recurring for years, and in California a home-improvement change must be in writing and signed before work starts, so verbal approvals can be unenforceable. Jobber users report that editing a job or quote either leaves no client sign-off on the added work or wipes the original signature.",
    "solution": "Smallest offer: a mobile form that captures the request, photos, price, and effect on schedule, sends the client a no-login approval link, and stores a timestamped signed PDF linked to the job number in the contractor's existing system. Start manual-first: a template plus link-based e-sign for a handful of contractors, before building any integration.",
    "revenue": "Hypothesis (unvalidated): $25-50 per company per month flat. Anchors have fallen since October: JobAmend offers a Jobber-specific signed change order add-on at $29 a month, ScopeProof sells unlimited change orders for a one-time in-app purchase (reported at $9.99), Digital Change Orders lists $29 a month, and JustSignOff about $49. Full suites cost far more (JobTread $199/month plus $20 per user). These are vendor offers, not evidence of buyers.",
    "gap": "Gone. Standalone tools sell this exact workflow (Digital Change Orders, JustSignOff, ScopeProof, ReScope, AddWork), suites include it (JobTread, Buildertrend), and SourceForge lists 57 change-order products. The one underserved slice found in October, Jobber users wanting a signed change order on an existing job, is now targeted by at least one Jobber add-on (JobAmend, $29 a month) promoted in Jobber’s own forum. Jobber and Housecall Pro still do not appear to offer it natively, which leaves platform risk for every add-on.",
    "timing": "Timing evidence is weak. The pain is old (forum threads from 2005). Recent signals are a 2026 vendor-sponsored survey on change-order cash-flow strain, which concerns subcontractor-to-GC change orders on larger projects rather than homeowner extras, and the arrival of cheap e-sign tools that make the workflow easy to copy.",
    "fit": "Unconfirmed assumptions: the builder can build a mobile form, e-sign link, and PDF trail quickly; the builder has no confirmed access to trade contractors, no confirmed construction domain experience, and no confirmed capital for paid acquisition. Distribution to small trades is usually the hard part and is unproven for this builder.",
    "risks": [
      "Crowded, cheap category: several near-identical standalone tools from a one-time ~$10 app to $29-49/month, a Jobber-specific add-on at $29/month, and dozens of suites that include change orders.",
      "Platform risk: Jobber, Housecall Pro, or ServiceTitan can add native signed change orders and remove the reason to buy an add-on.",
      "Behavior risk: owners do small extras on a handshake to keep goodwill and may not want to slow an urgent job for a signature, so the tool may go unused even when bought.",
      "Low willingness to pay: a texted 'Approved' reply or a free e-sign/estimate feature already in their software may be good enough for most small jobs.",
      "Legal fit varies by state and contract; a signature link is not automatically an enforceable change order.",
      "Distribution to fragmented small trade shops is expensive relative to a ~$30/month price."
    ],
    "pilot": [
      "Interview 8-10 residential trade owners about the last extra they were not paid for: amount, how approval was given, what software they use. Continue only if at least 4 report an unpaid or disputed extra in the past 12 months worth more than about $500.",
      "Ask the same owners whether they have tried Digital Change Orders, JustSignOff, or their own software's estimate e-sign, and why they stopped. Stop if most say an existing tool or a texted approval is adequate.",
      "If a Jobber-specific gap holds up, offer 5 Jobber users a manual signed-change-order service for $30/month for one month. Success: 3 pay and use it on at least 5 real change requests each; stop if fewer than 2 pay."
    ],
    "assumptions": [
      "The $25-50/month price range is a hypothesis anchored on competitor list prices, not on any buyer's stated willingness to pay.",
      "That Jobber users represent a meaningful paying segment is inferred from forum complaints and has not been sized.",
      "That residential homeowner disputes, rather than GC-to-sub commercial change orders, are where the small-shop pain is concentrated is assumed.",
      "Whether Jobber or Housecall Pro have shipped native change orders since the sources were written was not confirmed."
    ],
    "level": "repeated-pain",
    "verdict": "Pass",
    "verdictRationale": "Independent sources (contractor Q&A, trade forums, Jobber community posts) show the same unpaid-extras pain recurring for years, so the problem is real. The October report kept this on Watch because Jobber users lacked a signed change order on an existing job. The December recheck found that gap now targeted by a Jobber add-on at $29 a month, plus near-free phone apps, while Jobber and Housecall Pro could still ship it natively. No source shows buyers paying for or switching to any of these. With no distinct wedge left and no customer access, this is a Pass. It would return to Watch only if interviews showed contractors trying and abandoning the existing tools for a reason a new product could fix.",
    "nextStep": "Shelve. If revisiting, ask 5 Jobber users whether they tried JobAmend or a standalone change order app and why they kept or dropped it.",
    "evidence": "Researched report",
    "status": "Pain recurs; the Jobber wedge is now taken by cheap add-ons",
    "evidenceLog": [
      {
        "observation": "A Texas remodeling contractor asks what to do because the owner requested a change order by email and text but won't pay; the owner calls the contractor's lien fraudulent. The answer covers homestead lien limits, a certified demand letter, and small claims.",
        "label": "Levelset Payment Help: texted change order unpaid",
        "url": "https://www.levelset.com/payment-help/question/i-have-emails-and-text-messages-where-the-owner-ask-for-the-change-order-and-won-t-pay-what-s-next/",
        "sourceType": "community",
        "publishedAt": "2023-06",
        "observedAt": "2026-10-08",
        "supports": "Extras approved informally by text often go unpaid and become legal disputes.",
        "level": "repeated-pain",
        "limitations": "Single anonymous case; amount not stated; Levelset is a vendor that hosts the Q&A."
      },
      {
        "observation": "Page 13 of Levelset's change-order question topic lists recurring questions in Feb-Mar 2020, including 'Can we file a mechanics lien with no change order signed?', 'What can I do to get my money based on a verbal agreement?', and whether texts are usable in court.",
        "label": "Levelset Payment Help: change-order topic listing",
        "url": "https://www.levelset.com/payment-help/topic/change-orders/page/13",
        "sourceType": "community",
        "publishedAt": "2020-03",
        "observedAt": "2026-10-08",
        "supports": "The unsigned or verbal change-order problem recurs across many independent contractors.",
        "level": "repeated-pain",
        "limitations": "Question titles only; no amounts, trades, or proof any asker would pay for software."
      },
      {
        "observation": "Electricians discuss homeowners asking for small extras mid-job; replies advise quoting immediately and not starting until a change order is signed, and one calls 'While you're here' one of the most expensive phrases in contracting. Some do small extras free for repeat customers.",
        "label": "ECN Electrical Forum: 'Charging for small extras' thread",
        "url": "https://www.electrical-contractor.net/forums/ubbthreads.php/topics/156419.html",
        "sourceType": "community",
        "publishedAt": "2005-05",
        "observedAt": "2026-10-08",
        "supports": "Verbal mid-job extras are a long-standing pain for electricians; some deliberately give extras away, a counter-signal to formal approval.",
        "level": "repeated-pain",
        "limitations": "Twenty years old; only page 1 of 3 read; no cost data."
      },
      {
        "observation": "Search results from Jobber’s community “Change orders” thread show support and community coaches suggesting workarounds (edit the job, add line items, or “Create Similar Quote”) and users saying editing leaves no client sign-off on added work and editing a quote wipes the original signature. Rechecked December 2026: later replies include a developer building an add-on that creates a signed change order against an existing Jobber job and writes approved items back, and a post promoting JobAmend (not affiliated with Jobber), free until the first approved change order, then $29 a month flat.",
        "label": "Jobber Community: change orders thread (search results)",
        "url": "https://community.getjobber.com/discussions/quoting/change-orders/1000",
        "sourceType": "community",
        "publishedAt": null,
        "observedAt": "2026-12-14",
        "supports": "Jobber users want signed change orders on existing jobs, and third-party add-ons now target exactly that gap.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Add-on posts are vendor promotions; JobAmend’s pricing and adoption were not verified. Reply dates not seen."
      },
      {
        "observation": "Dodge Data & Analytics and Clearstory report that 83% of specialty contractors cite a direct negative cash-flow impact from change orders not fully paid, 96% report poor or untimely processing with average approval of 26 days, and nearly all start work before a change order is issued.",
        "label": "Clearstory/Dodge: 2026 Subcontractor Change Order Report",
        "url": "https://www.clearstory.build/webinar-the-2026-state-of-change-orders-for-subcontractors",
        "sourceType": "research",
        "publishedAt": "2026-07",
        "observedAt": "2026-10-08",
        "supports": "Unpaid change orders have a measurable cost for trade contractors.",
        "level": "costly-workaround",
        "limitations": "Vendor-sponsored; sample size not given on the page; concerns subcontractor-to-GC commercial work, not homeowner extras for small residential shops."
      },
      {
        "observation": "CSLB states that if the contract price or scope of work needs to change, it must be done with a written change order signed by customer and contractor before the change, which then becomes part of the contract.",
        "label": "California CSLB: home improvement contract guidance",
        "url": "https://www.cslb.ca.gov/Consumers/Hire_A_Contractor/Home_Improvement_Contracts/What_Is_A_Contract.aspx",
        "sourceType": "government",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "Verbal approvals can leave California residential contractors unable to enforce payment, raising the value of a signed record.",
        "level": "context",
        "limitations": "California only; a legal requirement is not evidence that contractors will pay for a tool."
      },
      {
        "observation": "Digital Change Orders (Raymi LLC, founded 2023) lets contractors write, price, and send a change order by text or email for digital signature before work begins, stored as a timestamped PDF; starts at $29/month with a free version; one 5-star review from a 1-25 person firm.",
        "label": "SourceForge: Digital Change Orders listing",
        "url": "https://sourceforge.net/software/product/Digital-Change-Orders/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-12-14",
        "supports": "The proposed offer already exists at a low price point; price anchor for revenue hypothesis.",
        "level": "context",
        "limitations": "Rechecked December 2026 via search summaries only (page fetches failed): still listed from $29/month with a free trial; Slashdot also shows a $29.99 one-time Pro option, so pricing is inconsistent. Listing price is an offer; a single review does not show meaningful adoption."
      },
      {
        "observation": "Search results for Capterra's JustSignOff listing describe change-order software for residential contractors, plumbers, electricians, and handymen with photos, line items, a no-app approval link by text or email, and signed PDFs; starting price US$49 flat rate, US only, no ratings.",
        "label": "Capterra: JustSignOff listing (search results)",
        "url": "https://www.capterra.ca/software/1107866/JustSignOff",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "A second standalone competitor targets the exact proposed buyer and workflow.",
        "level": "context",
        "limitations": "Page returned HTTP 403; details come from search-result summaries only. No evidence of customer count."
      },
      {
        "observation": "JobTread charges $199/month plus $20 per internal user, with all features included; its feature list includes Change Orders and Contracts & eSignatures, with free customer portal users.",
        "label": "JobTread: pricing page",
        "url": "https://www.jobtread.com/pricing",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "Full suites already include change orders; upper price anchor.",
        "level": "context",
        "limitations": "Does not confirm the client e-sign flow for change orders specifically; price is an offer."
      },
      {
        "observation": "SourceForge's construction change order software category for startups lists 57 products, including Buildertrend, Projul, JobTread, Digital Change Orders, Fieldwire, Knowify, ServiceTitan, and RenoWare ($25/month).",
        "label": "SourceForge: construction change order software category",
        "url": "https://sourceforge.net/software/construction-change-order/for-startup/",
        "sourceType": "review",
        "publishedAt": "2026-07",
        "observedAt": "2026-10-08",
        "supports": "The category is crowded with incumbents and cheap alternatives.",
        "level": "context",
        "limitations": "Directory listings, not market share; some listed products may barely be used."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "Free to download with up to 3 active change orders; a one-time Pro purchase (listed by a third-party tracker at $9.99) unlocks unlimited change orders; no subscription. Version 1.1 released June 15, 2026; no ratings shown.",
        "label": "App Store: ScopeProof: Change Orders",
        "url": "https://apps.apple.com/app/id6761591086",
        "sourceType": "vendor",
        "publishedAt": "2026-06-15",
        "supports": "Signed change orders are now available almost free on a phone (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Price from a third-party app tracker; no ratings, so adoption is unknown."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "A competitor’s comparison says Housecall Pro and Jobber have no change order feature it could document. Housecall Pro’s help centre documents e-signatures on estimates and custom job signatures.",
        "label": "QuoteIQ: Best e-signature software for plumbing businesses 2026",
        "url": "https://myquoteiq.com/best-e-signature-software-plumbing-businesses-2026/",
        "sourceType": "vendor",
        "publishedAt": "2026",
        "supports": "The native platform gap appears to persist, though now served by add-ons.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Competitor marketing; not confirmed against current Jobber or Housecall Pro release notes."
      }
    ],
    "sourceNote": "The sources establish a long-recurring pain around unpaid verbal extras and a crowded, cheap set of existing tools, but none shows contractors paying for or switching to a new entrant, and the strongest cost data comes from a vendor survey about a different (commercial subcontractor) segment. December 2026 refresh: page fetches failed (WebFetch could not resolve hosts outside the session allowlist), so new and rechecked entries rely on search-result summaries. Older entries were not re-fetched and their wording is from October.",
    "sources": [
      [
        "Levelset Payment Help: texted change order unpaid",
        "https://www.levelset.com/payment-help/question/i-have-emails-and-text-messages-where-the-owner-ask-for-the-change-order-and-won-t-pay-what-s-next/"
      ],
      [
        "Levelset Payment Help: change-order topic listing",
        "https://www.levelset.com/payment-help/topic/change-orders/page/13"
      ],
      [
        "ECN Electrical Forum: 'Charging for small extras' thread",
        "https://www.electrical-contractor.net/forums/ubbthreads.php/topics/156419.html"
      ],
      [
        "Jobber Community: change orders thread (search results)",
        "https://community.getjobber.com/discussions/quoting/change-orders/1000"
      ],
      [
        "Clearstory/Dodge: 2026 Subcontractor Change Order Report",
        "https://www.clearstory.build/webinar-the-2026-state-of-change-orders-for-subcontractors"
      ],
      [
        "California CSLB: home improvement contract guidance",
        "https://www.cslb.ca.gov/Consumers/Hire_A_Contractor/Home_Improvement_Contracts/What_Is_A_Contract.aspx"
      ],
      [
        "SourceForge: Digital Change Orders listing",
        "https://sourceforge.net/software/product/Digital-Change-Orders/"
      ],
      [
        "Capterra: JustSignOff listing (search results)",
        "https://www.capterra.ca/software/1107866/JustSignOff"
      ],
      [
        "JobTread: pricing page",
        "https://www.jobtread.com/pricing"
      ],
      [
        "SourceForge: construction change order software category",
        "https://sourceforge.net/software/construction-change-order/for-startup/"
      ],
      [
        "App Store: ScopeProof: Change Orders",
        "https://apps.apple.com/app/id6761591086"
      ],
      [
        "QuoteIQ: Best e-signature software for plumbing businesses 2026",
        "https://myquoteiq.com/best-e-signature-software-plumbing-businesses-2026/"
      ]
    ],
    "addedAt": "2026-10-07",
    "reviewedAt": "2026-12-14"
  },
  {
    "id": "clinic-waitlist",
    "name": "Open Slot",
    "title": "A cancellation waitlist for independent clinics",
    "category": "Healthcare",
    "model": "B2B",
    "type": "Workflow software",
    "summary": "A consented, preference-aware waitlist that offers canceled appointment slots to matching patients. Research shows the pain is real but the feature is already built into common practice software and sold by many add-on vendors.",
    "buyer": "Practice managers or owners at independent outpatient clinics (dental, PT, allied health, specialty medical). The owner usually approves payment and front-desk staff do the work.",
    "problem": "Late cancellations leave slots empty. A neurology QI study found 14.5% of appointments went unfilled because of late cancellations, against a 5% no-show rate. A Mayo Clinic Health System paper found inconsistent refill methods and no shared process across the care team. Clinics write cancellation-list monitoring into front-desk job duties, and the usual manual method is calling down a list.",
    "solution": "If pursued at all: a staff-assisted, text-first waitlist for clinics whose scheduling system lacks automatic slot offers, with staff confirming the booking in the existing system. Store no clinical details. Evidence suggests this gap is narrow, because Jane, Open Dental (Web Sched ASAP), NexHealth, Weave and Luma already cover much of it.",
    "revenue": "Hypothesis (unvalidated): $49-149 per location per month. The anchors are offers, not proof of buyers. Patient Waitlist Management lists from $25/month. Jane's Thrive plan, which includes automated waitlist management, is $99/month for the whole practice platform. Weave is reported in a search snippet (unverified) at $249/location/month for a broader communications bundle. Most clinical waitlist vendors (DoctorConnect, Doctible, Phreesia, CERTIFY) do not publish prices.",
    "gap": "Alternatives: built-in waitlists in practice-management and EHR systems (Jane, Open Dental, Dentrix ASAP list), patient-engagement suites (Weave, NexHealth, Luma Smart Waitlist, Phreesia Appointment Accelerator, Doctible EasyFill), EHR-specific add-ons (Curogram for CureMD/WebPT, DoctorConnect, CERTIFY ASAP List), cheap standalone tools ($25/month), and manual calling. The only gaps seen are feature limits inside incumbents: Jane does not support prioritization, appointment-type or patient restrictions, or custom messages, and SimplePractice's waitlist appears to be an intake list rather than a cancellation-fill tool. No evidence was found that clinics would buy a separate product to close these gaps.",
    "timing": "Timing evidence is weak and points the wrong way. Phreesia launched its product in 2021, Jane and NexHealth have shipped waitlist notifications, and new entrants are still appearing in 2026 (Patient Waitlist Management added to AlternativeTo in February 2026). The market is crowded and maturing, not opening.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer. Healthcare domain experience, access to clinic managers, and capital for HIPAA-grade infrastructure and EHR integrations are all unconfirmed. Competitors advertise 70-150+ EHR/PM integrations, which a solo developer is unlikely to match.",
    "risks": [
      "Incumbent coverage: Jane, Open Dental, NexHealth, Weave, Luma and Phreesia already offer automated or semi-automated cancellation-fill waitlists inside tools clinics already pay for.",
      "Crowded add-on market: DoctorConnect, Doctible, Curogram, CERTIFY, Novoflow and standalone tools priced from $25/month already target this workflow, which compresses price and differentiation.",
      "Integration burden: write-back or a reliable read of the schedule requires EHR/PM integrations. Without them, the product becomes a texting tool plus manual re-entry, which competes poorly with built-in features.",
      "Compliance and messaging: SMS consent, opt-out handling and HIPAA obligations add cost and liability for a solo builder.",
      "Eligibility complexity: refill rates are lower in specialties that require preparatory evaluations (Mayo paper), so simple time matching may not fill the hardest slots.",
      "Weak customer voice: no independent forum or review complaints were found saying existing waitlist tools fail. Most problem descriptions come from vendors selling a fix."
    ],
    "pilot": [
      "Before any build, interview 5 practice managers using a system without a native cancellation-fill feature (for example SimplePractice or a legacy PM). Ask about the last late cancellation, what it cost, and whether they already pay for Weave, NexHealth or similar. Stop if 4 of 5 already have a tool or report fewer than 2 unfilled late cancellations per week.",
      "If interviews find a segment without coverage, run a concierge test: staff-assisted SMS to consented patients for 2 weeks at 1-2 clinics. Success means at least 3 incremental slots filled per week per clinic and a manager's written willingness to pay at least $75/month. Stop if fewer than 1 incremental fill per week."
    ],
    "assumptions": [
      "The $49-149/location/month price band is a hypothesis, not observed willingness to pay.",
      "That segments exist where the scheduling system lacks adequate cancellation-fill (for example SimplePractice users) is inferred from documentation, not confirmed with customers.",
      "Staff time saved per cancellation (vendor estimates of 15-40 minutes) is unverified marketing.",
      "Vendor fill-rate claims (Phreesia 5.3 minutes, NexHealth about 20 minutes, Luma 95% at one customer) are not independently verified."
    ],
    "level": "costly-workaround",
    "verdict": "Pass",
    "verdictRationale": "The pain is real and measurable: unfilled late-cancellation slots, inconsistent refill workflows, and staff time spent working a list. But automatic or one-click waitlist offers are standard in major practice platforms (Jane, Open Dental, NexHealth, Weave, Luma, Phreesia), in general booking tools (Square, Acuity, Fresha, Mindbody), and sold by many add-on vendors, some from $25/month. The December 2026 refresh confirmed Jane’s pricing and plan gating and found no public demand from SimplePractice users for cancellation fill, the one remaining angle. This would change to Watch or Interview with independent evidence of a sizable clinic segment on a platform without cancellation fill, where managers say they would pay for a standalone fix and the builder has direct access.",
    "nextStep": "Shelve. The SimplePractice angle was checked in December 2026 and no public user requests were found; revisit only if such requests appear.",
    "evidence": "Researched report",
    "status": "Real pain; heavily served by incumbents",
    "evidenceLog": [
      {
        "observation": "Neurology outpatient clinics at a large academic institution (January-June 2018 data) found an average of 14.5% of appointments left unfilled because of late cancellations, compared with a 5% no-show rate. Late cancellations made up 46% of cancellation calls.",
        "label": "AAN abstract: neurology late-cancellation QI study",
        "url": "https://aan.com/MSA/Public/Events/AbstractDetails/42212",
        "sourceType": "research",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "Late cancellations leave a measurable share of clinic capacity unused.",
        "level": "costly-workaround",
        "limitations": "Single academic neurology department, not independent clinics. It is a conference abstract, and it does not test a waitlist intervention. Not re-fetched on 2026-12-28 (this session’s network settings blocked page fetches); kept from the 2026-10-08 review."
      },
      {
        "observation": "Mayo Clinic Health System practice paper found inconsistent methods for refilling late-cancellation openings and no defined refill process understood by the whole care team. Refill rates were lower in specialties requiring preparatory evaluation and in high-demand departments. It recommends proactive use of the waiting list.",
        "label": "Management in Healthcare (2022): refilling late cancellations",
        "url": "https://hstalks.com/article/7336/download/",
        "sourceType": "research",
        "publishedAt": "2022",
        "observedAt": "2026-10-08",
        "supports": "Refill workflows are ad hoc, and eligibility complexity limits simple matching.",
        "level": "repeated-pain",
        "limitations": "Large health system, not independent clinics. Only the abstract was accessible, so numeric refill rates were not visible. Not re-fetched on 2026-12-28 (this session’s network settings blocked page fetches); kept from the 2026-10-08 review."
      },
      {
        "observation": "A facility receptionist job posting lists active monitoring of the patient cancellation list as a duty and requirement, alongside check-out and payment collection.",
        "label": "TealHQ job listing: Receptionist (Fac)",
        "url": "https://www.tealhq.com/job/receptionist-fac_7ea1a99e86a82c7ef8a8ce7dc083e81006cf3",
        "sourceType": "job",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "Clinics assign paid staff time to working cancellation lists.",
        "level": "costly-workaround",
        "limitations": "Seen only in a search result. The page returned 403 on fetch, so the employer, date and clinic type are unverified. Shows a staffed duty, not willingness to buy software. Not re-fetched on 2026-12-28 (this session’s network settings blocked page fetches); kept from the 2026-10-08 review."
      },
      {
        "observation": "GetApp's summary of about 92 Jane user reviews says users like handling late cancellations through the waitlist but some want more control over rebooking and mention manual text notifications.",
        "label": "GetApp: Jane App user reviews summary",
        "url": "https://www.getapp.com/healthcare-pharmaceuticals-software/a/jane-app/reviews/",
        "sourceType": "review",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "Customers of an incumbent use its built-in waitlist and see it as adequate, with minor gaps (counterevidence).",
        "level": "context",
        "limitations": "Seen only in a search-result summary. The page returned 403 on fetch, and individual reviews were not read. Not re-fetched on 2026-12-28 (this session’s network settings blocked page fetches); kept from the 2026-10-08 review."
      },
      {
        "observation": "Jane's wait list notifications hold canceled spots for eligible waitlisted clients and can send automatically after a buffer. The FAQ says there is no prioritization, no restriction by patient or appointment type, no custom message text, and the feature requires the Thrive or Legacy plan.",
        "label": "Jane guide: wait list notifications FAQ",
        "url": "https://jane.app/guide/wait-list-notifications-faq-troubleshooting-feature-development",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "A major allied-health platform already ships cancellation-fill. Its limits mark the only visible gaps.",
        "level": "context",
        "limitations": "Vendor documentation. It does not show whether the limits matter to buyers. Not re-fetched on 2026-12-28 (this session’s network settings blocked page fetches); kept from the 2026-10-08 review."
      },
      {
        "observation": "Jane pricing lists Balance $59, Practice $79 and Thrive $99 per month, with Thrive including automated patient waitlist management.",
        "label": "Jane: pricing page",
        "url": "https://jane.app/pricing",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "Price anchor: waitlist automation is bundled into a roughly $99/month full practice platform.",
        "level": "context",
        "limitations": "A list price is an offer, not proof of how many clinics use the feature. Not re-fetched on 2026-12-28 (this session’s network settings blocked page fetches); kept from the 2026-10-08 review."
      },
      {
        "observation": "The NexHealth Waitlist reads ASAP and recall lists from the practice's record system, texts open slots filtered by provider and appointment type, books with one tap via its Synchronizer, and claims fills in about 20 minutes.",
        "label": "NexHealth: The New NexHealth Waitlist",
        "url": "https://www.nexhealth.com/resources/the-new-nexhealth-waitlist",
        "sourceType": "vendor",
        "publishedAt": "2025-07-17",
        "observedAt": "2026-10-08",
        "supports": "Well-funded engagement vendors already offer integrated, preference-aware waitlists.",
        "level": "context",
        "limitations": "Vendor marketing. The fill-time claim is unverified. Not re-fetched on 2026-12-28 (this session’s network settings blocked page fetches); kept from the 2026-10-08 review."
      },
      {
        "observation": "DoctorConnect's waitlist texts opted-in patients matching a canceled slot, gives it to the first to claim it with staff approval, and claims 100+ EHR/PM integrations. No pricing is published.",
        "label": "DoctorConnect: Waiting List Management feature page",
        "url": "https://doctorconnect.net/features/waiting-list-management/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "Standalone add-on vendors already sell the proposed workflow, including consent and staff approval.",
        "level": "context",
        "limitations": "Vendor marketing. Customer count and pricing are unknown. Not re-fetched on 2026-12-28 (this session’s network settings blocked page fetches); kept from the 2026-10-08 review."
      },
      {
        "observation": "A vendor comparison (March 2026, updated September 2026) lists DoctorConnect ARIA, Doctible EasyFill, MaxAssist, Clearwave, CERTIFY ASAP List and Phreesia as cancellation-fill products, all without public pricing.",
        "label": "DoctorConnect blog: cancellation fill software compared 2026",
        "url": "https://doctorconnect.net/best-patient-cancellation-fill-software-2026",
        "sourceType": "vendor",
        "publishedAt": "2026-03-19",
        "observedAt": "2026-10-08",
        "supports": "The category is crowded with funded competitors.",
        "level": "context",
        "limitations": "Written by a competitor in the category. Its claims about rivals are not independently verified. Not re-fetched on 2026-12-28 (this session’s network settings blocked page fetches); kept from the 2026-10-08 review."
      },
      {
        "observation": "AlternativeTo lists Patient Waitlist Management (added February 2026) as an AI waitlist tool with SMS and voice outreach, preference matching and EHR sync, starting at $25/month, with zero reviews. It names 10 alternatives.",
        "label": "AlternativeTo: Patient Waitlist Management",
        "url": "https://alternativeto.net/software/patient-waitlist-management/about",
        "sourceType": "review",
        "publishedAt": "2026-02",
        "observedAt": "2026-10-08",
        "supports": "Low-price new entrants are already crowding the niche, which limits pricing.",
        "level": "context",
        "limitations": "Directory listing with no reviews. It does not show that anyone buys it. Not re-fetched on 2026-12-28 (this session’s network settings blocked page fetches); kept from the 2026-10-08 review."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "Jane’s guide says wait lists are available on all plans but wait list notifications are only on the Thrive plan and the Legacy Base and Legacy Insurance plans, and notifications cannot be sent for class or group appointments. A review site lists Thrive at $99 a month.",
        "label": "Jane guide: Setting up your wait list notifications",
        "url": "https://jane.app/guide/setting-up-your-wait-list-notifications",
        "sourceType": "vendor",
        "supports": "Confirms the October pricing and plan gating; cancellation fill remains a standard paid-tier feature.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Vendor documentation; the $99 figure came from Software Advice’s summary, not Jane’s page."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "SimplePractice’s support article says its client waitlist is available only on the Plus and Essential plans and can be viewed but not adjusted in the mobile app; no automatic open-slot notification was mentioned, and no SimplePractice feature request for it was found.",
        "label": "SimplePractice Support: client waitlist",
        "url": "https://support.simplepractice.com/hc/en-us/articles/19385683508237",
        "sourceType": "vendor",
        "supports": "The one open angle (SimplePractice lacking cancellation fill) is still unconfirmed, and no public demand for it was found.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Absence of a feature in a summary is not proof it does not exist; the full article was not read."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "Square announced waitlist automation in which clients on the waitlist with matching availability preferences are notified when an appointment is canceled or rescheduled; Acuity, Fresha and Mindbody describe similar automatic waitlist notifications.",
        "label": "Square Community: Buyer availability preferences and automation for Waitlist",
        "url": "https://community.squareup.com/t5/Product-Updates/Buyer-availability-preferences-amp-automation-for-Waitlist/bc-p/659015/highlight/true",
        "sourceType": "vendor",
        "supports": "Counterevidence: general booking tools also include automatic cancellation fill.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Post date not seen; the other vendors’ features came from the same summary."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "A user on GoHighLevel’s ideas board asks for automatic text and email notification of the next customer in line when a calendar slot opens.",
        "label": "GoHighLevel ideas: Waitlist for all calendars",
        "url": "https://ideas.gohighlevel.com/scheduling-calendar/p/waitlist-for-all-calendars",
        "sourceType": "community",
        "supports": "Some platforms still lack the feature and users ask for it, though this is not a clinic platform.",
        "level": "attention",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. One request on a marketing-agency platform; vote count and date not seen."
      }
    ],
    "sourceNote": "Refreshed on 2026-12-28 from search-result summaries only; page fetches were blocked in this run, so October entries could not be re-fetched and new entries are unverified. The sources establish that late-cancellation slot loss is real and that cancellation-fill waitlists are widely offered by incumbents and add-on vendors. No independent customer source showed unmet demand or willingness to pay for a new standalone tool.",
    "sources": [
      [
        "AAN abstract: neurology late-cancellation QI study",
        "https://aan.com/MSA/Public/Events/AbstractDetails/42212"
      ],
      [
        "Management in Healthcare (2022): refilling late cancellations",
        "https://hstalks.com/article/7336/download/"
      ],
      [
        "TealHQ job listing: Receptionist (Fac)",
        "https://www.tealhq.com/job/receptionist-fac_7ea1a99e86a82c7ef8a8ce7dc083e81006cf3"
      ],
      [
        "GetApp: Jane App user reviews summary",
        "https://www.getapp.com/healthcare-pharmaceuticals-software/a/jane-app/reviews/"
      ],
      [
        "Jane guide: wait list notifications FAQ",
        "https://jane.app/guide/wait-list-notifications-faq-troubleshooting-feature-development"
      ],
      [
        "Jane: pricing page",
        "https://jane.app/pricing"
      ],
      [
        "NexHealth: The New NexHealth Waitlist",
        "https://www.nexhealth.com/resources/the-new-nexhealth-waitlist"
      ],
      [
        "DoctorConnect: Waiting List Management feature page",
        "https://doctorconnect.net/features/waiting-list-management/"
      ],
      [
        "DoctorConnect blog: cancellation fill software compared 2026",
        "https://doctorconnect.net/best-patient-cancellation-fill-software-2026"
      ],
      [
        "AlternativeTo: Patient Waitlist Management",
        "https://alternativeto.net/software/patient-waitlist-management/about"
      ],
      [
        "Jane guide: Setting up your wait list notifications",
        "https://jane.app/guide/setting-up-your-wait-list-notifications"
      ],
      [
        "SimplePractice Support: client waitlist",
        "https://support.simplepractice.com/hc/en-us/articles/19385683508237"
      ],
      [
        "Square Community: Buyer availability preferences and automation for Waitlist",
        "https://community.squareup.com/t5/Product-Updates/Buyer-availability-preferences-amp-automation-for-Waitlist/bc-p/659015/highlight/true"
      ],
      [
        "GoHighLevel ideas: Waitlist for all calendars",
        "https://ideas.gohighlevel.com/scheduling-calendar/p/waitlist-for-all-calendars"
      ]
    ],
    "addedAt": "2026-10-07",
    "reviewedAt": "2026-12-28"
  },
  {
    "id": "field-proof",
    "name": "Fieldproof",
    "title": "Maintenance evidence that survives the handoff",
    "category": "Operations",
    "model": "B2B",
    "type": "Workflow software",
    "summary": "A lightweight repair-evidence record (photos, equipment IDs, checklist, open issues) for small property managers, competing against vendor portals already built into their property management software.",
    "buyer": "Small third-party residential property management firms (roughly 50-300 doors) that dispatch outside vendors; the owner-operator or maintenance coordinator feels the pain, the firm owner pays. Secondary pressure comes from rental owners who demand proof of repairs.",
    "problem": "Managers who take over buildings or vendors often inherit little or no maintenance history, and rental owners complain that managers bill repairs without work orders, photos, or itemized invoices. Firms hire maintenance coordinators partly to chase vendors, attach photos and documents, and close work orders only once completion is documented. The evidence shows the documentation burden is real, but it is mostly absorbed by staff time and existing software rather than a separate purchase.",
    "solution": "Manual-first: for one or two small PM firms, send vendors a no-login link per work order that requires before/after photos, an equipment label photo, a short completion checklist, and open-issue notes, then produce a one-page handoff record the PM can forward to the owner. Only build further if the record measurably reduces coordinator follow-up or owner disputes.",
    "revenue": "Hypothesis (unvalidated): $0.50-$1.00 per door per month with a ~$100/month minimum, positioned as an add-on rather than a replacement. Anchors: Property Meld lists $2.00/unit/month with a $200 monthly minimum; RentCheck sells per-door inspection plans with +$0.20/door add-ons including asset capture; CompanyCam starts at $63/month for one user. These are offers, not proof of buyers for this product.",
    "gap": "Incumbents already cover most of the workflow: AppFolio's vendor portal lets vendors add notes with up to 10 photos and mark work done; Property Meld lets vendors upload before/after photos; RentCheck offers time-stamped photos and appliance-label capture; CompanyCam sells photo documentation and shareable reports to contractors. The possible gap is narrow: firms whose PMS does not enforce photo or equipment capture at completion, and owner-facing proof of repairs for firms that want to reduce billing disputes. No source confirmed that this gap is unmet or that firms would pay separately for it.",
    "timing": "Still weak. 2026 job listings show continued hiring of maintenance coordinators for documentation work, and 2026 BiggerPockets threads show owners still asking for repair proof, but no new trigger such as regulation or a platform shift makes a standalone evidence tool newly necessary.",
    "fit": "Unconfirmed assumptions: the builder can ship a mobile-friendly no-login capture link quickly; the builder has no confirmed access to property managers or vendors; no domain experience in property maintenance is confirmed; distribution would likely require PMS integrations (AppFolio, Buildium, Rentvine) that a solo developer may not be able to obtain.",
    "risks": [
      "Feature, not product: AppFolio, Property Meld, and RentCheck already support vendor photo upload, completion status, and appliance/asset capture inside tools managers already pay for.",
      "Vendors already juggle each PM's portal; another link adds unpaid work, and the PM, not the vendor, is the buyer, so adoption depends on enforcement the PM may not want to impose.",
      "The sharpest pain observed is owner distrust of PM billing, which is a misaligned-incentive problem: PMs who bill opaquely are unlikely to buy a transparency tool.",
      "Photos do not prove a repair was done correctly; disputes may still require invoices, vendor confirmation, or tenant verification.",
      "Small firms may solve it with coordinator labor (often low-cost offshore VAs) rather than new software."
    ],
    "pilot": [
      "Interview 8-10 small PM owners or maintenance coordinators about their last three disputed or repeat-visit work orders: what was missing, who chased it, how long it took, and which PMS feature they tried. Continue only if at least half describe a recent incident their current PMS did not resolve.",
      "Audit 20 recently closed work orders with two cooperating managers; count orders missing after photos, equipment ID, or unresolved-issue notes. Stop if fewer than 25% are missing material information.",
      "Run the manual evidence link with one vendor for 30 days; success means the vendor completes it on at least 80% of jobs without reminders and the manager reports reduced follow-up time.",
      "Ask for a paid pilot (e.g., $100/month for one portfolio). Stop if no manager commits after seeing a working record."
    ],
    "assumptions": [
      "Missing evidence at handoff causes repeat visits or disputes frequent enough to justify spend; no source quantified this.",
      "Small PM firms' existing PMS configurations do not enforce photo/equipment capture; not verified.",
      "The $0.50-$1.00 per door price range is a hypothesis anchored only on competitor list prices.",
      "Vendors will complete a separate evidence link; vendor willingness is untested."
    ],
    "level": "costly-workaround",
    "verdict": "Watch",
    "verdictRationale": "Unchanged at Watch after the December 2026 refresh. Independent sources show repeated pain (owners denied photos, managers inheriting buildings with almost no records, 2026 threads where owners got photos for only some repairs) and a costly workaround (coordinators hired to chase vendors and close only documented work orders). The core capability is still offered by tools the buyer likely pays for (AppFolio vendor portal, Property Meld, RentCheck asset capture, CompanyCam), and some managers simply require photos by policy. New 2026 threads point to the owner side: absentee owners asking how to verify a manager’s repairs. That is a different buyer to test. This would move to Interview if managers on a common PMS repeatedly lose equipment history or face owner disputes their vendor portal does not fix, or if absentee owners show they pay for independent repair checks; it would move to Pass if interviews show PMS photo features are adequate.",
    "nextStep": "Ask three small PM owners or coordinators to walk through their last disputed or repeat-visit work order and show what their current PMS captured, and ask three out-of-state owners how they verified their last large repair and whether they paid anyone to check it.",
    "evidence": "Researched report",
    "status": "Pain still observed in 2026; incumbents cover the workflow; no spend for this offer",
    "evidenceLog": [
      {
        "observation": "A rental owner on BiggerPockets described repeated small repair charges ($100-$230) on statements with only one-line descriptions; industry commenters said a good PM should provide before and after photos and materials/labor breakdowns, and the owner planned to verify repairs by calling tenants.",
        "label": "BiggerPockets: 'Leaky Sink Charge on Statements' thread",
        "url": "https://www.biggerpockets.com/forums/52/topics/406994-leaky-sink-charge-on-statements?page=1",
        "sourceType": "community",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "Owners want proof of completed repairs and currently verify manually",
        "level": "repeated-pain",
        "limitations": "Single thread; exact post date not shown (page shows relative age). Pain is owner distrust of PM billing, not PM-vendor handoff. Shows no willingness to pay for a tool."
      },
      {
        "observation": "Managers interviewed said they have taken over buildings with little or no paperwork ('only one piece of paper'), and advised asking former vendors for two years of invoices to reconstruct boiler repair history.",
        "label": "Cooperator News: 'Write That Down' on missing building records",
        "url": "https://cooperatornews.com/article/write-that-down",
        "sourceType": "news",
        "publishedAt": "2013-03",
        "observedAt": "2026-10-08",
        "supports": "Maintenance history is often lost at management/vendor handoff",
        "level": "repeated-pain",
        "limitations": "Dated (2013) and focused on NYC co-ops/condos; predates current PMS vendor portals. Anecdotal manager quotes, no frequency or cost."
      },
      {
        "observation": "PadSplit's maintenance coordinator listing includes attaching photos and files to work orders, closing out vendor-submitted work orders once complete, and following up with vendors on unfinished work orders and invoices.",
        "label": "PadSplit job listing: Maintenance Coordinator",
        "url": "https://jobs.techstars.com/companies/padsplit/jobs/37401355-maintenance-coordinator-two-keys",
        "sourceType": "job",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "Firms pay staff to collect and attach work-order evidence and chase vendors",
        "level": "costly-workaround",
        "limitations": "Listing says 'Posted 6+ months ago'; pay not shown. Documentation is one duty among many; intent to hire, not a completed hire. PadSplit is a large operator, not the small-firm target."
      },
      {
        "observation": "An unnamed US property management company sought a part-time remote maintenance coordinator to log requests in AppFolio or similar, gather missing photos and details, track vendor status, and 'close tickets only after work is confirmed done and documented.'",
        "label": "OnlineJobs.ph listing: Remote Maintenance Coordinator",
        "url": "https://www.onlinejobs.ph/jobseekers/job/remote-maintenance-coordinator-1665095",
        "sourceType": "job",
        "publishedAt": "2026-06-09",
        "observedAt": "2026-10-08",
        "supports": "Documentation and vendor follow-up is handled by low-cost offshore labor alongside existing PMS",
        "level": "costly-workaround",
        "limitations": "One anonymous listing; 15 hours/week; pay shown only as '20000' with no currency. Also counterevidence: the workaround is cheap labor, which a tool must beat."
      },
      {
        "observation": "AppFolio’s vendor portal lets vendors add notes with up to 10 photos per note, upload invoices, and mark work complete. No source in the December 2026 recheck said photos can be made mandatory before a work order is closed.",
        "label": "AppFolio help: Vendor Portal",
        "url": "https://www.appfolio.com/help/vendor-portal",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-12-21",
        "supports": "Counterevidence: the dominant PMS already provides vendor photo and completion capture",
        "level": "context",
        "limitations": "Rechecked 2026-12-21 only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Absence of a mandatory-photo setting in search results is not proof it does not exist."
      },
      {
        "observation": "Property Meld lists a Core plan reported at $1.60 per door per month with a $160 monthly minimum, an Ops plan at $2.00 per unit per month, and custom Enterprise pricing for portfolios up to 50,000 units; billing tracks active units each month.",
        "label": "Property Meld: pricing page",
        "url": "https://propertymeld.com/pricing/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-12-21",
        "supports": "Price anchor for maintenance coordination software and evidence of a well-established incumbent",
        "level": "context",
        "limitations": "Rechecked 2026-12-21 only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Core price comes from third-party aggregators and a Property Meld page; G2 says the vendor provides no pricing and one audit says purchase paths lead to a sales call. A list price is an offer, not proof of customers."
      },
      {
        "observation": "RentCheck prices per door with a door-count calculator and lists Asset Capture, which turns photos of appliance labels into searchable model and serial data tied to the unit, as an upgrade rather than a base feature. Third-party listings put a Professional tier at $1.00-1.25 per unit per month.",
        "label": "RentCheck: pricing page and asset capture feature",
        "url": "https://www.getrentcheck.com/pricing",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-12-21",
        "supports": "Counterevidence: equipment identification and photo evidence are already sold as small per-door add-ons",
        "level": "context",
        "limitations": "Rechecked 2026-12-21 only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Official per-door amounts were not visible; third-party prices are unconfirmed. Focused on inspections, not vendor completion."
      },
      {
        "observation": "CompanyCam lists Core at $63/month (1 user), Crew at $129/month (3 users), Scale at $199/month, billed annually, with job photo reports, live client updates, and client/subcontractor access.",
        "label": "CompanyCam: pricing page",
        "url": "https://companycam.com/pricing",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "Contractor-side photo documentation with shareable reports already exists and is sold to the vendor, not the PM",
        "level": "context",
        "limitations": "Contractor-oriented; does not mention property managers specifically or equipment tracking. Price is an offer, not evidence of PM demand."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "An owner says three items needed work and the property manager sent photos for only two; the missing one was drywall damaged by a leak. A commenter says the gap could support a complaint or small-claims case if the work was paid for and not done.",
        "label": "BiggerPockets: Property Manager is not who I thought. Now what?",
        "url": "https://www.biggerpockets.com/posts/7342750",
        "sourceType": "community",
        "publishedAt": "2026",
        "supports": "Owner-side demand for repair proof continues in 2026.",
        "level": "repeated-pain",
        "limitations": "Rechecked 2026-12-21 only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Single thread; exact date and resolution not seen; legal comments are forum opinion."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "An owner with a Kansas City rental, living in St. Louis, says costly surprises led them to ask whether owners would pay about $100-150 for an independent local tradesperson to inspect any repair over $1,500 within 48 hours. Replies say paid checks make most sense for repeat repairs and suggest free checks such as looking up city permits.",
        "label": "BiggerPockets: Out-of-state with a PM? How do you check big repairs?",
        "url": "https://www.biggerpockets.com/posts/7329527",
        "sourceType": "community",
        "publishedAt": "2026",
        "supports": "Absentee owners want independent proof of repairs; the question tests willingness to pay for verification.",
        "level": "repeated-pain",
        "limitations": "Rechecked 2026-12-21 only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. The post reads like an idea-validation question; no one reported paying. Date not seen precisely."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "An attorney asks whether owners could show, months later, when an issue was reported, how they responded and what work was done. Replies stress keeping invoices, photos and messages together with consistent file names; a follow-up post suggests texting the tenant 30 days after a repair and saving the reply.",
        "label": "BiggerPockets: You handled the repair. Could you show what happened later?",
        "url": "https://www.biggerpockets.com/posts/7330620",
        "sourceType": "community",
        "publishedAt": "2026",
        "supports": "Repair records matter later in disputes; current practice is folders and habits, not a dedicated tool.",
        "level": "attention",
        "limitations": "Rechecked 2026-12-21 only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Content-style post by a professional; partial text only."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "A property management company’s 2026 newsletter to its vendors lists before-and-after photos as required on all work orders.",
        "label": "Property manager’s Spring 2026 vendor newsletter",
        "url": "https://irp.cdn-website.com/6a0d6c8f/files/uploaded/Spring+Vendor+Newsletter+-+2026.pdf",
        "sourceType": "customer",
        "publishedAt": "2026",
        "supports": "Some managers enforce photo evidence by policy, suggesting an enforcement rather than a tool gap.",
        "level": "attention",
        "limitations": "Rechecked 2026-12-21 only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Company not identified in the summary; unclear which software it uses or how it enforces the rule."
      }
    ],
    "sourceNote": "Refreshed 2026-12-21: Property Meld, AppFolio and RentCheck entries were rechecked, and four new entries were added, all from search-result summaries because page fetches failed in this run. Entries with an October 2026 observedAt (the 2013 BiggerPockets and Cooperator items, both job listings, CompanyCam) were not rechecked, so CompanyCam prices may be out of date. The sources establish missing repair evidence and paid coordinator labor, but also that major platforms already offer vendor photo upload and asset capture; no source shows anyone paying for a standalone evidence layer.",
    "sources": [
      [
        "BiggerPockets: 'Leaky Sink Charge on Statements' thread",
        "https://www.biggerpockets.com/forums/52/topics/406994-leaky-sink-charge-on-statements?page=1"
      ],
      [
        "Cooperator News: 'Write That Down' on missing building records",
        "https://cooperatornews.com/article/write-that-down"
      ],
      [
        "PadSplit job listing: Maintenance Coordinator",
        "https://jobs.techstars.com/companies/padsplit/jobs/37401355-maintenance-coordinator-two-keys"
      ],
      [
        "OnlineJobs.ph listing: Remote Maintenance Coordinator",
        "https://www.onlinejobs.ph/jobseekers/job/remote-maintenance-coordinator-1665095"
      ],
      [
        "AppFolio help: Vendor Portal",
        "https://www.appfolio.com/help/vendor-portal"
      ],
      [
        "Property Meld: pricing page",
        "https://propertymeld.com/pricing/"
      ],
      [
        "RentCheck: pricing page and asset capture feature",
        "https://www.getrentcheck.com/pricing"
      ],
      [
        "CompanyCam: pricing page",
        "https://companycam.com/pricing"
      ],
      [
        "BiggerPockets: Property Manager is not who I thought. Now what?",
        "https://www.biggerpockets.com/posts/7342750"
      ],
      [
        "BiggerPockets: Out-of-state with a PM? How do you check big repairs?",
        "https://www.biggerpockets.com/posts/7329527"
      ],
      [
        "BiggerPockets: You handled the repair. Could you show what happened later?",
        "https://www.biggerpockets.com/posts/7330620"
      ],
      [
        "Property manager’s Spring 2026 vendor newsletter",
        "https://irp.cdn-website.com/6a0d6c8f/files/uploaded/Spring+Vendor+Newsletter+-+2026.pdf"
      ]
    ],
    "addedAt": "2026-10-07",
    "reviewedAt": "2026-12-21"
  },
  {
    "id": "returns-intake",
    "name": "Return Desk",
    "title": "A returns intake desk for small equipment brands",
    "category": "Commerce",
    "model": "B2B",
    "type": "Managed service",
    "summary": "Collect the evidence and troubleshooting steps needed to route warranty claims quickly.",
    "buyer": "Small hardware or equipment brands with a growing support queue.",
    "problem": "Warranty requests arrive without serial numbers, useful photos, or a clear fault description. Support staff repeatedly ask for the same missing information before they can make a decision.",
    "solution": "A branded intake flow plus a staffed triage desk following the brand’s approved troubleshooting and warranty rules. Deliver a complete case to the decision maker; never invent eligibility or promise refunds.",
    "revenue": "Test a monthly minimum plus a per-completed-case fee. Separate straightforward intake from skilled technical diagnosis.",
    "gap": "Hypothesis: smaller brands will buy a specialized intake service rather than hire another support agent or configure a larger support system.",
    "risks": [
      "Product-specific training can consume the margin.",
      "Poor troubleshooting can frustrate customers or cause unsafe use.",
      "Seasonal or batch defects can cause sudden demand spikes."
    ],
    "pilot": [
      "Choose one brand and one product line.",
      "Review fifty historical cases and define an approved intake checklist.",
      "Run a paid pilot measuring case completeness, resolution time, escalations, and cost."
    ],
    "timing": "Start with a brand that has an established product and repeatable support volume.",
    "evidence": "Concept brief",
    "status": "Unvalidated hypothesis",
    "addedAt": "2026-10-07"
  },
  {
    "id": "grant-calendar",
    "name": "Grant Trail",
    "title": "Post-award obligation register for small nonprofits",
    "category": "Operations",
    "model": "B2B",
    "type": "Workflow software",
    "summary": "A shared register of grant reporting obligations, owners, and supporting evidence for nonprofits that have outgrown a spreadsheet but not reached a full grants platform.",
    "buyer": "Executive directors or development/operations leads at small nonprofits (roughly 5-20 active foundation and government grants, no dedicated grants manager). The executive director usually both feels the pain and approves spend.",
    "problem": "Each award adds interim reports, final reports, budget tracking and compliance terms that small teams track in spreadsheets, calendars, or ad-hoc Airtable/Asana setups. Practitioners describe deadlines slipping and smaller funders 'slipping through the cracks', and organizations large enough to hire are posting roles whose core duty is a master calendar of post-award deadlines. CEP grantee data puts reporting and monitoring at about 8 hours per grant per year, so the cost per grant is modest; the larger risk is a missed or under-documented report.",
    "solution": "Start manual: read each award letter, build a confirmed obligation register (due dates, required content, budget lines, owner, internal buffer date), and send reminders plus a pre-report evidence checklist. Deliver it as a lightweight shared tool or a structured Airtable/Sheets base. Only productize after several organizations renew.",
    "revenue": "Hypothesis (untested): $30-$80/month or a $300-$800 annual subscription, plus an optional one-time setup service (assumption: $250-$750 per organization for award-letter intake). Anchors: Instrumentl Discover $299/month annual and Pre-Award (with award-letter deadline extraction) $499/month annual; Fluxx Grantseeker core is free with a $24.99/month premium tier (2019 announcement). Those anchors put a hard ceiling on price and a free floor.",
    "gap": "Alternatives: spreadsheets and free templates (Airtable, Holdings), Grantseeker with a free tier for unlimited grants, Bloomerang’s grant module, Instrumentl (Award Assistant from $499/month annually), Grantable, OpenGrants, and hired grants staff or consultants. Foundant retired GrantHub on 2026-01-31, and in the 2026 refresh, roundups name Grantseeker.io’s free tier as the GrantHub replacement for small shops. The hoped-for gap (an affordable post-award register for organizations that do not want a prospecting suite) now looks covered by free tools.",
    "timing": "Weak. GrantHub’s January 2026 sunset was the trigger, and by December 2026 free and paid replacements had courted its users for nearly a year. No evidence found that reporting burdens on small private-grant recipients are increasing.",
    "fit": "Unconfirmed assumptions: the builder (solo software developer) has no confirmed nonprofit or grants-management experience, no confirmed access to executive directors, and limited capital. Building a simple register is technically easy. The hard parts are reaching price-sensitive buyers and reading award terms accurately, which needs domain knowledge or a partner.",
    "risks": [
      "Free and low-cost alternatives already cover deadline tracking: Grantseeker’s free tier (unlimited grants per listings), Airtable and spreadsheet templates, and grant modules in donor CRMs like Bloomerang.",
      "Instrumentl, a well-funded incumbent, already offers award-letter deadline and requirement extraction and targeted GrantHub migrants.",
      "Small nonprofits are price-sensitive and per-grant reporting time is modest (about 8 hours per grant per year in CEP data), which weakens a willingness-to-pay case.",
      "Funder requirements vary by award; a register that misreads terms creates liability.",
      "Most direct pain signals are indirect (a third-party summary of Reddit posts, job postings at mid-size organizations); no small-nonprofit buyer was observed paying specifically for a post-award register."
    ],
    "pilot": [
      "Interview 10 executive directors or development leads at nonprofits with 5-20 active grants (including former GrantHub users). Ask about the last report that was late or rushed, what it cost, and what they use now. Continue only if 5+ describe a recent incident and 3+ are unhappy with their current tool.",
      "Offer a paid manual setup ($250-$750 assumption): review award letters for 3 organizations and deliver a confirmed obligation register with reminders. Success: 3 paid setups within 6 weeks. Stop: fewer than 2 pay, or buyers say a free template is enough.",
      "Run one full reporting cycle for paying pilots. Measure missed requirements, preparation hours versus their prior report, and whether they agree to a paid annual renewal. Stop if fewer than half would renew at the hypothesized price."
    ],
    "assumptions": [
      "The target segment (5-20 active grants, no grants manager) is large enough and reachable; no count was found.",
      "Price ranges for subscription and setup are hypotheses, not observed willingness to pay.",
      "Grantseeker’s free-tier limits are as described in listings; listings conflict.",
      "The Reddit quotes summarized by a third-party page are accurate and representative; they were not fetched directly."
    ],
    "level": "existing-spend",
    "verdict": "Pass",
    "verdictRationale": "Changed from Watch to Pass in the December 2026 refresh. Spend on post-award compliance exists, mostly as staff time at mid-size organizations and as paid suites priced well above small budgets. The October report said this would move to Pass if former GrantHub users were well served by free or existing tools; 2026 roundups now name Grantseeker.io’s free tier (unlimited grants) as the GrantHub replacement, free templates cover the register, and Instrumentl courted the same users. Direct small-nonprofit pain is still visible only second-hand. This would reopen only if first-hand sources showed small nonprofits leaving free tools or paying consultants specifically for post-award tracking.",
    "nextStep": "Shelve. Revisit only if Grantseeker drops its free tier or nonprofit forums show small shops paying for post-award tracking.",
    "evidence": "Researched report",
    "status": "Adjacent spend exists; free tools now court the displaced GrantHub users",
    "evidenceLog": [
      {
        "observation": "Instrumentl lists Discover at $299/month billed annually ($349 monthly, up to 3 users), Pre-Award at $499/month annually ($579 monthly) including Award Assistant, which extracts deadlines and requirements from award letters, and Full Lifecycle at $999/month annually ($1,159 monthly).",
        "label": "Instrumentl: pricing page",
        "url": "https://www.instrumentl.com/pricing",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-12-21",
        "supports": "Price anchors, and the counterevidence that an incumbent already automates award-letter obligation extraction.",
        "level": "context",
        "limitations": "Rechecked 2026-12-21 only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Figures come from the pricing page summary and third-party trackers checked between June and November 2026; older pages still show retired $179 and $299 plan names."
      },
      {
        "observation": "Instrumentl’s GrantHub migration page is still headed “103 GrantHub users have already moved—will you be ready before January 31, 2026?” and elsewhere claims 93+ switchers; it offered 25% off for subscribing before December 31, 2025.",
        "label": "Instrumentl: GrantHub migration page",
        "url": "https://www.instrumentl.com/granthub-migration",
        "sourceType": "vendor",
        "publishedAt": "2025",
        "observedAt": "2026-12-21",
        "supports": "Timing: GrantHub's sunset displaced small-shop users, and an incumbent actively competed for them.",
        "level": "context",
        "limitations": "Rechecked 2026-12-21 only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Vendor claim; the switcher count is unaudited and the page has not been updated since the sunset."
      },
      {
        "observation": "A grant software guide says Foundant's GrantHub, 'one of the most-recommended affordable options for small-shop grant tracking', has been discontinued. It notes many small nonprofits 'run happily for years on a discovery subscription plus a disciplined tracking spreadsheet' and that manual tracking breaks as volume grows.",
        "label": "Beancount.io blog: small-nonprofit grant software guide",
        "url": "https://beancount.io/blog/2026/09/18/grant-management-software-small-nonprofits-fluxx-instrumentl-smartsimple-granthub-guide",
        "sourceType": "research",
        "publishedAt": "2026-09-18",
        "observedAt": "2026-10-08",
        "supports": "Gap after GrantHub, and the counterevidence that spreadsheets suffice for many small nonprofits.",
        "level": "context",
        "limitations": "Written by an accounting-software vendor's blog. Opinion, not survey data. The page itself shows no date; the date comes from the URL."
      },
      {
        "observation": "Fluxx announced Grantseeker Premium at $24.99/month while stating it 'remains committed to offering the core components of Grantseeker for free.' The current product page positions Grantseeker for organizations with 10-50+ active grants and lists calendar views of deadlines, tasks and ownership.",
        "label": "Fluxx: Grantseeker premium announcement",
        "url": "https://www.fluxx.io/blog/announcing-grantseeker-prospecting-and-premium-features",
        "sourceType": "vendor",
        "publishedAt": "2019-10-24",
        "observedAt": "2026-10-08",
        "supports": "Counterevidence: a free or very low-cost deadline-tracking alternative exists, which caps pricing.",
        "level": "context",
        "limitations": "The 2019 pricing may have changed; the current product page lists no price and offers only demos."
      },
      {
        "observation": "Bloomerang's grant management feature lets users track deadlines, 'Create and assign tasks for deadlines, reports, and check-ins', set reminders for reports, and store proposals and reports centrally.",
        "label": "Bloomerang: grant management feature page",
        "url": "https://bloomerang.com/features/grant-management",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "Counterevidence: donor CRMs that small nonprofits already pay for are bundling report-deadline tracking.",
        "level": "context",
        "limitations": "Marketing page with no pricing or usage data. Depth of post-award features is not shown."
      },
      {
        "observation": "A third-party app-idea page summarizes Reddit posts about grant deadline pain, including r/nonprofit threads 'How do you keep track of deadlines for multi-year...' ('Smaller family/local foundations have been slipping through the cracks', 21 comments) and 'we don't have a system in place to keep track of reporting and often fall behind', plus an r/grantwriting thread on software for reminders that reporting is due.",
        "label": "Webmatrices: GrantClock app idea (Reddit summary)",
        "url": "https://webmatrices.com/app-ideas/grant-clock",
        "sourceType": "community",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "Repeated pain: independent practitioners report losing track of grant reporting deadlines.",
        "level": "attention",
        "limitations": "Second-hand: the Reddit threads could not be fetched (reddit.com blocked for the fetch tool) and were not verified. Points and comment counts are small, post dates are not given, and some quotes concern application deadlines rather than post-award reports. Another builder has pitched the same idea."
      },
      {
        "observation": "In an Airtable Community nonprofits thread (June 2026), one practitioner tracks deadlines for LOIs, proposals, interim reports and final reports in Airtable, with a Zapier link to Asana for reminders, and notes the Zapier connection breaks often.",
        "label": "Airtable Community: grant management thread",
        "url": "https://community.airtable.com/nonprofits-85/anyone-use-airtable-to-manage-grant-applications-and-programmes-48141",
        "sourceType": "community",
        "publishedAt": "2026-06-04",
        "observedAt": "2026-10-08",
        "supports": "Workaround: small teams stitch together general tools to track interim and final reporting deadlines.",
        "level": "repeated-pain",
        "limitations": "One practitioner; other replies are consultants or vendors. The original poster is a grant-giving charity, not a grant recipient. The thread shows a workaround, not its cost or dissatisfaction strong enough to switch."
      },
      {
        "observation": "The Hastings Center posted a part-time (20-30% or consulting) Grants Manager role to manage grants pre- to post-award, oversee grant reporting, review award letters and grant agreements, and track multi-year grants, with occasional evening and weekend work to meet grant deadlines.",
        "label": "The Hastings Center: part-time Grants Manager job description",
        "url": "https://www.thehastingscenter.org/wp-content/uploads/Grants-Manager-Job-Desc.pdf",
        "sourceType": "job",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "Existing spend: smaller organizations budget fractional staff time for post-award tracking and reporting.",
        "level": "existing-spend",
        "limitations": "A job post shows intent to spend, not a hire. Undated. A research institute with federal grants, not a typical small community nonprofit. Salary not stated."
      },
      {
        "observation": "Meals On Wheels of Tarrant County is hiring a full-time Funding & Compliance Coordinator for 'post-award grant monitoring, tracking, and reporting', time-sensitive monthly grant billings and audit preparation, using Excel and Access.",
        "label": "Meals On Wheels of Tarrant County: Funding & Compliance Coordinator job",
        "url": "https://mealsonwheels.org/careers/funding-compliance-coordinator",
        "sourceType": "job",
        "publishedAt": null,
        "observedAt": "2026-10-08",
        "supports": "Existing spend on staff for post-award tracking; the tools named are spreadsheets and databases rather than a grants platform.",
        "level": "existing-spend",
        "limitations": "A mid-size organization, larger than the target buyer. Undated; salary not listed. Shows intent to hire, not software spend."
      },
      {
        "observation": "CEP's Grantee Perception Report data shows grantees estimate about 8 hours per year on monitoring, reporting and evaluation for the typical grant, and often 30+ hours over a grant's lifetime.",
        "label": "Center for Effective Philanthropy: blog on reporting requirements",
        "url": "https://cep.org/blog/why-do-we-bother-the-tragedy-of-foundation-reporting-requirements/",
        "sourceType": "research",
        "publishedAt": "2021-11-10",
        "observedAt": "2026-10-08",
        "supports": "Sizing the cost of the workflow: the per-grant time burden is real but modest.",
        "level": "costly-workaround",
        "limitations": "Self-estimates from 2021 that include writing and evaluation, not only tracking. Not specific to small nonprofits, and it does not measure missed deadlines."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "Foundant says it chose to sunset GrantHub and GrantHub Pro on January 31, 2026 and no longer serves those users with the software.",
        "label": "Foundant: GrantHub sunset notice",
        "url": "https://www.foundant.com/?p=64",
        "sourceType": "vendor",
        "publishedAt": "2026",
        "supports": "Confirms the displacement of small-shop GrantHub users.",
        "level": "context",
        "limitations": "Rechecked 2026-12-21 only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. URL is a short WordPress link; exact page title not seen."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "A 2026 roundup lists Grantseeker.io for GrantHub migrants and small organizations, with a free tier, alongside Grantable and Instrumentl. Another roundup in the same results says Grantseeker.io was positioned explicitly as the GrantHub replacement with a free tier for unlimited users and unlimited grants.",
        "label": "Grantsights: best grant management software for nonprofits 2026",
        "url": "https://grantsights.com/blog/best-grant-management-software-2026",
        "sourceType": "vendor",
        "publishedAt": "2026",
        "supports": "Counterevidence: a free tool is already aimed at the displaced GrantHub segment.",
        "level": "context",
        "limitations": "Rechecked 2026-12-21 only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Affiliate-style content; it lists Instrumentl at roughly $179/month, an outdated price. The second roundup’s URL could not be identified from the summary."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "GetApp listings describe a free Basic plan with unlimited grants and tasks and a Premium plan at $14.99/month that adds email deadline notifications and calendar integration. Another GetApp listing says Fluxx Grantseeker starts at $6,000 a year, scaled by grant volume.",
        "label": "GetApp: Grantseeker listing",
        "url": "https://www.getapp.com/nonprofit-software/a/grantseeker/",
        "sourceType": "review",
        "publishedAt": null,
        "supports": "Free and cheap deadline tracking still exists, though terms are unclear.",
        "level": "context",
        "limitations": "Rechecked 2026-12-21 only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. GetApp pages conflict with each other and with Capterra (which shows deadline emails on the $0 plan); it is unclear which listing is current or whether Grantseeker.io and Fluxx Grantseeker are the same product."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "A free downloadable tracker covers per-grant budget versus actual, reporting deadlines, a deliverables checklist and a compliance log.",
        "label": "Holdings: free grant management tracker template",
        "url": "https://getholdings.com/downloads/nonprofit-grant-management-guide/grant-management-tracker.pdf",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Counterevidence: free templates cover the post-award register itself.",
        "level": "context",
        "limitations": "Rechecked 2026-12-21 only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Vendor lead magnet; usage unknown."
      }
    ],
    "sourceNote": "Refreshed 2026-12-21: Instrumentl pricing and the GrantHub migration page were rechecked, and four new entries were added, all from search-result summaries because page fetches failed in this run. Entries with an October 2026 observedAt (Fluxx, Bloomerang, Beancount, Webmatrices, Airtable, both job posts, CEP) were not rechecked. The sources show that paid tools and staff roles exist for post-award tracking and that practitioners lose track of deadlines. They do not show small nonprofits paying for a separate post-award register over free tools, and the most direct community evidence is second-hand.",
    "sources": [
      [
        "Instrumentl: pricing page",
        "https://www.instrumentl.com/pricing"
      ],
      [
        "Instrumentl: GrantHub migration page",
        "https://www.instrumentl.com/granthub-migration"
      ],
      [
        "Beancount.io blog: small-nonprofit grant software guide",
        "https://beancount.io/blog/2026/09/18/grant-management-software-small-nonprofits-fluxx-instrumentl-smartsimple-granthub-guide"
      ],
      [
        "Fluxx: Grantseeker premium announcement",
        "https://www.fluxx.io/blog/announcing-grantseeker-prospecting-and-premium-features"
      ],
      [
        "Bloomerang: grant management feature page",
        "https://bloomerang.com/features/grant-management"
      ],
      [
        "Webmatrices: GrantClock app idea (Reddit summary)",
        "https://webmatrices.com/app-ideas/grant-clock"
      ],
      [
        "Airtable Community: grant management thread",
        "https://community.airtable.com/nonprofits-85/anyone-use-airtable-to-manage-grant-applications-and-programmes-48141"
      ],
      [
        "The Hastings Center: part-time Grants Manager job description",
        "https://www.thehastingscenter.org/wp-content/uploads/Grants-Manager-Job-Desc.pdf"
      ],
      [
        "Meals On Wheels of Tarrant County: Funding & Compliance Coordinator job",
        "https://mealsonwheels.org/careers/funding-compliance-coordinator"
      ],
      [
        "Center for Effective Philanthropy: blog on reporting requirements",
        "https://cep.org/blog/why-do-we-bother-the-tragedy-of-foundation-reporting-requirements/"
      ],
      [
        "Foundant: GrantHub sunset notice",
        "https://www.foundant.com/?p=64"
      ],
      [
        "Grantsights: best grant management software for nonprofits 2026",
        "https://grantsights.com/blog/best-grant-management-software-2026"
      ],
      [
        "GetApp: Grantseeker listing",
        "https://www.getapp.com/nonprofit-software/a/grantseeker/"
      ],
      [
        "Holdings: free grant management tracker template",
        "https://getholdings.com/downloads/nonprofit-grant-management-guide/grant-management-tracker.pdf"
      ]
    ],
    "addedAt": "2026-10-07",
    "reviewedAt": "2026-12-21"
  },
  {
    "id": "lesson-loop",
    "name": "Lesson Loop",
    "title": "A practice planner for adult music students",
    "category": "Education",
    "model": "B2C",
    "type": "Consumer software",
    "summary": "Turn a teacher’s lesson notes into a realistic weekly practice routine.",
    "buyer": "Adult learners taking regular private music lessons.",
    "problem": "Students leave lessons with several things to practice but little guidance on how to fit them into short sessions. By the next lesson, they have repeated familiar pieces and avoided difficult exercises.",
    "solution": "Students or teachers enter lesson goals and available practice time. The planner creates short sessions, records what felt difficult, and summarizes questions for the next lesson. Start with user-entered instructions rather than automated performance grading.",
    "revenue": "Test a low-cost student subscription or a teacher plan covering invited students.",
    "gap": "Hypothesis: continuity between lessons matters more to this segment than a broad library of video instruction.",
    "risks": [
      "Students may abandon planning tools as quickly as they abandon practice.",
      "Teachers may not want another administrative task.",
      "A generic checklist or existing practice app may be sufficient."
    ],
    "pilot": [
      "Recruit ten adult learners through two teachers.",
      "Run a four-week manual practice planning pilot.",
      "Measure repeat use, practice completion, teacher feedback, and willingness to pay."
    ],
    "timing": "Target learners already paying for lessons; motivation and willingness to spend are still hypotheses to test.",
    "evidence": "Concept brief",
    "status": "Unvalidated hypothesis",
    "addedAt": "2026-10-07"
  },
  {
    "id": "care-handoff",
    "name": "Care Handoff",
    "title": "A shared task handoff for family caregivers",
    "category": "Healthcare",
    "model": "B2C",
    "type": "Consumer software",
    "summary": "Help families coordinate practical caregiving tasks without losing context in a group chat.",
    "buyer": "Families sharing responsibility for an older relative’s everyday support.",
    "problem": "Appointments, groceries, transport, and household tasks pass through group messages. People cannot tell what has been handled, what changed, or who is responsible next.",
    "solution": "A shared task board and brief handoff log with owners, dates, and confirmed completion. Keep the first version focused on practical coordination rather than medical advice or medication decisions.",
    "revenue": "Test a family subscription, while exploring whether a care organization is a better paying customer.",
    "gap": "Hypothesis: a focused handoff workflow is useful enough to displace a family group chat and shared calendar.",
    "risks": [
      "Consumer willingness to pay may be weak.",
      "Sensitive family information requires careful privacy design.",
      "All participating caregivers must adopt the workflow for it to be useful."
    ],
    "pilot": [
      "Interview families about a recent missed handoff.",
      "Run a two-week coordination pilot with five households.",
      "Measure active participation, duplicate work, missed tasks, and willingness to continue paying."
    ],
    "timing": "Recruit around a clear coordination transition, such as a new caregiver joining the family routine.",
    "evidence": "Concept brief",
    "status": "Unvalidated hypothesis",
    "addedAt": "2026-10-07"
  },
  {
    "id": "distributor-deduction-disputes",
    "name": "Chargeback Check",
    "title": "Distributor deduction reconciliation for emerging food brands",
    "category": "Food and beverage",
    "model": "B2B",
    "type": "Workflow software",
    "summary": "A tool that matches UNFI and KeHE deductions to orders and flags disputable ones before dispute windows close. The pain is real and costly for small natural food brands, but funded software and done-for-you recovery services already target it, and every source in this report was seen only as a search summary.",
    "buyer": "Founders, operations leads or part-time bookkeepers at emerging natural and specialty food and beverage brands selling through UNFI and KeHE, roughly at the stage before they have a finance team. The founder usually approves spend; a bookkeeper or contractor does the work.",
    "problem": "Distributors net deductions (chargebacks, promotional billbacks, spoilage, shortages, fees) against invoices, often leaving small brands paid far less than they invoiced. Founders and advisors describe (per search summaries, unverified) payouts of $21,000 on $32,000 invoiced and $13,345 on $68,267 invoiced, although much of those gaps were agreed fees or legitimate returns. One brand posted a part-time contract role to validate each charge against POs, invoices and EDI data because its deductions were unclear, unreconciled and sometimes overstated. Two suppliers have sued UNFI over deductions. Disputes need documentation and are time-limited, so unreviewed invalid deductions are lost.",
    "solution": "If pursued at all: a low-cost, self-serve reconciliation tool for brands under roughly $1-2M in distributor sales. It would import distributor deduction exports and EDI/PO data, auto-match each deduction to an order and promotion, flag likely-invalid items such as duplicates and shortages, track dispute deadlines, and assemble the backup document packet. The brand files the dispute itself. No commission on recoveries.",
    "revenue": "Hypothesis (unvalidated): $49-149 per month flat for brands too small to want a commission-based service. No price for comparable deduction software was verified. Glimpse charges a monthly fee plus an unpublished commission; Promomash and Vividly price by volume or quote. The True Sea Moss contract role (about 15-20 hours per week) suggests the manual alternative costs more than this band, but its pay was not seen.",
    "gap": "Alternatives: done-for-you services and software (Glimpse, Promomash CPGenius Deductions, Margin Wizard, Floret, Vividly, SPS Commerce/SupplyPike revenue recovery, ValenceIntel), deductions consultants (one ex-UNFI founder runs Natural Food Ally), part-time contractors, spreadsheets, free guides from SPS/SupplyPike and Foodbevy, and accepting the losses. KeHE's reported small-supplier administrative allowance program may also bundle some launch fees. The only possible gap seen is the smallest brands, whose invalid-deduction dollars may be too small for commission-based services to pursue. That gap was not confirmed with customers, and Floret's free pilot and Glimpse's discounts suggest vendors already court small brands.",
    "timing": "Mixed. Lawsuits against UNFI and a reported $10M round for Glimpse in 2025 (search summary, unverified) show the problem is getting attention. The same attention has drawn several funded entrants and an EDI incumbent, so the window for a new solo product looks to be closing rather than opening.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer. Natural-foods industry experience, access to brand founders, familiarity with KeHE Connect and UNFI supplier portals and EDI data, and capital are all unconfirmed. Whether distributor portals offer clean data exports is unverified, so the product may depend on manual uploads.",
    "risks": [
      "Crowded, funded competition: Glimpse ($10M Series A and 125+ brands claimed, per search summaries, unverified), Promomash, Vividly, Margin Wizard, Floret, and SPS Commerce/SupplyPike already address distributor deductions.",
      "Buyers may prefer done-for-you recovery: a commission-only or low-fee service that files disputes for them beats a tool that still requires their time.",
      "Recoverable value may be small: much of the reported payout gap is agreed fees, allowances, spoilage and retailer returns, not invalid deductions, so the dollars a tool could recover for a small brand may not justify a subscription.",
      "Data access: deduction data lives in distributor portals with changing formats and unverified export options; integration upkeep could be heavy for one developer.",
      "Evidence quality: every source in this report was seen only through search summaries because page fetching failed, so quotes and figures are unverified.",
      "No independent customer complaints about existing deduction tools were found."
    ],
    "pilot": [
      "Before building, verify the sources by reading the pages directly, then interview 6 founders or bookkeepers of brands with under $2M in UNFI/KeHE sales. Ask about the last payout they reconciled, hours spent, dollars disputed and recovered, and whether they have tried Glimpse, Floret or Promomash. Stop if 4 of 6 already use a service or report under $500 per month of invalid deductions.",
      "If a segment survives, run a 4-week concierge test: reconcile 2-3 brands' last 90 days of deductions by hand from their exports and produce a dispute packet. Success means at least $1,000 in disputable deductions identified per brand and 2 brands agreeing in writing to pay at least $79 per month. Stop if fewer than 2 brands find disputable items worth more than the fee."
    ],
    "assumptions": [
      "The $49-149 per month price is a hypothesis, not observed willingness to pay.",
      "That the smallest brands are underserved by commission-based services is inferred, not confirmed.",
      "The 2-3% (and 3% of turnover) invalid-deduction figures come from vendors and one employer and are unverified.",
      "It is assumed brands can export deduction and order data in a usable form without portal scraping.",
      "All quoted figures were seen in search summaries only and must be re-verified against the original pages."
    ],
    "level": "costly-workaround",
    "verdict": "Pass",
    "verdictRationale": "The problem is real and costly. A brand is paying for a part-time contractor to validate and dispute UNFI and KeHE deductions, founders describe large invoice-to-payout gaps, and two suppliers have sued UNFI. But the workflow is already the target of a venture-funded specialist (Glimpse), several trade-spend platforms (Promomash, Vividly, Margin Wizard, Floret) and an EDI incumbent (SPS Commerce/SupplyPike), several of which offer free pilots, discounts or commission pricing that suits small brands. A solo developer without industry access would be entering late with a self-serve tool that still asks founders for time, and no customer evidence showed that existing options fail. Confidence is limited because every source was seen only via search summaries. This would move to Watch or Interview with verified evidence that sub-$1M brands are turned away by or dissatisfied with current services, plus direct access to a founder community.",
    "nextStep": "Shelve. If revisiting, first re-fetch the job post, both Grocery Dive articles and the Foodbevy podcast to verify the figures, then look for founder complaints about Glimpse or Promomash pricing or minimums in natural-foods founder communities.",
    "evidence": "Researched report",
    "status": "Costly pain confirmed by a job post and lawsuits; crowded with funded vendors; sources unverified",
    "sourceNote": "Page fetching failed for every site during this run (DNS errors from the fetch tool and proxy refusals for direct requests), so all ten entries rely on search-result summaries and are labeled unverified. They show that distributor deductions cost small food brands real money and staff time, and that multiple funded vendors and services already sell reconciliation and recovery. No independent source showed unmet demand for a new self-serve tool. A link check on 2026-10-09 found 6 of the 10 remaining source pages load (the rest block automated requests); page contents were not re-read. Entries whose pages returned 404 were removed.",
    "addedAt": "2026-10-09",
    "reviewedAt": "2026-10-09",
    "sources": [
      [
        "Djinni job post: Distributor Deductions and Chargeback Specialist (UNFI / KeHE)",
        "https://djinni.co/jobs/831947-distributor-deductions-and-chargeback-special/"
      ],
      [
        "Foodbevy Startup To Scale podcast, ep. 98: distributor deductions and chargebacks",
        "https://podcast.foodbevy.com/1832151/episodes/12408975-98-breaking-down-distributor-deductions-and-chargebacks"
      ],
      [
        "The Good Food CFO: KeHE Uncovered case study",
        "https://thegoodfoodcfo.substack.com/p/kehe-uncovered-real-case-study-of-3a6"
      ],
      [
        "Grocery Dive: class action over UNFI supplier deductions",
        "https://www.grocerydive.com/news/unfi-class-action-lawsuit-payment-discounts-grocery-natural-foods/732132/"
      ],
      [
        "Grocery Dive: Omaha Industries sues UNFI over chargebacks",
        "https://www.grocerydive.com/news/omaha-sues-grocery-distributor-unfi-chargebacks-giant-food/705044/"
      ],
      [
        "Food Industry Executive: Glimpse raises $10M for CPG deduction management",
        "https://foodindustryexecutive.com/2025/04/glimpse-secures-10m-to-automate-deduction-management-for-cpg-brands/"
      ],
      [
        "Foodbevy: Top 5 Deduction Management Platforms for CPG Brands",
        "https://www.foodbevy.com/?p=38999"
      ],
      [
        "Promomash: plans",
        "https://www.promomash.com/plans"
      ],
      [
        "G2: Vividly product page",
        "https://www.g2.com/products/vividly"
      ],
      [
        "SPS Commerce: Revenue Recovery for KeHE",
        "https://www.spscommerce.com/?p=779142"
      ]
    ],
    "evidenceLog": [
      {
        "observation": "A contract job post for a 'Distributor Deductions and Chargeback Specialist (UNFI / KeHE)' at True Sea Moss offers a part-time (about 15-20 hours per week), remote 1099 role. It says the brand's distributor deductions are frequently unclear, unreconciled to actual orders, and sometimes overstated. Duties include monitoring distributor portals, validating each charge against purchase orders, invoices and EDI/SPS Commerce data, filing disputes, and giving Finance a reconciled weekly picture. The search summary also said the post estimates uncontested UNFI and KeHE deductions at about 3% of turnover.",
        "label": "Djinni job post: Distributor Deductions and Chargeback Specialist (UNFI / KeHE)",
        "url": "https://djinni.co/jobs/831947-distributor-deductions-and-chargeback-special/",
        "sourceType": "job",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "A small food/beverage brand is willing to pay for recurring manual deduction reconciliation and dispute work.",
        "level": "costly-workaround",
        "limitations": "WebFetch failed (DNS lookup error) and direct HTTPS was refused by the egress proxy, so the page itself was not read. Based only on the search-result summary seen on 2026-10-09; details unverified. One employer; the 3% figure is the employer's estimate. A job post shows intent to spend, not a hire. Posting date unknown."
      },
      {
        "observation": "Foodbevy's Startup To Scale episode 98 tells the story of TeaSquares, which invoiced KeHE about $32,000 at wholesale and was paid roughly $21,000 after chargebacks, fees and returned product, after a Jewel-Osco launch lost its buyer contact. The episode says distributor chargebacks cost brands millions of dollars a year and that many are charged in error, leaving brands to contest them.",
        "label": "Foodbevy Startup To Scale podcast, ep. 98: distributor deductions and chargebacks",
        "url": "https://podcast.foodbevy.com/1832151/episodes/12408975-98-breaking-down-distributor-deductions-and-chargebacks",
        "sourceType": "customer",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "A founder reports a large share of distributor revenue lost to deductions.",
        "level": "costly-workaround",
        "limitations": "WebFetch failed (DNS lookup error) and direct HTTPS was refused by the egress proxy, so the page itself was not read. Based only on the search-result summary seen on 2026-10-09; details unverified. Much of this loss came from legitimate retailer returns of unsold product, which software would not recover. The search summaries gave slightly different accounts of the year and breakdown. Single brand."
      },
      {
        "observation": "The Good Food CFO episode 'KeHE Uncovered: Real Case Study of a Food Brand's First Payout' describes a brand that invoiced KeHE $68,267 and received $13,345 on its first payout.",
        "label": "The Good Food CFO: KeHE Uncovered case study",
        "url": "https://thegoodfoodcfo.substack.com/p/kehe-uncovered-real-case-study-of-3a6",
        "sourceType": "community",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "Emerging brands face large, confusing gaps between invoiced and paid amounts at distributors.",
        "level": "repeated-pain",
        "limitations": "WebFetch failed (DNS lookup error) and direct HTTPS was refused by the egress proxy, so the page itself was not read. Based only on the search-result summary seen on 2026-10-09; details unverified. Another search summary attributed the gap partly to intro allowances, free fills, spoilage allowances, promotional fees and an initial-PO payment hold, most of which are agreed terms rather than invalid deductions. The breakdown was not visible. Written by a finance advisor to food brands, who may sell related services."
      },
      {
        "observation": "Grocery Dive reported a proposed class action filed in Rhode Island state court by NYSM Organics, a small chocolate and plant-based cheese maker, alleging UNFI squeezes suppliers with 'opaque and constant deductions' that can leave suppliers owing UNFI money and that are 'often crippling for new and smaller natural food brands'. UNFI said it values supplier relationships and was reviewing the complaint.",
        "label": "Grocery Dive: class action over UNFI supplier deductions",
        "url": "https://www.grocerydive.com/news/unfi-class-action-lawsuit-payment-discounts-grocery-natural-foods/732132/",
        "sourceType": "news",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "Small natural-food suppliers see distributor deductions as opaque and financially serious enough to litigate.",
        "level": "repeated-pain",
        "limitations": "WebFetch failed (DNS lookup error) and direct HTTPS was refused by the egress proxy, so the page itself was not read. Based only on the search-result summary seen on 2026-10-09; details unverified. The quoted phrases come from the search summary of the article, not a page read directly. Allegations only; case status not checked. Publication year not visible in the snippet."
      },
      {
        "observation": "Grocery Dive reported that pet food supplier Omaha Industries sued UNFI over chargebacks that began in October 2022 and reached $268,816.94 on more than $326,780 of product sold to UNFI. The contract allowed deductions for product deemed unacceptable, so the dispute is over their validity.",
        "label": "Grocery Dive: Omaha Industries sues UNFI over chargebacks",
        "url": "https://www.grocerydive.com/news/omaha-sues-grocery-distributor-unfi-chargebacks-giant-food/705044/",
        "sourceType": "news",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "A second, independent supplier reports chargebacks large enough to dispute in court.",
        "level": "repeated-pain",
        "limitations": "WebFetch failed (DNS lookup error) and direct HTTPS was refused by the egress proxy, so the page itself was not read. Based only on the search-result summary seen on 2026-10-09; details unverified. Pet food, not human food. Allegations only. The dispute turns on contract terms and product quality, which a tracking tool would not settle."
      },
      {
        "observation": "Food Industry Executive reported that Glimpse raised $10M to automate deduction management for CPG brands. Search summaries say Glimpse imports, categorizes and disputes deductions, especially from KeHE and UNFI, charges a low monthly fee plus a commission on recovered funds, claims a 4-5x average ROI, and reported more than 125 brands in April 2025.",
        "label": "Food Industry Executive: Glimpse raises $10M for CPG deduction management",
        "url": "https://foodindustryexecutive.com/2025/04/glimpse-secures-10m-to-automate-deduction-management-for-cpg-brands/",
        "sourceType": "news",
        "publishedAt": "2025-04",
        "observedAt": "2026-10-09",
        "supports": "A venture-funded competitor already targets exactly this workflow for small natural brands (counterevidence).",
        "level": "context",
        "limitations": "WebFetch failed (DNS lookup error) and direct HTTPS was refused by the egress proxy, so the page itself was not read. Based only on the search-result summary seen on 2026-10-09; details unverified. ROI and brand counts are company claims. Commission rate is unpublished."
      },
      {
        "observation": "Foodbevy's roundup of deduction management platforms for CPG brands lists Glimpse, Promomash, Margin Wizard, Floret and Vividly. It says Floret offers a free pilot and Glimpse offers Foodbevy readers 25% off the first year.",
        "label": "Foodbevy: Top 5 Deduction Management Platforms for CPG Brands",
        "url": "https://www.foodbevy.com/?p=38999",
        "sourceType": "review",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "At least five products compete for emerging food brands' deduction work, with free pilots and discounts (counterevidence).",
        "level": "context",
        "limitations": "WebFetch failed (DNS lookup error) and direct HTTPS was refused by the egress proxy, so the page itself was not read. Based only on the search-result summary seen on 2026-10-09; details unverified. Foodbevy has affiliate or partner discounts with listed vendors, so it is not neutral. Descriptions are partial."
      },
      {
        "observation": "Promomash's plans page says deduction pricing is based on monthly deduction invoice volume, and its CPGenius Deductions service covers capture, AI-assisted coding, validation, dispute and recovery with human-in-the-loop work. No dollar figures for deductions were visible in the summary.",
        "label": "Promomash: plans",
        "url": "https://www.promomash.com/plans",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "An emerging-brand trade-spend vendor already sells managed deduction recovery (counterevidence).",
        "level": "context",
        "limitations": "WebFetch failed (DNS lookup error) and direct HTTPS was refused by the egress proxy, so the page itself was not read. Based only on the search-result summary seen on 2026-10-09; details unverified. Vendor page; price not published. A third-party listing showing $349-$1,250 per month appears to refer to Promomash's demo/event product, not deductions."
      },
      {
        "observation": "G2's listing describes Vividly (formerly Cresicor) as a trade promotion and deduction management platform for CPG and states its automated deduction management cuts deduction labor by up to 90%. Separate search summaries said Vividly has no published price and tiers pricing by functionality and integrations.",
        "label": "G2: Vividly product page",
        "url": "https://www.g2.com/products/vividly",
        "sourceType": "review",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "Established software already covers deduction validation and dispute for small and mid CPG brands (counterevidence).",
        "level": "context",
        "limitations": "WebFetch failed (DNS lookup error) and direct HTTPS was refused by the egress proxy, so the page itself was not read. Based only on the search-result summary seen on 2026-10-09; details unverified. The 90% figure is a vendor claim repeated on G2. Individual reviews were not read."
      },
      {
        "observation": "SPS Commerce (which owns SupplyPike) publishes a page titled 'Revenue Recovery for KeHE' and community articles on KeHE deduction types and disputing distributor deductions. Search summaries said KeHE disputes can be filed through K-Solve in KeHE Connect up to 180 days after a deduction is taken.",
        "label": "SPS Commerce: Revenue Recovery for KeHE",
        "url": "https://www.spscommerce.com/?p=779142",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "A large EDI vendor that many small brands already pay for markets deduction recovery for KeHE (counterevidence), and free dispute guidance is widely available.",
        "level": "context",
        "limitations": "WebFetch failed (DNS lookup error) and direct HTTPS was refused by the egress proxy, so the page itself was not read. Based only on the search-result summary seen on 2026-10-09; details unverified. Only the page title was seen for this URL; the 180-day window came from a summary across several KeHE-related results and was not tied to this page."
      }
    ]
  },
  {
    "id": "agency-coi-desk",
    "name": "Cert Desk",
    "title": "Certificate-of-insurance issuance for small insurance agencies",
    "category": "Insurance",
    "model": "B2B",
    "type": "Workflow software",
    "summary": "A tool to cut the unpaid, error-prone work of issuing certificates of insurance (COIs) at small independent P&C agencies. The pain and staff spend are real, but self-service certificates are already built into the main agency management systems, and specialist vendors cover contract review.",
    "buyer": "Owners or operations managers at small independent property-and-casualty agencies (roughly 3-25 staff) with commercial or contractor-heavy books. The owner approves spend; commercial-lines CSRs or certificate processors do the work.",
    "problem": "Commercial clients, especially contractors, need certificates for every job, lender, and vendor, often with additional insured, waiver of subrogation, or primary and non-contributory wording that must match endorsements on the policy. Practitioners and the IIABA describe this as a high-volume, mostly uncompensated task that carries E&O risk, and agents on a forum report heavy-certificate accounts costing more than their commission, some requests taking up to an hour, and accounts dropped because of it. Agencies hire dedicated certificate processors or CSRs whose job centers on issuing COIs. All of these sources were seen only as search-result summaries.",
    "solution": "If pursued at all: a narrow assistant that reads a holder's contract insurance requirements, checks them against the policy and endorsements on file, flags mismatches before a certificate is issued, and drafts the certificate in the agency's existing AMS. Plain certificate generation and self-service portals should not be built, because HawkSoft, EZLynx, Applied CSR24 and Vertafore already offer them.",
    "revenue": "Hypothesis (unvalidated): $49-199 per agency per month for a contract-requirement checker. The only visible anchor is HawkSoft's self-service certificate add-on, reported in a search snippet (unverified) at a flat $49 per agency per month. Certificate Hero and Vertafore do not publish prices. Per-certificate cost claims ($7-18 from a consultant, >$20 from Certificate Hero) are unverified and partly vendor marketing.",
    "gap": "Alternatives: native self-service certificates in agency management systems (HawkSoft add-on, EZLynx Client Center, Applied CSR24 with Epic, Vertafore AgencyOne certificates launched April 2026), standalone COI vendors (Certificate Hero with AI contract parsing and AMS connectivity, Certificial), in-house CSRs and certificate processors, offshore and Upwork virtual assistants, templates/masters, and dropping certificate-heavy accounts. The only plausible gap is contract-requirement checking for small agencies whose AMS lacks it, and Certificate Hero already markets that. No source showed small agencies asking for a new tool or complaining that their AMS certificate features fail.",
    "timing": "Timing is unfavorable for a new entrant. Vertafore shipped integrated self-service certificates in April 2026, and AI contract parsing is already sold by specialists. Incumbents are closing the gap, not opening one.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed insurance-agency domain knowledge, licensing, or access to agency owners, and limited capital. Reliable work requires read (ideally write) integration with closed agency management systems (Applied, Vertafore, HawkSoft, EZLynx), partner-program access, and comfort with E&O liability for wording errors, none of which is confirmed.",
    "risks": [
      "Incumbent coverage: every major small-agency AMS already offers or sells self-service certificates, some for about $49/month (unverified).",
      "Integration lock-in: certificate data lives in closed AMS platforms; without partner APIs the product becomes copy-paste re-entry.",
      "E&O liability: a wrong additional insured or waiver statement is a known source of agency E&O claims, and a tool that suggests wording shares that risk.",
      "Specialist competition: Certificate Hero and Certificial already target contract parsing and holder-side tracking.",
      "Low-cost labor alternative: offshore VAs and Upwork freelancers already handle COI work in the same AMS tools.",
      "Evidence quality: every source was seen only as a search summary because page fetching was blocked; customer voices are old forum posts."
    ],
    "pilot": [
      "Before any build, interview 6 small commercial-lines agency owners or CSRs. Ask about last week's certificate volume, the last certificate that needed an endorsement check, time spent, and whether they use their AMS self-service feature. Stop if 4 of 6 say their AMS feature or current staff handle it adequately, or if fewer than 3 report at least 10 endorsement-dependent certificates per week.",
      "If a segment emerges, run a 2-week concierge test with 2 agencies: they send contract insurance clauses and the builder returns a requirement-versus-policy checklist within 4 business hours. Success: at least 15 checklists used and a written commitment to pay at least $99/month. Stop if fewer than 5 are used or no agency will pay."
    ],
    "assumptions": [
      "The $49-199/month price band is a hypothesis, not observed willingness to pay.",
      "That some small agencies lack adequate certificate tooling in their AMS is inferred, not confirmed with customers.",
      "Forum anecdotes about cost and dropped accounts generalize to current small agencies; they are several years old.",
      "Per-certificate cost estimates ($7-18, >$20) are unverified and partly vendor marketing.",
      "Job posts reflect agency spend on certificate labor, but agency size and pay were not visible."
    ],
    "level": "existing-spend",
    "verdict": "Pass",
    "verdictRationale": "The problem is well documented: certificate work is high-volume, mostly unpaid, E&O-exposed, and agencies pay staff or freelancers to do it. But the obvious software answer is already sold inside the systems agencies run on (HawkSoft, EZLynx, Applied CSR24, and Vertafore's 2026 launch), and the harder contract-checking niche already has a specialist (Certificate Hero). A solo developer without AMS integrations or agency access would be entering a maturing feature category with real liability. Confidence is limited because every source was seen only through search summaries. This would move to Interview if recent independent agency voices said their AMS certificate features do not handle endorsement-dependent requests and they would pay a separate vendor, and if a partner API path to at least one small-agency AMS were confirmed.",
    "nextStep": "Shelve the idea. If revisiting, re-fetch the cited pages when page access works and spend one hour searching HawkSoft and EZLynx user communities for complaints about certificate features; drop it if none appear.",
    "evidence": "Researched report",
    "status": "Real, staffed pain; solved inside incumbent agency systems",
    "sourceNote": "All ten sources were seen only through web-search result summaries because page fetching and direct HTTPS were blocked during this run. They establish that COI issuance is a costly, mostly unpaid agency task with paid labor behind it, and that self-service certificates and contract parsing are already offered by incumbents. No source showed unmet demand for a new standalone tool. A link check on 2026-10-09 found 8 of the 9 remaining source pages load (the rest block automated requests); page contents were not re-read. Entries whose pages returned 404 were removed.",
    "addedAt": "2026-10-09",
    "reviewedAt": "2026-10-09",
    "sources": [
      [
        "Insurance-Forums: Do You Charge for COI's? thread",
        "https://www.insurance-forums.com/community/threads/do-you-charge-for-cois.87585/"
      ],
      [
        "IIABA Virtual University: Certificates of insurance resources",
        "https://independentagent.com/vu/Pages/featured-resources/certificates-public/certificates-insurance.aspx"
      ],
      [
        "HireHive job: P&C insurance Certificate Processor (Glendora, CA)",
        "https://the-misch-group0.hirehive.com/pc-insurance-certificate-processor-glendora-54QnsO"
      ],
      [
        "Upwork service: part-time insurance virtual assistant",
        "https://www.upwork.com/services/product/admin-customer-support-a-part-time-insurance-virtual-assistant-personal-commercial-line-2013924390407398950"
      ],
      [
        "HawkSoft: Self-Service Certificates",
        "https://www.hawksoft.com/self-service-certificates/"
      ],
      [
        "Vertafore press release: integrated certificates solution (2026)",
        "https://www.vertafore.com/resources/press-releases/vertafore-unveils-integrated-certificates-solution-remove-service"
      ],
      [
        "Applied Systems: Applied CSR24 certificates of insurance demo",
        "https://prod.appliedsystems.com/en-us/resources/demos/applied-csr24-certificates-of-insurance/"
      ],
      [
        "EZLynx: Client Center self-service portal",
        "https://www.ezlynx.com/client-center.html"
      ],
      [
        "Certificate Hero: The true cost of issuing certificates of insurance",
        "https://info.certificatehero.com/true-cost-coi"
      ]
    ],
    "evidenceLog": [
      {
        "observation": "A small-agency forum thread titled \"Do You Charge for COI's?\" (roughly 2016-2017 by the search tool's age estimate) includes agents describing certificate requests that can take up to an hour when endorsements and wording are involved, an agency that charged $25 for a basic certificate and $100 for ones that took reps hours, agents letting good-sized accounts go because of certificate-management expense, and one contractor account whose certificate cost was said to be triple its commission. Others warned that per-certificate fees can draw state insurance department scrutiny.",
        "label": "Insurance-Forums: Do You Charge for COI's? thread",
        "url": "https://www.insurance-forums.com/community/threads/do-you-charge-for-cois.87585/",
        "sourceType": "community",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "Practitioners repeatedly describe certificate work as a costly, mostly uncompensated burden that can make accounts unprofitable.",
        "level": "costly-workaround",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. The search summary combined snippets from this thread's pages and a related \"Charging for Cert's\" thread, so which post made each claim is unverified. The thread is several years old and anecdotal."
      },
      {
        "observation": "An Independent Insurance Agents & Brokers of America (IIABA) Virtual University resource on certificates of insurance, as summarized in search results, calls COI processing arguably the most troublesome task performed by insurance agencies and says most agencies, even those issuing thousands of certificates a year, do it without additional compensation. The same IIABA material says CSRs are most often responsible for certificate-related E&O claims and cites a $180,000 settlement after an agent failed to request a contractually required additional-insured endorsement.",
        "label": "IIABA Virtual University: Certificates of insurance resources",
        "url": "https://independentagent.com/vu/Pages/featured-resources/certificates-public/certificates-insurance.aspx",
        "sourceType": "research",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "The national independent-agent trade body treats certificates as a widespread, unpaid, E&O-exposed workload.",
        "level": "repeated-pain",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. The search summary may have drawn some of these points from a linked 2009 CPCU eJournal PDF on na.iiaba.net rather than this page. Trade commentary, not a measured survey."
      },
      {
        "observation": "A job listing on HireHive says a thriving insurance agency in Glendora, CA is seeking a Certificate Processor whose main duty is issuing certificates of insurance, mainly for general business and construction/contractor clients, and which requires contract review and interpreting policy language.",
        "label": "HireHive job: P&C insurance Certificate Processor (Glendora, CA)",
        "url": "https://the-misch-group0.hirehive.com/pc-insurance-certificate-processor-glendora-54QnsO",
        "sourceType": "job",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "Agencies with contractor-heavy books budget a dedicated paid role for certificate issuance.",
        "level": "existing-spend",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Agency size, salary and posting date are unknown. A posting shows intent to hire, not a hire."
      },
      {
        "observation": "An Upwork service listing offers a part-time insurance virtual assistant for personal and commercial lines whose services include certificates of insurance, renewals, endorsements and ACORD form preparation in Applied Epic, AMS360 and EZLynx.",
        "label": "Upwork service: part-time insurance virtual assistant",
        "url": "https://www.upwork.com/services/product/admin-customer-support-a-part-time-insurance-virtual-assistant-personal-commercial-line-2013924390407398950",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "A freelance supply market exists for outsourced COI work, which is an existing low-cost alternative to software.",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. This is a seller's offer, not a buyer's job post; price and number of buyers were not visible."
      },
      {
        "observation": "HawkSoft sells Self-Service Certificates as an add-on bought through its Marketplace, letting insureds sign in with email and a verification code to generate their own certificates, with agent notification and revocation. Search results report a flat $49 monthly fee per agency with no per-certificate fees.",
        "label": "HawkSoft: Self-Service Certificates",
        "url": "https://www.hawksoft.com/self-service-certificates/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "A small-agency management system already sells the obvious solution cheaply (counterevidence and price anchor).",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. The $49/month figure is from the search summary and unverified. A list price is an offer, not proof of adoption."
      },
      {
        "observation": "Vertafore's press release (dated April 16, 2026 per search results) announces an integrated certificates of insurance tool in AgencyOne that turns certificate requests into a real-time, self-service experience for clients, pulls live data from the agency management system, and lets agencies distribute hundreds of certificates in seconds.",
        "label": "Vertafore press release: integrated certificates solution (2026)",
        "url": "https://www.vertafore.com/resources/press-releases/vertafore-unveils-integrated-certificates-solution-remove-service",
        "sourceType": "vendor",
        "publishedAt": "2026-04-16",
        "observedAt": "2026-10-09",
        "supports": "A dominant AMS vendor shipped native self-service certificates in 2026, closing much of the gap for its users.",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Availability by product (AMS360, Sagitta) came from a third-party aggregator and is unverified. Vendor marketing."
      },
      {
        "observation": "Applied Systems markets certificates of insurance as a core self-service feature of Applied CSR24, which connects to Applied Epic and lets clients access and manage their certificates. Search summaries of reviews were mixed, with one reviewer saying certificates are easier than in Epic and another calling setup too many steps.",
        "label": "Applied Systems: Applied CSR24 certificates of insurance demo",
        "url": "https://prod.appliedsystems.com/en-us/resources/demos/applied-csr24-certificates-of-insurance/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "The other major AMS vendor already offers client self-service certificates.",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Review comments came from Capterra/GetApp listings seen only in the same search summary and are not individually cited. Price not published."
      },
      {
        "observation": "EZLynx Client Center, a portal used by many small personal-lines agencies, lets clients request new certificates that immediately create a task in EZLynx, and lets advanced clients add holders to a shared certificate master themselves.",
        "label": "EZLynx: Client Center self-service portal",
        "url": "https://www.ezlynx.com/client-center.html",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "Small-agency AMS vendors already cover request intake and self-service holder management.",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Pricing is not public. Vendor marketing."
      },
      {
        "observation": "Certificate Hero, a standalone COI vendor, publishes a page arguing agents underestimate the cost of issuing certificates and that it exceeds $20 per transaction. A company directory describes its services as automated certificate issuance, AI-driven contract parsing for compliance, and real-time AMS connectivity.",
        "label": "Certificate Hero: The true cost of issuing certificates of insurance",
        "url": "https://info.certificatehero.com/true-cost-coi",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "A funded specialist already targets the harder contract-review part of the workflow, the most plausible niche left for a new entrant.",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. The >$20 cost figure is vendor marketing and unverified. Certificate Hero pricing was not found. The contract-parsing description came from a third-party directory (bitscale.ai) with placeholder metrics."
      }
    ]
  },
  {
    "id": "subsidy-reconcile",
    "name": "Voucher Ledger",
    "title": "Subsidy payment reconciliation for small child care providers",
    "category": "Childcare",
    "model": "B2B",
    "type": "Workflow software",
    "summary": "A per-child ledger that matches state subsidy authorizations, attendance, agency payments and family co-pays for home daycares and small centers. The reconciliation pain is real and paid for, but established child care platforms already sell this workflow and states give providers free attendance systems.",
    "buyer": "Owners of licensed family child care homes and small independent centers that accept state child care subsidy (CCDF-funded vouchers). In a home daycare the owner does the work and approves payment. In multi-site operators a billing specialist does the work and a director or finance lead approves.",
    "problem": "Providers that accept subsidy are paid by a state agency on rules tied to authorizations and, in many states, attendance, while families pay a separate co-pay. Records end up spread across sign-in sheets, state attendance portals, billing tools and spreadsheets. Missing or late attendance records delay payment, and state system changes have produced payment backlogs (Missouri 2024-2025, per news coverage seen in search results). Larger operators hire billing specialists to submit attendance to agencies, track authorizations and reconcile agency payments, which shows the work is costly when done by hand.",
    "solution": "If pursued at all: a lightweight, state-specific ledger for home providers who do not want a full child care management platform. It would import or record authorizations (hours, rate, dates), pull attendance from the state portal export or a sign-in log, compute expected subsidy and co-pay per child, match agency remittances, and flag short-pays and expiring authorizations. Evidence suggests this would duplicate features in Procare, Playground, Brightwheel and MyKidReports.",
    "revenue": "Hypothesis (unvalidated): $15-40 per month per home provider, or $50-150 per month per small center. No direct price anchor was verified: Brightwheel, Playground and Procare published no prices in the results seen. A billing specialist job at a franchise chain lists $60,000-65,000 a year (search snippet only, unverified), which shows what large operators spend on this labor, not what a home provider would pay.",
    "gap": "Alternatives: free state attendance systems (KinderConnect, KinderSign and similar, with free tablets in Texas and Virginia for some providers), full child care platforms with subsidy modules (Procare Subsidy Accounting, Playground subsidy matching, Brightwheel billing reports, MyKidReports multi-agency billing), spreadsheets, and paper. The only possible gap seen is home providers who use the free state portal for attendance and nothing for reconciliation, and who find a full platform too heavy or expensive. No customer source was found that confirms such providers want or would pay for a separate reconciliation tool.",
    "timing": "Mixed. Federal policy is shifting: a 2024 federal rule required enrollment-based, prospective payment, but a January 2026 proposed rule would rescind that requirement and let states choose again. States changing payment methods and attendance systems (Missouri, Virginia's Child Care PASS launch in December 2025) create short-term confusion for providers. The same churn makes state-specific software expensive to keep current, and incumbents are already marketing subsidy features to in-home providers.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed access to child care providers, no confirmed knowledge of any state's subsidy rules, and limited capital. Each state runs its own subsidy program, attendance system and payment rules, so support would likely be state by state.",
    "risks": [
      "Incumbent coverage: Procare, Playground, Brightwheel and MyKidReports already market subsidy invoicing, per-child ledgers and payment matching, and Brightwheel publishes content aimed specifically at in-home providers with this problem.",
      "Free state tools: several states give subsidy providers free attendance software and tablets, which reduces the perceived need for paid tools at the attendance step.",
      "State fragmentation: authorization formats, billing rules, payment files and portals differ by state and change often (attendance vs enrollment payment), raising build and support costs.",
      "Root cause is upstream: much of the pain in news coverage is state payment backlogs and system failures, which provider-side software cannot fix.",
      "Low willingness to pay: home providers run on thin margins and many already use free tiers or paper; no evidence was found that they pay for standalone reconciliation.",
      "Weak direct customer voice: all evidence came from search snippets because page fetches failed in this run, and no provider forum threads were found."
    ],
    "pilot": [
      "Before any build, pick one state and interview 6 family child care providers who accept subsidy and use only the state portal plus paper or spreadsheets. Ask about the last short-paid or late subsidy payment, how they found it, how long it took to resolve, and what they pay for software today. Stop if fewer than 3 of 6 report a reconciliation problem in the last 3 months or if 4 or more already use a platform with subsidy billing.",
      "If interviews pass, run a 4-week concierge test: reconcile one month of authorizations, attendance and remittances for 3 providers using a spreadsheet you maintain. Success means at least 2 providers find a discrepancy worth more than $100 or say it saved them 2+ hours, and at least 2 agree in writing to pay $20 or more per month. Stop if no provider commits to pay."
    ],
    "assumptions": [
      "That a meaningful number of subsidy-accepting home providers use no billing platform is assumed, not observed.",
      "The $15-40 per month price band is a hypothesis, not observed willingness to pay.",
      "That reconciliation errors (short-pays, expired authorizations) cost providers material money is inferred from job duties and vendor content, not measured.",
      "That attendance exports from state portals are accessible enough to automate is unverified and likely varies by state.",
      "Vendor claims about time saved by subsidy modules are unverified marketing.",
      "Unsourced after the link check: Procare's subsidy accounting module and free state attendance systems (KinderConnect, tablets in Texas and Virginia). Their cited pages returned 404."
    ],
    "level": "costly-workaround",
    "verdict": "Pass",
    "verdictRationale": "The problem is real: subsidy billing involves authorizations, attendance rules, split payers and slow agencies, and multi-site operators pay staff to reconcile it. But the workflow is already a standard module in established child care platforms that explicitly target small and in-home providers, and several states give providers free attendance systems. Much of the visible pain comes from state payment backlogs that software cannot fix, and each state's rules would have to be supported separately. Confidence is limited: every source in this run was seen only as a search snippet because page fetches failed, and no first-hand provider forum posts were found. This would move to Interview if direct provider conversations or forum threads in one state showed home providers who use the free state portal, have recurring short-pays they cannot trace, and say they would pay for a light tool rather than a full platform.",
    "nextStep": "Shelve the idea. If revisiting, re-fetch the cited pages to confirm the snippet content, then spend two hours looking for family child care provider groups in one large subsidy state (for example Texas or Virginia) discussing reconciliation, and drop the idea if no unprompted complaints appear.",
    "evidence": "Researched report",
    "status": "Real pain; served by incumbents and free state tools",
    "evidenceLog": [
      {
        "observation": "KCUR coverage of Missouri's child care subsidy payment backlog (January 2025), as summarized in search results: providers reported missed subsidy payments that forced some centers to close and others to turn families away, part of the backlog reached back about a year, and state officials said paying on attendance was not working.",
        "label": "KCUR: Missouri child care subsidy payment backlog",
        "url": "https://www.kcur.org/education/2025-01-30/missouri-child-care-subsidy-payment-backlog-cleared",
        "sourceType": "news",
        "publishedAt": "2025-01-30",
        "observedAt": "2026-10-09",
        "supports": "Subsidy payment problems cause real financial harm to providers.",
        "level": "repeated-pain",
        "limitations": "Seen only in a search-result summary; the page fetch failed (DNS/proxy error), so figures and wording are unverified. The cause was a state system and budget problem, which provider-side software cannot fix. Duplicate coverage by Missouri Independent, St. Louis Public Radio and News Tribune is counted as one signal."
      },
      {
        "observation": "Fox29 report on Philadelphia daycare providers in a financial bind from a backup in monthly state subsidy payments. The search summary says one provider used a submission confirmation to dispute a claim that her invoices arrived late.",
        "label": "Fox29: Philly daycare providers and subsidy backup",
        "url": "https://fox29.com/news/philly-daycare-providers-financial-bind-due-backup-monthly-state-subsidies",
        "sourceType": "news",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "Providers in a second state report subsidy payment delays and need records to dispute them.",
        "level": "repeated-pain",
        "limitations": "Seen only in a search-result summary; the page fetch failed. Publication date unknown and may be several years old. Provider details are unverified."
      },
      {
        "observation": "The Learning Experience posted a full-time onsite Billing Specialist role in Deerfield Beach, FL at $60,000-65,000 a year covering private pay and subsidy billing for corporate childcare centers, including reviewing attendance records, sending attendance reports and invoices to agencies, and handling subsidy authorizations. One version seeks medical billing or insurance claims experience.",
        "label": "CareerPlug job: The Learning Experience Billing Specialist",
        "url": "https://the-learning-experience-hq-1.careerplug.com/jobs/3348872",
        "sourceType": "job",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "Operators pay salaried staff to do subsidy billing and authorization tracking by hand.",
        "level": "existing-spend",
        "limitations": "Seen only in a search-result summary; the page fetch failed, so pay, date and duties are unverified. A job post shows intent to spend, not a hire. The employer is a large franchise chain, not a small operator."
      },
      {
        "observation": "A Family Access Administrator childcare role in Framingham, MA determines subsidy eligibility under Massachusetts EEC rules, enters children's attendance into the state's system every week, and tracks voucher end dates to complete reauthorizations before they expire.",
        "label": "Recorder jobs: Family Access Administrator (childcare)",
        "url": "https://jobs.recorder.com/job/c6a69b8e-7ed8-47ff-a05b-9d92bf1a345b/family-access-administrator-childcare",
        "sourceType": "job",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "Weekly attendance entry and authorization-expiry tracking are recurring paid tasks.",
        "level": "costly-workaround",
        "limitations": "Seen only in a search-result summary; the page fetch failed. Employer size, pay and date unknown."
      },
      {
        "observation": "Brightwheel publishes a guide aimed at in-home child care providers about manually reconciling subsidy and vouchers across systems. Per the search summary, it describes providers juggling a sign-in sheet, family texts, a billing tool and a spreadsheet, authorizations that change mid-cycle, split co-pay and subsidy payers, and missing documents delaying payment, and it pitches Brightwheel's billing reports for reconciliation.",
        "label": "Brightwheel: manually reconciling subsidy and vouchers (in-home)",
        "url": "https://mybrightwheel.com/in-home-child-care/manually-reconciling-subsidy-and-vouchers-across-systems/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "Describes the workflow pain, and shows a well-funded incumbent already targets in-home providers with this exact problem (counterevidence).",
        "level": "context",
        "limitations": "Vendor marketing seen only as a search summary; the page fetch failed. Not a customer voice."
      },
      {
        "observation": "Playground's subsidy page claims it calculates expected payments by child and agency, matches uploaded deposits to children, flags under- or overpayments, and supports waiving, deferring or charging families for differences. Directory listings seen in search say pricing is on request.",
        "label": "Playground: child care subsidy tracking",
        "url": "https://www.tryplayground.com/subsidies",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-09",
        "supports": "A newer competitor already sells automated subsidy matching and short-pay flagging, the main proposed feature.",
        "level": "context",
        "limitations": "Vendor marketing seen only as a search summary; the page fetch failed. Price and customer count unknown."
      },
      {
        "observation": "Child Care Aware's summary of the January 2026 CCDF proposed rule says HHS proposes to rescind the 2024 requirements to pay providers based on enrollment and prospectively, leaving states free to choose; the rule was published January 5, 2026 with comments due February 4, 2026.",
        "label": "Child Care Aware: CCDF NPRM 2026 summary",
        "url": "https://info.childcareaware.org/blog/ccdf-nprm-2026",
        "sourceType": "research",
        "publishedAt": "2026-01",
        "observedAt": "2026-10-09",
        "supports": "Payment rules are in flux, so attendance-based billing and its reconciliation burden may persist in many states, while also raising maintenance cost for state-specific software.",
        "level": "context",
        "limitations": "Advocacy-organization summary seen only in search results; the page fetch failed. Whether a final rule has been issued was not checked."
      }
    ],
    "sourceNote": "All page fetches failed in this run (DNS/proxy errors), so every entry relies on search-result summaries and is unverified until re-fetched. The sources show that subsidy payment delays and reconciliation work are real and that larger operators pay staff for them. They also show that established platforms already sell subsidy reconciliation, including to in-home providers. No first-hand provider forum posts were found. A link check on 2026-10-09 found 7 of the 7 remaining source pages load (the rest block automated requests); page contents were not re-read. Entries whose pages returned 404 were removed.",
    "addedAt": "2026-10-09",
    "reviewedAt": "2026-10-09",
    "sources": [
      [
        "KCUR: Missouri child care subsidy payment backlog",
        "https://www.kcur.org/education/2025-01-30/missouri-child-care-subsidy-payment-backlog-cleared"
      ],
      [
        "Fox29: Philly daycare providers and subsidy backup",
        "https://fox29.com/news/philly-daycare-providers-financial-bind-due-backup-monthly-state-subsidies"
      ],
      [
        "CareerPlug job: The Learning Experience Billing Specialist",
        "https://the-learning-experience-hq-1.careerplug.com/jobs/3348872"
      ],
      [
        "Recorder jobs: Family Access Administrator (childcare)",
        "https://jobs.recorder.com/job/c6a69b8e-7ed8-47ff-a05b-9d92bf1a345b/family-access-administrator-childcare"
      ],
      [
        "Brightwheel: manually reconciling subsidy and vouchers (in-home)",
        "https://mybrightwheel.com/in-home-child-care/manually-reconciling-subsidy-and-vouchers-across-systems/"
      ],
      [
        "Playground: child care subsidy tracking",
        "https://www.tryplayground.com/subsidies"
      ],
      [
        "Child Care Aware: CCDF NPRM 2026 summary",
        "https://info.childcareaware.org/blog/ccdf-nprm-2026"
      ]
    ]
  },
  {
    "id": "detention-claims",
    "name": "Dock Clock",
    "title": "Detention pay claims for owner-operators and small carriers",
    "category": "Logistics",
    "model": "B2B",
    "type": "Workflow software",
    "summary": "A tool to help owner-operators and small trucking carriers document, invoice and chase detention pay. The loss is large and well measured, but cheap detention-tracking apps already exist, and carriers say claims fail because brokers ignore them, not because proof is missing.",
    "buyer": "Owner-operators and small for-hire carriers (roughly 1-20 trucks) hauling brokered freight. The owner, or a dispatcher or spouse doing back-office work, would both use and pay for it.",
    "problem": "Drivers are routinely held at shipper and receiver docks past the usual two-hour free time. ATRI estimated detention cost the for-hire industry $3.6 billion in direct expenses and $11.5 billion in lost productivity in 2023, and found carriers invoice detention about 75% of the time but are paid on only about 55% of invoices. On trucking forums, small carriers describe brokers ignoring detention requests, asking for in/out times stamped on the bill of lading that docks will not provide, and letting small amounts go to protect broker relationships. All of these sources were seen only as search-result summaries.",
    "solution": "If pursued at all: an evidence-and-collections assistant rather than another timer. It would pull arrival and departure from the ELD or phone GPS, match them to the rate confirmation's detention terms, send the free-time-expired notice to the broker in real time, attach the packet to the invoice or factoring submission, and track each claim through follow-up and, where justified, a bond claim.",
    "revenue": "Hypothesis (unvalidated): $10-30 per truck per month, or a 10-20% success fee on detention actually recovered. Visible anchors are offers, not proof of buyers: Detention Pay Tracker at $19/month and Detention Source Lite at $9.99/month (both from search snippets, unverified). A success fee depends on recoveries that carriers report are often refused outright.",
    "gap": "Alternatives: phone-GPS and ELD detention timers sold to carriers (Detention Pay Tracker, Detention Source Lite, DMRG Detention Pay, WaitClaim), broker-side tools that time and audit detention (Trucker Tools detention alerts, TrackFlo from $2,000/month for brokers, McLeod detention management, Bubba.ai using ELD geofences), factoring companies and their back offices, signed BOL times and ELD screenshots, and simply writing the money off. Documentation tools are already plentiful. The unserved part is leverage: getting a broker to pay a claim it chooses to ignore, which software alone does not supply.",
    "timing": "Mixed. FMCSA has outlined a 12-month detention data study and a DOT Inspector General audit criticized its plan, and an unverified vendor blog reports 2026 hours-of-service pilots that touch dock time. Regulation that forced brokers to pay would change the economics, but none was found in force.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed trucking experience, no confirmed access to owner-operators or dispatchers, and limited capital. ELD integrations (Motive, Samsara and others) need partner access that is not confirmed.",
    "risks": [
      "Crowded low end: at least four carrier-side detention apps already sell for about $10-19/month (prices unverified).",
      "Wrong bottleneck: in a small forum poll, most respondents said claims are ignored or not worth fighting, and only one said the issue was missing contract terms; better documentation may not raise payment rates.",
      "Relationship cost: small carriers often drop detention claims to keep a regular broker, which caps how hard any tool can push.",
      "Factoring friction: factors usually fund only confirmed line haul, so detention arrives late through reserves, if at all.",
      "Broker-side tools (Trucker Tools, TrackFlo, McLeod) let brokers control the detention record, weakening an independent carrier-side record.",
      "Evidence quality: every source was seen only as a search summary because page fetching was blocked."
    ],
    "pilot": [
      "Before building, interview 8 owner-operators or small-carrier dispatchers about their last 3 detention events: was detention on the rate confirmation, was it invoiced, what evidence was sent, what was paid, and do they use a detention app. Stop if 5 of 8 say they already have adequate proof and the broker simply refuses, or if fewer than 3 had more than $300 unpaid detention in the last month.",
      "If a segment emerges, run a 4-week concierge test with 3 carriers: they forward rate confirmations and ELD times, and the builder prepares and sends detention notices and invoices. Success: at least $1,000 in detention recovered across the three and one agreeing to pay a 15% fee. Stop if under $300 is recovered or no carrier will pay."
    ],
    "assumptions": [
      "The $10-30 per truck per month and 10-20% success-fee prices are hypotheses, not observed willingness to pay.",
      "That better-timed notices and evidence packets would raise payment rates is unproven; forum evidence points the other way.",
      "ATRI 2023 figures cover the whole for-hire industry, not owner-operators specifically.",
      "Competitor app prices come from search snippets and were not checked on the vendors' pages.",
      "The forum poll is tiny (about 13 votes implied) and was started by someone who may be researching the market rather than a carrier."
    ],
    "level": "costly-workaround",
    "verdict": "Pass",
    "verdictRationale": "The cost is real and unusually well measured: ATRI puts unpaid and under-paid detention in the billions, and carriers describe giving up on claims. But the documentation problem a solo developer could solve is already covered by several cheap apps and by broker-side platforms, and carrier voices say the real barrier is that brokers ignore claims and carriers will not risk the relationship. Software cannot supply that leverage. Confidence is limited because every source was seen only through search summaries and the carrier-side poll is very small. This would move to Interview if several owner-operators said detention apps leave them with claims they could win but lack time to chase, and would pay a success fee, or if a federal rule made brokers liable for documented detention.",
    "nextStep": "Shelve the idea. If revisiting, read the cited Truckers Report threads directly when page access works, and watch FMCSA's detention study and any rule that would make brokers pay documented detention.",
    "evidence": "Researched report",
    "status": "Large measured loss; documentation tools already cheap, collection blocked by leverage",
    "sourceNote": "All sources were seen only through web-search result summaries because page fetching and direct HTTPS were blocked during this run. They establish that detention is frequent and often unpaid, that carriers voice repeated frustration, and that carrier- and broker-side detention tools already exist. No source showed carriers paying for a collection service, and the strongest carrier-voice source suggests claims fail on broker refusal rather than missing evidence.",
    "addedAt": "2026-10-19",
    "reviewedAt": "2026-10-19",
    "sources": [
      [
        "Trucknews: Truck driver detention costs industry $15 billion in 2023 (ATRI)",
        "https://www.trucknews.com/transportation/truck-driver-detention-costs-industry-15-billion-in-2023-atri"
      ],
      [
        "Truckers Report poll: What's the #1 reason your detention claims get denied?",
        "https://www.thetruckersreport.com/truckingindustryforum/threads/whats-the-1-reason-your-detention-claims-get-denied-poll.2529156/page-3"
      ],
      [
        "Truckers Report: what would you do if a broker doesn't pay detention",
        "https://www.thetruckersreport.com/truckingindustryforum/goto/post?id=8023949"
      ],
      [
        "Truckers Report: Detention claim process from your side — what actually works?",
        "https://www.thetruckersreport.com/truckingindustryforum/threads/detention-claim-process-from-your-side-%E2%80%94-what-actually-works.2541683/"
      ],
      [
        "Detention Pay Tracker: help and FAQ",
        "https://pollen-pond-d92.notion.site/Detention-Pay-Tracker-Help-FAQ-39082e9d604e804ebb1efd01981f30ad"
      ],
      [
        "App Store: Detention Source Lite",
        "https://apps.apple.com/ca/app/detention-source-lite/id6480213112"
      ],
      [
        "Trucker Tools: three ways to get detention pay",
        "https://www.truckertools.com/three-ways-to-get-detention-pay/"
      ],
      [
        "TrackFlo: pricing",
        "https://www.trackflo.tech/pricing"
      ],
      [
        "Bobtail: handling broker short pays",
        "https://bobtail.com/?p=4722"
      ]
    ],
    "evidenceLog": [
      {
        "observation": "Coverage of ATRI's study \"Costs and Consequences of Truck Driver Detention\", as summarized in search results, reports that detention cost the U.S. for-hire trucking industry $11.5 billion in lost productivity and $3.6 billion in direct expenses in 2023, that drivers were detained at 39.3% of stops, and that carriers invoice for detention about 75% of the time while shippers pay only about 55% of invoices, often at amounts that do not match carrier costs.",
        "label": "Trucknews: Truck driver detention costs industry $15 billion in 2023 (ATRI)",
        "url": "https://www.trucknews.com/transportation/truck-driver-detention-costs-industry-15-billion-in-2023-atri",
        "sourceType": "news",
        "publishedAt": "2024",
        "observedAt": "2026-10-19",
        "supports": "Detention is a frequent, quantified loss, and a large share of invoiced detention goes unpaid.",
        "level": "costly-workaround",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. The study and figures were reported by news coverage, not read from ATRI's report. Industry-wide, not specific to owner-operators. The search summary blended several articles about the same ATRI study; figures were consistent across them. The 2024 publication year is inferred from the study covering 2023 operations."
      },
      {
        "observation": "A Truckers Report forum poll started on August 12, 2025 asked why detention claims are denied. Per the search summary, about 54% chose that requests get ignored or are not worth the hassle to fight, about 38% said they usually get paid, about 8% blamed detention missing from the rate confirmation or contract, and options about disputed log times or appointments got no votes.",
        "label": "Truckers Report poll: What's the #1 reason your detention claims get denied?",
        "url": "https://www.thetruckersreport.com/truckingindustryforum/threads/whats-the-1-reason-your-detention-claims-get-denied-poll.2529156/page-3",
        "sourceType": "community",
        "publishedAt": "2025-08-12",
        "observedAt": "2026-10-19",
        "supports": "Carriers describe broker non-response, not missing proof, as the main reason detention goes unpaid (counterevidence for a documentation tool).",
        "level": "repeated-pain",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Percentages imply roughly 13 votes, so this is anecdotal. The poll's author may be researching the market rather than a carrier. Vote counts were taken from the search summary."
      },
      {
        "observation": "Search summaries of Truckers Report threads on unpaid detention show carriers asking what to do when a broker will not pay. Replies say to check whether detention was on the rate confirmation, bill it on the invoice, get in/out times signed on the bill of lading, and disagree on whether a broker bond claim works; one suggests letting small amounts go with a regular broker to protect the relationship.",
        "label": "Truckers Report: what would you do if a broker doesn't pay detention",
        "url": "https://www.thetruckersreport.com/truckingindustryforum/goto/post?id=8023949",
        "sourceType": "community",
        "publishedAt": null,
        "observedAt": "2026-10-19",
        "supports": "Independent carriers repeatedly raise unpaid detention and describe ad hoc workarounds and write-offs.",
        "level": "repeated-pain",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. The search summary combined replies from several Truckers Report threads (including \"Detention pay\" and \"Broker doesn't want to pay\"), so which post said what is unverified. Dates unknown. Anecdotal."
      },
      {
        "observation": "A May 2026 forum thread asks owner-operators and dispatchers to walk through recent detention claims and what evidence they submitted. The poster calls a shipper-signed BOL with times the strongest evidence and ELD or GPS a step down, describing that as an outsider's impression. Visible replies were a brief complaint about one broker and a question about documents.",
        "label": "Truckers Report: Detention claim process from your side — what actually works?",
        "url": "https://www.thetruckersreport.com/truckingindustryforum/threads/detention-claim-process-from-your-side-%E2%80%94-what-actually-works.2541683/",
        "sourceType": "community",
        "publishedAt": "2026-05",
        "observedAt": "2026-10-19",
        "supports": "Shows outside interest in the carrier claim process; little carrier engagement was visible.",
        "level": "attention",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. The poster describes themself as an outsider and may be a would-be vendor. Only a few replies were visible in the summary, so the thread is weak evidence of demand."
      },
      {
        "observation": "A Notion-hosted help page describes Detention Pay Tracker as a mobile app that automatically documents time spent waiting at facilities and produces a PDF certificate for the broker, priced at $19/month with a 14-day free trial and no contract.",
        "label": "Detention Pay Tracker: help and FAQ",
        "url": "https://pollen-pond-d92.notion.site/Detention-Pay-Tracker-Help-FAQ-39082e9d604e804ebb1efd01981f30ad",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-19",
        "supports": "A carrier-side detention documentation app already exists at a low price (counterevidence and price anchor).",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Price and features from the vendor's own page via search summary; unverified. An offer is not proof of customers."
      },
      {
        "observation": "Detention Source Lite, an iPhone app for tracking detention, lists a $9.99/month subscription with a one-month free trial. The same search also surfaced DMRG Detention Pay (BOL upload for detention requests) and WaitClaim (web-based, 14-day trial).",
        "label": "App Store: Detention Source Lite",
        "url": "https://apps.apple.com/ca/app/detention-source-lite/id6480213112",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-19",
        "supports": "Several low-priced carrier-side detention apps compete for the same buyer.",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Price from search summary; unverified. DMRG and WaitClaim are mentioned from the same summary and not individually cited. App listings say nothing about adoption."
      },
      {
        "observation": "Trucker Tools describes GPS-based detention alerts in its driver app that time waits at facilities against a configurable threshold, notify the broker and driver, and let drivers screenshot the load track as claim evidence. The feature works when the broker uses Trucker Tools' load tracking.",
        "label": "Trucker Tools: three ways to get detention pay",
        "url": "https://www.truckertools.com/three-ways-to-get-detention-pay/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-19",
        "supports": "Broker-run tracking platforms already time detention and supply carriers with evidence.",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. The search summary drew on several Trucker Tools pages and a 2019 DC Velocity announcement; current behavior may differ. Vendor marketing."
      },
      {
        "observation": "TrackFlo, a broker platform with a detention collection dashboard that audits loads past the detention threshold, prices by load volume with all features included; its lowest tier for brokers under 2,000 loads a month starts at $2,000 monthly.",
        "label": "TrackFlo: pricing",
        "url": "https://www.trackflo.tech/pricing",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-19",
        "supports": "Brokers already buy detention auditing inside larger platforms, so the detention record often sits with the broker, not the carrier.",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Price from search summary; unverified. Sold to brokers, not carriers. An offer, not proof of buyers."
      },
      {
        "observation": "A factoring company's guidance says missing in/out times on the bill of lading let brokers refuse detention, and recommends calling the broker, then the factor, then requesting transaction documents. A related forum reply in the same search says factors rarely advance unconfirmed extras such as detention, which instead arrive later through the reserve account.",
        "label": "Bobtail: handling broker short pays",
        "url": "https://bobtail.com/?p=4722",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-19",
        "supports": "Factoring workflows already handle short-pay follow-up and slow detention payment, another existing alternative.",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. The URL is a post-ID link whose title was not visible; content from search summary only. The forum point came from a separate Truckers Report thread in the same summary and is not individually cited. Vendor content."
      }
    ]
  },
  {
    "id": "dental-benefits-check",
    "name": "Benefit Check",
    "title": "Insurance eligibility and benefits checks for small dental practices",
    "category": "Healthcare",
    "model": "B2B",
    "type": "Workflow software",
    "summary": "A tool to cut the phone and portal time small dental offices spend verifying patients' insurance benefits before appointments. Practices clearly pay for this today, but the space is crowded with practice-software add-ons, payer APIs, AI phone agents and outsourced verification services.",
    "buyer": "Owners or office managers at solo and small group dental practices (roughly 1-5 dentists). The office manager or front desk does the work; the owner dentist approves spend.",
    "problem": "Before most appointments someone must confirm coverage, frequencies, waiting periods and remaining benefits, often by payer portal or phone. Practice-management articles say small practices rely on the office manager and front desk for this, and vendors selling automation claim a call takes about 15-30 minutes per patient (unverified). Practices hire verification specialists and pay outsourced services or overseas freelancers, and errors later surface as surprise patient bills. Sources were seen only as search-result summaries.",
    "solution": "Not recommended to build. If pursued: a narrow layer on top of an existing payer eligibility API that writes plan limitations into the practice-management system's fields that drive estimates, for practices on systems without a native option. This is what several funded vendors already sell.",
    "revenue": "Hypothesis (unvalidated): $100-250 per location per month. Visible anchors are offers, not proof of buyers: eAssist outsourced verification from $250/month per location for under 30 verifications, Outsource Strategies from about $500/month or about $3 per request, and software tools reported at $150-249/month in a Raft Labs blog seen only in search results. All figures are from search snippets and unverified.",
    "gap": "Alternatives: Dentrix Eligibility Essentials and Eligibility Pro (Henry Schein One, 2024), Vyne Trellis with the Onederful eligibility API covering 240+ payers, AI and automation vendors (Foji, Pearl, SuperDial, Overjet and others), outsourced verification companies (eAssist, Outsource Strategies), Upwork and Fiverr freelancers at low hourly rates, and in-house verification staff. No underserved segment was found; Open Dental users appeared to rely on third-party tools, but several vendors already target them.",
    "timing": "Unfavorable for a new entrant. Practice-software vendors have shipped native eligibility products and a payer-API layer was consolidated by Vyne in 2021; many AI vendors entered by 2026.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed dental-practice experience, HIPAA compliance setup, payer clearinghouse access or practice-management integration partnerships, and limited capital.",
    "risks": [
      "Crowded market: native practice-software add-ons, a payer API owned by a clearinghouse, many AI vendors and cheap outsourcing all compete.",
      "Data access: real-time benefits depend on clearinghouse or payer connections and portal scraping, which a solo builder does not control.",
      "Compliance: handling protected health information requires HIPAA safeguards and business associate agreements.",
      "Integration: value depends on writing benefits into Dentrix, Eaglesoft or Open Dental fields, which needs partner access.",
      "Low-cost labor: overseas freelancers advertise verification at low hourly rates.",
      "Evidence quality: every source was seen only as a search summary; no independent practice voices were found."
    ],
    "pilot": [
      "Only if revisiting: interview 6 office managers at practices on Open Dental or Eaglesoft about last week's verifications, time per check, tools used, and what still requires a phone call. Stop if 4 of 6 already use an outsourced service or software they are satisfied with.",
      "If a specific unmet step appears (for example, frequency limits never available by API), offer a 2-week concierge test for that step to 2 practices. Success: at least 40 checks used and a written commitment to pay at least $150/month. Stop if fewer than 15 are used or no practice will pay."
    ],
    "assumptions": [
      "The $100-250 per location per month price is a hypothesis, not observed willingness to pay.",
      "Time-per-call figures come from vendors selling automation and may be overstated.",
      "That Open Dental lacks native real-time eligibility was not confirmed from Open Dental itself.",
      "Competitor prices are from search snippets and were not checked on vendors' pages.",
      "Job posts show intent to hire, not completed hires."
    ],
    "level": "existing-spend",
    "verdict": "Pass",
    "verdictRationale": "Spend is clearly present: practices post paid verification jobs and buy outsourced verification on published per-location tiers. But that same spend already supports a crowded field of native practice-software add-ons, a clearinghouse-owned payer API, AI vendors and low-cost outsourcing. A solo developer without clearinghouse access, HIPAA infrastructure or practice-software integrations has no visible edge. Confidence is moderate on competition and low on practice sentiment, because no independent practice voices were found and all sources were seen only through search summaries. This would move to Interview only if office managers described a specific verification step that current tools and services fail at and that is reachable without payer contracts.",
    "nextStep": "Shelve the idea. No further research is recommended unless a practice-side complaint about current verification tools turns up.",
    "evidence": "Researched report",
    "status": "Clear existing spend; saturated with incumbents and services",
    "sourceNote": "All sources were seen only through web-search result summaries because page fetching and direct HTTPS were blocked during this run. They establish paid demand (job posts and outsourced service pricing) and a crowded competitive field. Most problem descriptions come from vendors and trade articles; no independent practice forum posts were found in search results.",
    "addedAt": "2026-10-19",
    "reviewedAt": "2026-10-19",
    "sources": [
      [
        "Upwork job: Dental Claims and Insurance Verification Specialist",
        "https://www.upwork.com/jobs/~022067110157780444776"
      ],
      [
        "MB2 Dental: Insurance Verification Specialist job",
        "https://dentalcareers-mb2dental.icims.com/jobs/21339/insurance-verification-specialist/job"
      ],
      [
        "eAssist: dental insurance verification pricing",
        "https://dentalbilling.com/pricing-dental-insurance-verification/"
      ],
      [
        "Outsource Strategies: dental insurance verification",
        "https://www.outsourcestrategies.com/dental-insurance-verification/"
      ],
      [
        "Business Wire: Henry Schein One introduces Dentrix eligibility offerings",
        "https://www.businesswire.com/news/home/20240904669213/en/Henry-Schein-One-Introduces-Dentrix-Eligibility-Offerings"
      ],
      [
        "Dental Compare: Vyne Dental acquires Onederful",
        "https://www.dentalcompare.com/News/581985-Vyne-Dental-Acquires-Onederful/"
      ],
      [
        "Foji: dental eligibility verification software in 2026",
        "https://www.foji.io/blog/dental-insurance-eligibility-verification-software-what-the-best-practices-are-using-in-2026"
      ],
      [
        "Pearl case study: freed from the insurance hold queue",
        "https://hellopearl.com/case-studies/case-study-how-pearl-freed-a-busy-practice-from-the-insurance-hold-queue"
      ],
      [
        "DentistryIQ: The dos and don'ts of navigating dental insurance",
        "https://www.dentistryiq.com/practice-management/insurance/article/16367438/the-dos-and-donts-of-navigating-dental-insurance"
      ]
    ],
    "evidenceLog": [
      {
        "observation": "An Upwork job for a small dental office seeks remote claims and insurance verification help, hourly at under 30 hours a week with a posted range of $5-20 per hour, requiring experience with DentalXchange.",
        "label": "Upwork job: Dental Claims and Insurance Verification Specialist",
        "url": "https://www.upwork.com/jobs/~022067110157780444776",
        "sourceType": "job",
        "publishedAt": null,
        "observedAt": "2026-10-19",
        "supports": "A small practice is willing to pay for outsourced verification labor.",
        "level": "existing-spend",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Posting date and whether anyone was hired are unknown. Pay range from search summary. A post shows intent to spend, not a hire."
      },
      {
        "observation": "A dental group job listing for a full-time, in-person insurance verification specialist; the search summary reports pay of $22-27 per hour for such in-office postings.",
        "label": "MB2 Dental: Insurance Verification Specialist job",
        "url": "https://dentalcareers-mb2dental.icims.com/jobs/21339/insurance-verification-specialist/job",
        "sourceType": "job",
        "publishedAt": null,
        "observedAt": "2026-10-19",
        "supports": "Dental organizations budget dedicated paid roles for verification.",
        "level": "existing-spend",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. This is a dental service organization, not a small independent practice. The pay range was attributed in the summary to in-office postings generally and may come from this or a sibling MB2 listing."
      },
      {
        "observation": "eAssist lists outsourced verification on per-location monthly tiers: $250 for under 30 verifications, $650 for 31-75 and $825 for 76-100, with per-check add-ons and a $299 setup fee. An older version reportedly showed $225 for the smallest tier.",
        "label": "eAssist: dental insurance verification pricing",
        "url": "https://dentalbilling.com/pricing-dental-insurance-verification/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-19",
        "supports": "A price anchor showing practices are offered outsourced verification at a few hundred dollars a month per location.",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Prices from search summary; unverified and possibly out of date. An offer, not proof of customers."
      },
      {
        "observation": "Outsource Strategies offers dental insurance verification on fixed plans as low as about $500 a month or per-request pricing as low as about $3.00, and says it works directly in Open Dental, Dentrix, Dentrix Ascend and Eaglesoft.",
        "label": "Outsource Strategies: dental insurance verification",
        "url": "https://www.outsourcestrategies.com/dental-insurance-verification/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-19",
        "supports": "Another outsourced service already competes on price for the same buyer.",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Prices from search summary; unverified. Vendor marketing."
      },
      {
        "observation": "Henry Schein One launched Eligibility Essentials and Eligibility Pro for Dentrix and Dentrix Ascend. Essentials presents payer insurance data in a uniform format inside Dentrix; Pro adds portal data such as patient history, frequency limitations, procedure-level coverage and remaining benefits.",
        "label": "Business Wire: Henry Schein One introduces Dentrix eligibility offerings",
        "url": "https://www.businesswire.com/news/home/20240904669213/en/Henry-Schein-One-Introduces-Dentrix-Eligibility-Offerings",
        "sourceType": "vendor",
        "publishedAt": "2024-09-04",
        "observedAt": "2026-10-19",
        "supports": "The leading practice-management vendor sells native eligibility verification, closing much of the gap for its users.",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Press release via search summary; pricing and adoption unknown. Vendor marketing."
      },
      {
        "observation": "Vyne Dental acquired Onederful, a set of APIs connected to hundreds of dental payers for eligibility and benefits, claims and remittance, and paired it with its Trellis billing platform, which offers batch and real-time eligibility. Vyne describes connections to more than 240 payers.",
        "label": "Dental Compare: Vyne Dental acquires Onederful",
        "url": "https://www.dentalcompare.com/News/581985-Vyne-Dental-Acquires-Onederful/",
        "sourceType": "news",
        "publishedAt": "2021-12-13",
        "observedAt": "2026-10-19",
        "supports": "The payer-data layer a new entrant would need is owned by an established clearinghouse.",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Acquisition news via search summary; the 240-payer figure came from Vyne's own page in the same summary. API terms and pricing not seen."
      },
      {
        "observation": "Foji, an automation vendor, says it pulls payer portal data and writes it back into Open Dental, Dentrix and other systems, and cites a survey in which 71% named real-time insurance verification their primary daily operational challenge.",
        "label": "Foji: dental eligibility verification software in 2026",
        "url": "https://www.foji.io/blog/dental-insurance-eligibility-verification-software-what-the-best-practices-are-using-in-2026",
        "sourceType": "vendor",
        "publishedAt": "2026",
        "observedAt": "2026-10-19",
        "supports": "Automation vendors already target practices on systems without native verification, including Open Dental.",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Vendor marketing; the 71% survey figure is unverified and its sample is unknown. Publication year inferred from the title."
      },
      {
        "observation": "A Pearl case study says a Manhattan practice's front desk spent 20+ hours a week on hold with insurers before moving verification to Pearl's software.",
        "label": "Pearl case study: freed from the insurance hold queue",
        "url": "https://hellopearl.com/case-studies/case-study-how-pearl-freed-a-busy-practice-from-the-insurance-hold-queue",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-19",
        "supports": "Shows the time cost practices report and that funded vendors already sell the fix.",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Promotional single-practice case study; figures unverified and not independent customer evidence."
      },
      {
        "observation": "A DentistryIQ practice-management article advises against calling carriers for breakdowns of benefits because the calls become very time consuming and the information may be inaccurate, and recommends checking online portals first for dated proof of benefits.",
        "label": "DentistryIQ: The dos and don'ts of navigating dental insurance",
        "url": "https://www.dentistryiq.com/practice-management/insurance/article/16367438/the-dos-and-donts-of-navigating-dental-insurance",
        "sourceType": "news",
        "publishedAt": null,
        "observedAt": "2026-10-19",
        "supports": "Trade press treats benefit verification as a recurring time drain for practice staff.",
        "level": "repeated-pain",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Trade commentary, not a measured survey or a practice's own complaint. Another DentistryIQ article in the same search recommended calling, so advice is mixed. Date unknown."
      }
    ]
  },
  {
    "id": "deposit-deadlines",
    "name": "Deposit Clock",
    "title": "Security deposit deadlines and itemized statements for small landlords",
    "category": "Real estate",
    "model": "B2B",
    "type": "Workflow software",
    "summary": "A tool to help small landlords return deposits or send compliant itemized deduction statements on time under each state's rules. Missing a deadline can forfeit deductions or trigger double or triple damages, but free state templates and guides are abundant and each landlord faces few move-outs a year.",
    "buyer": "Individual landlords owning roughly 1-20 units who self-manage, mostly without a property manager. The owner both does the work and pays.",
    "problem": "After a tenant leaves, the landlord must return the deposit or send an itemized statement of deductions within a state deadline, often 14-30 days, sometimes triggered by the later of move-out and a forwarding address. New York's Attorney General says a landlord who misses its 14-day deadline forfeits any right to keep the deposit; California allows up to twice the deposit in statutory damages for bad faith. On BiggerPockets, landlords describe being sued in small claims over grouped or poorly documented deductions. Sources were seen only as search-result summaries.",
    "solution": "If pursued at all: a move-out checklist that starts the correct state clock, collects photos and receipts per deduction, and produces a dated itemized statement with proof of mailing. This overlaps heavily with free templates and with features rent platforms could add cheaply.",
    "revenue": "Hypothesis (unvalidated): $5-15 per move-out or $5-10 per month bundled with other small-landlord tools. No source showed a landlord paying for deposit disposition specifically; existing landlord tools in the search offer templates and guides free as marketing.",
    "gap": "Alternatives: free state-specific itemization letters and deadline guides (Ezel, Baselane, LandlordStudio, EstatePass, VerticalRent), lease and rent platforms (TurboTenant, Avail, RentRedi, Baselane) that collect or hold deposits, property managers, landlord attorneys and associations, and a spreadsheet or calendar reminder. Rent platforms' deposit-return features were not visible in search results, but free tools cover the letter and the deadline lookup.",
    "timing": "No change found that creates new urgency. New York bills have proposed changing deadlines, but none was confirmed as enacted.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed landlord experience or audience. Keeping 50 states' deadlines and triggers correct is an ongoing legal-content burden with liability for errors.",
    "risks": [
      "Free substitutes: many sites give away state-specific itemization letters and deadline tables as lead generation.",
      "Low frequency: a landlord with a few units sees few move-outs a year, so a subscription is hard to justify (inferred, not measured).",
      "Platform risk: rent platforms that already hold deposits could add a statement generator as a free feature.",
      "Legal accuracy: state rules differ in triggers, mailing and receipts; wrong guidance could cost users their deductions.",
      "Evidence quality: every source was seen only as a search summary, and landlord voices are few."
    ],
    "pilot": [
      "Only if revisiting: interview 8 self-managing landlords with at least 5 units about their last move-out: when the clock started, how they itemized, whether they were disputed, and what they would pay. Stop if 6 of 8 say a free template and a calendar reminder suffice.",
      "If interest appears, sell a $15 per move-out statement service to landlords in one state through a local landlord association for 6 weeks. Success: 10 paid move-outs. Stop if fewer than 3."
    ],
    "assumptions": [
      "The $5-15 per move-out price is a hypothesis, not observed willingness to pay.",
      "Low move-out frequency per small landlord is inferred from unit counts, not measured.",
      "BiggerPockets threads represent a broader pattern of small landlords losing deposit disputes; only a few were seen.",
      "Penalty counts across states (for example 38 states with double damages) come from a landlord-software blog and are unverified.",
      "That major rent platforms lack a statement generator is unconfirmed; it may exist and not have appeared in search results."
    ],
    "level": "repeated-pain",
    "verdict": "Pass",
    "verdictRationale": "The legal risk is real and well documented by state attorneys general, and landlords do lose small-claims cases over late or sloppy itemization. But the job is infrequent for small landlords, free state templates and deadline guides are everywhere, and rent platforms that already hold deposits are better placed to add it. No source showed anyone paying for this specific task. Confidence is limited because all sources were seen only as search summaries and landlord voices were few. This would move to Watch or Interview if landlords described paying attorneys or managers specifically to handle deposit disposition, or if a large state adopted strict new statement requirements.",
    "nextStep": "Shelve the idea. If revisiting, read BiggerPockets threads directly when page access works and check whether TurboTenant, Avail or RentRedi already generate itemized statements.",
    "evidence": "Researched report",
    "status": "Real penalties, low frequency; covered by free templates",
    "sourceNote": "All sources were seen only through web-search result summaries because page fetching and direct HTTPS were blocked during this run. Government sources establish penalties; a few forum threads show landlords sued over deductions; many vendors give templates away. No evidence of spend on this task was found.",
    "addedAt": "2026-10-19",
    "reviewedAt": "2026-10-19",
    "sources": [
      [
        "NY Attorney General: assurance of discontinuance on security deposits (2022)",
        "https://ag.ny.gov/sites/default/files/22.03.28_sgw_aod_final_-_fully_executed.pdf"
      ],
      [
        "California Attorney General: Know your rights, security deposits",
        "https://www.oag.ca.gov/system/files/media/Know-Your-Rights-Security-Deposits-English.pdf"
      ],
      [
        "BiggerPockets: Security deposit refund lawsuit",
        "https://www.biggerpockets.com/forums/52/topics/1296737-security-deposit-refund-lawsuit"
      ],
      [
        "BiggerPockets forum post on small claims and deposit documentation",
        "https://www.biggerpockets.com/posts/470512"
      ],
      [
        "Montgomery County MD: COLTA decision on security deposit",
        "https://www.montgomerycountymd.gov/DHCA/Resources/Files/housing/landlordtenant/colta/decisions_orders/security_deposits/32755.pdf"
      ],
      [
        "Ezel: security deposit itemization letter templates",
        "https://ezel.ai/templates/security-deposit-itemization-letter/ky"
      ],
      [
        "Baselane: security deposit return letter",
        "https://www.baselane.com/resources/security-deposit-return-letter"
      ],
      [
        "HousingWire: small investors and housing supply (2024 RHFS)",
        "https://www.housingwire.com/articles/small-investors-housing-supply/"
      ]
    ],
    "evidenceLog": [
      {
        "observation": "A New York Attorney General settlement states that a landlord who fails to provide an itemized statement or return the deposit within 14 days after the tenant vacates forfeits any right to retain any portion of the deposit, and bears the burden of proving the amount retained was reasonable.",
        "label": "NY Attorney General: assurance of discontinuance on security deposits (2022)",
        "url": "https://ag.ny.gov/sites/default/files/22.03.28_sgw_aod_final_-_fully_executed.pdf",
        "sourceType": "government",
        "publishedAt": "2022-03-28",
        "observedAt": "2026-10-19",
        "supports": "Missing the deadline has a severe, codified consequence in a large state, which makes timely itemization valuable.",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. PDF via search summary only; the date is inferred from the file name. It describes a settlement with one landlord and the statute it applies, not how often landlords miss deadlines."
      },
      {
        "observation": "The California Attorney General's tenant guide describes deposit return and itemized-statement rules, including providing the final statement and remaining deposit within 14 days of finishing repair work, and notes that local rules may add protections such as interest on deposits.",
        "label": "California Attorney General: Know your rights, security deposits",
        "url": "https://www.oag.ca.gov/system/files/media/Know-Your-Rights-Security-Deposits-English.pdf",
        "sourceType": "government",
        "publishedAt": null,
        "observedAt": "2026-10-19",
        "supports": "Rules are detailed and vary by locality, adding compliance complexity for landlords.",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Search summary only; the 21-day main deadline and up-to-2x bad-faith damages came from a California attorney's site in another search and are not from this guide. Date unknown."
      },
      {
        "observation": "A landlord in Hudson County, NJ describes being sued over a deposit after grouping deductions, including wear-and-tear items, at inflated estimates. Replies advise listing each invoice amount beside what was actually paid, conceding marginal items, and consulting a local landlord-tenant attorney.",
        "label": "BiggerPockets: Security deposit refund lawsuit",
        "url": "https://www.biggerpockets.com/forums/52/topics/1296737-security-deposit-refund-lawsuit",
        "sourceType": "community",
        "publishedAt": null,
        "observedAt": "2026-10-19",
        "supports": "Small landlords do get sued over deposit itemization and seek help preparing a defensible statement.",
        "level": "repeated-pain",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Search summary only; date unknown. One landlord's case; replies are informal opinion."
      },
      {
        "observation": "In BiggerPockets discussions surfaced by search, a contributor observes that many landlords get in trouble in small claims court because they fail to provide documentation for their deductions, and a moderator describes attaching copies of receipts to each deduction.",
        "label": "BiggerPockets forum post on small claims and deposit documentation",
        "url": "https://www.biggerpockets.com/posts/470512",
        "sourceType": "community",
        "publishedAt": null,
        "observedAt": "2026-10-19",
        "supports": "Experienced landlords see documentation failures as a common cause of lost deposit disputes.",
        "level": "repeated-pain",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. The search summary combined several BiggerPockets post links (posts 470512, 780730, 554993) without attributing which said what; this URL is the first of them and the attribution is unverified. Dates unknown."
      },
      {
        "observation": "A Montgomery County, Maryland landlord-tenant commission decision shows a landlord forfeiting the right to deductions by missing the itemized-list deadline, without the commission needing to decide the damage question.",
        "label": "Montgomery County MD: COLTA decision on security deposit",
        "url": "https://www.montgomerycountymd.gov/DHCA/Resources/Files/housing/landlordtenant/colta/decisions_orders/security_deposits/32755.pdf",
        "sourceType": "government",
        "publishedAt": null,
        "observedAt": "2026-10-19",
        "supports": "Missed deadlines cost landlords their deductions in practice, not just in statute.",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Search summary only; date, parties and amounts unknown. One case."
      },
      {
        "observation": "Ezel publishes state-specific landlord itemization letter templates, for example a Kentucky version citing the 30-day itemization window under Ky. Rev. Stat. Ann. 383.580(4) and a Connecticut version tied to Conn. Gen. Stat. 47a-21 that advises keeping proof of mailing.",
        "label": "Ezel: security deposit itemization letter templates",
        "url": "https://ezel.ai/templates/security-deposit-itemization-letter/ky",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-19",
        "supports": "Free state-specific templates already cover the core document.",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Search summary only; statute citations not checked. Whether the templates are free to download was not confirmed beyond the summary."
      },
      {
        "observation": "Baselane, a banking and rent platform for landlords, publishes a deposit return letter guide saying most states require an itemized list of deductions backed by receipts, estimates or photos, and maintains state pages with deadlines (for example Washington 21 days, Texas 30 days after move-out and forwarding address).",
        "label": "Baselane: security deposit return letter",
        "url": "https://www.baselane.com/resources/security-deposit-return-letter",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-19",
        "supports": "A landlord platform that already holds deposits gives away the guidance and templates as content marketing.",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Search summary only. Whether Baselane's product generates statements was not confirmed."
      },
      {
        "observation": "Citing the 2024 Rental Housing Finance Survey from HUD and the Census Bureau, HousingWire reports individual investors own about 59% of U.S. rental properties but about 32% of rental units.",
        "label": "HousingWire: small investors and housing supply (2024 RHFS)",
        "url": "https://www.housingwire.com/articles/small-investors-housing-supply/",
        "sourceType": "news",
        "publishedAt": null,
        "observedAt": "2026-10-19",
        "supports": "Individual landlords are numerous, but each tends to own few units, implying few move-outs per landlord.",
        "level": "context",
        "limitations": "WebFetch and direct HTTPS were blocked in this research environment (DNS failure / proxy 403), so this entry relies only on a web-search result summary; the page itself was not read and wording is unverified. Search summary of a news article, not the survey tables. Does not count landlords or move-outs."
      }
    ]
  },
  {
    "id": "signing-agent-receivables",
    "name": "Signing Ledger",
    "title": "Receivables tracking and payment follow-up for notary loan signing agents",
    "category": "Real estate services",
    "model": "B2B",
    "type": "Workflow software",
    "summary": "A tool that logs each loan signing, its payer and expected pay date, sends overdue reminders and flags slow payers. Signing agents clearly complain about late and missing pay, but low-cost notary tools (NotaryGadget, NotaryAssist, NotaryNext) already track paid status and overdue invoices, and payer reputation data is free on NotaryRotary and Notary Cafe.",
    "buyer": "Independent notary signing agents (sole proprietors) who take per-signing assignments from signing services and title or escrow companies. The agent does the work and approves the purchase. Most are price-sensitive, and many work part time.",
    "problem": "Signing agents are paid per signing, often by signing services that sit between title companies and the agent. Forum threads describe pay that arrives months late or never (one report of over 6 months, write-offs as bad debt, a $240 signing unpaid from late 2025), and agents chase payment with emails, calls, demand letters and escalation to the title company. All of these figures come from search snippets and are unverified. Agents also check company reputations before accepting orders.",
    "solution": "If pursued: a receivables ledger for signing agents. It would log each signing with payer, fee and the payer's typical pay time, send scheduled reminders at day 30, 45 and 60 using NNA-style letter templates, show aging, and flag payers whose pay times are getting longer, possibly using pooled data from users. Evidence suggests most of this already exists in NotaryGadget, NotaryAssist and NotaryNext, and the pooled-reputation idea overlaps with free NotaryRotary ratings and Notary Cafe threads.",
    "revenue": "Hypothesis (unvalidated): $5-15 per month per agent. Anchors seen only in search snippets (unverified): NotaryGadget about $11.95 per month or about $119.95 per year, and NotaryNext Starter $15 per month with overdue escalation included. A receivables-only tool would likely have to be priced at or below these all-in-one tools, which caps revenue per user at very small amounts.",
    "gap": "Alternatives: NotaryGadget (invoices, paid tracking, A/R reports), NotaryAssist (unpaid invoice tracking), NotaryNext (automated overdue reminders and escalation), QuickBooks or Wave for invoicing, Excel, NotaryRotary company ratings, Notary Cafe's searchable warning threads, and NNA sample collection letters. One forum comment says a day-30 follow-up gets almost everyone paid. No evidence was found of a missing capability. The only possible gap is structured, shared payer pay-time data (median days-to-pay by company), as opposed to star ratings and threads, and nothing showed agents asking for that.",
    "timing": "Weak. The 2023-2025 mortgage slowdown reduced refinance signings (forum anecdotes; no direct signing-volume figure was found), and loan officer headcount at independent mortgage banks fell in 2025 (HousingWire, snippet only). Fewer signings per agent means fewer receivables to track. A rate-driven refinance rebound would raise volume and could also raise slow-pay incidents, but incumbents would benefit equally.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed access to notary communities, no confirmed experience as a signing agent, and limited capital. Distribution would depend on Notary Cafe, NotaryRotary, Facebook groups and NNA-adjacent channels, where incumbents are already well known.",
    "risks": [
      "Incumbent coverage: NotaryGadget, NotaryAssist and NotaryNext already track paid status, unpaid invoices and (NotaryNext) automated overdue reminders, at about $9-15 per month (unverified snippet prices).",
      "Free reputation data: NotaryRotary ratings and Notary Cafe threads already serve the 'flag bad payers' need at no cost and are the community's habit.",
      "Simple workaround works: one forum member reports a day-30 follow-up resolves nearly all delays, so automation saves little time.",
      "Root cause is counterparty behavior: software cannot collect from companies that go out of business or refuse to pay. The remedies are title-company escalation, small claims or bond claims.",
      "Low and cyclical volume: the mortgage slowdown cut signings, and many agents are part time with few receivables to track.",
      "Defamation and moderation risk if pooled payer reputation data names companies as non-payers.",
      "Weak verification: every source in this run was seen only as a search snippet because all page fetches were blocked."
    ],
    "pilot": [
      "Before building, interview 8 active signing agents (5+ signings a month) from Notary Cafe or Facebook groups. Ask about the last late or unpaid signing, how they found it, what they did and what it cost, and what software they pay for. Stop if fewer than 4 report an unpaid balance over 60 days in the last 6 months, or if 6 or more already track A/R in NotaryGadget, NotaryAssist or NotaryNext and are satisfied.",
      "If interviews pass, run a 6-week concierge test with 5 agents: you maintain a shared spreadsheet of their open signings, send day-30, 45 and 60 reminders on their behalf, and log days-to-pay by company. Success means at least 3 agents recover or speed up at least one payment and at least 3 prepay $10 or more per month to continue. Stop if fewer than 2 commit to pay."
    ],
    "assumptions": [
      "That a meaningful share of signing agents have recurring receivables older than 60 days is assumed from self-selected forum threads, not measured.",
      "The $5-15 per month price band is a hypothesis; competitor prices are snippet-only and unverified.",
      "That incumbents lack payer days-to-pay analytics is unverified; their feature pages could not be read.",
      "That agents would contribute payment data to a shared database, and that publishing it is legally manageable, is untested.",
      "Mortgage-slowdown effects on signing volume are inferred from forum anecdotes and loan officer data, not signing counts."
    ],
    "level": "existing-spend",
    "verdict": "Pass",
    "verdictRationale": "The pain is real and recurring: signing agents describe months-late and unpaid signings across many company-specific warning threads. But the proposed product duplicates cheap, established notary tools that already track paid status, accounts receivable and (NotaryNext) overdue reminders. The 'shared payer reputation' angle already exists for free on NotaryRotary and Notary Cafe. Forum comments suggest a manual day-30 follow-up fixes most delays, and the rest are counterparty failures software cannot solve. The market is price-sensitive and shrank with the mortgage slowdown. Existing spend is shown only for incumbent all-in-one tools, not for a standalone receivables product. Confidence is limited: every page fetch was blocked in this run, so all entries rely on search snippets, and no Reddit or Facebook group content could be reached. This would move to Interview if agents showed they want structured days-to-pay data by company (not star ratings), and incumbents turned out to lack it.",
    "nextStep": "Shelve the idea. If revisiting, re-fetch NotaryGadget, NotaryAssist and NotaryNext feature pages to confirm reminder and aging features, then check whether NotaryRotary shows pay-time data. Drop the idea for good if it does.",
    "evidence": "Researched report",
    "status": "Real pain; served by cheap incumbents and free reputation sites",
    "sourceNote": "All page fetches in this run were blocked (WebFetch DNS errors; curl got proxy CONNECT 403), and Reddit was not available to search. Every entry relies on search-result summaries and is unverified until re-fetched. Community sources are Notary Cafe threads and one Trustpilot review. No Facebook group or r/notary content was seen. Duplicate company-specific non-payment threads are counted as one signal.",
    "addedAt": "2026-10-12",
    "reviewedAt": "2026-10-12",
    "evidenceLog": [
      {
        "observation": "A Notary Cafe thread titled 'Too Many Signing Companies Not Paying' reports, per the search summary, an uptick in slow or non-payment by signing companies. One member describes a $240 signing from late 2025 that was still unpaid. Another member says that when they follow up at day 30, payment arrives the same or next day '99% of time'.",
        "label": "Notary Cafe: Too Many Signing Companies Not Paying",
        "url": "https://forum.notarycafe.com/t/too-many-signing-companies-not-paying/41792",
        "sourceType": "community",
        "publishedAt": null,
        "observedAt": "2026-10-12",
        "supports": "Signing agents report recurring slow and non-payment. The day-30 follow-up comment is also counterevidence: a simple manual reminder often fixes the delay.",
        "level": "repeated-pain",
        "limitations": "Seen only in a search-result summary; the page fetch was blocked (DNS failure in WebFetch, proxy CONNECT 403 via curl), so wording and figures are unverified. The summary combined several results, so tying each comment to this exact thread is likely but not certain. Thread date unknown. Self-selected forum posters; no count of how common the problem is."
      },
      {
        "observation": "A Notary Cafe thread headed 'OUT OF BUSINESS: SIGNING TRAC, another bad payer' is summarized in search results as one notary saying it took over 6 months to get paid and another writing the company off as a bad debt.",
        "label": "Notary Cafe: Signing Trac, another bad payer",
        "url": "https://forum.notarycafe.com/t/out-of-business-signing-trac-another-bad-payer/8124",
        "sourceType": "community",
        "publishedAt": null,
        "observedAt": "2026-10-12",
        "supports": "Some signing companies pay very late or never, and agents absorb the loss.",
        "level": "repeated-pain",
        "limitations": "Seen only in a search-result summary; the page fetch was blocked (DNS failure in WebFetch, proxy CONNECT 403 via curl), so wording and figures are unverified. Probably several years old. Search results also showed many similar company-specific warning threads on the same forum (for example 'Non-payment from Prestige Horizons LLC', 'Docs2Go - Scam no payment'); these are counted together as one repeated-pain signal and were not read."
      },
      {
        "observation": "Search summaries of Notary Cafe threads, including 'Why Companies Pay Some Notaries but Not Others?', describe free reputation resources agents already use before accepting work: NotaryRotary's company ratings with notary comments (its 'Signing Central' section, where agents post about pay problems) and the Notary Cafe forum search, which one user called a 'GOLDMINE'. A long-time notary's rule of thumb was that 4 and 5 star companies are fine, while a 3 star company trending down should be paid in advance.",
        "label": "Notary Cafe: Why Companies Pay Some Notaries but Not Others?",
        "url": "https://forum.notarycafe.com/t/why-companies-pay-some-notaries-but-not-others/1907",
        "sourceType": "community",
        "publishedAt": null,
        "observedAt": "2026-10-12",
        "supports": "Counterevidence: shared payer reputation data, the proposed differentiator, already exists for free on NotaryRotary and Notary Cafe.",
        "level": "context",
        "limitations": "Seen only in a search-result summary; the page fetch was blocked (DNS failure in WebFetch, proxy CONNECT 403 via curl), so wording and figures are unverified. The summary drew on several threads, so the exact quotes may come from other threads in the same results. NotaryRotary itself (notaryrotary.com) was also blocked and its ratings pages were not seen directly. Search summaries noted these are self-reported and unverified."
      },
      {
        "observation": "Notary Cafe threads comparing NotaryGadget and QuickBooks ('NotaryGadget or Quick Books') are summarized in search results as follows: NotaryGadget is the most recommended. One member says it 'does everything' they need at about $119.95 a year, and another uses it for scheduling, mileage, and income and accounts receivable reports. QuickBooks covers invoicing but not appointment tracking, entering signings in both was called frustrating, and some notaries use Excel or Quicken.",
        "label": "Notary Cafe: NotaryGadget or Quick Books",
        "url": "https://forum.notarycafe.com/t/notarygadget-or-quick-books/55197",
        "sourceType": "community",
        "publishedAt": null,
        "observedAt": "2026-10-12",
        "supports": "Agents already pay for notary-specific tools that include accounts receivable tracking. That shows a budget, but it is already spent on incumbents (counterevidence on the gap).",
        "level": "existing-spend",
        "limitations": "Seen only in a search-result summary; the page fetch was blocked (DNS failure in WebFetch, proxy CONNECT 403 via curl), so wording and figures are unverified. The search summary noted the quoted price is probably years old. Statements may come from the related 'Quickbooks VS Notary Gadget' thread in the same results."
      },
      {
        "observation": "NotaryGadget's home page (per search result text) says it automatically generates invoices, calculates mileage and notarial tax deductions, and tracks whether you have been paid. A third-party review in the same summary says the free trial covers the first 15 signings and the monthly plan is $11.95, with a lower annual rate.",
        "label": "NotaryGadget home page",
        "url": "https://www.notarygadget.com/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-12",
        "supports": "Counterevidence: an established, low-priced signing-agent tool already logs signings, invoices and paid status.",
        "level": "context",
        "limitations": "Seen only in a search-result summary; the page fetch was blocked (DNS failure in WebFetch, proxy CONNECT 403 via curl), so wording and figures are unverified. The $11.95 figure came from an unnamed third-party review in the summary, not the vendor's pricing page, and is unverified. Not checked: whether it has overdue reminders or aging reports. Vendor marketing, not a customer voice."
      },
      {
        "observation": "NotaryAssist's site, as summarized in search results, says its expense module can track unpaid invoices and lists tracking invoices and non-payments as part of a signing agent's job. Its iPhone app listing showed a 4.9 rating from 172 ratings. The summary found no explicit overdue-reminder feature.",
        "label": "NotaryAssist software",
        "url": "https://notaryassist.com/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-12",
        "supports": "Counterevidence: a second long-running signing-agent tool already covers unpaid-invoice tracking.",
        "level": "context",
        "limitations": "Seen only in a search-result summary; the page fetch was blocked (DNS failure in WebFetch, proxy CONNECT 403 via curl), so wording and figures are unverified. Price not verified: a figure seen in the summary ($8.99) came from a Capterra India listing that was not fetched. The rating count came from an App Store listing seen only in the summary. Vendor marketing."
      },
      {
        "observation": "Capterra's NotaryNext listing, per search summaries, describes automatic invoice generation and delivery to title companies after a signing, overdue payment reminders that send follow-ups on a schedule once an invoice is past due, and a Starter plan at $15 per month that includes overdue invoice escalation. The listing showed 0 user reviews.",
        "label": "Capterra: NotaryNext",
        "url": "https://www.capterra.com/p/10050796/NotaryNext/",
        "sourceType": "vendor",
        "publishedAt": "2026",
        "observedAt": "2026-10-12",
        "supports": "Counterevidence: the automated overdue-reminder feature is already sold to notaries at $15 per month.",
        "level": "context",
        "limitations": "Seen only in a search-result summary; the page fetch was blocked (DNS failure in WebFetch, proxy CONNECT 403 via curl), so wording and figures are unverified. Listing data comes from the vendor. Zero reviews means no evidence of customers. Reminder intervals and settings unknown."
      },
      {
        "observation": "An NNA Notary Bulletin article on getting overdue notary invoices paid, per the search summary, cites the Freelancers Union figure that 71% of independent contractors have had trouble getting paid, owed on average more than $6,000. NNA also publishes non-payment resources with sample collection letters and 'Nine tips to ensure you get paid and on time'.",
        "label": "NNA: Overdue notary invoices: getting paid",
        "url": "https://www.nationalnotary.org/notary-bulletin/blog/2016/09/overdue-notary-invoices-getting-paid",
        "sourceType": "news",
        "publishedAt": "2016-09",
        "observedAt": "2026-10-12",
        "supports": "The main trade association treats late payment as a standing problem for signing agents and gives free collection templates (both a sign of pain and a free alternative).",
        "level": "context",
        "limitations": "Seen only in a search-result summary; the page fetch was blocked (DNS failure in WebFetch, proxy CONNECT 403 via curl), so wording and figures are unverified. The 71% figure covers freelancers in general, not signing agents, and is from 2016 or earlier. Association content, not a customer voice."
      },
      {
        "observation": "A 2026 Trustpilot review of Mobile Notary Zone, per the search summary, says the reviewer had not been paid for a February 2026 trust signing and the company stopped responding. It also says typical turnaround for some third-party notary companies is about 30 days.",
        "label": "Trustpilot: Mobile Notary Zone reviews",
        "url": "https://www.trustpilot.com/review/mobilenotaryzone.com",
        "sourceType": "review",
        "publishedAt": "2026",
        "observedAt": "2026-10-12",
        "supports": "Recent (2026) first-hand report of non-payment by a signing intermediary, outside the Notary Cafe forum.",
        "level": "repeated-pain",
        "limitations": "Seen only in a search-result summary; the page fetch was blocked (DNS failure in WebFetch, proxy CONNECT 403 via curl), so wording and figures are unverified. A single review of one company, and the claims are not verified. Reviewer details are omitted on purpose."
      },
      {
        "observation": "HousingWire's 2025 review of MBA data, per the search summary, says loan officer headcount at independent mortgage banks and other lenders fell 11.7% to 74,969, while banks and credit unions grew and MBA expected originations to rise through 2027. A separate search found no 2025 figure for notary signing volume. Forum anecdotes describe refinance volume as 'NOT there anymore' and a shift toward HELOC signings.",
        "label": "HousingWire: loan officer growth 2025",
        "url": "https://www.housingwire.com/articles/loan-officer-growth-2025/",
        "sourceType": "news",
        "publishedAt": "2025",
        "observedAt": "2026-10-12",
        "supports": "Timing context: lower mortgage activity means fewer signings per agent, which lowers the value of receivables software. A recovery would help.",
        "level": "context",
        "limitations": "Seen only in a search-result summary; the page fetch was blocked (DNS failure in WebFetch, proxy CONNECT 403 via curl), so wording and figures are unverified. Loan officer headcount is only an indirect proxy for signing volume. Forum anecdotes about the refinance slowdown came from other threads and are not cited separately."
      }
    ],
    "sources": [
      [
        "Notary Cafe: Too Many Signing Companies Not Paying",
        "https://forum.notarycafe.com/t/too-many-signing-companies-not-paying/41792"
      ],
      [
        "Notary Cafe: Signing Trac, another bad payer",
        "https://forum.notarycafe.com/t/out-of-business-signing-trac-another-bad-payer/8124"
      ],
      [
        "Notary Cafe: Why Companies Pay Some Notaries but Not Others?",
        "https://forum.notarycafe.com/t/why-companies-pay-some-notaries-but-not-others/1907"
      ],
      [
        "Notary Cafe: NotaryGadget or Quick Books",
        "https://forum.notarycafe.com/t/notarygadget-or-quick-books/55197"
      ],
      [
        "NotaryGadget home page",
        "https://www.notarygadget.com/"
      ],
      [
        "NotaryAssist software",
        "https://notaryassist.com/"
      ],
      [
        "Capterra: NotaryNext",
        "https://www.capterra.com/p/10050796/NotaryNext/"
      ],
      [
        "NNA: Overdue notary invoices: getting paid",
        "https://www.nationalnotary.org/notary-bulletin/blog/2016/09/overdue-notary-invoices-getting-paid"
      ],
      [
        "Trustpilot: Mobile Notary Zone reviews",
        "https://www.trustpilot.com/review/mobilenotaryzone.com"
      ],
      [
        "HousingWire: loan officer growth 2025",
        "https://www.housingwire.com/articles/loan-officer-growth-2025/"
      ]
    ]
  },
  {
    "id": "snow-service-proof",
    "name": "Storm File",
    "title": "Slip-and-fall defense records for small commercial snow contractors",
    "category": "Field services",
    "model": "B2B",
    "type": "Workflow software",
    "summary": "Per-site, per-storm evidence files (timestamps, salt, weather, photos, GPS) that a 1-15 truck snow contractor can pull years later when a slip-and-fall claim arrives. The pain is real and well documented, but GPS-verified, timestamped proof of service is already a headline feature of many snow apps, including at least one listed at about $10 a month.",
    "buyer": "Owners of small commercial snow and ice removal companies (1-15 trucks) serving parking lots and walkways for property managers, retail and multi-family sites. The owner usually feels the claim risk, approves software spend, and deals with the insurer; drivers and subcontractors do the logging.",
    "problem": "Snow contracts often push slip-and-fall liability onto the contractor, and claims can arrive years after the storm. Trade press and an attorney quoted in Lawn & Landscape advise keeping arrival and departure times, crew, weather, and salt amounts for at least five years, because contractors may not hear of a suit for two to three years. Contractors on PlowSite describe claims dropped because they had a log and before-and-after photos. Those without records lose leverage, and even a defended claim can raise premiums. A Massachusetts contractor said his insurer settled a claim for $365,000 two years after the fall and then dropped his business (per search summaries; unverified).",
    "solution": "If pursued at all: a mobile check-in app that drivers and subcontractors use per site visit (geofenced arrival and departure, salt or deicer quantity, timestamped photos), automatically attached weather data, and a durable archive that exports a sealed per-site, per-storm evidence packet (PDF plus raw data and hashes) for the insurer or defense counsel. The search results suggest this would mostly duplicate Yeti, Plow360, SnowPilot Pro, Aspire and other snow tools that already advertise GPS-verified, timestamped proof of service.",
    "revenue": "Hypothesis (unvalidated): $20-60 per month per company, or a per-site seasonal fee. Price anchors seen only in search results: SnowPilot Pro advertises about $10 per month flat (Product Hunt listing), and a third-party roundup lists Yeti Snow from about $50 per month. Both are offers, not proof of buyers, and suggest little room for a premium standalone price.",
    "gap": "Alternatives: snow-specific apps that advertise GPS-verified logs and timestamped photos (Yeti for Snow, Plow360, SNOWiQ Driver, SnowPilot Pro, IndusTrack, Aspire, Routeware for municipal work), general field-service tools plus photo apps (Jobber plus CompanyCam), hardware GPS trackers, paper logs and handwritten diaries, and contract clauses that shift liability back to the owner. The only possible gap seen is the retrieval end: a claim-ready per-storm packet with long retention independent of whether the contractor still pays for the operations app years later. No contractor post was found asking for that specifically, and incumbents' export and retention capabilities were not verified because their pages could not be fetched.",
    "timing": "Neutral to weak. Liability and insurance pressure is ongoing (2025 Massachusetts coverage of contractors losing coverage and a stalled contract-reform bill; Insurance Business coverage of slip-and-fall exposure; Ontario's 60-day notice rule for slip-and-fall claims). But smartphone GPS and photo proof of service is already mainstream in snow software, so there is no new technical or regulatory opening that incumbents lack.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed access to snow contractors, no confirmed knowledge of snow contracts, insurance or premises-liability evidence rules, and limited capital. The business is seasonal and regional (US snow belt and Canada), which concentrates sales and support into a few months.",
    "risks": [
      "Crowded feature: Yeti, Plow360, SNOWiQ, SnowPilot Pro, IndusTrack and Aspire all advertise GPS-verified, timestamped service records and photos as liability protection.",
      "Low price ceiling: at least one snow app lists about $10 per month, and broader field-service tools bundle photos and GPS.",
      "Adoption depends on drivers and subcontractors logging every visit in bad weather and poor signal; vendor content itself warns that drivers revert to paper when apps add friction.",
      "Records do not settle every case: court decisions turn on contract scope, whether the contractor created the hazard, and state law, so the value of better records is real but hard to quantify for a buyer.",
      "Much of the cost is upstream (contract indemnity clauses, insurer exits, premium increases) and is not fixed by software.",
      "Evidence quality: every page fetch failed in this run, so all entries rely on search-result summaries; no Reddit threads were found and PlowSite threads are about ten years old."
    ],
    "pilot": [
      "Before building, interview 8 owners of 1-15 truck commercial snow companies (via a state landscape association or SIMA chapter). Ask about the last slip-and-fall claim or records request, how long after the storm it came, what records they produced, how long retrieval took, and what software they use today. Stop if fewer than 3 of 8 had a claim or records request in the last 3 years, or if 5 or more already use an app with GPS and photo proof of service and are satisfied with its exports.",
      "If interviews pass, run a one-season concierge test with 3 contractors who still use paper or a generic tool: give drivers a simple check-in form, attach weather data, and produce a per-storm packet within 24 hours of any request. Success means at least 2 contractors keep logging through 5 or more storms and at least 2 agree in writing to pay $30 or more per month next season. Stop if drivers stop logging after 2 storms or no one commits to pay."
    ],
    "assumptions": [
      "That a meaningful share of 1-15 truck contractors still rely on paper logs is assumed, not observed.",
      "That incumbents' archives are hard to search or export years later is unverified; their product pages could not be fetched.",
      "The $20-60 per month price band is a hypothesis; observed anchors (about $10 and about $50 per month) are snippet-only and unverified.",
      "That better records measurably reduce claim payouts or premiums rests on trade press, attorney advice and anecdote, not data.",
      "That timestamped app records and photos are admissible and persuasive varies by jurisdiction and was not checked with counsel."
    ],
    "level": "repeated-pain",
    "verdict": "Pass",
    "verdictRationale": "The pain is real and repeated: trade press, insurers, attorneys and contractors agree that slip-and-fall claims are the main liability for snow contractors, that claims can arrive years later, and that contemporaneous records often decide them. But the proposed solution is exactly what existing snow apps already sell: GPS-verified logs, timestamped photos and weather data pitched as slip-and-fall protection, with at least one app listed at about $10 per month. No customer source asked for a separate evidence tool or complained that current apps fail at retrieval years later. Confidence is limited because every page fetch failed (DNS and proxy errors) and all entries come from search-result summaries. This would move to Interview if contractors reported that records from their current app were missing, unexportable, or lost after cancelling when a claim arrived, and said they would pay for an independent long-term archive.",
    "nextStep": "Shelve the idea. If revisiting, re-fetch the cited pages, then check Yeti's, Plow360's and Aspire's documentation for multi-year retention and per-site export, and ask 3-5 contractors who changed or cancelled snow software whether they could still produce old storm records.",
    "evidence": "Researched report",
    "status": "Real pain; proof-of-service already a standard snow-app feature",
    "evidenceLog": [
      {
        "observation": "Landscape Ontario's September 2019 article argues that the side with better records usually wins a slip-and-fall lawsuit. Per the search summaries, the related content recommends snow plow logs with time of removal, equipment, precise location and weather, salt logs, GPS records and handwritten diaries for each site visit, and mentions a Newfoundland case where a contractor's daily salting log showed a vigilant effort to control freeze-thaw conditions.",
        "label": "Landscape Ontario: Battle of Evidence",
        "url": "https://landscapeontario.com/battle-of-evidence-the-side-with-the-best-records-often-wins-a-slip-and-fall-lawsuit",
        "sourceType": "news",
        "publishedAt": "2019-09",
        "observedAt": "2026-10-12",
        "supports": "Records are the main defense in snow slip-and-fall claims, and the record types match the proposed evidence file.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error), so wording is unverified. Trade association content, not a customer voice. Article is from 2019 and Ontario law has since changed (60-day notice rule)."
      },
      {
        "observation": "Lawn & Landscape's 'Providing proof' quotes attorney Baakman: the statute of limitations on a slip-and-fall claim is two years, but snow contractors should keep documents for at least five years, and a contractor may not learn of a suit for two to three years. She recommends cloud storage and keeping both paper and transcribed versions of reports.",
        "label": "Lawn & Landscape: Providing proof",
        "url": "https://www.lawnandlandscape.com/article/providing-proof",
        "sourceType": "news",
        "publishedAt": null,
        "observedAt": "2026-10-12",
        "supports": "Claims arrive years later, so long-term retention and retrieval of per-site records matters.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error). Publication date unknown. The retention advice is one attorney's view and limitation periods vary by state."
      },
      {
        "observation": "Lawn & Landscape's 'Clean sheet' treats documentation as the main defense, listing arrival and departure times, worker names, weather conditions and the amount of salt or deicer used, and reports contractors advising that paperwork be kept for years because some claims are not reported until years after the incident.",
        "label": "Lawn & Landscape: Clean sheet",
        "url": "https://www.lawnandlandscape.com/news/clean-sheet",
        "sourceType": "news",
        "publishedAt": null,
        "observedAt": "2026-10-12",
        "supports": "Contractors already know what to record; the workflow is established practice.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error) and the proxy denied a direct request. Publication date unknown (a related URL suggests 2018 but this is unverified)."
      },
      {
        "observation": "Insurance Business reports SWG Specialty's Brian Mahoney calling slip-and-fall third-party injury claims the biggest exposure for snow removal contractors, noting a contractor can be drawn into a claim even after clearing a site because no lot is fully free of snow or ice, and that some contractual performance guarantees fall outside standard CGL coverage.",
        "label": "Insurance Business: snow contractors' slip-and-fall exposure",
        "url": "https://www.insurancebusinessmag.com/ca/news/commercial-liability/snow-removal-contractors-face-relentless-slipandfall-exposure-expert-warns-566589.aspx",
        "sourceType": "news",
        "publishedAt": null,
        "observedAt": "2026-10-12",
        "supports": "Slip-and-fall claims are the dominant liability for snow contractors per an insurance specialist.",
        "level": "context",
        "limitations": "Seen only in a search-result summary; the page fetch failed (DNS error). Publication date unknown. Canadian focus; an insurance broker's view, not a contractor's."
      },
      {
        "observation": "State House News Service coverage (May 2025, reprinted by Banker & Tradesman) quotes Massachusetts contractor Doug McDuff saying his company's slip-and-fall claim was settled by his insurer two years later for $365,000 and the insurer then dropped his business; contractors say liability is raising rates and reducing insurers' willingness to cover them, and back a contract-reform bill that stalled in Senate Ways and Means.",
        "label": "Banker & Tradesman: Liability woes leave snow contractors on slippery ground",
        "url": "https://bankerandtradesman.com/liability-woes-leave-snow-contractors-on-slippery-ground",
        "sourceType": "news",
        "publishedAt": "2025-05",
        "observedAt": "2026-10-12",
        "supports": "Named contractors report costly claims, late settlements and loss of coverage.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; the related WWLP page fetch failed (DNS error) and this page was not fetched. The $365,000 figure is unverified. The article does not say better records would have changed the outcome; the main complaint is contract terms and insurance."
      },
      {
        "observation": "PlowSite forum threads on being sued for slip and falls, as summarized in search results: contractors say detailed records are the only protection; one says a suit was dropped before trial because of before-and-after pictures and a permanent log of visit times; another keeps records five years; another says a claim he was not liable for still sat on his insurance record as pending and raised his premium by almost $10,000; one says a contract clause shifting slip-and-fall responsibility to the client got him out of a suit.",
        "label": "PlowSite: Being sued for a slip and fall",
        "url": "https://www.plowsite.com/threads/being-sued-for-a-slip-and-fall.122553/",
        "sourceType": "community",
        "publishedAt": null,
        "observedAt": "2026-10-12",
        "supports": "Independent contractors report that records decide claims and that claims cost money even when defended.",
        "level": "repeated-pain",
        "limitations": "Seen only in a search-result summary; the page fetch failed (DNS error). The summary drew on several PlowSite threads and does not say which quote came from which thread, so these quotes cannot be attributed to this specific thread. Search summary says the posts are roughly ten years old. Contract clauses, not software, were also cited as a fix."
      },
      {
        "observation": "A Workopolis job posting for a snow removal operator requires accurately documenting site service records for every site, including times, services performed and weather conditions, and submitting paperwork promptly at the end of each shift.",
        "label": "Workopolis job: snow removal operator documentation duties",
        "url": "https://www.workopolis.com/jobsearch/viewjob/Wae4lFDi8IS7ateUMhkgXoCd2aa3GhQ32D9BYU6lhMLvyoiqV0w5sh7ZsI7zYRkU",
        "sourceType": "job",
        "publishedAt": null,
        "observedAt": "2026-10-12",
        "supports": "Employers make per-site service logging a routine paid task, often on paper.",
        "level": "context",
        "limitations": "Seen only in a search-result summary; not fetched. Employer, size, pay and date unknown. A job post shows intent to hire, not a hire, and logging is an incidental duty, not spend on records software. Other postings seen in the same search (snow operations manager, production manager) listed similar duties."
      },
      {
        "observation": "Yeti for Snow advertises weather data, GPS-verified service logs and time-stamped site photos, framed as protection against slip-and-fall claims; Yeti's app listing and site carry a client testimonial saying recorded data and pictures of each job make it easy to fight slip-and-fall litigation. A third-party roundup lists Yeti Snow from about $50 per month.",
        "label": "Yeti Software: Yeti for Snow",
        "url": "https://yetisoftware.com/?p=1632",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-12",
        "supports": "An incumbent already sells this exact proposition to snow contractors (counterevidence).",
        "level": "context",
        "limitations": "Vendor marketing seen only in search summaries; the page fetch failed (DNS error). The testimonial is vendor-selected. The roughly $50 price is from a secondary roundup and may not match current Yeti pricing. Retention and export capabilities not verified."
      },
      {
        "observation": "SnowPilot Pro's Product Hunt listing describes a $10 per month flat plan with a driver app that produces time-stamped proof-of-service photos, a $20 per month account covering summer and winter services, and a free trial.",
        "label": "Product Hunt: SnowPilot Pro",
        "url": "https://www.producthunt.com/products/snowpilot-pro",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-12",
        "supports": "Proof-of-service photos are available very cheaply, which caps pricing for a new entrant (counterevidence).",
        "level": "context",
        "limitations": "Seen only in a search-result summary; not fetched. Prices are offers, not proof of buyers; the summary notes the trial length differs between versions of the listing. Customer count unknown."
      },
      {
        "observation": "Plow360's App Store listing says GPS automatically logs where a plow has been, works offline when cell service is spotty, and offers per-property photo documentation with real-time dispatcher sync. Search results also showed SNOWiQ Driver (smartphone GPS instead of dedicated hardware) and IndusTrack (in-vehicle GPS plus snow app producing verified data for billing).",
        "label": "App Store: Plow360",
        "url": "https://apps.apple.com/ca/app/plow360/id6740414156",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-12",
        "supports": "Multiple newer and established tools already handle GPS logging and photos offline, addressing the driver-adoption problem (counterevidence).",
        "level": "context",
        "limitations": "Seen only in a search-result summary; not fetched. Price, ratings and user count unknown. SNOWiQ and IndusTrack claims are from separate vendor pages also seen only as snippets."
      }
    ],
    "sourceNote": "All page fetches failed in this run (WebFetch DNS errors; the egress proxy returned 403 for direct requests), so every entry relies on search-result summaries and is unverified until re-fetched. The sources show that slip-and-fall claims are the main liability for snow contractors, that claims can arrive years later, and that records often decide them. They also show many snow apps already sell GPS-verified, timestamped proof of service. No Reddit threads were found; PlowSite threads are reportedly about ten years old.",
    "addedAt": "2026-10-12",
    "reviewedAt": "2026-10-12",
    "sources": [
      [
        "Landscape Ontario: Battle of Evidence",
        "https://landscapeontario.com/battle-of-evidence-the-side-with-the-best-records-often-wins-a-slip-and-fall-lawsuit"
      ],
      [
        "Lawn & Landscape: Providing proof",
        "https://www.lawnandlandscape.com/article/providing-proof"
      ],
      [
        "Lawn & Landscape: Clean sheet",
        "https://www.lawnandlandscape.com/news/clean-sheet"
      ],
      [
        "Insurance Business: snow contractors' slip-and-fall exposure",
        "https://www.insurancebusinessmag.com/ca/news/commercial-liability/snow-removal-contractors-face-relentless-slipandfall-exposure-expert-warns-566589.aspx"
      ],
      [
        "Banker & Tradesman: Liability woes leave snow contractors on slippery ground",
        "https://bankerandtradesman.com/liability-woes-leave-snow-contractors-on-slippery-ground"
      ],
      [
        "PlowSite: Being sued for a slip and fall",
        "https://www.plowsite.com/threads/being-sued-for-a-slip-and-fall.122553/"
      ],
      [
        "Workopolis job: snow removal operator documentation duties",
        "https://www.workopolis.com/jobsearch/viewjob/Wae4lFDi8IS7ateUMhkgXoCd2aa3GhQ32D9BYU6lhMLvyoiqV0w5sh7ZsI7zYRkU"
      ],
      [
        "Yeti Software: Yeti for Snow",
        "https://yetisoftware.com/?p=1632"
      ],
      [
        "Product Hunt: SnowPilot Pro",
        "https://www.producthunt.com/products/snowpilot-pro"
      ],
      [
        "App Store: Plow360",
        "https://apps.apple.com/ca/app/plow360/id6740414156"
      ]
    ]
  },
  {
    "id": "hfc-leak-records",
    "name": "Leak Ledger",
    "title": "HFC leak-rate records for small commercial refrigeration contractors",
    "category": "Field services",
    "model": "B2B",
    "type": "Compliance software",
    "summary": "A leak-rate calculator and record log that small refrigeration and HVAC shops fill in on each service call, so their restaurant, grocery and light-industrial customers can meet EPA's AIM Act leak repair rule, which since January 2026 reaches appliances holding 15 pounds or more of HFC refrigerant. The rule is real, but several tools already sell exactly this to 1-8 truck shops (one lists $29-89 a month), and no contractor or owner complaint about the paperwork was found.",
    "buyer": "Owners of small commercial refrigeration or HVAC service companies (roughly 1-10 technicians) whose customers are restaurants, independent grocers, convenience stores and small cold-storage sites. The legal duty sits with the equipment owner or operator, but guides say owners commonly rely on the servicing contractor to calculate leak rates and supply documentation, so the contractor is the likely user and payer.",
    "problem": "EPA's Emissions Reduction and Reclamation rule (final October 2024) requires owners of appliances holding 15 pounds or more of an HFC refrigerant with GWP above 53 to repair leaks above set rates (per law-firm summaries: 20% for commercial refrigeration, 30% for industrial process refrigeration, 10% for comfort cooling), with a single compliance date of January 1, 2026; residential and light commercial air conditioning is exempt. Vendor guides say each refrigerant addition needs a documented leak-rate calculation and that service, inspection and verification records must be kept for three years. Previously the federal 608 leak repair threshold for these duties was 50 pounds, so many smaller systems are newly in scope. Trade press cites penalties of tens of thousands of dollars per violation per day (figures conflict across sources).",
    "solution": "If pursued: a phone-first service log where the technician enters refrigerant added, full charge and date; the app computes the leak rate, flags threshold breaches, starts the repair and verification clocks, and keeps a per-appliance history the contractor can share with the equipment owner as an audit-ready report. Search results show this is already the core feature set of Ref LeakLog, RefriComply, OxMaint, Trakref and several field-service tools.",
    "revenue": "Hypothesis (unvalidated): $20-60 per month per contractor. The only observed price anchor is Ref LeakLog's reported $29, $59 and $89 monthly tiers for 1-8 truck shops (from a software directory search result; unverified), which is an offer, not proof of buyers. Trakref does not publish pricing.",
    "gap": "Alternatives: dedicated refrigerant compliance tools (Ref LeakLog for small shops; Trakref, now part of Fexa, for multi-site operators; RefriComply, OxMaint, Nexasphere, Carbon Connector), refrigerant tracking modules in field-service and CMMS software, free leak-rate calculation templates, compliance consultancies such as OneEnv, and the invoice notes technicians already write. No underserved segment was identified: the one small-contractor niche that looked open is already targeted by at least one priced product.",
    "timing": "Strong regulatory trigger but already being served. The January 1, 2026 compliance date is in effect and EPA's FAQ still lists it; a May 2026 EPA proposal would exempt transport refrigeration units, and a separate May 2026 final rule reconsidered Technology Transitions dates, so further scope changes are possible. Vendors moved quickly: many 2026 guides and products target the 15-pound rule.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed knowledge of refrigeration service, EPA 608 or AIM Act rules, no confirmed access to refrigeration contractors, and limited capital. Getting a leak-rate calculation wrong would create regulatory exposure for customers, which raises support and liability burden.",
    "risks": [
      "Crowded: at least five tools found that market AIM Act leak-rate tracking, including one priced for 1-8 truck shops.",
      "Regulatory flux: EPA is proposing scope exemptions and reconsidering related HFC rules in 2026, which could shrink or shift the covered population.",
      "The legal duty sits with equipment owners, not contractors, so the payer is unclear and contractors may treat records as a free service on the invoice.",
      "Correctness liability: wrong thresholds or leak-rate math could expose customers to penalties; sources themselves disagree on thresholds and penalty amounts.",
      "No customer voice found: every source is government, law-firm, trade press or vendor content; no contractor or owner complaint about the paperwork was seen.",
      "Evidence quality: page fetches failed in this run, so every entry relies on search-result summaries."
    ],
    "pilot": [
      "Before building, interview 8 owners of 1-10 technician commercial refrigeration shops (via a RSES chapter or refrigeration supply house). Ask how they recorded the last refrigerant addition on a 15-50 pound HFC system, whether a customer or inspector asked for leak-rate records in 2026, and what software they use. Stop if fewer than 3 of 8 report a records request or compliance worry in 2026, or if 4 or more already use a tool that calculates leak rates and are satisfied.",
      "If interviews pass, offer 3 shops a free 60-day concierge log (form plus a monthly per-customer leak-rate report). Success means at least 2 shops log 80% of refrigerant additions and at least 2 commit in writing to pay $30 or more per month. Stop if technicians stop logging within a month or no one commits."
    ],
    "assumptions": [
      "That many small shops still track refrigerant additions on paper invoices is assumed, not observed.",
      "That contractors, rather than equipment owners, would pay is a hypothesis; guides say the legal duty sits with owners.",
      "The $20-60 monthly price is a hypothesis; the only anchor ($29-89 per month for Ref LeakLog) comes from a directory snippet and is unverified.",
      "Rule details (thresholds, record contents, three-year retention, penalty amounts) come from secondary summaries and were not checked against 40 CFR Part 84 Subpart C.",
      "That incumbents are hard for small shops to adopt is unverified; their pages could not be fetched."
    ],
    "level": "attention",
    "verdict": "Pass",
    "verdictRationale": "The regulatory trigger is real and current: since January 1, 2026, leak repair and recordkeeping duties reach HFC appliances of 15 pounds or more, which brings many smaller commercial systems into scope. But no contractor or owner was found complaining about the records or asking for a tool, and the market already has several dedicated products, including one aimed at 1-8 truck shops at about $29-89 a month. The strongest buyer-side signal is the National Grocers Association calling the 2026 date near-impossible for independents, and that concerns equipment conversion costs rather than recordkeeping. Confidence is limited because every page fetch failed and all entries come from search summaries. This would move to Interview if refrigeration contractors reported customers or inspectors demanding leak-rate records they cannot easily produce, and said existing tools are too heavy or too expensive for them.",
    "nextStep": "Shelve the idea. If revisiting, re-fetch EPA's leak repair fact sheet and 40 CFR Part 84 Subpart C to confirm record contents, check the status of EPA's 2026 reconsiderations, and search refrigeration trade forums for contractor discussion of 2026 records requests.",
    "evidence": "Researched report",
    "status": "New 2026 rule; small-shop tools already on the market; no customer voices found",
    "evidenceLog": [
      {
        "observation": "Beveridge & Diamond's summary of EPA's final Emissions Reduction and Reclamation rule (published October 11, 2024) says appliances with a full charge of 15 pounds or more of a refrigerant containing an HFC with GWP above 53 must repair leaks above thresholds of 30% (industrial process refrigeration), 20% (commercial refrigeration) and 10% (comfort cooling and others); EPA set a single compliance date of January 1, 2026 and a narrow exemption for residential and light commercial air conditioning and heat pumps.",
        "label": "Beveridge & Diamond: EPA finalizes HFC Emissions Reduction and Reclamation Program",
        "url": "https://www.bdlaw.com/publications/epa-finalizes-hfc-emissions-reduction-and-reclamation-program/",
        "sourceType": "news",
        "publishedAt": "2024-10",
        "observedAt": "2026-10-26",
        "supports": "A new federal rule brings smaller commercial refrigeration systems into leak repair duties from 2026.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. Law-firm summary, not the rule text. The National Law Review summary seen in the same search also mentions a January 1, 2027 date for some existing commercial and industrial equipment, which conflicts with the single-date description and was not resolved."
      },
      {
        "observation": "EPA's Frequent Questions page on the HFC phasedown still lists January 1, 2026 as the leak repair start date under 40 CFR 84.106, per search summaries. Search results also showed a May 2026 proposal signed by Administrator Zeldin to exempt road and intermodal transport refrigeration units from the leak repair requirements, and a separate May 2026 final rule reconsidering Technology Transitions dates; no general delay of the leak repair date was found.",
        "label": "EPA: Frequent Questions on the Phasedown of Hydrofluorocarbons",
        "url": "https://www.epa.gov/hfcs/frequent-questions-phasedown-hydrofluorocarbons",
        "sourceType": "government",
        "publishedAt": null,
        "observedAt": "2026-10-26",
        "supports": "The compliance date appears to be in effect as of this review, though EPA is adjusting related rules.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. Absence of a delay in search results is not proof that none exists; the Federal Register was not checked directly."
      },
      {
        "observation": "FMHero's equipment owner compliance guide says facilities commonly rely on a servicing contractor to calculate the leak rate, but the obligation sits with the owner or operator, who remains responsible for documenting that required leak inspections were completed. Other guides in the same search list the records as refrigerant additions (date, amount, technician certification), recoveries and leak inspections, kept for three years.",
        "label": "FMHero: Equipment Owner Compliance Guide",
        "url": "https://www.fmhero.com/equipment-owner-compliance-guide/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-26",
        "supports": "Records work happens at the contractor but the legal duty sits with the owner, which makes the payer unclear.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. Vendor content; sources in the same search disagreed on whether all record duties apply at 15 or 50 pounds."
      },
      {
        "observation": "A National Grocers Association issue brief on HFCs calls the EPA's January 1, 2026 commercial compliance date a nearly impossible target for independents, cites partner estimates of about $1.5 million per store to convert refrigeration, and stresses independent grocers' thin margins.",
        "label": "National Grocers Association: HFC issue brief",
        "url": "https://www.nationalgrocers.org/wp-content/uploads/2025/04/2024-12-NGA_Issue-Brief_HFC.pdf",
        "sourceType": "community",
        "publishedAt": "2024-12",
        "observedAt": "2026-10-26",
        "supports": "Independent grocers, a likely end customer, are under cost pressure from HFC rules.",
        "level": "attention",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. An industry association advocacy brief, not individual customers. Its complaint concerns equipment conversion under the phasedown, not leak recordkeeping, so it does not show demand for a records tool."
      },
      {
        "observation": "ACHR News reporting on a NASRC summit said small grocers will likely keep repairing existing equipment as long as possible and that the AIM Act may raise refrigerant prices for them.",
        "label": "ACHR News: Small stores may struggle with refrigerant transition",
        "url": "https://achrnews.com/articles/145809-small-stores-may-struggle-with-refrigerant-transition",
        "sourceType": "news",
        "publishedAt": null,
        "observedAt": "2026-10-26",
        "supports": "Small stores will keep servicing older HFC systems, so leak repair and records will recur.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. Publication date unknown and likely predates the final 2024 rule."
      },
      {
        "observation": "ACHR News's \"Are you actually ready for an EPA audit?\" cites a penalty of $59,114 per violation per day as of January 2025; an OxMaint article in the same search cites up to $44,539 per day, and another vendor cites $69,733.",
        "label": "ACHR News: Are you actually ready for an EPA audit?",
        "url": "https://www.achrnews.com/articles/165786-are-you-actually-ready-for-an-epa-audit",
        "sourceType": "news",
        "publishedAt": null,
        "observedAt": "2026-10-26",
        "supports": "Non-compliance carries large potential penalties, which vendors use to sell tracking tools.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. Penalty figures conflict across sources and none was checked against EPA's civil penalty adjustment rule. Potential penalties are not evidence of enforcement against small sites."
      },
      {
        "observation": "Software directory listings describe Ref LeakLog as EPA refrigerant compliance software for small HVAC/R contractors (one-to-eight-truck shops) that logs top-offs, applies Subpart C thresholds, starts the 30-day repair clock and generates audit records, with reported tiers of $29 (Independent), $59 (Crew) and $89 (Business) per month.",
        "label": "GetApp: Ref LeakLog",
        "url": "https://www.getapp.com/compliance-software/a/ref-leaklog/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-26",
        "supports": "A priced product already targets exactly this buyer and workflow (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. The prices appeared in a summary of several directory listings (GetApp, Software Advice, SaaSworthy, AlternativeTo) and could not be attributed to this specific page. Listings disagreed on whether a free trial exists. Prices are offers, not proof of buyers; customer count unknown."
      },
      {
        "observation": "G2 says Fexa-Trakref has not provided pricing information; SafetyCulture lists Trakref as custom pricing; Net Zero Compare describes it as refrigerant compliance software for organisations operating HVAC/R and refrigeration assets across multiple sites. Trakref was acquired by Fexa.",
        "label": "G2: Fexa-Trakref pricing",
        "url": "https://www.g2.com/products/fexa-trakref/pricing",
        "sourceType": "review",
        "publishedAt": null,
        "observedAt": "2026-10-26",
        "supports": "The established incumbent targets multi-site operators with quote-based pricing, leaving small contractors to lighter tools.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. Acquisition year (2023) is from a search summary and unverified. Absence of a small tier in summaries is not proof none exists."
      },
      {
        "observation": "RefriComply publishes a guide titled \"EPA AIM Act Compliance for HVAC Contractors: What the 15-Pound Rule Means for Your Business\"; the same and related searches returned AIM Act leak tracking content from OxMaint, Nexasphere (EPA 608 refrigerant logs for Texas HVAC contractors), Carbon Connector, iFactory and the compliance service OneEnv.",
        "label": "RefriComply: AIM Act compliance for HVAC contractors",
        "url": "https://www.refricomply.com/blog/aim-act-compliance-hvac-contractors",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-26",
        "supports": "Many vendors already market AIM Act leak-rate tracking to contractors (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. Vendor marketing; prices, customer counts and feature depth of these tools were not verified."
      }
    ],
    "sourceNote": "All page fetches failed in this run (WebFetch DNS errors; the egress proxy returned 403 for direct requests), so every entry relies on search-result summaries and is unverified until re-fetched. The sources establish the 2026 regulatory trigger and a crowded vendor field, including a tool priced for small contractors. Searches aimed at Reddit, HVAC-Talk and other technician forums returned no contractor or owner discussion of the new records duty, so customer demand is unobserved.",
    "addedAt": "2026-10-26",
    "reviewedAt": "2026-10-26",
    "sources": [
      [
        "Beveridge & Diamond: EPA finalizes HFC Emissions Reduction and Reclamation Program",
        "https://www.bdlaw.com/publications/epa-finalizes-hfc-emissions-reduction-and-reclamation-program/"
      ],
      [
        "EPA: Frequent Questions on the Phasedown of Hydrofluorocarbons",
        "https://www.epa.gov/hfcs/frequent-questions-phasedown-hydrofluorocarbons"
      ],
      [
        "FMHero: Equipment Owner Compliance Guide",
        "https://www.fmhero.com/equipment-owner-compliance-guide/"
      ],
      [
        "National Grocers Association: HFC issue brief",
        "https://www.nationalgrocers.org/wp-content/uploads/2025/04/2024-12-NGA_Issue-Brief_HFC.pdf"
      ],
      [
        "ACHR News: Small stores may struggle with refrigerant transition",
        "https://achrnews.com/articles/145809-small-stores-may-struggle-with-refrigerant-transition"
      ],
      [
        "ACHR News: Are you actually ready for an EPA audit?",
        "https://www.achrnews.com/articles/165786-are-you-actually-ready-for-an-epa-audit"
      ],
      [
        "GetApp: Ref LeakLog",
        "https://www.getapp.com/compliance-software/a/ref-leaklog/"
      ],
      [
        "G2: Fexa-Trakref pricing",
        "https://www.g2.com/products/fexa-trakref/pricing"
      ],
      [
        "RefriComply: AIM Act compliance for HVAC contractors",
        "https://www.refricomply.com/blog/aim-act-compliance-hvac-contractors"
      ]
    ]
  },
  {
    "id": "gpsr-handmade",
    "name": "EU Ready",
    "title": "EU product-safety (GPSR) compliance for small handmade sellers outside the EU",
    "category": "Commerce",
    "model": "B2B",
    "type": "Compliance software",
    "summary": "A low-cost kit for US and UK handmade and small-batch sellers on Etsy and Shopify to keep selling into the EU under the General Product Safety Regulation: appoint an EU Responsible Person, write product risk assessments, and fill required listing fields. Sellers clearly find the rule painful, and some simply turned off EU sales, but the space already has many GPSR tools and Responsible Person services from about €139-199 a year, and Etsy has built-in fields and partner providers.",
    "buyer": "Owners of small handmade or small-batch shops outside the EU (often solo makers on Etsy, Shopify or Folksy) with modest EU sales. The owner feels the problem and pays.",
    "problem": "Since December 13, 2024, the EU General Product Safety Regulation (EU 2023/988) has applied to non-food consumer products sold to EU (and Northern Ireland) buyers. Non-EU sellers must name an EU-based Responsible Person, guides say a documented risk assessment is needed per product type, and marketplaces can remove non-compliant listings. Sellers on Shopify's community forum called it a \"total nightmare\" and said Responsible Person fees are hard to justify at low EU volume; on Etsy's forum a US seller who turned off EU sales says EU buyers keep contacting them about listings they cannot buy.",
    "solution": "If pursued: a guided GPSR pack for makers covering product-type risk-assessment templates (candles, jewelry, textiles, ceramics), a bundled Responsible Person service from a partner, bulk-fill of marketplace GPSR fields, and a decision tool on whether EU sales are worth keeping. Search results show nearly every part of this already sold by GPSR-specific vendors.",
    "revenue": "Hypothesis (unvalidated): €10-20 per month or €100-200 per year per shop, bundled with a partner Responsible Person. Observed anchors from search results: EAS lists a €199 starting annual plan; Webinterpret lists $30 a month or $360 a year; a Shopify thread cites services from €139 a year. These are offers, not proof of buyers.",
    "gap": "Alternatives: Etsy's shop-wide GPSR fields and its partner Responsible Person providers (Cert-Rep, International Associates), standalone Responsible Person and authorised-representative services (EAS, Webinterpret, 24hour-AR, euverify), GPSR checklist and document tools aimed at Etsy sellers (GPSR Kit, EU Proof, ShieldMyShop, Specifek, GPSR Hub, InsightAgent), craft inventory tools that explain GPSR (Craftybase), free government guidance, and simply opting out of EU sales. No underserved segment was found; the cheapest and most common choice for low-volume sellers appears to be opting out.",
    "timing": "Weak. The rule has applied since December 2024 and the scramble has already produced many vendors and Etsy's own tooling; 2026 guides are mostly maintenance content. The problem is a one-time setup for many sellers rather than a recurring workflow.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed knowledge of EU product-safety law, no EU legal entity to act as Responsible Person, no confirmed access to maker communities, and limited capital. A Responsible Person service carries legal obligations that a solo developer cannot take on without a partner.",
    "risks": [
      "Crowded: at least six GPSR tools aimed at Etsy and Shopify sellers and several Responsible Person services were seen, plus Etsy's own partner providers.",
      "The regulated service (Responsible Person) requires an EU-based entity; a software-only offer must resell a partner, leaving thin margins.",
      "Low willingness to pay: forum sellers say fees are not worth it at low EU volume, and opting out of EU sales is free.",
      "Mostly a one-time setup, which limits recurring revenue.",
      "Legal exposure if templates or advice are wrong; vendor guides disagree on costs and obligations.",
      "Evidence quality: page fetches failed in this run, so every entry relies on search-result summaries; one forum thread summary was itself AI-generated."
    ],
    "pilot": [
      "Before building, interview 10 US or UK makers who sold to the EU before December 2024 (via Etsy teams or maker groups). Ask what they did about GPSR, what it cost, whether EU sales are on or off, and what EU sales are worth to them per year. Stop if fewer than 4 of 10 want to restore or keep EU sales, or if most who kept EU sales are satisfied with Etsy's partners or an existing service.",
      "If interviews pass, sell a €49 one-time risk-assessment template pack for one product category through a landing page shared in 3 maker communities. Success means 20 purchases within 4 weeks. Stop if fewer than 5 sell."
    ],
    "assumptions": [
      "That many makers turned off EU sales and want them back is suggested by forum threads and vendor content but not measured.",
      "That makers would pay for risk-assessment templates separately from a Responsible Person service is assumed.",
      "Price anchors (€139, €199, $30 per month) are snippet-only and unverified.",
      "The scope of obligations for handmade sellers (risk assessment per product type, technical file retention) comes from vendor guides and was not checked against the regulation text."
    ],
    "level": "repeated-pain",
    "verdict": "Pass",
    "verdictRationale": "The pain is real and repeated: sellers on the Shopify and Etsy forums describe GPSR as a nightmare, say Responsible Person fees are not worth it at their EU volume, and some turned off EU sales entirely. But the market responded quickly. Etsy added shop-wide GPSR fields and partner Responsible Person providers, and at least six GPSR tools and several Responsible Person services already target small sellers, with annual plans from about €139-199. The regulated piece needs an EU entity, which a solo developer lacks, and the free fallback (stop selling to the EU) caps willingness to pay. Confidence is limited because every page fetch failed and one forum thread's summary was AI-generated. This would move to Watch if makers who kept EU sales reported recurring work (new products, audits, marketplace takedowns) that existing tools fail to handle.",
    "nextStep": "Shelve the idea. If revisiting, re-fetch the Etsy and Shopify threads to confirm seller statements, and look for evidence of recurring GPSR enforcement (listing takedowns, market-surveillance requests) affecting small makers in 2026.",
    "evidence": "Researched report",
    "status": "Real seller pain; crowded with GPSR tools and Etsy partner services",
    "evidenceLog": [
      {
        "observation": "A Shopify Community thread titled \"EU/NI General Product Safety Regulations (GPSD / GPSR), Total Nightmare\" opens with an AI-generated summary saying non-EU sellers need an EU Responsible Person, small sellers find services from about €139 a year hard to afford, Shopify offers no built-in compliance or Responsible Person service, and some third-party apps have appeared. One reply says the seller's EU and Northern Ireland sales volume does not justify the annual fee.",
        "label": "Shopify Community: GPSR \"Total Nightmare\" thread",
        "url": "https://community.shopify.com/t/eu-ni-general-product-safety-regulations-gpsd-gpsr-total-nightmare/338849/11",
        "sourceType": "community",
        "publishedAt": null,
        "observedAt": "2026-10-26",
        "supports": "Small sellers find GPSR burdensome and resist paying for a Responsible Person at low EU volume.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. The thread summary is AI-generated and may misstate details. Year of posting not shown (summary dated \"October 30\"). Number of distinct sellers in the thread unknown."
      },
      {
        "observation": "In an Etsy Community thread, a US-based seller who turned off EU sales because of GPSR says EU buyers keep contacting them about listings they cannot buy and asks Etsy to hide those listings; another maker replies that Etsy's GPSR setting blocks checkout only for EU and Northern Ireland addresses, so listings still appear in search and ads and sellers can be charged for ad clicks that cannot convert.",
        "label": "Etsy Community: Suggested Change for GPSR",
        "url": "https://community.etsy.com/t5/Technical-Issues/Suggested-Change-for-GPSR/m-p/149067502",
        "sourceType": "community",
        "publishedAt": null,
        "observedAt": "2026-10-26",
        "supports": "Some sellers chose to drop EU sales rather than comply, and the opt-out itself has friction.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. Two community members, not Etsy; posting date unknown."
      },
      {
        "observation": "An Etsy Community thread on GPSR blocks for digital sales (late 2024) shows sellers of digital downloads worried about the rules and one complaining that Etsy had \"stonewalled on providing any GPSR help whatsoever.\"",
        "label": "Etsy Community: EU & NI GPSR block for digital sales",
        "url": "https://community.etsy.com/t5/Technical-Issues/EU-amp-NI-GPSR-block-for-Digital-Sales/td-p/147230486/highlight/true/page/2",
        "sourceType": "community",
        "publishedAt": "2024",
        "observedAt": "2026-10-26",
        "supports": "Confusion about scope was widespread at launch.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. One seller's view; concerns digital products, which may fall outside GPSR, so it shows confusion rather than a compliance need. Dated late 2024, before Etsy added shop-wide fields."
      },
      {
        "observation": "Etsy's help center says manufacturers based outside the EU may appoint a Responsible Person, that Etsy has partnered with Cert-Rep and International Associates for this, and that sellers can opt out of selling their products to GPSR countries.",
        "label": "Etsy Help: What is the General Product Safety Regulation (GPSR)?",
        "url": "https://help.etsy.com/hc/en-in/articles/28211364687383-What-is-the-General-Product-Safety-Regulation-GPSR",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-26",
        "supports": "The main marketplace already offers built-in partners and a free opt-out (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. Partner pricing not shown in the summary."
      },
      {
        "observation": "Craftybase's GPSR explainer for makers says GPSR applies to non-food handmade products sold to EU customers regardless of seller size or location, that Etsy now lets sellers add Responsible Person details shop-wide (from April 2025), and that non-compliant listings can be removed and EU sales suspended.",
        "label": "Craftybase: What is GPSR?",
        "url": "https://craftybase.com/blog/what-is-gpsr",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-26",
        "supports": "Handmade sellers are in scope and face listing removal, while Etsy has reduced the data-entry burden.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. Vendor content from a craft inventory tool; the April 2025 date is from the summary and unverified."
      },
      {
        "observation": "EAS's GPSR page lists a \"Starting\" annual plan at €199 for automated EU GPSR compliance including Responsible Person service.",
        "label": "EAS: Automated EU GPSR compliance",
        "url": "https://easproject.com/gpsr/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-26",
        "supports": "Responsible Person services are already sold at low annual prices (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. Plan contents and limits unknown; price is an offer, not proof of buyers."
      },
      {
        "observation": "Webinterpret's comparison page lists a GPSR option at $30 a month with no commitment, $360 a year; the same comparison table also shows a \"starting from 400 EUR/year\" figure. Other guides in the same search put dedicated Responsible Person services at roughly €150-500 a year and up to €500-2,000 a year for larger catalogs.",
        "label": "Webinterpret: compare Webinterpret and VATAI",
        "url": "https://resources.webinterpret.com/compare-webinterpret-and-vatai/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-26",
        "supports": "Price anchors for the regulated service exist across a wide range (counterevidence and pricing context).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. Comparison page written by one of the compared vendors. The €150-500 and €500-2,000 ranges came from other vendor guides (euverify, Fivex) in the same summary."
      },
      {
        "observation": "EUverify markets GPSR compliance specifically for Etsy listings and claims to be trusted by 1,000+ users. Searches in this run also returned GPSR tools and guides aimed at Etsy and Shopify sellers from GPSR Kit, EU Proof, ShieldMyShop, Specifek, GPSR Hub, InsightAgent and 24hour-AR.",
        "label": "EUverify: GPSR for Etsy",
        "url": "https://euverify.com/gpsr-for-etsy/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-26",
        "supports": "The niche is already crowded with tools aimed at this exact buyer (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. The 1,000+ users figure is a vendor claim and unverified. Features and prices of the other tools were not checked."
      },
      {
        "observation": "The UK government's publication on EU Regulation 2023/988 says the GPSR applies directly in respect of Northern Ireland from 13 December 2024.",
        "label": "GOV.UK: EU Regulation 2023/988 on general product safety",
        "url": "https://gov.uk/government/publications/eu-regulation-2023988-on-general-product-safety/eu-regulation-on-general-product-safety-2023988",
        "sourceType": "government",
        "publishedAt": null,
        "observedAt": "2026-10-26",
        "supports": "Confirms the rule and its December 2024 start for Northern Ireland, which also affects UK sellers.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified."
      }
    ],
    "sourceNote": "All page fetches failed in this run (WebFetch DNS errors; the egress proxy returned 403 for direct requests), so every entry relies on search-result summaries and is unverified until re-fetched. Seller pain is supported by Shopify and Etsy forum threads; no Reddit threads surfaced. Pricing and competitor information comes from vendor pages and guides with a commercial interest. Some vendor content claimed many Etsy shops turned off EU shipping in December 2024 and left it off, but that claim could not be attributed to a specific source and is not used.",
    "addedAt": "2026-10-26",
    "reviewedAt": "2026-10-26",
    "sources": [
      [
        "Shopify Community: GPSR \"Total Nightmare\" thread",
        "https://community.shopify.com/t/eu-ni-general-product-safety-regulations-gpsd-gpsr-total-nightmare/338849/11"
      ],
      [
        "Etsy Community: Suggested Change for GPSR",
        "https://community.etsy.com/t5/Technical-Issues/Suggested-Change-for-GPSR/m-p/149067502"
      ],
      [
        "Etsy Community: EU & NI GPSR block for digital sales",
        "https://community.etsy.com/t5/Technical-Issues/EU-amp-NI-GPSR-block-for-Digital-Sales/td-p/147230486/highlight/true/page/2"
      ],
      [
        "Etsy Help: What is the General Product Safety Regulation (GPSR)?",
        "https://help.etsy.com/hc/en-in/articles/28211364687383-What-is-the-General-Product-Safety-Regulation-GPSR"
      ],
      [
        "Craftybase: What is GPSR?",
        "https://craftybase.com/blog/what-is-gpsr"
      ],
      [
        "EAS: Automated EU GPSR compliance",
        "https://easproject.com/gpsr/"
      ],
      [
        "Webinterpret: compare Webinterpret and VATAI",
        "https://resources.webinterpret.com/compare-webinterpret-and-vatai/"
      ],
      [
        "EUverify: GPSR for Etsy",
        "https://euverify.com/gpsr-for-etsy/"
      ],
      [
        "GOV.UK: EU Regulation 2023/988 on general product safety",
        "https://gov.uk/government/publications/eu-regulation-2023988-on-general-product-safety/eu-regulation-on-general-product-safety-2023988"
      ]
    ]
  },
  {
    "id": "market-token-ledger",
    "name": "Token Tally",
    "title": "SNAP token and incentive reconciliation for farmers market managers",
    "category": "Food and beverage",
    "model": "B2B",
    "type": "Workflow software",
    "summary": "A simple tool that replaces the after-market token count, vendor reimbursement and SNAP incentive report that farmers market staff do in spreadsheets each week. Markets do pay part-time coordinators for these hours, but free accounting templates and market-management platforms with token reimbursement already exist, many markets rely on volunteers, and budgets are small and seasonal.",
    "buyer": "Managers or boards of independent farmers markets (often small nonprofits) that accept SNAP/EBT and run nutrition-incentive programs such as Double Up or Link Match. The market manager does the work; a board or the nonprofit's director approves spending, often from grant funds.",
    "problem": "Markets that accept SNAP usually run a central card terminal and issue tokens or scrip; vendors turn tokens in, and the market counts them, reconciles against card batch reports and bank deposits, reimburses each vendor and reports SNAP and incentive totals to funders. Job postings budget roughly 1-5 paid hours a week for this work, with reports due within 48 hours in one case. A 2014 USDA study found funders reporting that multiple currencies and token systems were challenging for accounting, and a 2026 bookkeeping guide notes that the payment rails do not reconcile against each other automatically.",
    "solution": "If pursued: a phone-and-laptop tool where staff enter card terminal batches and per-vendor token returns for each currency (SNAP, incentive, credit), get a reconciled market-day report, generate vendor reimbursement statements, and export season totals for grant reporting. Marketspread already offers automatic vendor reimbursement for SNAP currency, and the Farmers Market Coalition publishes free templates for the same flow.",
    "revenue": "Hypothesis (unvalidated): $150-400 per market per season. Anchors seen only in search results: Farm2Facts membership at $350-600 in the first year and $200-350 after (a broader data toolkit); paid coordinator time at about $18-19 an hour for a few hours a week. Marketspread's price was not found.",
    "gap": "Alternatives: the Farmers Market Coalition's free token accounting spreadsheets (developed with Washington State University and a CPA), state program templates such as NOFA-VT's Crop Cash tracking guide, market-management platforms with token or currency reconciliation (Marketspread; Manage My Market and MarketWurks for vendor management), Farm2Facts' token and sales tools, general bookkeeping software, and paid or volunteer coordinators. The possible gap is markets too small for a full management platform that have outgrown spreadsheets, but no manager was found asking for that.",
    "timing": "Neutral. USDA renewed related incentive-program information collections in 2026 and incentive programs continue, but token systems are long established and nothing new forces markets to change tools.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed experience in farmers market operations, SNAP retailer rules or grant reporting, no confirmed access to market managers, and limited capital. The work is seasonal and the buyers are many small nonprofits, so sales effort per dollar is high.",
    "risks": [
      "Free alternatives: the Farmers Market Coalition's CPA-reviewed templates cover the same reconciliation.",
      "Incumbents: Marketspread already automates reimbursement for SNAP currency, and Farm2Facts offers token tools to members.",
      "Small, seasonal budgets: many markets rely on volunteer managers and grant funds; a USDA survey found volunteer managers more common than paid ones.",
      "The reconciliation still requires physical token counts, so software saves only part of the labor.",
      "Program rules differ by state and funder, which multiplies report formats and support.",
      "Evidence quality: page fetches failed in this run, so every entry relies on search-result summaries; no manager complaint threads were found."
    ],
    "pilot": [
      "Before building, interview 8 managers of markets that run SNAP and an incentive program (via a state farmers market association). Ask how they reconciled last market day, how long it took, what tools they use, and who would approve paying for a tool. Stop if fewer than 4 of 8 report more than an hour of reconciliation per market day, or if 4 or more already use Marketspread or the FMC templates and are satisfied.",
      "If interviews pass, run the reconciliation for 3 markets for 6 market days using a shared form and a generated report. Success means each market says it saved at least 30 minutes per market day and at least 2 commit in writing to pay $150 or more for the next season. Stop if no market commits."
    ],
    "assumptions": [
      "Reconciliation time per market day (about 1-3.5 hours) is inferred from job postings, not measured.",
      "That markets would pay from grant or operating funds for a narrow tool is assumed.",
      "That Marketspread's token feature is too heavy or costly for small markets is unverified; its price was not found.",
      "The $150-400 per season price is a hypothesis; the Farm2Facts anchor is for a broader membership."
    ],
    "level": "costly-workaround",
    "verdict": "Pass",
    "verdictRationale": "The workflow cost is real and visible: several 2025-2026 market job postings pay coordinators about $18-19 an hour and budget up to 3.5 to 5 hours a week for token reconciliation, vendor reimbursement and reporting, and a USDA study recorded accounting difficulty with multiple currencies. But the problem is already addressed by free CPA-reviewed templates and by market-management software that automates SNAP reimbursement, and many buyers are volunteer-run nonprofits with seasonal, grant-dependent budgets. No manager was found asking for a better tool. Confidence is limited because every page fetch failed and Marketspread's pricing was not found. This would move to Interview if market managers using spreadsheets or Marketspread reported that reconciliation still takes hours and said they had budget for a dedicated tool.",
    "nextStep": "Shelve the idea. If revisiting, fetch the FMC templates and Marketspread's pricing, and ask a state farmers market association whether its member markets report reconciliation as a top time cost.",
    "evidence": "Researched report",
    "status": "Paid hours for manual reconciliation; free templates and incumbents already cover it",
    "evidenceLog": [
      {
        "observation": "A 2026 Idealist posting for a part-time, temporary SNAP/EBT Coordinator at the Waltham Farmers' Market (Massachusetts) runs May 18 to November 6, 2026 at $18.75 an hour; duties include processing EBT cards for tokens and collecting tokens from vendors and issuing receipts at the end of each market day.",
        "label": "Idealist: Farmers Market SNAP Coordinator, Waltham",
        "url": "https://www.idealist.org/en/nonprofit-job/4aee36fa5f2f4314887615d90746e2a9-farmers-market-snap-coordinator-waltham-farmers-market-waltham",
        "sourceType": "job",
        "publishedAt": "2026",
        "observedAt": "2026-10-26",
        "supports": "Markets pay staff for token handling and vendor reimbursement.",
        "level": "costly-workaround",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. A job post shows intent to spend, not a hire. Reconciliation is part of a broader coordinator role; hours devoted to it are not stated."
      },
      {
        "observation": "A Good Food Jobs posting from Forty Acres Fresh Market for an EBT Coordinator at the Austin Town Hall Farmers Market in Chicago (season June 11 to October 29, 2026) covers SNAP transactions and Link Match coupon distribution, plus flexible time of up to 3.5 hours for transaction reconciliation, processing reimbursements and reporting, including reconciling EBT transactions daily and reimbursing vendors for the previous week's EBT sales.",
        "label": "Good Food Jobs: Farmers Market EBT Coordinator",
        "url": "https://www.goodfoodjobs.com/jobs/183009/farmers-market-ebt-coordinator",
        "sourceType": "job",
        "publishedAt": "2026",
        "observedAt": "2026-10-26",
        "supports": "A market budgets up to 3.5 paid hours a week specifically for reconciliation, reimbursement and reporting.",
        "level": "costly-workaround",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. Two search summaries gave different market-day hours (11am-7pm vs 1-6pm). Pay was not shown. A job post shows intent to spend, not a hire."
      },
      {
        "observation": "A Virginia Community Food Connections posting (2021) for a seasonal part-time Market Token Operator at 6-7 hours a week includes about 1 hour of after-market reconciliation, completed within 48 hours of market close, counting the token bank, reconciling with transaction activity, and completing reconciliation reports in Excel and an online tracking program.",
        "label": "Virginia Cooperative Extension: Market Token Operator position",
        "url": "https://caroline.ext.vt.edu/content/dam/caroline_ext_vt_edu/VCFCMarketTokenOperator-BGFMPosition2021.pdf",
        "sourceType": "job",
        "publishedAt": "2021",
        "observedAt": "2026-10-26",
        "supports": "Reconciliation is a routine paid task done in Excel plus a tracking system.",
        "level": "costly-workaround",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. Dated 2021; may not reflect current practice. One market."
      },
      {
        "observation": "An Urban Food Connections of Utah internship description for a seasonal part-time EBT/SNAP Manager includes tracking SNAP token distribution at the farmers market and reconciliation duties, with up to five additional hours a week of office work.",
        "label": "University of Utah: Urban Food Connections EBT/SNAP internship",
        "url": "https://internships.csbs.utah.edu/_resources/documents/internship-descriptions/urban-food-connections-ebt-snap.pdf",
        "sourceType": "job",
        "publishedAt": null,
        "observedAt": "2026-10-26",
        "supports": "Another market staffs token tracking and reconciliation, here partly with interns.",
        "level": "costly-workaround",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. Year not stated; an internship, so it may be low-paid or unpaid, which also shows how little budget some markets have."
      },
      {
        "observation": "The Farmers Market Coalition hosts token and incentive accounting templates developed with Washington State University and a CPA; the Token Accounting Spreadsheet records vendor information from paper forms, token counts and card-machine batch reports, reconciles against accounting records and expedites check writing to vendors.",
        "label": "Farmers Market Coalition: Token & Incentive Accounting Templates",
        "url": "https://farmersmarketcoalition.org/resource/token-accounting-templates/",
        "sourceType": "research",
        "publishedAt": null,
        "observedAt": "2026-10-26",
        "supports": "A free, credible alternative already covers the core workflow (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. Adoption of the templates is unknown."
      },
      {
        "observation": "Marketspread's help article on token reconciliation says admins mark currencies such as SNAP as chargeable or reimbursable; each time daily sales are reported the system generates an invoice with fees and reimbursements applied, and a negative balance means the market owes the vendor, settled with a Reimburse button. Marketspread's farmers market page lists token currencies among its features.",
        "label": "Marketspread: Token reconciliation",
        "url": "https://marketspread.com/learning/articles/token-reconciliation/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-26",
        "supports": "An incumbent market-management platform already automates vendor token reimbursement (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. Marketspread's pricing and customer count were not found. The article does not say how physical token counts are verified."
      },
      {
        "observation": "Farm2Facts, run by the University of Wisconsin-Madison, offers a market data toolkit with a Central Terminal Tokens Tool and a Central Terminal Sales Tool; search summaries give membership pricing of $600 then $350 a year for a market organization, $350 then $200 for an individual market.",
        "label": "Farm2Facts",
        "url": "https://farm2facts.org/",
        "sourceType": "vendor",
        "publishedAt": null,
        "observedAt": "2026-10-26",
        "supports": "Markets already have a low-cost, university-backed tool for token and sales tracking (counterevidence and price anchor).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. The pricing appeared in a summary of several farm2facts.org pages and could not be attributed to a specific page. The tokens tool's features were not described."
      },
      {
        "observation": "USDA's 2019 National Farmers Market Managers Survey found volunteer managers the most common arrangement (37%, versus 29% paid market employees in the full report), with managers averaging 19.4 hours a week; rural and suburban markets relied more on volunteers.",
        "label": "USDA AMS: National Farmers Market Managers Survey",
        "url": "https://www.ams.usda.gov/sites/default/files/media/FarmersMarketMangersSurvey.pdf",
        "sourceType": "government",
        "publishedAt": "2019",
        "observedAt": "2026-10-26",
        "supports": "Many buyers are volunteer-run with limited budgets, which caps willingness to pay (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. The overview gave slightly different shares (34% volunteer, 29% paid). Data is from 2019."
      },
      {
        "observation": "A USDA FNS study of farmers market incentive providers found staffing and accounting cited as major challenges, and funders reported that multiple forms of currency and token systems were challenging for accounting.",
        "label": "USDA FNS: Farmers Market Incentive Provider Study summary",
        "url": "https://fns-prod.azureedge.us/sites/default/files/FarmersMarketIncentiveProvider_Summary.pdf",
        "sourceType": "government",
        "publishedAt": "2014",
        "observedAt": "2026-10-26",
        "supports": "Token accounting difficulty is a long-recognized, repeated problem across incentive programs.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. The search summary described \"a 2014 FNS study\" without naming the URL; attribution to this PDF is the closest match in the results and unverified. Over a decade old."
      },
      {
        "observation": "Ohio State Extension's fact sheet says most markets have a single staff member or volunteer processing SNAP transactions and distributing incentive tokens, and recommends separate tokens for SNAP and nutrition-incentive funds to keep records clear.",
        "label": "Ohioline: Ohio State Extension fact sheet CDFS-4116",
        "url": "https://ohioline.osu.edu/factsheet/cdfs-4116",
        "sourceType": "research",
        "publishedAt": null,
        "observedAt": "2026-10-26",
        "supports": "Token handling typically falls on one person, and multiple currencies complicate records.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (DNS error and egress proxy 403), so wording is unverified. Extension guidance, not a measurement of time spent. Exact page title unverified."
      }
    ],
    "sourceNote": "All page fetches failed in this run (WebFetch DNS errors; the egress proxy returned 403 for direct requests), so every entry relies on search-result summaries and is unverified until re-fetched. Job postings show markets paying for reconciliation hours; government and extension sources confirm the workflow and its accounting difficulty. Free templates and existing platforms cover the same work. No Reddit or forum threads from market managers were found.",
    "addedAt": "2026-10-26",
    "reviewedAt": "2026-10-26",
    "sources": [
      [
        "Idealist: Farmers Market SNAP Coordinator, Waltham",
        "https://www.idealist.org/en/nonprofit-job/4aee36fa5f2f4314887615d90746e2a9-farmers-market-snap-coordinator-waltham-farmers-market-waltham"
      ],
      [
        "Good Food Jobs: Farmers Market EBT Coordinator",
        "https://www.goodfoodjobs.com/jobs/183009/farmers-market-ebt-coordinator"
      ],
      [
        "Virginia Cooperative Extension: Market Token Operator position",
        "https://caroline.ext.vt.edu/content/dam/caroline_ext_vt_edu/VCFCMarketTokenOperator-BGFMPosition2021.pdf"
      ],
      [
        "University of Utah: Urban Food Connections EBT/SNAP internship",
        "https://internships.csbs.utah.edu/_resources/documents/internship-descriptions/urban-food-connections-ebt-snap.pdf"
      ],
      [
        "Farmers Market Coalition: Token & Incentive Accounting Templates",
        "https://farmersmarketcoalition.org/resource/token-accounting-templates/"
      ],
      [
        "Marketspread: Token reconciliation",
        "https://marketspread.com/learning/articles/token-reconciliation/"
      ],
      [
        "Farm2Facts",
        "https://farm2facts.org/"
      ],
      [
        "USDA AMS: National Farmers Market Managers Survey",
        "https://www.ams.usda.gov/sites/default/files/media/FarmersMarketMangersSurvey.pdf"
      ],
      [
        "USDA FNS: Farmers Market Incentive Provider Study summary",
        "https://fns-prod.azureedge.us/sites/default/files/FarmersMarketIncentiveProvider_Summary.pdf"
      ],
      [
        "Ohioline: Ohio State Extension fact sheet CDFS-4116",
        "https://ohioline.osu.edu/factsheet/cdfs-4116"
      ]
    ]
  },
  {
    "id": "backflow-report-filing",
    "name": "Backflow Filer",
    "title": "One place for independent backflow testers to file test reports across many water districts",
    "category": "Field services",
    "model": "B2B",
    "type": "Field service software",
    "summary": "A tool for independent backflow testers who serve several water utilities: they enter each test result once and it is filed in whatever form each district demands, whether that is the district's own portal, a vendor portal such as BSI Online, VEPO or Syncta, or a paper form. The fragmentation is real: municipal pages show different portals, forms, deadlines and per-report fees from district to district. But Syncta (owned by Watts) already sells tester plans that submit into purveyor portals, cheaper tester apps exist, and no tester complaint about filing was found.",
    "buyer": "Owner-operator backflow testers and small plumbing or fire-protection firms (roughly 1-5 certified testers) that test commercial and residential assemblies for customers spread across several water districts. The tester does the filing and would pay; the property owner pays for the test and, in some districts, a per-report filing fee.",
    "problem": "Utilities require annual tests of backflow prevention assemblies and each runs its own reporting channel. Search summaries of municipal pages show own-form-only rules (Dawsonville, GA), online-only portals (Yakima, WA), mail-only hardcopy with bureau stickers (Portland, OR), different deadlines (10 days in Post Falls, ID versus 30 days in Lincoln, NE), and per-report filing fees charged through third-party portals (for example $14.95 in Lakeville, MN via BSI Online and $11.50 in Georgetown, TX via VEPO). A tester working several districts must keep multiple accounts, forms and fee arrangements. How much time this costs a tester was not observed.",
    "solution": "If pursued: a phone-first test entry app that stores each assembly's history and outputs the district-specific form, portal-ready data or printable report, with a deadline tracker per district. Search results show Syncta already offers test entry with submission into purveyor portals, and other tester apps (The Backflow Assistant, C3Backflow, GoCanvas templates) cover paperless reports.",
    "revenue": "Hypothesis (unvalidated): $10-30 per month per tester. Observed price anchors are offers, not proof of buyers: Syncta's help center reportedly lists a $25 monthly minimum with the first five tests free and $4.95 per extra test, $99 per tester per month, or $549 per month for unlimited testers; The Backflow Assistant iPhone app is listed at $9.99 per month. All prices come from search summaries and are unverified.",
    "gap": "Alternatives: Syncta (tester plans with portal submission; some utilities, such as Truckee Donner PUD, require it), utility-side portals run by BSI Online, VEPO, SAMS and MTS FAST that testers must use anyway, tester apps such as The Backflow Assistant and C3Backflow, form tools such as GoCanvas, general field-service software such as Jobber, and paper forms. Where a district mandates its own portal, a third-party tool still has to re-enter data there unless the portal accepts imports, which limits any time saving. No underserved segment was identified; the multi-district submission feature is already Syncta's pitch.",
    "timing": "No new trigger found. Utilities have been moving testers onto portals for years (Truckee Donner PUD from January 2021; RDNO added a data entry fee for reports filed outside its FAST system from January 2023), and that consolidation is mostly utility-driven and vendor-specific.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed backflow testing knowledge, no confirmed access to testers or tester associations, and limited capital. Keeping per-district form templates and portal workflows current would be an ongoing operational burden.",
    "risks": [
      "Syncta, backed by Watts, already sells portal submission to testers, and some utilities mandate it.",
      "Utility portals are controlled by the utilities and their vendors; without import APIs, a third-party tool cannot remove the double entry.",
      "Testers may treat filing as a small part of a billable visit and not pay for a separate tool.",
      "Per-district templates and rules change, creating ongoing maintenance.",
      "No tester voice found: every source is a utility page, vendor page or directory listing apart from one short review remark.",
      "Evidence quality: all page fetches failed in this run, so every entry relies on search-result summaries."
    ],
    "pilot": [
      "Before building, interview 8 independent testers who file with 3 or more districts (reach them via ABPA or AWWA cross-connection chapters, or tester lists that utilities publish). Ask how many minutes the last batch of filings took, which portals they used, whether they pay for Syncta or another app, and what annoys them. Stop if fewer than 3 of 8 say filing takes more than 2 hours a month, or if most are satisfied Syncta users.",
      "If interviews pass, file reports for 3 testers by hand for one month in their real districts (a concierge service) at $2 per report. Success means at least 2 testers send 20 or more reports each and agree to keep paying. Stop if they do not send reports or will not pay."
    ],
    "assumptions": [
      "That multi-district filing costs testers meaningful time is inferred from the variety of district rules, not observed in any tester report.",
      "That a meaningful share of testers work across 3 or more districts is assumed.",
      "The $10-30 monthly price is a hypothesis; anchors are vendor offers from search summaries.",
      "That Syncta's portal coverage is incomplete for small testers is unverified; its documentation could not be fetched."
    ],
    "level": "attention",
    "verdict": "Pass",
    "verdictRationale": "The structural problem is real: every water district sets its own reporting channel, form, deadline and filing fee, so testers working several districts juggle many workflows. But the obvious product already exists. Syncta sells tester plans built around submission into purveyor portals, starting at about $25 a month, and utilities that mandate their own vendor portal leave little room for a third-party tool to save time. No tester was found complaining about filing; the only customer remark seen was one Capterra reviewer saying Syncta's mobile app is not great. Confidence is limited because every page fetch failed. This would move to Interview if testers described losing hours a month to multi-district filing and said Syncta does not cover their districts or costs too much.",
    "nextStep": "Shelve the idea. If revisiting, re-fetch Syncta's plan and portal documentation, read the full Capterra reviews for Syncta and C3Backflow, and ask in a backflow tester group how people handle districts with different portals.",
    "evidence": "Researched report",
    "status": "District-by-district filing rules confirmed; incumbent already sells portal submission; no tester complaints found",
    "sourceNote": "All page fetches failed in this run (WebFetch DNS errors; the egress proxy returned 403 for direct requests), so every entry relies on search-result summaries and is unverified until re-fetched. Utility pages establish the fragmentation and per-report fees; vendor pages and directories show existing tester tools. Searches aimed at Reddit and tester forums returned no tester discussion of filing burdens, so demand is unobserved.",
    "addedAt": "2026-11-02",
    "reviewedAt": "2026-11-02",
    "evidenceLog": [
      {
        "observedAt": "2026-11-02",
        "observation": "Search summaries of municipal pages show different reporting rules by district: Dawsonville, GA says testers must use the city form and incomplete forms are not accepted; Brighton, CO accepts its form or any form with all required information; Post Falls, ID asks for reports within ten days while Lincoln, NE allows 30 days; Yakima, WA accepts reports only through an online portal.",
        "label": "City of Dawsonville: Backflow device test form",
        "url": "https://www.dawsonville-ga.gov/utilities/page/backflow-device-test-form",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "Testers serving several districts face different forms, channels and deadlines.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. The Brighton, Post Falls, Lincoln and Yakima details came from the same search summary and are attributed to their own pages, not this one."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "Portland Water Bureau's page on submitting backflow test reports says it still only accepts hardcopy test reports by mail, and reports will not be processed without the Water Bureau-provided sticker label.",
        "label": "Portland Water Bureau: Submit backflow test reports",
        "url": "https://www.portland.gov/water/backflow-prevention/submit-backflow-test-reports",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "Some large utilities still require paper filing, which a digital tool cannot replace.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. Page date unknown; the policy may have changed."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "Boulder's backflow portal FAQ notes that the same address can have multiple account numbers, that a \"close match\" is sometimes a different assembly, and that the portal cannot show the last test reports.",
        "label": "City of Boulder: Backflow portal FAQ",
        "url": "https://bouldercolorado.gov/backflow-portal-frequently-asked-questions",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "District portals have their own matching quirks that testers must learn.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. A utility FAQ, not a tester complaint."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "Search summaries of utility pages list per-report filing fees through third-party portals: Lakeville, MN lists $14.95 per test report submittal; Vancouver, BC about $20-21; Wilton Manors, FL $25.00; Plantation, FL $35.95 via BSI Online; Georgetown, TX $11.50 per report via VEPO. Warren County, OH says testers pay BSI Online directly; Lewisville, TX says testers collect a $25 fee on top of their testing fee.",
        "label": "City of Lakeville: Commercial and residential property backflow devices",
        "url": "https://lakevillemn.gov/1178/Commercial-and-Residential-Property-Back",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "Money already flows to portal vendors per report, but it is mandated by utilities, not chosen by testers.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. Fees for other cities came from the same summary and are attributed to their own pages. These fees pay for utility-mandated portals, so they are not evidence that testers would pay for a separate tool."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "Georgetown, Texas says testers submit test reports and a fee of $11.50 per report via the VEPO website.",
        "label": "City of Georgetown: Backflow knowledge base article",
        "url": "https://georgetowntexas.qscend.com/askgtx/knowledgebase/article/4487",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "A second portal vendor (VEPO) is mandated by some districts.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. Date unknown."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "Truckee Donner PUD's backflow page says it only accepts tests through Syncta as of January 1, 2021.",
        "label": "Truckee Donner PUD: Backflow and cross connection",
        "url": "https://www.tdpud.org/departments/water/backflow-cross-connection",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "Some utilities mandate the incumbent tester platform, which locks testers in (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. One utility; how many utilities mandate Syncta is unknown."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "Syncta's help center plan article reportedly lists a per-test plan with a $25 monthly minimum, the first five tests free and $4.95 per additional test (unlimited testers), a $99 per tester per month plan, and a $549 per month unlimited-tester tier. A Capterra listing in the same search showed a conflicting starting price of $29.",
        "label": "Syncta help center: Syncta's plans",
        "url": "https://help.syncta.com/en/articles/2842141-syncta-s-plans",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "A priced incumbent already sells test entry and submission to small testers (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. Prices conflict between sources and are offers, not proof of buyers; customer count unknown."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "Syncta's help center says that where a water purveyor charges for submissions, submission portal users are charged only the first time they submit a test, not for retests or resubmissions of rejected tests.",
        "label": "Syncta help center: Charges for retests and resubmissions",
        "url": "https://help.syncta.com/en/articles/6702470-are-submission-portal-users-charged-to-submit-retests-or-resubmit-rejected-tests",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Syncta already handles submission into purveyor portals and their fee rules (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. Vendor documentation; which districts it covers was not seen."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "Trade press on Watts' Syncta launch said it makes backflow test reporting and submission 10x faster than completing paperwork manually.",
        "label": "PHCP Pros: Watts announces Syncta backflow test management software",
        "url": "https://www.phcppros.com/articles/7926-watts-announces-syncta-backflow-test-management-software",
        "sourceType": "news",
        "publishedAt": null,
        "supports": "A large manufacturer has targeted this workflow for years (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. Vendor claim relayed by trade press; the speed figure is unverified and the article date is unknown."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "A search summary of Syncta's Capterra reviews page quoted one reviewer saying the mobile app is \"not great in my opinion\"; another search found no other cons.",
        "label": "Capterra: Syncta reviews",
        "url": "https://www.capterra.com/p/208106/Syncta/reviews/",
        "sourceType": "review",
        "publishedAt": null,
        "supports": "A paying user of the incumbent has at least one complaint.",
        "level": "attention",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. One short remark of unknown date and context; the review count and overall rating were not seen."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "The Backflow Assistant, an iPhone app for paperless backflow test reports, is listed at $9.99 per month with a 7-day free trial and says it suits individual testers and small businesses.",
        "label": "App Store: The Backflow Assistant",
        "url": "https://apps.apple.com/ca/app/the-backflow-assistant/id6746165015",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Cheap tester apps already exist (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. Whether it submits to district portals was not seen. The price is an offer; download and ratings counts were not seen."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "Capterra lists C3Backflow as software designed specifically for backflow, with a 4.5 overall rating and small businesses among its typical users.",
        "label": "Capterra: C3Backflow",
        "url": "https://www.capterra.com/p/165034/C3Backflow/",
        "sourceType": "review",
        "publishedAt": null,
        "supports": "Another backflow-specific tool competes for the same buyers (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. Review count, pricing and portal submission features were not seen."
      }
    ],
    "sources": [
      [
        "City of Dawsonville: Backflow device test form",
        "https://www.dawsonville-ga.gov/utilities/page/backflow-device-test-form"
      ],
      [
        "Portland Water Bureau: Submit backflow test reports",
        "https://www.portland.gov/water/backflow-prevention/submit-backflow-test-reports"
      ],
      [
        "City of Boulder: Backflow portal FAQ",
        "https://bouldercolorado.gov/backflow-portal-frequently-asked-questions"
      ],
      [
        "City of Lakeville: Commercial and residential property backflow devices",
        "https://lakevillemn.gov/1178/Commercial-and-Residential-Property-Back"
      ],
      [
        "City of Georgetown: Backflow knowledge base article",
        "https://georgetowntexas.qscend.com/askgtx/knowledgebase/article/4487"
      ],
      [
        "Truckee Donner PUD: Backflow and cross connection",
        "https://www.tdpud.org/departments/water/backflow-cross-connection"
      ],
      [
        "Syncta help center: Syncta's plans",
        "https://help.syncta.com/en/articles/2842141-syncta-s-plans"
      ],
      [
        "Syncta help center: Charges for retests and resubmissions",
        "https://help.syncta.com/en/articles/6702470-are-submission-portal-users-charged-to-submit-retests-or-resubmit-rejected-tests"
      ],
      [
        "PHCP Pros: Watts announces Syncta backflow test management software",
        "https://www.phcppros.com/articles/7926-watts-announces-syncta-backflow-test-management-software"
      ],
      [
        "Capterra: Syncta reviews",
        "https://www.capterra.com/p/208106/Syncta/reviews/"
      ],
      [
        "App Store: The Backflow Assistant",
        "https://apps.apple.com/ca/app/the-backflow-assistant/id6746165015"
      ],
      [
        "Capterra: C3Backflow",
        "https://www.capterra.com/p/165034/C3Backflow/"
      ]
    ]
  },
  {
    "id": "certified-payroll-subs",
    "name": "Prevail Sheet",
    "title": "Weekly certified payroll reports for small public-works subcontractors on ordinary payroll software",
    "category": "Construction",
    "model": "B2B",
    "type": "Compliance software",
    "summary": "A converter that turns a small subcontractor's ordinary payroll run (Gusto, QuickBooks and similar) into weekly prevailing-wage certified payroll reports: the federal WH-347 or the upload file for LCPtracker and similar agency systems. The work is weekly and paid for: job posts hire LCPtracker payroll specialists, freelancers sell WH-347 preparation, and one subcontractor said it takes several hours a week. But many tools already do this (Points North, Sunburst, eBacon, PrevailComply), LCPtracker offers free entry routes, and mistakes carry wage-law liability.",
    "buyer": "Owners or office managers at specialty subcontractors (roughly 5-30 field employees: electrical, concrete, landscaping, painting) who take occasional federal, state or municipal prevailing-wage jobs and run payroll in general small-business software. The office manager does the work; the owner signs the statement of compliance and pays.",
    "problem": "Davis-Bacon and many state and local public works contracts require weekly certified payroll reports with job classifications, prevailing wage and fringe rates and a signed statement of compliance. Agencies and primes increasingly require submission through systems such as LCPtracker, and a sub must be added to the project by the prime before it can certify. One specialty subcontractor on the CFMA forum said using LCPtracker across many projects takes them several hours per week; an LCPtracker estimate cited by North Dakota DOT says a contractor with 15 or fewer employees can do a weekly payroll in under 30 minutes once employee data is entered. An affiliate blog says Gusto does not natively support certified payroll, leaving manual transfer or spreadsheet work.",
    "solution": "If pursued: import the payroll export, map employees to project classifications and wage determinations, check that wage and fringe totals meet the determination, and output a WH-347 PDF plus the agency system's upload file, with weekly deadline reminders per project. Search results suggest Points North already works alongside existing payroll and outputs over 100 report formats, and that eBacon and Sunburst serve QuickBooks contractors.",
    "revenue": "Hypothesis (unvalidated): $50-150 per month per subcontractor during active public jobs. Anchors from search summaries are unverified third-party estimates, not vendor price lists: one comparison put eBacon at $200-600 a month quote-based; another put Contractor Foreman at $50 a month plus $6.50 per employee; a remote contract job reviewing certified payroll in LCPtracker paid $35-45 an hour.",
    "gap": "Alternatives: LCPtracker's own entry screens and spreadsheet upload (often free to contractors on projects whose owner or prime holds the license; LCPcertified advertises free use for a first project), certified payroll add-ons and report tools (Points North, Sunburst, eBacon, PrevailComply), construction payroll suites (Foundation's Payroll4Construction, Sage, Coins with an LCPtracker export), payroll services such as Paychex and ADP, freelancers who prepare WH-347s, and in-house office staff. A narrow niche of Gusto-based subs may be underserved, but Points North's reported \"works alongside your existing payroll\" positioning appears to cover it, and that was not disproven.",
    "timing": "Steady rather than new: IIJA-funded infrastructure keeps Davis-Bacon work flowing, DOL released an updated WH-347 valid through January 2028, and agencies keep changing systems (Multnomah County, the City of Portland and the Port of Portland moved from LCPtracker to eComply on September 9, 2026). Platform churn creates small switching moments but no new demand trigger.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed knowledge of prevailing-wage law or construction payroll, no confirmed access to public-works subcontractors, and limited capital. Wrong classifications or fringe calculations could expose customers to back-wage claims and debarment, so correctness and support burden would be high.",
    "risks": [
      "Crowded: several dedicated certified payroll tools and add-ons already target small contractors, including one that reportedly works with any payroll system.",
      "Free routes: subs on projects whose owner or prime licenses LCPtracker usually submit at no cost, and LCPcertified advertises a free first project.",
      "Liability: errors in wage determinations or fringe math can lead to back wages and penalties, which raises support and insurance burden.",
      "Demand is episodic: many small subs only need certified payroll during occasional public jobs, which hurts retention.",
      "Fragmentation: each agency system (LCPtracker, eComply, Elations and others) has its own upload format, which multiplies maintenance.",
      "Weak customer voice: one forum anecdote; the rest is job posts, agency guides and vendor or affiliate content.",
      "Evidence quality: all page fetches failed in this run, so every entry relies on search-result summaries."
    ],
    "pilot": [
      "Before building, interview 8 office managers at specialty subs with a current prevailing-wage job (find them through state DOT DBE directories or local ABC and AGC chapters). Ask how long last week's certified payroll took, what payroll software they use, what tool or person prepares the report, and what they pay. Stop if fewer than 3 of 8 spend 2 or more hours a week, or if most already use Points North, eBacon, Sunburst or a payroll service and are satisfied.",
      "If interviews pass, prepare weekly certified payroll by hand for 3 subs for 4 weeks (a concierge service) at $75 per project-week. Success means all 3 send payroll on time each week and at least 2 agree to continue paying. Stop if reports are rejected for errors that the process cannot prevent, or if no one pays after the trial."
    ],
    "assumptions": [
      "That many small subs run payroll in Gusto or QuickBooks without a certified payroll add-on is assumed from vendor and affiliate content, not observed.",
      "That the several-hours-a-week burden is typical is unverified; it is one forum anecdote, and LCPtracker claims under 30 minutes after setup.",
      "The $50-150 monthly price is a hypothesis; anchors are unverified third-party estimates.",
      "That incumbent tools are too expensive or complex for small subs was not checked; their pricing pages could not be fetched.",
      "Whether Gusto itself now offers certified payroll was not confirmed from Gusto's own documentation."
    ],
    "level": "existing-spend",
    "verdict": "Pass",
    "verdictRationale": "This is a real, weekly, paid-for chore: certified payroll is legally required on prevailing-wage jobs, employers hire LCPtracker payroll specialists, freelancers sell WH-347 preparation, and one subcontractor reported several hours a week. But the market is already served at every price point: free agency-licensed LCPtracker access, LCPcertified's free first project, add-ons such as Points North, Sunburst and eBacon, PrevailComply for small subs, and construction payroll suites. Wage-law liability makes it a poor fit for a solo builder without payroll compliance expertise. Confidence is limited because every page fetch failed and only one customer voice was seen. This would move to Interview if several Gusto- or QuickBooks-based subs said existing add-ons are too costly or do not produce their agency's upload format, and that they pay a person to re-key payroll each week.",
    "nextStep": "Shelve the idea. If revisiting, re-fetch Points North, eBacon and PrevailComply pricing and supported formats, check Gusto's help center for certified payroll, and read the CFMA thread in full.",
    "evidence": "Researched report",
    "status": "Paid recurring chore confirmed; many tools and free routes already exist; one customer voice found",
    "sourceNote": "All page fetches failed in this run (WebFetch DNS errors; the egress proxy returned 403 for direct requests), so every entry relies on search-result summaries and is unverified until re-fetched. Job posts and a freelance offer show money spent on the work; agency guides establish the weekly obligation; vendor and affiliate pages show a crowded field. Searches aimed at Reddit returned no threads, so subcontractor demand rests on one forum post. Competitor names and prices for Points North, Sunburst, eBacon and Contractor Foreman appeared in unattributed summaries of third-party comparison guides and are not logged as evidence entries.",
    "addedAt": "2026-11-02",
    "reviewedAt": "2026-11-02",
    "evidenceLog": [
      {
        "observedAt": "2026-11-02",
        "observation": "A specialty subcontractor posting on the CFMA discussion forum said they have to use LCPTracker for many of their projects and it takes them several hours per week, and asked for help or a partner.",
        "label": "CFMA forum: Certified payroll / LCP Tracker partner help",
        "url": "https://cafe.cfma.org/discussion/certified-payroll-lcp-tracker-partnerhelp-1",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "A small subcontractor reports a recurring weekly time cost.",
        "level": "costly-workaround",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. One anecdote of unknown date; the poster's company size and payroll software were not seen."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "North Dakota DOT's LCPtracker FAQ says LCPtracker estimates that a contractor with 15 or fewer employees can do a weekly payroll in under 30 minutes once employee data is entered.",
        "label": "North Dakota DOT: LCPtracker FAQ",
        "url": "https://www.dot.nd.gov/sites/www/files/documents/civil-rights/FAQ-LCPtracker-pdf.pdf",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "After setup the weekly burden may be small (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. A vendor estimate relayed by an agency; setup, classification and correction time are excluded."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "A remote \"Payroll & LCPtracker Specialist\" posting by ProScore Technologies, syndicated across several Built In sites, asks for 2+ years of payroll experience, hands-on LCPtracker and certified payroll reporting experience and familiarity with prevailing wage laws, with duties including preparing and submitting certified payroll reports through LCPtracker.",
        "label": "Built In: ProScore Technologies Payroll & LCPtracker Specialist",
        "url": "https://www.builtinaustin.com/job/payroll-lcptracker-specialist/10030808",
        "sourceType": "job",
        "publishedAt": null,
        "supports": "Employers pay staff specifically to prepare certified payroll.",
        "level": "existing-spend",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. One employer syndicated to many sites (counted once). A post shows intent to hire, not a hire. Salary not seen; the employer may be a services firm rather than a small sub."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "A contract Labor Compliance Specialist posting pays $35-45 an hour to review certified payroll reports in LCPtracker, including those from lower-tier subcontractors.",
        "label": "Legal.io: Contract Compliance Analyst",
        "url": "https://www.legal.io/jobs/5848041/Contract/Compliance-Analyst",
        "sourceType": "job",
        "publishedAt": null,
        "supports": "Primes or agencies pay for review of subs' certified payroll, showing the reports are error-prone enough to check.",
        "level": "existing-spend",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. The summary covered two Legal.io postings and the pay figure could not be attributed with certainty to this one. Reviewer-side spend, not subcontractor spend."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "An Upwork service listing offers to populate Federal Form WH-347 for a certified payroll project.",
        "label": "Upwork: Federal Form WH347 populated for your certified payroll project",
        "url": "https://www.upwork.com/services/product/admin-customer-support-federal-form-wh347-populated-for-your-certified-payroll-project-1626409221001830400",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Freelancers sell manual WH-347 preparation.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. A seller's offer; price, order count and reviews were not seen, so it is not proof of buyers."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "Minneapolis's contractor compliance checklist says Davis-Bacon projects require weekly certified payroll submittals.",
        "label": "City of Minneapolis: Contractor compliance checklist",
        "url": "https://www.minneapolismn.gov/media/-www-content-assets/documents/Contractor-Compliance-Checklist_edited.pdf",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "The obligation recurs weekly for the life of a covered job.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. Date unknown."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "Colorado DOT's subcontractor guide says subcontractors must be listed as part of a project in LCPtracker before payroll can be certified; its approver guide says rejections require a reason and the contractor receives an email notice.",
        "label": "Colorado DOT: Certify payroll in LCPtracker (subcontractor)",
        "url": "https://www.codot.gov/business/civilrights/compliance/construction/assets/training-tools/4a-6-certify-payroll-in-lcptracker-subcontractor.pdf",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "Submission depends on prime setup and agency review, adding handoffs and rejections.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. The rejection detail came from a separate CDOT guide in the same search."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "LCPtracker's LCPcertified page lists it as a cloud single-contractor certified payroll application, \"Free for first project\"; search summaries also say LCPtracker Pro submissions are typically free for contractors required to use it under a project owner's or prime's license, and that LCPtracker accepts export files from multiple payroll providers.",
        "label": "LCPtracker: LCPcertified",
        "url": "https://lcptracker.com/solutions/lcpcertified/",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Free or low-cost entry routes already exist for small subs (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. The free-tier announcement dates to 2018; current terms were not confirmed. The free-under-license and export-file claims came from the same summary and may come from other LCPtracker pages."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "An affiliate-supported blog says Gusto does not natively support certified payroll reporting, so contractors either manually transfer data from Gusto reports to WH-347 forms or export payroll data and rework it in spreadsheets.",
        "label": "Office Consumer: Can Gusto do certified payroll?",
        "url": "https://officeconsumer.com/can-gusto-do-certified-payroll-w-examples-faqs/",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Subs on general payroll software may face manual re-keying.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. Affiliate content, not Gusto documentation; another ranking site in a later search claimed Gusto's reports support certified payroll needs, so the claim is contested."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "Coins ERP+ documents a \"Certified WH-347 LCP Export\" function that exports a file for import into LCPtracker.",
        "label": "Coins help center: LCP Tracker integration",
        "url": "https://help-coins-usa.theaccessgroup.com/en/articles/13686105-lcp-tracker-integration",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Payroll-to-LCPtracker export is an established integration pattern (counterevidence for novelty).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. Coins targets larger contractors; this does not show coverage for Gusto or QuickBooks users."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "A BetaList listing describes PrevailComply as automating certified payroll for small subcontractors on public works.",
        "label": "BetaList: PrevailComply",
        "url": "https://betalist.com/startups/prevailcomply",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "A new entrant already targets this exact buyer (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. Launch listing only; pricing, traction and current status unknown."
      },
      {
        "observedAt": "2026-11-02",
        "observation": "A Multnomah County presentation says its certified payroll system will move from LCPtracker to eComply on September 9, 2026, as part of a regional change including the City of Portland and Port of Portland.",
        "label": "Multnomah County: Certified payroll system transition presentation",
        "url": "https://multco.us/file/pdf_of_presentation_with_links/download",
        "sourceType": "government",
        "publishedAt": "2026",
        "supports": "Agencies switch reporting platforms, so subs face multiple systems and formats.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; the page fetch failed (WebFetch DNS error and egress proxy 403), so wording is unverified. Publication date inferred from the stated transition date; the presentation itself was not read."
      }
    ],
    "sources": [
      [
        "CFMA forum: Certified payroll / LCP Tracker partner help",
        "https://cafe.cfma.org/discussion/certified-payroll-lcp-tracker-partnerhelp-1"
      ],
      [
        "North Dakota DOT: LCPtracker FAQ",
        "https://www.dot.nd.gov/sites/www/files/documents/civil-rights/FAQ-LCPtracker-pdf.pdf"
      ],
      [
        "Built In: ProScore Technologies Payroll & LCPtracker Specialist",
        "https://www.builtinaustin.com/job/payroll-lcptracker-specialist/10030808"
      ],
      [
        "Legal.io: Contract Compliance Analyst",
        "https://www.legal.io/jobs/5848041/Contract/Compliance-Analyst"
      ],
      [
        "Upwork: Federal Form WH347 populated for your certified payroll project",
        "https://www.upwork.com/services/product/admin-customer-support-federal-form-wh347-populated-for-your-certified-payroll-project-1626409221001830400"
      ],
      [
        "City of Minneapolis: Contractor compliance checklist",
        "https://www.minneapolismn.gov/media/-www-content-assets/documents/Contractor-Compliance-Checklist_edited.pdf"
      ],
      [
        "Colorado DOT: Certify payroll in LCPtracker (subcontractor)",
        "https://www.codot.gov/business/civilrights/compliance/construction/assets/training-tools/4a-6-certify-payroll-in-lcptracker-subcontractor.pdf"
      ],
      [
        "LCPtracker: LCPcertified",
        "https://lcptracker.com/solutions/lcpcertified/"
      ],
      [
        "Office Consumer: Can Gusto do certified payroll?",
        "https://officeconsumer.com/can-gusto-do-certified-payroll-w-examples-faqs/"
      ],
      [
        "Coins help center: LCP Tracker integration",
        "https://help-coins-usa.theaccessgroup.com/en/articles/13686105-lcp-tracker-integration"
      ],
      [
        "BetaList: PrevailComply",
        "https://betalist.com/startups/prevailcomply"
      ],
      [
        "Multnomah County: Certified payroll system transition presentation",
        "https://multco.us/file/pdf_of_presentation_with_links/download"
      ]
    ]
  },
  {
    "id": "bookstore-consignment-ledger",
    "name": "Shelf Consign",
    "title": "Local-author consignment tracking for independent bookstores",
    "category": "Retail",
    "model": "B2B",
    "type": "Vertical SaaS",
    "summary": "A small tool for independent bookstores that take self-published local authors' books on consignment: intake, per-author sales, payout statements, and reminders when a consignment period ends and unsold copies must be returned. Booksellers say the program is labor-intensive and charge authors $20-50 per title to cover it, and authors complain about poor communication. But the spend is tiny, stores already offset the cost with fees, and generic consignment software and simple POS departments already cover the job.",
    "buyer": "Owners or operations managers at independent bookstores (the American Booksellers Association reported 3,417 member stores in May 2026) that run a local-author consignment program. The owner both feels the work and approves spending; consigning authors are a secondary audience who want statements.",
    "problem": "Consignment stock belongs to the author until it sells, so for each author the store must open an account, record copies received, track sales, pay a share (often 60% to the author), and return or dispose of unsold copies after a fixed period (commonly 90 days to six months). One bookseller's handout calls this labor-intensive and charges a one-time $25 fee per author for it; Bookshop Santa Cruz reported 200 to 300 active consigning authors at a time. Payment schedules vary (quarterly, at period end, or twice a year), and authors report poor communication about sales.",
    "solution": "If pursued: an intake form that records ISBN, copies, price and period; import of POS sales by ISBN or a \"Consignment\" department; automatic author statements and payout batches; and end-of-period notices telling authors to collect unsold copies. Possibly an author-facing page so authors can check sales without phoning the store.",
    "revenue": "Hypothesis (unvalidated): $15-30 per month per store, or a per-author fee the store passes through. Anchors: stores already charge authors $20-50 per title in handling fees (seen on store policy pages); general consignment software such as ConsignCloud lists $139 per month (Basic) and $189 per month per location (Pro) on its pricing page, per search summaries.",
    "gap": "Alternatives: a POS \"Consignment\" department plus a spreadsheet (suggested in a bookseller handout), bookstore POS systems some of which reportedly include consignment tracking (HelixDash per a review; Bibliopolis has consignor lot reports), general consignment software (ConsignCloud, SimpleConsign), Gumroad spreadsheet templates sold for this job, and simply charging authors a fee to cover staff time. Whether Basil, Bookmanager or IBID handle consignor payouts was not confirmed. No evidence was found that stores want to pay for software rather than raise the fee or cap the program.",
    "timing": "Mild tailwind: ABA membership reached 3,417 stores in May 2026, up 540 in a year, and self-publishing keeps producing local authors who ask stores to stock them. No regulatory or platform change forces new spend.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed bookstore experience or access to booksellers. The build is small (forms, CSV import, statements), but reaching stores would likely go through ABA regional associations and trade events, and per-store revenue would be low.",
    "risks": [
      "Tiny budget: stores already pass the cost to authors through $20-50 fees, so software spend must beat a fee they collect.",
      "Low volume per store: many stores consign a handful to a few hundred authors, which a spreadsheet can handle.",
      "POS lock-in: sales live in the bookstore POS; without clean exports or integrations the tool needs manual entry.",
      "Some stores may cap or drop consignment instead of tooling it up.",
      "Evidence quality: all page fetches failed; only one bookseller voice (a handout) and author-side blog posts were seen."
    ],
    "pilot": [
      "Interview 8 owners of independent bookstores with an active consignment program (find them through store \"local author\" pages and regional bookseller associations). Ask how many consigned titles they carry, how many staff hours a month the program takes, how they pay authors, and what tool they use. Stop if fewer than 3 of 8 spend 4 or more hours a month or would pay at least $15 a month.",
      "If interviews pass, run the payout statements by hand from POS exports for 3 stores for one payout cycle at $25 per cycle. Success means at least 2 stores supply exports on time and agree to pay for the next cycle. Stop if stores cannot export consignment sales without manual work or decline to pay."
    ],
    "assumptions": [
      "That staff time is meaningful is drawn from one bookseller handout calling it labor-intensive; hours were not measured.",
      "That common bookstore POS systems lack consignor payouts was not confirmed from vendor documentation.",
      "The $15-30 price is a hypothesis with no buyer evidence.",
      "That authors would value self-service sales statements is inferred from author blog complaints, not tested."
    ],
    "level": "costly-workaround",
    "verdict": "Pass",
    "verdictRationale": "The chore is real and recurring: booksellers describe consignment as labor-intensive, charge authors $20-50 per title to cover it, and one store reported 200-300 active consigning authors. But the market is small and the money is thin: stores already recover their cost through author fees, spreadsheets and POS departments are the recommended workaround, and generic consignment software exists. No bookseller was seen asking for a tool or paying for one. Confidence is limited because every page fetch failed and only one bookseller voice was found. This would move to Interview if several store owners said consignment takes many staff hours a month and that their POS cannot produce author payouts.",
    "nextStep": "Shelve the idea. If revisiting, check Basil, Bookmanager and IBID documentation for consignor payouts and ask booksellers on ABA forums how many hours the program takes.",
    "status": "Booksellers call it labor-intensive and charge fees to cover it; no evidence stores would pay for software",
    "sourceNote": "All page fetches failed in this run (WebFetch could not resolve hosts; the egress proxy returned 403 for direct requests), so every entry relies on search-result summaries and is unverified until re-fetched. Store policy pages establish fees, splits and periods; the strongest seller-side voice is a bookseller handout distributed through a trade association. Author complaints come from personal blogs. No Reddit or bookseller forum threads were returned by searches.",
    "evidenceLog": [
      {
        "observedAt": "2026-11-09",
        "observation": "A bookseller handout distributed through a booksellers association says consignment is labor-intensive because creating accounts, tracking sales, managing stock and issuing payment must be done for each consigned author, and that the store (PRINT) charges a non-refundable one-time fee of $25 per vendor or author in recognition of this. The handout also suggests setting up a \"Consignment\" department in the POS to run consignment sales reports.",
        "label": "Bookseller handout: Independent study buying criteria (PRINT)",
        "url": "https://assets.noviams.com/novi-file-uploads/pbs/pdfs-and-documents/Independent_Study/IS_Buying_Criteria_Handout-f34f2e07.pdf",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "A bookstore reports a per-author labor cost large enough to charge for, and describes a POS-department workaround.",
        "level": "costly-workaround",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. One store. The trade association and date are not confirmed; the store attribution comes from the summary. The fee offsets the cost, which weakens the case for software."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "Kirkus quotes Bookshop Santa Cruz saying it has consigned books from over 1,100 Bay Area authors since 2009 and has 200 to 300 active participants at any time; for $25 the store accepts five copies, pays the author 60 percent after sale, and returns unsold copies after six months.",
        "label": "Kirkus Reviews: Selling books at your local independent bookstore",
        "url": "https://kirkusreviews.com/writers-center/marketing/selling-books-your-local-independent-bookstore",
        "sourceType": "news",
        "publishedAt": null,
        "supports": "A single store can carry hundreds of concurrent consignment accounts.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Article date not shown, so figures may be old. One large store; typical stores may carry far fewer."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "Loganberry Books sells consigned books on a 60/40 split in the author's favor and says it reconciles inventory levels and payments quarterly.",
        "label": "Loganberry Books: Local Voices consignment program",
        "url": "https://loganberrybooks.com/membership/local-voices.htm",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Stores run a periodic reconciliation and payout cycle.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Store policy page; frequency and effort of reconciliation not stated."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "A search summary of store policies listed per-title handling fees ($25 or $50 per title at different stores), pick-up windows of 10 to 30 days after a consignment period ends, and checks issued twice a year at one store; Galaxy Bookshop's policy page was among the results.",
        "label": "Galaxy Bookshop: Independent author consignment policy",
        "url": "https://galaxybookshop.com/consignment-policy",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Fees, periods and payout schedules vary by store, so there is no standard workflow to automate.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. The summary aggregated several store pages and the specific terms could not be attributed with certainty to Galaxy Bookshop."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "A consignment contract gives authors 30 days after the period ends to collect unsold books, after which they become property of Wicked Good Books.",
        "label": "Wicked Good Books: Consignment contract",
        "url": "https://cdn.shopify.com/s/files/1/0431/9633/files/WGBConsignmentContract19.pdf?2",
        "sourceType": "vendor",
        "publishedAt": "2019",
        "supports": "End-of-period returns are a recurring step stores must notify authors about.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Year inferred from the file name. One store's contract."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "An author writing about indie bookstore consignment describes frustration with the lack of communication from bookstore staff in consignment programs.",
        "label": "Goodreads author blog: The truth about indie bookstore consignment",
        "url": "https://www.goodreads.com/author_blog_posts/25517110-the-truth-about-indie-bookstore-consignment-what-authors-should-know?tab=book",
        "sourceType": "customer",
        "publishedAt": null,
        "supports": "Authors (the store's counterparties) feel the tracking and communication gap.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Author-side voice, not the paying buyer. One post; exact wording and date not seen."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "An author essay titled \"Consignment Blues\" appeared in searches for bookstore consignment frustrations.",
        "label": "WritersWeekly: Consignment Blues",
        "url": "https://writersweekly.com/this-weeks-article/consignment-blues-by-mark-laflamme",
        "sourceType": "customer",
        "publishedAt": null,
        "supports": "Author dissatisfaction with consignment is a recurring theme.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Only the title and that it concerns consignment were seen; its specific complaints are unknown."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "An article recommends a spreadsheet for sales tracking with a monthly routine of filtering sales by author and adding payment details to a per-author royalty sheet.",
        "label": "Self-Publishing Advice: Tracking book sales",
        "url": "https://selfpublishingadvice.org/tracking-book-sales/",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "The established workaround is a spreadsheet routine.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Written for authors and small publishers, not bookstores."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "ConsignCloud's pricing page lists Basic at $139 per month for one location and Pro at $189 per month per location, with Enterprise quoted.",
        "label": "ConsignCloud: Pricing",
        "url": "https://consigncloud.com/pricing",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "General consignment software exists at a price far above what a bookstore side-program likely justifies.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. A price is an offer, not proof of bookstore buyers. Third-party listings showed lower, older prices."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "AP reporting puts American Booksellers Association membership at 3,417 stores, up 540 over the past year and the highest since the late 1990s.",
        "label": "AP via Daily Journal of Commerce: Independent bookstores are multiplying",
        "url": "https://www.djc.com/news/bu/12176046.html",
        "sourceType": "news",
        "publishedAt": "2026-05",
        "supports": "Sizes the outer bound of potential buyers.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Not all member stores run consignment programs; the share that do is unknown."
      }
    ],
    "evidence": "Researched report",
    "addedAt": "2026-11-09",
    "reviewedAt": "2026-11-09",
    "sources": [
      [
        "Bookseller handout: Independent study buying criteria (PRINT)",
        "https://assets.noviams.com/novi-file-uploads/pbs/pdfs-and-documents/Independent_Study/IS_Buying_Criteria_Handout-f34f2e07.pdf"
      ],
      [
        "Kirkus Reviews: Selling books at your local independent bookstore",
        "https://kirkusreviews.com/writers-center/marketing/selling-books-your-local-independent-bookstore"
      ],
      [
        "Loganberry Books: Local Voices consignment program",
        "https://loganberrybooks.com/membership/local-voices.htm"
      ],
      [
        "Galaxy Bookshop: Independent author consignment policy",
        "https://galaxybookshop.com/consignment-policy"
      ],
      [
        "Wicked Good Books: Consignment contract",
        "https://cdn.shopify.com/s/files/1/0431/9633/files/WGBConsignmentContract19.pdf?2"
      ],
      [
        "Goodreads author blog: The truth about indie bookstore consignment",
        "https://www.goodreads.com/author_blog_posts/25517110-the-truth-about-indie-bookstore-consignment-what-authors-should-know?tab=book"
      ],
      [
        "WritersWeekly: Consignment Blues",
        "https://writersweekly.com/this-weeks-article/consignment-blues-by-mark-laflamme"
      ],
      [
        "Self-Publishing Advice: Tracking book sales",
        "https://selfpublishingadvice.org/tracking-book-sales/"
      ],
      [
        "ConsignCloud: Pricing",
        "https://consigncloud.com/pricing"
      ],
      [
        "AP via Daily Journal of Commerce: Independent bookstores are multiplying",
        "https://www.djc.com/news/bu/12176046.html"
      ]
    ]
  },
  {
    "id": "food-truck-permit-tracker",
    "name": "Route Permits",
    "title": "Multi-city permit and renewal tracking for food truck operators",
    "category": "Food & Beverage",
    "model": "B2B",
    "type": "Vertical SaaS",
    "summary": "A permit calendar for food truck owners who work across several cities or counties: each jurisdiction's health, fire and vending permits, expiry dates, required documents, and event-specific temporary permits in one place with reminders. Owners do complain that complying with many local rules is costly and slow. But the trend is toward fewer permits, not more: Texas launched a single statewide license on July 1, 2026, Florida preempts local licensing, and Georgia and Utah added reciprocity. Spend per truck is low and a calendar or spreadsheet does the job.",
    "buyer": "Owner-operators of 1-3 food trucks that work events, breweries and office parks across several cities or counties in states without statewide permits. The owner feels the pain and pays.",
    "problem": "Each city or county may require its own health permit, fire inspection and vending license, each with different renewal dates, documents (commissary agreement, insurance, vehicle inspection) and fees. Guides suggest annual renewals cost roughly $300-1,500 and say late fees can double the original fee. Indianapolis Business Journal reported owners complaining that complying with myriad local rules is costly and time-consuming and hampers working in multiple jurisdictions.",
    "solution": "If pursued: a per-jurisdiction permit register with expiry reminders, a document locker that attaches current insurance and commissary letters to each application, and a library of jurisdiction requirements for one metro area. Possibly event-organizer sharing so trucks can send their permit pack to event hosts.",
    "revenue": "Hypothesis (unvalidated): $10-20 per month per truck. No anchor for permit-specific spend was found; the nearest priced tools are POS systems (Toast was cited at $165 or more per month per truck in a vendor blog) that do not track permits.",
    "gap": "Alternatives: calendar reminders and a spreadsheet with one row per jurisdiction (the advice in most guides), city and county online renewal portals, newer apps such as PermitKeep (an App Store listing with almost no reviews), operator-network platforms such as Best Food Trucks that say they manage permits for their vendors, and state reform that removes local permits outright. No evidence was found that owners pay for permit tracking today.",
    "timing": "Unfavorable: state preemption and reciprocity are shrinking the problem. Texas HB 2844 created a single statewide mobile food vendor license from July 1, 2026; Florida Statute 509.102 already preempts local licensing; Georgia HB 1443 (2022) eased multi-county operation; Utah passed a 2017 law against redundant permits. Institute for Justice continues to push cities to drop restrictions.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed food truck experience or contacts. The software is simple, but keeping jurisdiction requirements current is ongoing research work, and buyers are price-sensitive small operators.",
    "risks": [
      "Shrinking problem: statewide licenses and reciprocity in Texas, Florida, Georgia and Utah remove much of the multi-jurisdiction burden.",
      "Low willingness to pay: a phone calendar or spreadsheet solves expiry reminders for a handful of permits.",
      "Content maintenance: requirements and fees change often and differ by city, so a requirements library is costly to keep accurate.",
      "Seasonal churn: many trucks operate seasonally or close within a few years.",
      "Evidence quality: all page fetches failed; owner complaints came through news articles rather than first-hand posts."
    ],
    "pilot": [
      "Interview 10 food truck owners in one metro area of a state without statewide permits (find them at food truck rallies and through local food truck associations). Ask how many active permits they hold, what lapsed or nearly lapsed in the last year, what it cost, and how they track renewals. Stop if fewer than 4 of 10 hold 4 or more local permits or report a lapse or late fee in the past year.",
      "If interviews pass, track permits by hand for 5 trucks for one season at $15 a month, sending renewal reminders and document packs. Success means at least 3 pay for a second month and one avoided late fee is documented. Stop if fewer than 2 pay after the first month."
    ],
    "assumptions": [
      "That multi-jurisdiction trucks hold enough permits to need a tool is assumed; counts per truck were not observed.",
      "Renewal cost ranges and the late-fee doubling claim come from content-marketing guides, not official fee schedules.",
      "That states without preemption will keep local permitting is assumed; more states may follow Texas.",
      "The $10-20 price is a hypothesis with no buyer evidence."
    ],
    "level": "repeated-pain",
    "verdict": "Pass",
    "verdictRationale": "Owners do complain, through news coverage and policy research, that juggling local permits across jurisdictions is costly and slow. But no one was seen paying for a fix, the workaround (calendar or spreadsheet) is cheap, and the policy trend is erasing the problem: Texas moved to a single statewide license in July 2026, Florida preempts local licensing, and Georgia and Utah eased multi-county operation. Confidence is limited because every page fetch failed and no first-hand owner posts were found. This would move to Watch if owners in a state without preemption reported repeated lapses and fines and said they would pay to avoid them.",
    "nextStep": "Shelve the idea. If revisiting, look for first-hand owner threads in states without statewide permits (for example Kentucky or Indiana) and check whether more states adopt Texas-style licensing in 2027 sessions.",
    "status": "Owners complain about local permit patchworks; states are consolidating permits; no evidence of spend",
    "sourceNote": "All page fetches failed in this run (WebFetch could not resolve hosts; the egress proxy returned 403 for direct requests), so every entry relies on search-result summaries and is unverified until re-fetched. Owner complaints come through news reporting and policy research rather than first-hand posts; searches aimed at Reddit returned no threads. Cost ranges from content-marketing guides were not logged as evidence. State law entries are counterevidence.",
    "evidenceLog": [
      {
        "observedAt": "2026-11-09",
        "observation": "IBJ reported food truck owners complaining that complying with myriad local rules is costly and time-consuming and hampers their ability to do business in multiple jurisdictions; it said some Indiana counties required paper sales-tax records and cashier's checks, and that a shared statewide database was proposed to cut paperwork.",
        "label": "Indianapolis Business Journal: Food truck operators feel regulatory pinch",
        "url": "https://www.ibj.com/articles/food-truck-operators-feel-regulatory-pinch",
        "sourceType": "news",
        "publishedAt": null,
        "supports": "Several owners report the same multi-jurisdiction burden.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Reported through a news article; owners' exact words and the article date were not seen. Indiana later capped county fees per the same summary, so the situation may have changed."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "Stateline reported in 2017 that states were streamlining food truck licensing to reduce separate local permits.",
        "label": "Pew Stateline: To keep on trucking, states streamline food truck licensing",
        "url": "https://www.pewtrusts.org/en/research-and-analysis/blogs/stateline/2017/04/18/to-keep-on-trucking-states-streamline-food-truck-licensing",
        "sourceType": "news",
        "publishedAt": "2017-04-18",
        "supports": "The policy response to the pain started years ago (counterevidence for timing).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Old article; only the headline and topic were seen."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "Texas HB 2844 creates a statewide mobile food vendor license from the Department of State Health Services and preempts local authority to prohibit or regulate mobile food vendors in a manner that conflicts with the chapter.",
        "label": "Texas Legislature: HB 2844 enrolled bill text",
        "url": "https://capitol.texas.gov/tlodocs/89R/billtext/html/HB02844S.htm",
        "sourceType": "government",
        "publishedAt": "2025",
        "supports": "The largest food truck state removed most local permitting (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Bill text version seen in search was the Senate-passed version; the final enrolled text and DSHS rules were not read. Local rules that do not conflict still apply."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "KXXV reported that Texas would launch its statewide food truck permit system on July 1, 2026 under HB 2844.",
        "label": "KXXV: Texas to launch a statewide food truck permit on July 1",
        "url": "https://www.kxxv.com/news/texas-news/texas-to-launch-a-statewide-food-truck-permit-on-july-1",
        "sourceType": "news",
        "publishedAt": "2026",
        "supports": "The statewide license is in effect as of this review.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Implementation details and uptake not seen."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "Florida law preempts to the state the regulation of mobile food dispensing vehicles involving licenses, registrations, permits and fees.",
        "label": "Florida Statutes 509.102",
        "url": "https://florida.public.law/statutes/fla._stat._509.102",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "Another large market without local permit patchworks (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Local location rules may still apply; enforcement disputes continue (IJ letters to Miami Gardens and others in 2026)."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "A 7shifts guide says Georgia HB 1443 (2022) lets food trucks operate across counties by submitting copies of their current permit and commissary agreement without a new full fee or inspection.",
        "label": "7shifts: Food truck license requirements in Georgia",
        "url": "https://www.7shifts.com/blog/food-truck-license-georgia/",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Reciprocity reduces repeat permitting (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Vendor content marketing, not the statute."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "Utah Policy says that despite a 2017 state law meant to stop redundant food truck inspections and permits, some municipalities still run their own processes, and describes a bill for statewide reciprocity.",
        "label": "Utah Policy: How Utah puts food trucks in idle",
        "url": "https://utahpolicy.com/politics/62753-how-utah-puts-food-trucks-in-idle",
        "sourceType": "news",
        "publishedAt": null,
        "supports": "Even after reform, some local duplication persists, so the pain is not fully gone.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Article undated in results; current status unknown."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "PermitKeep, a newer permit-tracking app on the App Store, appeared in searches for food truck permit tracking software, with almost no reviews.",
        "label": "App Store: PermitKeep",
        "url": "https://apps.apple.com/us/app/permitkeep/id6759765758",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "A low-cost tracker already exists; lack of reviews suggests little traction.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. App description, price and target users not confirmed."
      }
    ],
    "evidence": "Researched report",
    "addedAt": "2026-11-09",
    "reviewedAt": "2026-11-09",
    "sources": [
      [
        "Indianapolis Business Journal: Food truck operators feel regulatory pinch",
        "https://www.ibj.com/articles/food-truck-operators-feel-regulatory-pinch"
      ],
      [
        "Pew Stateline: To keep on trucking, states streamline food truck licensing",
        "https://www.pewtrusts.org/en/research-and-analysis/blogs/stateline/2017/04/18/to-keep-on-trucking-states-streamline-food-truck-licensing"
      ],
      [
        "Texas Legislature: HB 2844 enrolled bill text",
        "https://capitol.texas.gov/tlodocs/89R/billtext/html/HB02844S.htm"
      ],
      [
        "KXXV: Texas to launch a statewide food truck permit on July 1",
        "https://www.kxxv.com/news/texas-news/texas-to-launch-a-statewide-food-truck-permit-on-july-1"
      ],
      [
        "Florida Statutes 509.102",
        "https://florida.public.law/statutes/fla._stat._509.102"
      ],
      [
        "7shifts: Food truck license requirements in Georgia",
        "https://www.7shifts.com/blog/food-truck-license-georgia/"
      ],
      [
        "Utah Policy: How Utah puts food trucks in idle",
        "https://utahpolicy.com/politics/62753-how-utah-puts-food-trucks-in-idle"
      ],
      [
        "App Store: PermitKeep",
        "https://apps.apple.com/us/app/permitkeep/id6759765758"
      ]
    ]
  },
  {
    "id": "ny-pesticide-annual-report",
    "name": "PRL Ready",
    "title": "New York pesticide annual reports for small lawn and pest control operators",
    "category": "Home Services",
    "model": "B2B",
    "type": "Compliance software",
    "summary": "A converter that turns a small New York lawn care or pest control company's job records into the electronic annual pesticide report that state law requires by February 1. The obligation is real and enforced: DEC has a standing $250 settlement for unfiled reports, consent orders list failure to file, and since 2024 reports must be electronic. But DEC supplies free spreadsheets and software, field service tools (Spraye, FieldWork and pest control suites) already log applications and export reports, and the market is one state.",
    "buyer": "Owners of New York lawn care, tree care or pest control companies with roughly 1-10 certified applicators or technicians who keep application records on paper, in spreadsheets, or in general job software without a DEC export. The owner usually files and pays.",
    "problem": "Under New York's Pesticide Reporting Law, every certified commercial applicator, technician and commercial permit holder must report the prior calendar year's applications to DEC by February 1, even if they made none, and since February 2024 reports must be electronic; DEC says printable templates are not acceptable and data must be typed into its spreadsheets or software for upload. Records must use the registered product name and EPA registration number, not the active ingredient. DEC has a standing reduced penalty of $250 by consent order for reporting violations, and consent orders list failure to file an annual report alongside other violations.",
    "solution": "If pursued: import application records from paper-scan templates, spreadsheets or job software exports, match product names to EPA registration numbers using the state product database, flag missing fields, and output the DEC upload file plus a no-activity filing for technicians who made no applications. A January reminder and review service before the deadline.",
    "revenue": "Hypothesis (unvalidated): $49-99 per company per filing season. Anchors: the $250 DEC settlement for an unfiled report caps the avoided-penalty value for most small firms; lawn care software Spraye was listed at $59.99-69.99 per month in third-party directories.",
    "gap": "Alternatives: DEC's own free electronic spreadsheets and software (with a Cornell-run submission pipeline), field service software that already records applications and exports state reports (FieldWork documents a NYSDEC report export; Spraye advertises chemical tracking and regulatory reports; PestPac is described as publishing named state report formats), bookkeepers, and doing it by hand once a year. A narrow gap may exist for small firms on paper or general job software, but the free state tool undercuts it.",
    "timing": "The 2024 move to mandatory electronic filing created a one-time switching moment that has passed. Enforcement continues (a June 2026 Westchester sweep reportedly issued 31 tickets), but no new filing requirement was found.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed pesticide licensing knowledge or access to New York applicators. The build is modest, but product-name matching and DEC format changes need care, and demand is concentrated in a few weeks each year.",
    "risks": [
      "Free state tool: DEC provides the spreadsheet and software for the report at no cost.",
      "Incumbents: field service platforms that small operators already use log applications and export the report.",
      "Low penalty: a $250 settlement limits what a small firm will pay to avoid missing the filing.",
      "One state, once a year: a narrow, seasonal market with high churn risk.",
      "Evidence quality: all page fetches failed and no first-hand operator complaints were found."
    ],
    "pilot": [
      "Interview 8 owners of small New York lawn or pest control companies (find them through state and regional landscape and pest management associations). Ask how they filed last February, how long it took, what records they keep, and whether they have been cited. Stop if fewer than 3 of 8 spent 4 or more hours or found DEC's tool hard to use.",
      "If interviews pass, prepare the February filing by hand for 5 companies at $75 each from their records. Success means all 5 filings are accepted and at least 3 say they would pay again next year. Stop if DEC's free spreadsheet handles their case in under an hour or fewer than 3 pay."
    ],
    "assumptions": [
      "That many small New York applicators keep records outside software with a DEC export is assumed, not observed.",
      "That the DEC tool is hard to use is untested; no complaints about it were found.",
      "That the standing $250 settlement implies frequent non-filing is an inference; violation counts were not found.",
      "The price range is a hypothesis with no buyer evidence."
    ],
    "level": "repeated-pain",
    "verdict": "Pass",
    "verdictRationale": "The obligation is concrete, annual and enforced: every certified commercial applicator must file electronically by February 1, DEC keeps a standard $250 settlement for reporting violations, and consent orders cite failure to file. But the state gives away the filing tool, the software small operators already use logs applications and exports reports, the penalty is small, and the market is a single state with one deadline a year. No operator was seen complaining or paying for help with this report. Confidence is limited because every page fetch failed. This would move to Watch if several small operators said the DEC tool is painful and that they pay someone to prepare the filing.",
    "nextStep": "Shelve the idea. If revisiting, read the 2018 Comptroller audit for non-filing rates, try DEC's electronic spreadsheet to judge effort, and ask New York landscape association members how they filed last year.",
    "status": "Annual electronic filing is required and enforced; free state tool and incumbent software cover it",
    "sourceNote": "All page fetches failed in this run (WebFetch could not resolve hosts; the egress proxy returned 403 for direct requests), so every entry relies on search-result summaries and is unverified until re-fetched. Government pages and enforcement orders establish the obligation and penalties; vendor pages show incumbents. Searches for LawnSite or Reddit threads returned none, so there is no first-hand operator voice; the repeated-pain level rests on enforcement records showing failures to file across companies, not on complaints.",
    "evidenceLog": [
      {
        "observedAt": "2026-11-09",
        "observation": "DEC policy says every certified commercial applicator, commercial permit holder and importer, manufacturer or compounder must report regulated pesticide activities from January 1 through December 31, due by February 1 of the following year, and that certified applicators and technicians must file even if they made no applications.",
        "label": "NYSDEC: Policy DSHM-PES-05-08 Compliance with the Pesticide Reporting Law",
        "url": "https://dec.ny.gov/regulatory/regulations/policy-dshm-pes-05-08-compliance-with-the-pesticide-reporting-law",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "The obligation is annual, universal for certified commercial applicators, and includes no-activity filings.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Older policy text; form numbers may have changed."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "A DEC bulletin says a 2022 amendment requires all annual reports due February 1, 2024 and later to be in an electronic format developed or accepted by DEC, and announced videos on how to report electronically.",
        "label": "NYSDEC bulletin: Changes in the Pesticide Reporting Law",
        "url": "https://content.govdelivery.com/accounts/NYSDEC/bulletins/37c5791",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "Filers had to switch from paper to electronic formats.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Bulletin date not seen. Paper was accepted only for the February 2023 deadline per a separate DEC bulletin in the same results."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "DEC says printable templates are not to be submitted and are not an acceptable format for the annual report; the data must be typed into one of DEC's electronic spreadsheets or software to be uploaded.",
        "label": "NYSDEC: Pesticide Reporting Law",
        "url": "https://dec.ny.gov/environmental-protection/pesticides/pesticide-reporting-law",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "DEC supplies its own free electronic tools (counterevidence for a paid product).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Whether the tools are hard to use was not seen."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "A DEC page on pesticide reporting violations says a company can settle the violation for a reduced penalty of $250 by signing an Order on Consent, paying the penalty and mailing in its annual report.",
        "label": "NYSDEC: Pesticide reporting violations settlement page",
        "url": "https://www.dec.ny.gov/chemical/96893.html",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "DEC runs a standing settlement process for missed reports, suggesting non-filing recurs across many applicators.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. An inference from the existence of the process; the number of violations was not seen. The low penalty also limits willingness to pay."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "A DEC consent order against a lawn care company set a $4,000 payment due within 30 days plus an additional $2,000 framed as a punitive penalty; a separate DEC consent order in the same results listed failing to file a Pesticide Reporting Law annual report under ECL 33-1205(1) among its violations, alongside failing to keep copies of lawn contracts.",
        "label": "NYSDEC consent order: Green Thumb Lawn Care",
        "url": "https://extapps.dec.ny.gov/docs/legal_protection_pdf/greenthumbo.pdf",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "Reporting failures are cited in real enforcement against lawn care firms.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. The failure-to-file charge was seen in a summary of a different order whose company name was not confirmed; this order's violations were not fully seen. Undated."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "A 2010 post titled \"TruGreen agrees to $500,000 fine\" appeared in searches; search summaries of 2010 coverage said the New York fine covered misapplied pesticides, inaccurate records and uncertified workers, with DEC saying TruGreen's 2007 and 2008 annual reports contained numerous instances of inaccurate information.",
        "label": "Peak Newsroom blog: TruGreen agrees to $500,000 fine",
        "url": "https://peaknewsroom.blogspot.com/2010/03/trugreen-agrees-to-500000-fine.html",
        "sourceType": "news",
        "publishedAt": "2010-03",
        "supports": "Annual report accuracy is an enforcement target even for the largest operator.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Old case involving a large company, not a small operator. A blog repost, not DEC's release; the details came from a summary of several 2010 items and may not all be from this post."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "A June 2026 headline reports 31 tickets issued in a DEC pesticide sweep in Westchester hitting Rye and Scarsdale landscapers.",
        "label": "Talk of the Sound: 31 tickets issued in Westchester pesticide sweep",
        "url": "https://talkofthesound.com/2026/06/23/31-tickets-issued-in-westchester-pesticide-sweep-dec-hits-rye-scarsdale-landscapers/",
        "sourceType": "news",
        "publishedAt": "2026-06-23",
        "supports": "DEC enforcement against small landscapers is current.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Only the headline was seen; the violations may not involve annual reporting."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "A FieldWork help article describes exporting a final report for submission to the state and says the state will reject the form if it has errors or the data is not in CSV format.",
        "label": "FieldWork help: Preparing for your NYSDEC report submission",
        "url": "https://intercom.help/fieldwork/en/articles/1454205-preparing-for-your-nysdec-report-submission",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Field service software already offers a NYSDEC export (counterevidence), and the format is error-prone.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Vendor documentation; the CSV claim was not confirmed against DEC instructions."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "Spraye markets automated chemical tracking that keeps up with state requirements and offers regulatory reports; third-party directories listed it at $59.99-69.99 per month.",
        "label": "Spraye: Automated chemical tracking",
        "url": "https://spraye.io/features/chemical-tracking-compliance-reporting/",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Lawn-specific software with compliance reporting is sold to the same buyer (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Vendor marketing; New York report support was not confirmed. A price is an offer, not proof of buyers."
      },
      {
        "observedAt": "2026-11-09",
        "observation": "A 2018 Comptroller audit of DEC's pesticide reporting database (2013-2015 data) found self-reported data reasonably accurate with some inaccuracies, and recommended a process to ensure all reports received are entered into DEC systems.",
        "label": "NYS Comptroller: Oversight of the Pesticide Reporting Law",
        "url": "https://osc.ny.gov/state-agencies/audits/2018/11/29/oversight-pesticide-reporting-law",
        "sourceType": "government",
        "publishedAt": "2018-11-29",
        "supports": "Reported data quality is broadly acceptable, which weakens the case that filers struggle.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts and the egress proxy returned 403), so wording is unverified. Non-filing rates were not visible in the summary. Pre-dates electronic filing."
      }
    ],
    "evidence": "Researched report",
    "addedAt": "2026-11-09",
    "reviewedAt": "2026-11-09",
    "sources": [
      [
        "NYSDEC: Policy DSHM-PES-05-08 Compliance with the Pesticide Reporting Law",
        "https://dec.ny.gov/regulatory/regulations/policy-dshm-pes-05-08-compliance-with-the-pesticide-reporting-law"
      ],
      [
        "NYSDEC bulletin: Changes in the Pesticide Reporting Law",
        "https://content.govdelivery.com/accounts/NYSDEC/bulletins/37c5791"
      ],
      [
        "NYSDEC: Pesticide Reporting Law",
        "https://dec.ny.gov/environmental-protection/pesticides/pesticide-reporting-law"
      ],
      [
        "NYSDEC: Pesticide reporting violations settlement page",
        "https://www.dec.ny.gov/chemical/96893.html"
      ],
      [
        "NYSDEC consent order: Green Thumb Lawn Care",
        "https://extapps.dec.ny.gov/docs/legal_protection_pdf/greenthumbo.pdf"
      ],
      [
        "Peak Newsroom blog: TruGreen agrees to $500,000 fine",
        "https://peaknewsroom.blogspot.com/2010/03/trugreen-agrees-to-500000-fine.html"
      ],
      [
        "Talk of the Sound: 31 tickets issued in Westchester pesticide sweep",
        "https://talkofthesound.com/2026/06/23/31-tickets-issued-in-westchester-pesticide-sweep-dec-hits-rye-scarsdale-landscapers/"
      ],
      [
        "FieldWork help: Preparing for your NYSDEC report submission",
        "https://intercom.help/fieldwork/en/articles/1454205-preparing-for-your-nysdec-report-submission"
      ],
      [
        "Spraye: Automated chemical tracking",
        "https://spraye.io/features/chemical-tracking-compliance-reporting/"
      ],
      [
        "NYS Comptroller: Oversight of the Pesticide Reporting Law",
        "https://osc.ny.gov/state-agencies/audits/2018/11/29/oversight-pesticide-reporting-law"
      ]
    ]
  },
  {
    "id": "restaurant-tip-pool-calc",
    "name": "PoolSplit",
    "title": "Weekly tip pool calculations for small independent restaurants",
    "category": "Food & Beverage",
    "model": "B2B",
    "type": "SaaS",
    "summary": "A simple tool that turns POS tip and timeclock exports into a checked, documented tip pool split for small independent restaurants and cafes. The legal stakes are real: the Department of Labor keeps recovering back wages from restaurants whose pools included managers. But the market is crowded: Toast, SpotOn and other POS systems have tip modules, 7shifts, Kickfin, TipHaus, TipJar and Tiplo sell dedicated tools, and free spreadsheet templates are everywhere.",
    "buyer": "Owners or general managers of single-location independent restaurants, cafes and bars with roughly 8-40 tipped and support staff who split tips by hours or role. The owner pays; the manager does the weekly math.",
    "problem": "Managers must total cash and card tips per period, apply role percentages or hours, handle tip-outs on sales categories, and keep records. Errors and opaque math cause staff disputes, and an invalid pool, especially one that includes managers or supervisors, can cost the employer its tip credit and back wages. Paying users of POS tip modules still report numbers that do not match their sales.",
    "solution": "If pursued: import POS tip and sales reports plus timeclock hours, apply a written pool policy, block ineligible roles, show each employee the math, and save a period record for audits. Export payout amounts to payroll.",
    "revenue": "Hypothesis (unvalidated): $20-40 per location per month. Anchors seen in search results: Toast Tips Manager reportedly from $30 per month for five employees, TipJar $35 per month for 1-20 employees, 7shifts tip add-on listed at $49.99 per location per month plus $1 per payout (another source said $24.99), Tiplo from $99 per month. Etsy spreadsheet templates sell for roughly $4-24 once.",
    "gap": "No clear gap found. POS vendors (Toast, SpotOn) bundle tip pooling; scheduling and payout tools (7shifts, Homebase, Kickfin, TipHaus, TipJar, Tiplo) automate it; 7shifts and RestaurantOwner.com give away spreadsheets. The remaining segment is owners who prefer a spreadsheet, and they have free and $4-24 templates.",
    "timing": "DOL enforcement against illegal tip pools is steady through 2025-2026 (several back-wage recoveries reported), and a 2025 opinion letter restated that managers cannot keep tips. That raises the stakes, but the violations seen were about who was in the pool, a policy choice that calculation software does not fix.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed restaurant operations experience or access to owners. POS integrations (Toast, Square, Clover) would be required to compete and are gated by partner programs.",
    "risks": [
      "Crowded market: POS vendors bundle tip pooling and at least six dedicated tools compete.",
      "Free substitutes: vendor-supplied Excel templates handle hours- and role-based splits.",
      "Integration dependence: competing requires POS and payroll integrations controlled by others.",
      "Wrong problem: enforcement cases stem from ineligible people in the pool, not arithmetic.",
      "Evidence quality: all page fetches failed; no first-hand owner complaints about time spent were found."
    ],
    "pilot": [
      "Interview 10 owners of independent restaurants that split tips without a dedicated tip tool. Ask how they ran last week's split, how long it took, and the last dispute. Stop if fewer than 4 spend over an hour a week or fewer than 3 have had a dispute in the past 3 months.",
      "If interviews pass, run their splits by hand from POS exports for 4 weeks at $25 per month for 5 restaurants. Success means at least 3 continue paying after week 4. Stop if they say their POS module or a free template covers it."
    ],
    "assumptions": [
      "That many small restaurants still split tips in spreadsheets is inferred from the volume of templates, not observed.",
      "Time spent per week is unmeasured; the only figure seen (34 hours per month saved) is a 7shifts marketing claim.",
      "Prices for competitors come from third-party listings and may be stale or conflicting.",
      "The price range is a hypothesis with no buyer evidence."
    ],
    "level": "existing-spend",
    "verdict": "Pass",
    "verdictRationale": "The pain is real and sometimes costly: paying Toast users report tip-out math that does not match sales, DOL recovers back wages for illegal pools, and owners buy or download spreadsheet templates. But buyers already have many choices at $25-100 per month, POS vendors bundle the feature, and free templates cover the spreadsheet segment. A solo builder without POS partnerships would enter last with no visible gap. Confidence is limited because every page fetch failed and no owner interviews exist. This would change if a specific segment (for example, Square or Clover cafes) were shown to lack a tip-pool tool and owners described paying staff or bookkeepers to do the split.",
    "nextStep": "Shelve the idea. If revisiting, check whether Square and Clover app marketplaces lack tip-pool apps and ask 5 cafe owners how they split tips last week.",
    "status": "Real pain with existing paid and free tools; no underserved segment found",
    "sourceNote": "All page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so every entry relies on search-result summaries and is unverified until re-fetched. The Toast community thread and G2 reviews are the only user voices; DOL cases come from news coverage; prices come from vendor and third-party pages. Searches for Reddit owner threads returned none.",
    "evidenceLog": [
      {
        "observedAt": "2026-11-16",
        "observation": "A Toast operator using Tips Manager with an order-interval policy reported the suggested tip-out was too low: draft beer net sales were $435 but only $289 was used in the calculation. Another operator with a 5% bartender tip-out on alcohol net sales reported summary sales that did not match contribution amounts.",
        "label": "Toast Community: Tip pool calculations - net sales",
        "url": "https://community.toasttab.com/t5/back-office-team/tip-pool-calculations-net-sales/td-p/15546",
        "sourceType": "customer",
        "publishedAt": null,
        "supports": "Paying users of a POS tip module still struggle to reconcile tip-out math.",
        "level": "existing-spend",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Post date not seen; no resolution seen. Toast documentation in the same results explains the order interval only counts orders with non-cash tips, so this may be a configuration issue rather than a product gap."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "G2 lists 7shifts at 4.5 of 5 from 125 reviews; listed complaint themes include inaccurate tracking and syncing issues, poor support and reporting. A reviewer cited add-on fees for payroll and tips and per-location pricing as drawbacks.",
        "label": "G2: 7shifts reviews",
        "url": "https://www.g2.com/products/7shifts/reviews",
        "sourceType": "review",
        "publishedAt": null,
        "supports": "Restaurants pay for tip tooling and some complain about price and accuracy.",
        "level": "existing-spend",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Aggregated review themes, not tip-specific counts; individual reviews were not read."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "DOL investigators found a coffee bar let its general manager participate in the employee tip pool while taking the tip credit, leading to $85,197 in back wages for 36 employees.",
        "label": "Fox 7 Austin: Illegal tip pool at Buda coffee bar leads to $85K in back wages",
        "url": "https://www.fox7austin.com/news/illegal-tip-pool-nates-coffee-cocktails-back-wages-recovered",
        "sourceType": "news",
        "publishedAt": "2026-04",
        "supports": "Tip pool mistakes carry real cost for small operators.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Month inferred from search summary. The violation was pool eligibility, which arithmetic tools do not prevent."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "Federal authorities recovered $230,353 in back wages for 274 workers after a Texas barbecue operator shared employees' tips with managers.",
        "label": "CNY Central: Restaurant operator illegally gave over $200K in employee tips to managers",
        "url": "https://cnycentral.com/news/nation-world/restaurant-operator-illegally-gave-over-200k-in-employee-tips-to-managers-officials-say-central-texas-blacks-barbecue-inc-kent-blacks-lockhart-barbecue-inc-new-braunfels-barbecue-llc-back-wages-food-service-industry",
        "sourceType": "news",
        "publishedAt": null,
        "supports": "Enforcement on tip pools is ongoing.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Date not seen. A multi-location operator, not the small single-site target."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "A Denver Thai restaurant agreed to pay $61,568 in back wages for 11 workers plus a $990 civil penalty to settle a tip dispute.",
        "label": "HR Morning: FLSA tip dispute in Denver",
        "url": "https://www.hrmorning.com/news/flsa-tip-dispute-denver/",
        "sourceType": "news",
        "publishedAt": "2026-02",
        "supports": "Small restaurants face five-figure liabilities over tips.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Month from search summary; the specific violation was not seen."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "Etsy has many paid Excel and Google Sheets tip pool templates, several built around a pay-period summary of hours, tips and tip-outs, priced roughly $4-24.",
        "label": "Etsy: Tip pool spreadsheet listings",
        "url": "https://www.etsy.com/market/tip_pool_spreadsheet",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Some owners run tip pools in spreadsheets and spend small one-time amounts on templates.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Listings are offers, not proof of sales; price range from a search summary."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "7shifts offers a free Excel tip pooling calculator tracking employee names, roles, hours per shift, total tips and percent contribution; RestaurantOwner.com and Agendrix offer similar free templates.",
        "label": "7shifts: Free tip pooling calculator template",
        "url": "https://www.7shifts.com/resources/templates/tip-pooling-calculator/",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Free substitutes cover the spreadsheet segment (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Lead-generation content from a competitor."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "Homebase compares 7shifts, TipHaus, Kickfin and Toast Tips Manager, saying Toast Tips Manager starts at $30 per month for five employees in the US; Kickfin appears to be quote-based.",
        "label": "Homebase: Restaurant tip pooling software comparison",
        "url": "https://www.joinhomebase.com/blog/restaurant-tip-pooling-software",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Several paid tools compete for the same buyer (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Competitor-authored comparison; other sources describe Toast pricing as custom. Prices are offers."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "Lists 7shifts tip management add-on at $49.99 per month per location plus $1 per payout transaction, and says Toast Tips Manager is an add-on to custom pricing.",
        "label": "The Restaurant HQ: Best tipping software for restaurants",
        "url": "https://www.therestauranthq.com/?p=3134477",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Price anchors for existing tools.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Third-party affiliate-style review; another source listed the 7shifts add-on at $24.99, so prices conflict."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "Lists TipJar plans at $35 per month for 1-20 employees.",
        "label": "Freedom251: TipJar listing",
        "url": "https://freedom251.com/apps/tipjar/",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Low-cost dedicated tools already serve small restaurants (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Third-party listing; current pricing not confirmed."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "Capterra lists Tiplo tip software with a base plan starting at $99 per month.",
        "label": "Capterra: Tiplo",
        "url": "https://www.capterra.com/p/10040924/Tiplo/",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Another paid incumbent.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Directory listing; price is an offer."
      }
    ],
    "evidence": "Researched report",
    "addedAt": "2026-11-16",
    "reviewedAt": "2026-11-16",
    "sources": [
      [
        "Toast Community: Tip pool calculations - net sales",
        "https://community.toasttab.com/t5/back-office-team/tip-pool-calculations-net-sales/td-p/15546"
      ],
      [
        "G2: 7shifts reviews",
        "https://www.g2.com/products/7shifts/reviews"
      ],
      [
        "Fox 7 Austin: Illegal tip pool at Buda coffee bar leads to $85K in back wages",
        "https://www.fox7austin.com/news/illegal-tip-pool-nates-coffee-cocktails-back-wages-recovered"
      ],
      [
        "CNY Central: Restaurant operator illegally gave over $200K in employee tips to managers",
        "https://cnycentral.com/news/nation-world/restaurant-operator-illegally-gave-over-200k-in-employee-tips-to-managers-officials-say-central-texas-blacks-barbecue-inc-kent-blacks-lockhart-barbecue-inc-new-braunfels-barbecue-llc-back-wages-food-service-industry"
      ],
      [
        "HR Morning: FLSA tip dispute in Denver",
        "https://www.hrmorning.com/news/flsa-tip-dispute-denver/"
      ],
      [
        "Etsy: Tip pool spreadsheet listings",
        "https://www.etsy.com/market/tip_pool_spreadsheet"
      ],
      [
        "7shifts: Free tip pooling calculator template",
        "https://www.7shifts.com/resources/templates/tip-pooling-calculator/"
      ],
      [
        "Homebase: Restaurant tip pooling software comparison",
        "https://www.joinhomebase.com/blog/restaurant-tip-pooling-software"
      ],
      [
        "The Restaurant HQ: Best tipping software for restaurants",
        "https://www.therestauranthq.com/?p=3134477"
      ],
      [
        "Freedom251: TipJar listing",
        "https://freedom251.com/apps/tipjar/"
      ],
      [
        "Capterra: Tiplo",
        "https://www.capterra.com/p/10040924/Tiplo/"
      ]
    ]
  },
  {
    "id": "youth-coach-compliance",
    "name": "ClearToCoach",
    "title": "Coach certification and background check tracking for youth sports clubs",
    "category": "Sports & Recreation",
    "model": "B2B",
    "type": "SaaS",
    "summary": "A tracker that tells a youth sports club which coaches and volunteers have current background checks, SafeSport or abuse-awareness training and concussion courses, and chases the ones about to expire. The requirements are real and vary by sport and association. But the largest governing bodies already route compliance through their registration platforms (GotSport for soccer, JDP for Little League), and a venture-backed specialist, Ankored, raised $4 million and is integrating with club software.",
    "buyer": "Volunteer registrars, safety officers or club administrators at youth sports clubs and leagues with roughly 30-300 coaches and volunteers, especially in sports or leagues without a governing-body compliance system. Boards approve spending; budgets come from player fees.",
    "problem": "Each adult working with children needs several credentials on different cycles: SafeSport annually in many soccer associations, background checks every one or two years, concussion training annually or every two years, Little League abuse-awareness training resetting each October 1. One state soccer association set a single expiry date because monitoring staggered dates for every coach would be impossible for its leagues. Coaches with expired items are pulled from rosters.",
    "solution": "If pursued: import the club roster, record each credential with its rule, read status from issuer systems where possible, send reminders before expiry, and give the safety officer a one-page cleared/not-cleared list for game day.",
    "revenue": "Hypothesis (unvalidated): $100-400 per club per season. Ankored advertises tiered pricing with a nonprofit discount but figures were not seen.",
    "gap": "Soccer clubs under US Youth Soccer state associations and US Club Soccer track requirements in GotSport; Little League requires JDP checks and its own training; Ankored sells cross-sport compliance and integrates with Sprocket, LeagueApps and Amilia. A gap may remain for small independent leagues in sports without a platform (ultimate, rec leagues), but those are the clubs least likely to pay.",
    "timing": "Federal SafeSport rules and association policies keep expanding requirements, and capital is flowing into the space (Ankored seed round in September 2025; Otto Sport AI seed round in January 2026). That is a signal of attention, and of better-funded competition.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed ties to youth sports administrators. Handling background check data adds privacy and FCRA obligations if checks are ordered through the tool.",
    "risks": [
      "Governing bodies bundle it: GotSport and Little League already provide tracking for their members at no extra cost to clubs.",
      "Funded competitor: Ankored raised $4 million and is integrating into club registration platforms.",
      "Volunteer buyers: registrars change yearly and boards resist new fees.",
      "Data sensitivity: background check results carry legal and privacy duties.",
      "Evidence quality: all page fetches failed and no club administrator complaints were found directly."
    ],
    "pilot": [
      "Interview 8 registrars or safety officers from leagues outside GotSport and Little League (ultimate, lacrosse, rec basketball). Ask how they checked coach clearance last season, how long it took, and whether anyone coached while expired. Stop if fewer than 3 use a spreadsheet they find painful.",
      "If interviews pass, run tracking for 3 leagues for one season at $150 each. Success means all 3 pay and at least 2 renew. Stop if their association or registration software adds tracking first."
    ],
    "assumptions": [
      "That many leagues outside soccer and Little League track credentials in spreadsheets is assumed, not observed.",
      "The single-deadline rationale comes from one association page and may not generalize.",
      "Ankored pricing and adoption were not seen.",
      "The price range is a hypothesis with no buyer evidence."
    ],
    "level": "attention",
    "verdict": "Pass",
    "verdictRationale": "Requirements are real and messy, and one association said staggered expiries made monitoring impossible. But the largest segments get tracking from their governing body's platform, a venture-backed specialist is integrating with the club software everyone uses, and the leftover segment is small volunteer leagues with thin budgets. No administrator was seen complaining or paying for tracking. Confidence is limited because every page fetch failed. This would move to Interview if several non-soccer league administrators described costly manual tracking and said their registration software lacks it.",
    "nextStep": "Shelve the idea. If revisiting, ask ultimate or lacrosse league administrators how they cleared coaches last season and check whether LeagueApps or SportsEngine already include credential tracking.",
    "status": "Real requirements, but governing-body platforms and a funded specialist already track them",
    "sourceNote": "All page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so every entry relies on search-result summaries and is unverified until re-fetched. Association and league pages establish requirements; vendor and news pages show incumbents and funding. No first-hand administrator complaints were found, so the report level is attention.",
    "evidenceLog": [
      {
        "observedAt": "2026-11-16",
        "observation": "The association told coaches who completed SafeSport before June to redo it for the fall season, explaining that it would be impossible for its leagues to monitor everyone's risk management eligibility if coaches' expiration dates fell at various times. It lists SafeSport yearly, concussion awareness every two years and background checks every two years, routed through GotSport.",
        "label": "Eastern New York Youth Soccer: SafeSport and risk management page",
        "url": "https://www.enysoccer.com/?p=1872",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Tracking staggered credential expiries is hard enough that an association changed its policy to avoid it.",
        "level": "attention",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. The exact URL holding the quote is inferred from the top search result for the phrase. One organization; it solved the problem by policy, not software."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "Little League says volunteers completing a background check must also complete Abuse Awareness Training annually; checks and training reset for local leagues each October 1, and the safety officer can also be the background check coordinator.",
        "label": "Little League: Child Protection Program FAQs",
        "url": "https://www.littleleague.org/help-center/child-protection-program-faqs/",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Requirements recur yearly and fall on volunteer officers.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Governing-body policy, not a complaint."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "Little League says all background checks must be completed through JDP and will not be accepted from any other provider.",
        "label": "Little League: Player Safety",
        "url": "https://www.littleleague.org/player-safety/",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "The largest baseball program mandates its own screening channel (counterevidence for a third-party tool).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Whether JDP gives leagues a usable status dashboard was not seen."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "GotSport publishes admin help articles on tracking SafeSport and risk management requirements for coaches and managers; state association pages describe GotSport as the system where requirements are checked and approved.",
        "label": "GotSport Support: Determine which players need to complete SafeSport",
        "url": "https://support.gotsport.com/as-admin-determine-which-players-need-to-complete-safesport",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Soccer clubs already have built-in tracking (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Article contents were not seen, only titles and association descriptions."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "A club-facing guide says club admins can check the status of each requirement in GotSport, verify SafeSport with a check-records button, and track non-coach staff through the Users tab.",
        "label": "Club admin guide to GotSport requirements (Google Doc)",
        "url": "https://docs.google.com/document/d/1_De7snwyo9c32KMYmDXKkaTmk3-OBbBU/export?format=pdf",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Existing tooling covers the core workflow for soccer clubs (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Author and date unknown."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "Ankored describes multiple pricing tiers for teams of all sizes, a nonprofit discount, and an integration that syncs a user's SafeSport status with their Ankored profile; background screening from Yardstik now runs inside Ankored.",
        "label": "Ankored: Pricing",
        "url": "https://ankored.com/pricing",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "A specialist already sells cross-sport compliance tracking (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. No price figures were visible. A price page is an offer, not proof of buyers."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "Ankored closed a $4 million seed round led by Rally Ventures, with a SportsEngine co-founder joining its board, to fund product development and partnerships.",
        "label": "VCA Online: Ankored secures seed funding",
        "url": "https://www.vcaonline.com/news/2025092310/ankored-secures-seed-funding-to-simplify-safety-and-compliance-in-youth-sports/",
        "sourceType": "news",
        "publishedAt": "2025-09-23",
        "supports": "Investors fund the category; competition is well capitalized.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Press release syndication. Investor money is not customer demand."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "Ankored says background checks, abuse-prevention training and compliance tracking are now inside Sprocket Sports club registration.",
        "label": "Ankored blog: Sports compliance now lives where clubs already work (Sprocket)",
        "url": "https://www.ankored.com/blog/ankored-sprocket-sports-compliance-now-lives-where-clubs-already-work",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Compliance is being bundled into registration software clubs already use (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Vendor marketing."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "A youth ultimate league lists its own coach requirements, including concussion training once every two years, differing from soccer associations that require it annually.",
        "label": "Cincinnati Ultimate: Youth coaching requirements",
        "url": "https://cincyultimate.org/youth/coaching",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Rules vary across sports, which is where a cross-sport tracker could help.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. A requirements page, not evidence of tracking pain."
      }
    ],
    "evidence": "Researched report",
    "addedAt": "2026-11-16",
    "reviewedAt": "2026-11-16",
    "sources": [
      [
        "Eastern New York Youth Soccer: SafeSport and risk management page",
        "https://www.enysoccer.com/?p=1872"
      ],
      [
        "Little League: Child Protection Program FAQs",
        "https://www.littleleague.org/help-center/child-protection-program-faqs/"
      ],
      [
        "Little League: Player Safety",
        "https://www.littleleague.org/player-safety/"
      ],
      [
        "GotSport Support: Determine which players need to complete SafeSport",
        "https://support.gotsport.com/as-admin-determine-which-players-need-to-complete-safesport"
      ],
      [
        "Club admin guide to GotSport requirements (Google Doc)",
        "https://docs.google.com/document/d/1_De7snwyo9c32KMYmDXKkaTmk3-OBbBU/export?format=pdf"
      ],
      [
        "Ankored: Pricing",
        "https://ankored.com/pricing"
      ],
      [
        "VCA Online: Ankored secures seed funding",
        "https://www.vcaonline.com/news/2025092310/ankored-secures-seed-funding-to-simplify-safety-and-compliance-in-youth-sports/"
      ],
      [
        "Ankored blog: Sports compliance now lives where clubs already work (Sprocket)",
        "https://www.ankored.com/blog/ankored-sprocket-sports-compliance-now-lives-where-clubs-already-work"
      ],
      [
        "Cincinnati Ultimate: Youth coaching requirements",
        "https://cincyultimate.org/youth/coaching"
      ]
    ]
  },
  {
    "id": "craft-fair-sales-tax",
    "name": "BoothTax",
    "title": "Sales tax permits and returns for touring craft fair and art show vendors",
    "category": "Retail",
    "model": "B2B",
    "type": "SaaS",
    "summary": "A calendar that tells a traveling craft or art fair vendor which sales tax permit each show needs, sets the right rate in their card reader, and reminds them when each state's return is due. Vendors do ask how to handle tax at out-of-town shows and complain that Square makes per-event rates clumsy. But most vendors sell near home under one permit, states publish free guidance, POS location settings cover the rate, and the buyers are low-revenue sole proprietors.",
    "buyer": "Sole-proprietor artists and makers who sell at roughly 10-40 shows a year across several cities or states. The vendor is the payer.",
    "problem": "Rules differ by state: some require registration even for one day (New York, Texas, Florida, Connecticut per a vendor guide), some issue temporary event permits, South Carolina adds a license after four shows a year, and California and New York require separate permits per location. Square cannot set tax from the booth's location, so vendors create a location per event or toggle taxes manually, and sellers reported its tax reports lumping city rates by state. A missed zero filing on a temporary permit can still count as a missed return.",
    "solution": "If pursued: vendor enters the season's show list; the tool lists the permit each needs with links, the combined rate to set in the POS, and each resulting return deadline, then imports POS sales by event to prefill amounts.",
    "revenue": "Hypothesis (unvalidated): $10-20 per month during show season or $79-99 per year. No price anchor seen for a dedicated product; BoothLedger advertises tax preparation support for event sellers.",
    "gap": "Alternatives: home-state permit plus Square locations (enough for most vendors who stay local), free state special-event pages and vendor guides (Avalara, TaxJar, Stripe), event organizers who brief vendors, accountants, and general sales tax filing services for larger sellers. A narrow gap may exist for multi-state touring vendors, a small group.",
    "timing": "No new trigger found. The 2021 Square sales tax Q&A thread is the most concentrated vendor feedback seen.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed craft-show access. Keeping 45 states' event rules current is ongoing research work; giving tax guidance carries liability.",
    "risks": [
      "Small paying segment: most vendors sell locally under one home-state permit.",
      "Free substitutes: state guidance, vendor guides and organizers answer the permit question.",
      "POS covers the rate: Square location and tax-toggle settings handle collection.",
      "Low willingness to pay: hobby and part-time sellers with thin margins.",
      "Rules upkeep and liability: state event rules change and wrong advice has consequences.",
      "Evidence quality: all page fetches failed; forum evidence is old and sparse."
    ],
    "pilot": [
      "Interview 8 vendors who sold at shows in 3 or more states last year (recruit at a regional art fair). Ask what permits they held, how they set rates, how many returns they filed and what it cost in time or accountant fees. Stop if fewer than 3 spent over 5 hours or paid someone.",
      "If interviews pass, build next season's permit and filing calendar by hand for 5 vendors at $49 each. Success means 4 pay and use it for at least 3 shows. Stop if vendors say organizers or their accountant already do this."
    ],
    "assumptions": [
      "That a meaningful number of vendors sell across states is assumed, not counted.",
      "Square's limitations may have changed since the 2021 thread.",
      "State rule summaries come from vendor guides, not each state's current rules.",
      "The price range is a hypothesis with no buyer evidence."
    ],
    "level": "repeated-pain",
    "verdict": "Pass",
    "verdictRationale": "Several independent vendors asked how to set and report tax at different show locations, and state rules genuinely differ. But the evidence is thin and mostly old, the common case (local shows under a home permit) is already handled by POS settings and free guidance, and the segment with the real problem, multi-state touring vendors, is small and low-paying. No vendor was seen paying for help with event sales tax. Confidence is limited because every page fetch failed. This would move to Watch if touring vendors described paying accountants or missing returns after out-of-state shows.",
    "nextStep": "Shelve the idea. If revisiting, survey vendors at a multi-state art fair circuit about permits and returns, and check whether art fair organizers already provide tax checklists.",
    "status": "Vendors ask about per-show tax, but POS settings, home permits and free guides cover most cases",
    "sourceNote": "All page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so every entry relies on search-result summaries and is unverified until re-fetched. Vendor voices come from the Square Seller Community, TurboTax Community, Etsy Community and an old stamping forum; state pages establish rules; vendor guides show free alternatives. No Reddit threads surfaced directly.",
    "evidenceLog": [
      {
        "observedAt": "2026-11-16",
        "observation": "In a Square-hosted Q&A, sellers described toggling the tax rate for the city or county they are selling in, a vendor found no tax applied at an event until changing item settings, and a seller said tax reports lump taxes by state rather than the city rate charged. Square suggested disabling a tax temporarily when opening a booth in a different tax location.",
        "label": "Square Seller Community: Sales Tax Q&A - How can we improve sales tax settings?",
        "url": "https://sellercommunity.com/t5/Event-Discussions/Sales-Tax-Q-amp-A-How-can-we-improve-sales-tax-settings/m-p/316676",
        "sourceType": "community",
        "publishedAt": "2021-11-10",
        "supports": "Event sellers repeatedly work around POS tax settings when selling in other jurisdictions.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. From 2021; Square may have changed since. Several replies were summarized together."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "A seller asked whether Square calculates in-person sales tax automatically or must be changed manually each time; search summaries said vendors create one Square location per event with its own rate, and a moderator in an older thread said the app cannot detect location to set rates.",
        "label": "Square Community: Does Square auto calculate sales tax for in-person, or do I have to change it manually each time?",
        "url": "https://community.squareup.com/t5/Payments-Troubleshooting/Does-Square-auto-calculate-sales-tax-for-in-person-or-do-I-have/m-p/666396",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Manual per-event rate setup is a recurring question.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Only the title and summarized replies were seen; the moderator quote may come from an older archived thread."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "A separate thread titled \"How do I change sales tax for each location where I sell?\" appeared in results.",
        "label": "Square Seller Community: How do I change sales tax for each location where I sell?",
        "url": "https://sellercommunity.com/t5/General-Discussion/How-do-I-change-sales-tax-for-each-location-where-I-sell/m-p/351581",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Independent sellers ask the same question.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Only the title was seen; poster may not be an event vendor."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "A California resident who sold art at two-day craft fairs in Oregon and Pennsylvania asked whether they must file separate returns in those states, noting they had paid Pennsylvania sales tax.",
        "label": "TurboTax Community: Out of state craft fair sales",
        "url": "https://ttlc.intuit.com/community/state-taxes/discussion/out-of-state-craft-fair-sales/00/2648411",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Multi-state show vendors are unsure of their filing obligations.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Question only; no answer seen. Concerns income tax as much as sales tax."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "A Massachusetts seller replied that a home-business sales tax certificate covered craft fairs without a new certificate for each show.",
        "label": "Etsy Community: Sales tax question (Made in Massachusetts)",
        "url": "https://community.etsy.com/t5/Made-in-Massachusetts/Sales-tax-question/td-p/81700345",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "For in-state shows, one permit suffices (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Date not seen; one state."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "An old forum thread describes getting a tax ID the same day and says many promoters require vendors to collect tax and pay the state directly.",
        "label": "Splitcoast Stampers forum: Craft shows/tax id #",
        "url": "https://www.splitcoaststampers.com/forums/general-stamping-talk-17/craft-shows-tax-id-12446/",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Show promoters push vendors to register.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Roughly 2004-era per search summary; may be outdated."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "South Carolina requires craft sellers to charge 6% state sales tax plus local taxes and offers an Artist & Craftsman License for sellers exceeding four shows in a fiscal year.",
        "label": "South Carolina DOR: Arts and crafts",
        "url": "https://dor.sc.gov/tax-index/sales-and-use/arts-and-crafts",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "State-specific event rules exist.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Rule summary only."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "Louisiana says anyone making retail sales there must collect and remit sales tax even if they sell only once a year, listing craft shows among special events.",
        "label": "Louisiana Department of Revenue: Special events, craft shows and trade shows",
        "url": "https://revenue.la.gov/businesses/sales-taxes/special-events-craft-shows-and-trade-shows/",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "Out-of-state vendors face registration duties for single shows.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. States publish this guidance free (also counterevidence)."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "Avalara says most items sold at craft fairs are taxable in most sales tax states, some states offer temporary vendor registration, and California and New York require separate permits per location while Ohio lets one permit cover several.",
        "label": "Avalara: If you're a craft fair vendor, you probably need to collect sales tax",
        "url": "https://www.avalara.com/us/en/blog/if-youre-a-craft-fair-vendor-you-probably-need-to-collect-sales-tax.html",
        "sourceType": "vendor",
        "publishedAt": "2016-11",
        "supports": "Rules vary; free vendor guides already explain them.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Vendor content, originally 2016; rules may have changed."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "Conventory recommends consolidating sales by state at filing time and warns that a missed zero filing still counts as missed in most states and temporary permits usually mean one filing due soon after the event.",
        "label": "Conventory blog: Artist alley sales tax",
        "url": "https://www.conventory.com/blog/artist-alley-sales-tax",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Someone already targets convention vendors with this content (possible competitor).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Search for a Conventory app found nothing; its product and pricing are unknown."
      },
      {
        "observedAt": "2026-11-16",
        "observation": "BoothLedger is listed as cloud bookkeeping for event sellers covering sales, expenses, booth fees, profit and loss, inventory and tax preparation support.",
        "label": "GetApp: BoothLedger",
        "url": "https://www.getapp.co.uk/software/2299695/boothledger",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Event-seller bookkeeping tools exist (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Pricing and sales tax depth not seen."
      }
    ],
    "evidence": "Researched report",
    "addedAt": "2026-11-16",
    "reviewedAt": "2026-11-16",
    "sources": [
      [
        "Square Seller Community: Sales Tax Q&A - How can we improve sales tax settings?",
        "https://sellercommunity.com/t5/Event-Discussions/Sales-Tax-Q-amp-A-How-can-we-improve-sales-tax-settings/m-p/316676"
      ],
      [
        "Square Community: Does Square auto calculate sales tax for in-person, or do I have to change it manually each time?",
        "https://community.squareup.com/t5/Payments-Troubleshooting/Does-Square-auto-calculate-sales-tax-for-in-person-or-do-I-have/m-p/666396"
      ],
      [
        "Square Seller Community: How do I change sales tax for each location where I sell?",
        "https://sellercommunity.com/t5/General-Discussion/How-do-I-change-sales-tax-for-each-location-where-I-sell/m-p/351581"
      ],
      [
        "TurboTax Community: Out of state craft fair sales",
        "https://ttlc.intuit.com/community/state-taxes/discussion/out-of-state-craft-fair-sales/00/2648411"
      ],
      [
        "Etsy Community: Sales tax question (Made in Massachusetts)",
        "https://community.etsy.com/t5/Made-in-Massachusetts/Sales-tax-question/td-p/81700345"
      ],
      [
        "Splitcoast Stampers forum: Craft shows/tax id #",
        "https://www.splitcoaststampers.com/forums/general-stamping-talk-17/craft-shows-tax-id-12446/"
      ],
      [
        "South Carolina DOR: Arts and crafts",
        "https://dor.sc.gov/tax-index/sales-and-use/arts-and-crafts"
      ],
      [
        "Louisiana Department of Revenue: Special events, craft shows and trade shows",
        "https://revenue.la.gov/businesses/sales-taxes/special-events-craft-shows-and-trade-shows/"
      ],
      [
        "Avalara: If you're a craft fair vendor, you probably need to collect sales tax",
        "https://www.avalara.com/us/en/blog/if-youre-a-craft-fair-vendor-you-probably-need-to-collect-sales-tax.html"
      ],
      [
        "Conventory blog: Artist alley sales tax",
        "https://www.conventory.com/blog/artist-alley-sales-tax"
      ],
      [
        "GetApp: BoothLedger",
        "https://www.getapp.co.uk/software/2299695/boothledger"
      ]
    ]
  },
  {
    "id": "cemetery-plot-records",
    "name": "PlotBook",
    "title": "Plot, deed and burial records for small volunteer-run cemeteries",
    "category": "Nonprofit",
    "model": "B2B",
    "type": "SaaS",
    "summary": "A simple online plot map and ownership ledger for small cemetery associations and township cemeteries that still keep records in bound ledgers, index cards and spreadsheets. Regulators and local reporting show real harm from bad records, such as lots sold twice and burials in the wrong grave. But the category already has free and low-cost tools (Chronicle's free tier, Everspot's free plan, Ohio's state-supplied township module), the buyers are volunteer boards with little money, and the hard work is surveying and reconciling old paper, not software.",
    "buyer": "Volunteer treasurers, secretaries or sextons of cemetery associations and township or town cemeteries with a few hundred to a few thousand burials. The board approves spending, often from small perpetual-care or plot-sale income.",
    "problem": "Ownership and burial records are split across bound ledgers, card files and spreadsheets kept by volunteers who change over time. Private resales between families go unrecorded, so a plot offered for sale may already be occupied. New York's cemetery regulator lists lots sold twice and interment in the wrong grave among its most common complaints. Boards report records left incomplete by past officers, and consultants are described as unaffordable.",
    "solution": "If pursued: a hosted plot map built from a scanned paper map, a ledger of lot owners and transfers, burial entries tied to each grave, and a public search page for families and genealogists, priced for boards with a few hundred burials.",
    "revenue": "Hypothesis (unvalidated): $10-25 per month or a one-time setup fee. Anchors seen are offers, not proof of buyers: Chronicle's free Basic plan (up to 50 records) and Lite at $20 per month per Capterra, and Everspot's free plan.",
    "gap": "Alternatives: Chronicle (free tier, then paid plans), Everspot (free plan with most features, founded 2023), Cemify, CemeteryPro, CIMS and PlotBox for larger cemeteries, Ohio's UAN Cemetery module for townships, genealogy volunteers (NYG&B, GenWeb, FamilySearch) who digitize indexes for free, and spreadsheets. No underserved segment was found; free tiers already target small cemeteries.",
    "timing": "No new trigger found. New York runs an annual \"Caring for Your Cemetery Day\", and vendors already publish small-cemetery case studies, which points to an established rather than emerging need.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed access to cemetery boards. Onboarding means digitizing old maps and ledgers by hand, which is service work, and errors in ownership records carry legal and emotional weight.",
    "risks": [
      "Free competitors: Chronicle and Everspot offer free plans aimed at small cemeteries.",
      "Very small budgets: volunteer boards describe consultants as prohibitively expensive.",
      "Onboarding is manual: scanning, mapping and reconciling paper records dominates the work.",
      "Slow, fragmented buyers: boards meet infrequently and turn over; there is no clear channel.",
      "Liability: ownership disputes and wrong-grave burials make record errors costly.",
      "Evidence quality: every page fetch failed; all entries rely on search summaries."
    ],
    "pilot": [
      "Interview 8 cemetery association or township officers (recruit through a state cemetery association or county clerks). Ask how records are kept, the last ownership dispute or near-miss, and what they have spent on records. Stop if fewer than 3 had a recent records problem and a budget above $200 a year.",
      "If interviews pass, digitize one section map and lot ledger by hand for 3 cemeteries at $150 each. Success means 2 pay and keep entries current for 3 months. Stop if boards choose Chronicle or Everspot free tiers instead."
    ],
    "assumptions": [
      "That records problems are widespread outside New York and the cited cases is assumed, not counted.",
      "Competitor plans and prices come from directory summaries and may be outdated.",
      "The share of small cemeteries still on paper is unknown.",
      "The price range is a hypothesis with no buyer evidence."
    ],
    "level": "repeated-pain",
    "verdict": "Pass",
    "verdictRationale": "Records problems are real and recurring: a state regulator names double-sold lots and wrong-grave burials among common complaints, and local reports describe spreadsheets and ledgers that drifted out of date. But free and cheap products already target exactly this segment, volunteer boards have very small budgets, and the costly part is hand-reconciling old paper, which is service work rather than scalable software. No board was seen paying for help that existing tools fail to provide. Confidence is limited because every page fetch failed. This would move to Watch if boards described trying free tools and abandoning them, or paying for record reconstruction.",
    "nextStep": "Shelve the idea. If revisiting, ask a state cemetery association how many member cemeteries still keep paper-only records and what they use when they digitize.",
    "evidence": "Researched report",
    "status": "Records problems are documented, but free cemetery software already targets small boards",
    "sourceNote": "All page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so every entry relies on search-result summaries and is unverified until re-fetched. Customer-side evidence comes from a state regulator's complaint summary, a local newspaper report, a letter to a local paper and a genealogy society profile; competitor details come from directory listings and vendor marketing. No forum threads from cemetery officers surfaced.",
    "addedAt": "2026-11-23",
    "reviewedAt": "2026-11-23",
    "evidenceLog": [
      {
        "observedAt": "2026-11-23",
        "observation": "New York's guidance says small cemeteries are usually run by volunteers whose board is responsible for keeping records, and lists lots being sold twice and interment in the wrong grave among the most common complaints the state receives.",
        "label": "New York Department of State: Everything you are dying to know about New York cemeteries",
        "url": "https://dos.ny.gov/everything-you-are-dying-know-about-new-york-cemeteries",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "Bad records cause recurring, serious problems at small cemeteries.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Complaint frequency is described qualitatively; no counts seen. One state."
      },
      {
        "observedAt": "2026-11-23",
        "observation": "At Friendship Cemetery in Columbus, ownership records are split between a spreadsheet and old bound ledgers; private family-to-family sales go unrecorded, so plots offered for sale may already contain a burial.",
        "label": "Commercial Dispatch: Buying a grave site at Friendship: there are no guarantees",
        "url": "https://cdispatch.com/news/buying-a-grave-site-at-friendship-there-are-no-guarantees/",
        "sourceType": "news",
        "publishedAt": null,
        "supports": "Spreadsheet-plus-ledger records drift and cause double sales.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Publication date not seen. This cemetery is city-run, not volunteer-run."
      },
      {
        "observedAt": "2026-11-23",
        "observation": "A letter about a Westerlo, New York town cemetery says the board found the treasurer had kept no accurate records of deposits or checks, and that a plot had been sold to another party, forcing a relocation.",
        "label": "Altamont Enterprise: The town should help fund its cemeteries",
        "url": "https://altamontenterprise.com/node/40105",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Volunteer turnover leaves records incomplete with costly consequences.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Letter to the editor; date not seen; one cemetery."
      },
      {
        "observedAt": "2026-11-23",
        "observation": "The profile of a small volunteer-run cemetery near Ithaca says cemeteries typically must work with consultants, often at a prohibitive cost the cemetery cannot afford; a genealogy society published its burial index for free.",
        "label": "NYG&B: Preservation and Volunteer Insights with the Danby Rural Cemetery Board",
        "url": "https://www.newyorkfamilyhistory.org/blog/preservation-and-volunteer-insights-danby-rural-cemetery-board",
        "sourceType": "news",
        "publishedAt": "2024",
        "supports": "Buyers have very little budget, and volunteers digitize indexes free (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Year inferred from the summary saying the index was published in early 2024."
      },
      {
        "observedAt": "2026-11-23",
        "observation": "Chronicle starts with a free Basic plan for small or community cemeteries (up to 50 records) covering records, plot management, interments and certificates; the summary listed Lite at $20 per month and Pro at $165 per month, and a reviewer said it has kept its low pricing.",
        "label": "Capterra: Chronicle pricing",
        "url": "https://www.capterra.com/p/187388/Chronicle/pricing/",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "An established vendor already serves small cemeteries cheaply (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Prices are offers from a directory and conflicted with other listings (Software Advice says custom pricing); a $60 per month figure in the same summary was inconsistent."
      },
      {
        "observedAt": "2026-11-23",
        "observation": "Everspot, founded in 2023, describes a free plan that includes most features and unlimited records across many modules, and directories describe it as a fit for independent cemeteries.",
        "label": "Capterra: Everspot",
        "url": "https://www.capterra.com/p/10028395/Everspot/",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "A free product targets the same buyers (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Vendor marketing; free-plan limits not seen; few or no user ratings."
      },
      {
        "observedAt": "2026-11-23",
        "observation": "Cemify is described as used by hundreds of small to mid-sized cemeteries, with burial records, plot management and maps; reviewers are mostly small businesses and religious institutions.",
        "label": "Capterra: Cemify pricing",
        "url": "https://www.capterra.com/p/175752/Cemify/pricing",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Small cemeteries already buy dedicated software (counterevidence; adjacent spend).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Customer count is a vendor claim. Search summaries gave one-time tiers ($500 under 500 burials) but attributed them inconsistently to Cemify or CemeteryPro, so prices are not relied on."
      },
      {
        "observedAt": "2026-11-23",
        "observation": "Ohio's Uniform Accounting Network offers a cemetery module for township cemeteries that stores GPS coordinates to generate plot maps and exports to Excel; it requires Windows and SQL Server Express.",
        "label": "Ohio Auditor of State: UAN Cemetery training",
        "url": "https://OhioAuditor.gov/trainings/docs/2019/UAN_Cemetery.pdf",
        "sourceType": "government",
        "publishedAt": "2019",
        "supports": "Ohio townships get a state-supplied records tool (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Details were summarized from several years of training documents (2019, 2024, 2025); the current version may differ."
      },
      {
        "observedAt": "2026-11-23",
        "observation": "Helena Township runs a phased cemetery mapping and records project, says its online map is not the authoritative record, and asks residents with historical records, photographs or deeds to contact the clerk.",
        "label": "Helena Township, Michigan: Cemetery",
        "url": "https://helenatownshipmichigan.gov/?p=1442",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "Townships are reconstructing incomplete records.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. One township; vendor or method used not seen."
      },
      {
        "observedAt": "2026-11-23",
        "observation": "A Chronicle case study describes a small volunteer-run cemetery with aging, inaccurate records and says reliance on volunteers creates its own record-keeping problems.",
        "label": "PR Wire: Preserving Maple Hill Cemetery's heritage with simple cemetery software (Chronicle)",
        "url": "https://prwire.com.au/pr/92648/preserving-maple-hill-cemetery-s-heritage-with-simple-cemetery-software",
        "sourceType": "vendor",
        "publishedAt": "2020-10-20",
        "supports": "The pain is known and already marketed to by a vendor.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Vendor press release."
      }
    ],
    "sources": [
      [
        "New York Department of State: Everything you are dying to know about New York cemeteries",
        "https://dos.ny.gov/everything-you-are-dying-know-about-new-york-cemeteries"
      ],
      [
        "Commercial Dispatch: Buying a grave site at Friendship: there are no guarantees",
        "https://cdispatch.com/news/buying-a-grave-site-at-friendship-there-are-no-guarantees/"
      ],
      [
        "Altamont Enterprise: The town should help fund its cemeteries",
        "https://altamontenterprise.com/node/40105"
      ],
      [
        "NYG&B: Preservation and Volunteer Insights with the Danby Rural Cemetery Board",
        "https://www.newyorkfamilyhistory.org/blog/preservation-and-volunteer-insights-danby-rural-cemetery-board"
      ],
      [
        "Capterra: Chronicle pricing",
        "https://www.capterra.com/p/187388/Chronicle/pricing/"
      ],
      [
        "Capterra: Everspot",
        "https://www.capterra.com/p/10028395/Everspot/"
      ],
      [
        "Capterra: Cemify pricing",
        "https://www.capterra.com/p/175752/Cemify/pricing"
      ],
      [
        "Ohio Auditor of State: UAN Cemetery training",
        "https://OhioAuditor.gov/trainings/docs/2019/UAN_Cemetery.pdf"
      ],
      [
        "Helena Township, Michigan: Cemetery",
        "https://helenatownshipmichigan.gov/?p=1442"
      ],
      [
        "PR Wire: Preserving Maple Hill Cemetery's heritage with simple cemetery software (Chronicle)",
        "https://prwire.com.au/pr/92648/preserving-maple-hill-cemetery-s-heritage-with-simple-cemetery-software"
      ]
    ]
  },
  {
    "id": "boarding-barn-billing",
    "name": "StallSlip",
    "title": "Monthly board and add-on billing for small horse boarding barns",
    "category": "Agriculture",
    "model": "B2B",
    "type": "SaaS",
    "summary": "A billing log for small boarding barns that turns daily extras (blanketing, supplements, farrier holds, extra hay) into each boarder's monthly invoice so add-ons are not forgotten. Barn owners do debate all-inclusive versus a la carte board, and advice columns warn owners to bill extras properly. But no barn owner was seen describing lost revenue from missed charges, the forum thread on barn owners' biggest struggles names people, costs, help and burnout rather than billing, and at least six barn software products with billing already exist, some from $10 per month.",
    "buyer": "Owners or managers of boarding barns with roughly 5-40 horses who invoice boarders monthly. The owner is the payer.",
    "problem": "Board often covers a base set of services, with blanketing, supplement administration, extra turnout and holding for the farrier or vet charged separately. Tracking these by memory, whiteboard or spreadsheet risks unbilled work and disputes about what board includes. Advice pieces urge owners to define what board includes and pass on hay and bedding price changes.",
    "solution": "If pursued: staff tap a horse and a service on a phone at the barn; the log rolls into monthly invoices with base board, add-ons and pass-through costs, sent by email with card payment.",
    "revenue": "Hypothesis (unvalidated): $15-30 per month per barn. Anchors seen are offers, not proof of buyers: BarnManager Starter at $10 per month and Essentials at $40 per month per Capterra.",
    "gap": "Alternatives: BarnManager (splits charges across horses and clients, ties feed changes to billing), BarnOps (boarding invoices and Stripe payments, unlimited horses), OnlineBarnManagement (boarder portal and PayPal, 5-100 horses), HayNet, Stable Secretary and EZHorse (named in search summaries), QuickBooks recurring invoices, spreadsheet templates sold on Etsy, and flat all-inclusive board that avoids itemizing. No uncovered segment was found.",
    "timing": "No new trigger found. Feed and bedding price changes push some barns toward pass-through billing, but that is a long-standing debate.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed access to barn owners. Barn owners are reachable through forums and tack shops but are a fragmented, low-margin, often hobby-adjacent market.",
    "risks": [
      "Crowded market: at least six barn software products already include billing.",
      "Cheap incumbents: BarnManager lists a $10 per month starter tier.",
      "Pain unconfirmed: no owner was seen describing lost revenue from forgotten charges.",
      "Flat-rate board sidesteps the problem for many barns.",
      "Low margins: owners describe covering costs as a main struggle, which limits software budgets.",
      "Evidence quality: every page fetch failed; all entries rely on search summaries."
    ],
    "pilot": [
      "Interview 8 boarding barn owners with 10 or more boarders (recruit through regional horse forums or feed stores). Ask how they bill extras, whether they found unbilled work in the last 3 months and what it was worth, and what software they tried. Stop if fewer than 3 can name a recent missed charge over $100.",
      "If interviews pass, run billing for 3 barns for one month from a shared phone log at $25. Success means 2 pay and keep logging for a second month. Stop if owners prefer their existing software or flat board."
    ],
    "assumptions": [
      "That forgotten add-on charges are common and material is assumed; it rests on vendor marketing and advice columns.",
      "Competitor features and prices come from directory summaries and may be outdated.",
      "The number of small barns using paper or spreadsheets is unknown.",
      "The price range is a hypothesis with no buyer evidence."
    ],
    "level": "attention",
    "verdict": "Pass",
    "verdictRationale": "Billing extras is a recognized topic: forum threads debate a la carte board and advice columns warn owners to bill extra services and pass on price changes. But the evidence of pain is weak (no owner described lost revenue), the forum thread on barn owners' biggest struggles points to people, costs and labor instead, and many barn software products with billing already exist at low prices. A new entrant would compete on features in a crowded, low-margin niche. Confidence is limited because every page fetch failed. This would move to Watch if several owners described specific unbilled work or abandoning existing barn software over billing.",
    "nextStep": "Shelve the idea. If revisiting, search horse forums for complaints from paying users of BarnManager, BarnOps or OnlineBarnManagement about billing.",
    "evidence": "Researched report",
    "status": "Billing extras is discussed, but missed-charge pain is unconfirmed and barn software is plentiful",
    "sourceNote": "All page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so every entry relies on search-result summaries and is unverified until re-fetched. Owner voices come from Chronicle of the Horse forum threads seen only as titles and summarized replies; competitor details come from directory listings. Claims that vendors market against missed charges, and descriptions of HayNet and EZHorse, appeared in search summaries without a clear source page and are not logged as evidence.",
    "addedAt": "2026-11-23",
    "reviewedAt": "2026-11-23",
    "evidenceLog": [
      {
        "observedAt": "2026-11-23",
        "observation": "In a thread asking about barn management struggles, a boarding-barn operator said the biggest struggle is people; another reply named covering costs, finding dependable help and avoiding burnout.",
        "label": "Chronicle of the Horse forum: Barn management biggest struggles and challenges",
        "url": "https://forum.chronofhorse.com/t/barn-management-biggest-struggles-and-challenges/365361",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Billing extras is not what owners name first (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Only summarized replies seen; date not seen; may be an old thread."
      },
      {
        "observedAt": "2026-11-23",
        "observation": "A long thread (at least 13 pages) debates whether boarders would accept paying per service instead of flat board.",
        "label": "Chronicle of the Horse forum: Thought experiment - boarders....would you pay by the service?",
        "url": "https://forum.chronofhorse.com/t/thought-experiment-boarders-would-you-pay-by-the-service/799252?page=13",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Itemized board pricing attracts discussion among horse owners.",
        "level": "attention",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Only the title and page number were seen; content and conclusions unknown."
      },
      {
        "observedAt": "2026-11-23",
        "observation": "Barn owners who board were asked to share how their expenses break down.",
        "label": "Chronicle of the Horse forum: Owners who offer boarding: what is your expense breakdown?",
        "url": "https://forum.chronofhorse.com/t/owners-who-offer-boarding-what-is-your-expense-breakdown/771984",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Owners compare costs and pricing with peers.",
        "level": "attention",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Only the title was seen; replies unknown."
      },
      {
        "observedAt": "2026-11-23",
        "observation": "The article asks whether owners charge all-inclusive or a la carte, and says a flat fee covering stall, feed, turnout and blanketing on a set schedule makes clear what owners get.",
        "label": "Stable Management: All-inclusive or a la carte board?",
        "url": "https://stablemanagement.com/?p=7710",
        "sourceType": "news",
        "publishedAt": null,
        "supports": "Flat board is a common way to avoid itemizing (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Article title inferred from the search result heading; date not seen."
      },
      {
        "observedAt": "2026-11-23",
        "observation": "The article advises barn owners to consider what board includes so they properly bill for extra services, and to account for price changes in hay, shavings and grain.",
        "label": "The Horse: Accounting Software for Owners",
        "url": "https://thehorse.com/15670/accounting-software-for-owners/",
        "sourceType": "news",
        "publishedAt": null,
        "supports": "Billing extras correctly is a recognized concern.",
        "level": "attention",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Advice column, not an owner report; may be old."
      },
      {
        "observedAt": "2026-11-23",
        "observation": "BarnManager pricing was summarized as Starter $10 per month or $100 per year and Essentials $40 per month or $400 per year; other directories list Pro at $70. Marketing says users can view charges per horse or client and split items across clients, horses or invoices.",
        "label": "Capterra: BarnManager",
        "url": "https://www.capterra.co.uk/software/164823/barnmanager",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "A cheap incumbent already handles add-on billing (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Prices are offers and conflict across directories (per user versus per feature)."
      },
      {
        "observedAt": "2026-11-23",
        "observation": "BarnOps includes boarding invoices, lesson billing and Stripe payments in its billing tier, with unlimited users and horses under one barn subscription.",
        "label": "Capterra: BarnOps",
        "url": "https://www.capterra.com/p/10045666/BarnOps/",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Another competitor covers boarding invoices (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Vendor description; pricing not seen."
      },
      {
        "observedAt": "2026-11-23",
        "observation": "OnlineBarnManagement targets barns with 5-100 horses, with farrier and vet scheduling, feeding and medication tracking, a boarder portal and PayPal payments on a subscription.",
        "label": "Capterra: OnlineBarnManagement",
        "url": "https://www.capterra.com/p/10048232/OnlineBarnManagement/",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "The target segment is already served (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Vendor description; pricing not seen."
      },
      {
        "observedAt": "2026-11-23",
        "observation": "An Excel and Google Sheets template tracks farrier and vet schedules, vaccines and per-horse monthly costs including an optional board fee, with sample data for a 7-horse barn.",
        "label": "Etsy: horse barn tracker spreadsheet",
        "url": "https://www.etsy.com/listing/4607357588",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Spreadsheet templates are a cheap substitute (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Single seller listing; sales count and reviews not seen."
      }
    ],
    "sources": [
      [
        "Chronicle of the Horse forum: Barn management biggest struggles and challenges",
        "https://forum.chronofhorse.com/t/barn-management-biggest-struggles-and-challenges/365361"
      ],
      [
        "Chronicle of the Horse forum: Thought experiment - boarders....would you pay by the service?",
        "https://forum.chronofhorse.com/t/thought-experiment-boarders-would-you-pay-by-the-service/799252?page=13"
      ],
      [
        "Chronicle of the Horse forum: Owners who offer boarding: what is your expense breakdown?",
        "https://forum.chronofhorse.com/t/owners-who-offer-boarding-what-is-your-expense-breakdown/771984"
      ],
      [
        "Stable Management: All-inclusive or a la carte board?",
        "https://stablemanagement.com/?p=7710"
      ],
      [
        "The Horse: Accounting Software for Owners",
        "https://thehorse.com/15670/accounting-software-for-owners/"
      ],
      [
        "Capterra: BarnManager",
        "https://www.capterra.co.uk/software/164823/barnmanager"
      ],
      [
        "Capterra: BarnOps",
        "https://www.capterra.com/p/10045666/BarnOps/"
      ],
      [
        "Capterra: OnlineBarnManagement",
        "https://www.capterra.com/p/10048232/OnlineBarnManagement/"
      ],
      [
        "Etsy: horse barn tracker spreadsheet",
        "https://www.etsy.com/listing/4607357588"
      ]
    ]
  },
  {
    "id": "referee-earnings-ledger",
    "name": "GameLedger",
    "title": "One earnings, payment and mileage log for sports officials who work for several assignors",
    "category": "Sports",
    "model": "B2C",
    "type": "Mobile app",
    "summary": "An app for part-time referees and umpires who take games from several assigning platforms, pulling every game into one log of fees owed, fees paid and miles driven for tax time. Officials do keep their own spreadsheets and forum threads describe unpaid games, but a new app (RefReady) already claims imports from ArbiterSports, Assignr and GameOfficials with mileage and tax summaries, a $3.99 app covers manual tracking, and payment platforms increasingly handle pay and 1099s. Buyers are hobby-income individuals with small budgets.",
    "buyer": "Part-time high school and youth sports officials (basketball, soccer, baseball, softball) who work games for two or more assignors or associations. The official is the payer.",
    "problem": "Officials are independent contractors who may receive several 1099s or none, and must reconcile fees across assignors, chase unpaid game checks and keep a contemporaneous mileage log. Forum posters describe building their own spreadsheets with date, school, fee, assignor and mileage, and threads describe games left unpaid for months.",
    "solution": "If pursued: import schedules from assigning platforms (iCal or account link), mark each game paid or unpaid, auto-calculate mileage from venue addresses, and export a year-end income and mileage summary per payer.",
    "revenue": "Hypothesis (unvalidated): $3-6 per month or $25-40 per year per official. Anchors seen are offers, not proof of buyers: Officials Assistant listed at $3.99, RefReady Pro at $9.99 per month.",
    "gap": "Alternatives: RefReady (claims imports from ArbiterSports, Assignr and GameOfficials, mileage tracking and tax summaries; free with paid tiers), Officials Assistant ($3.99, iCal import, paid/unpaid flags, expenses), Refr Sports and ArbiterPay (earnings and payouts inside the payment platform), general mileage apps (Everlance, Hurdlr, QuickBooks Self-Employed), and personal spreadsheets. RefReady appears to cover the proposed workflow; no uncovered segment was found.",
    "timing": "Payment platforms (Refr, Arbiter) are moving officials to digital payouts and centralized 1099s, which shrinks the reconciliation problem rather than growing it.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed officiating background or access to officials associations. Assigning-platform imports may depend on unofficial calendar feeds that can break.",
    "risks": [
      "Direct competitor: RefReady already claims multi-platform imports, mileage and tax summaries.",
      "Small budgets: officiating is side income; the cheapest app found sells for $3.99 once.",
      "Shrinking pain: payment platforms increasingly pay officials digitally and issue 1099s.",
      "Integration fragility: platforms may not offer stable APIs for third-party imports.",
      "Evidence quality: forum material is mostly old and every page fetch failed."
    ],
    "pilot": [
      "Interview 10 officials who worked for 3 or more assignors last season (recruit through local officials associations). Ask how they tracked games and pay last season, whether any game went unpaid and for how long, and whether they tried RefReady or Officials Assistant. Stop if fewer than 4 report an unpaid or lost game fee in the last year.",
      "If interviews pass, offer a $20 per season concierge tracker (shared spreadsheet plus monthly unpaid-game report) to 10 officials. Success means 5 pay. Stop if fewer than 3 pay or most say RefReady already does this."
    ],
    "assumptions": [
      "That multi-assignor officials lose track of unpaid fees often enough to pay is assumed from old forum anecdotes.",
      "RefReady's import and mileage features are vendor claims and untested.",
      "The number of officials working for several assignors is unknown.",
      "The price range is a hypothesis with no buyer evidence."
    ],
    "level": "repeated-pain",
    "verdict": "Pass",
    "verdictRationale": "Several officials independently describe hand-built spreadsheets for games, fees and mileage, and forum threads describe unpaid games, so the problem is real. But a recent app (RefReady) already markets the exact multi-platform import, mileage and tax-summary workflow, a cheap manual app exists, payment platforms are absorbing payouts and 1099s, and buyers spend little on hobby income. Confidence is limited because every page fetch failed and the forum material is mostly years old. This would move to Watch if officials reported RefReady imports failing or recent, repeated unpaid-fee problems across assignors.",
    "nextStep": "Shelve the idea. If revisiting, check RefReady reviews after a full season and search officials associations for recent complaints about unpaid game fees.",
    "evidence": "Researched report",
    "status": "Officials keep their own spreadsheets, but an app already claims the full multi-assignor workflow",
    "sourceNote": "All page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist, including forum.officiating.com and apps.apple.com), so every entry relies on search-result summaries and is unverified until re-fetched. Official voices come from The Official Forum threads, mostly from roughly 2003-2013. App features and prices come from App Store listings as summarized by search. Vendor blogs (Refr Sports) and a beancount.io guide were seen but are logged only where they describe the landscape.",
    "addedAt": "2026-11-30",
    "reviewedAt": "2026-11-30",
    "evidenceLog": [
      {
        "observedAt": "2026-11-30",
        "observation": "Officials described tracking date, school, fee and mileage in spreadsheets, one using a lookup table so miles fill in when the school is entered, another logging every game, meeting and trip, and a third tracking expenses, location, association, assignor and mileage.",
        "label": "The Official Forum: basketball software thread",
        "url": "https://forum.officiating.com/basketball/923-software.html",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Independent officials build their own game, fee and mileage logs.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Thread date not seen; likely old. Several distinct posters, but the same thread counts as one community signal."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "Officials described an AAU assigner who kept officials’ money; replies discussed an intent-to-sue letter and small claims court, and noted legal fees could exceed the amount owed.",
        "label": "The Official Forum: AAU non-payment issues",
        "url": "https://forum.officiating.com/basketball/96133-aau-non-payment-issues-print.html",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Unpaid game fees happen and are costly to recover.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Thread date not seen; search summary described related forum material as roughly 2003-2013. A single incident discussed by several people."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "A thread about a payment provider described colleges prepaying a company that was supposed to pay officials after games, with an official reporting games from January still unpaid and one school deciding to pay officials directly.",
        "label": "The Official Forum: AssignByWeb problems",
        "url": "https://forum.officiating.com/basketball/52339-assignbyweb-problems-print.html",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Payment intermediaries have left officials unpaid.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Thread date not seen; probably old. Attribution of each quote to this thread versus the AAU thread is from a combined search summary."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "A forum member said they document all officiating income by game, including mileage compensation, and record all miles driven as expenses; other posters disagreed about how mileage paid in game checks should be treated.",
        "label": "The Official Forum: tax question",
        "url": "https://forum.officiating.com/basketball/93642-tax-question.html",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Officials track income and mileage themselves for taxes and find the rules confusing.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Thread date not seen. Tax positions are posters’ opinions, not guidance."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "The listing says RefReady imports games from ArbiterSports, Assignr and GameOfficials, logs game fees from the schedule, tracks mileage to and from matches and gives summaries for tax season. It is free with RefReady Pro at $9.99 per month and a coordinator plan at $14.99 per month; it had too few ratings to show an overview.",
        "label": "App Store: RefReady",
        "url": "https://apps.apple.com/us/app/refready/id6765746933",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "A direct competitor already markets the proposed workflow (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Vendor claims; imports untested; no reviews; aimed at youth soccer referees per one summary."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "Officials Assistant is listed at $3.99 and lets officials and umpires track their schedule, get reminders, flag games as paid when the check arrives and track expenses by sport; it can import schedules via iCal. It showed one rating averaging 2.0.",
        "label": "App Store: Officials Assistant",
        "url": "https://apps.apple.com/us/app/id1447764972",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "A cheap manual tracker already exists (counterevidence); low ratings count suggests little traction.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Price is an offer, not proof of buyers."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "Refr Sports describes earnings tracking with detailed reports and weekly direct deposits for officials.",
        "label": "App Store: Refr Sports",
        "url": "https://apps.apple.com/us/app/refr-sports/id1629866058",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Payment platforms already give officials earnings records (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Covers only games paid through Refr."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "The blog says most non-professional officials in the US and Canada are independent contractors responsible for tracking their own income, may receive multiple 1099s or none, and should track mileage, uniforms and equipment.",
        "label": "Refr Sports blog: best way to manage taxes as a referee",
        "url": "https://www.refrsports.com/blog/best-way-to-manage-taxes-as-a-referee",
        "sourceType": "vendor",
        "publishedAt": "2025-06-23",
        "supports": "Self-tracking is a recognized need among officials.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Vendor content marketing; also states Refr handles W-9 collection and 1099s from the 2025 tax year, a vendor claim."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "The article describes online officials payment systems that record game fees electronically, with ease of keeping track of game fee payments listed as a benefit.",
        "label": "NFHS: options in online officials payment systems",
        "url": "https://nfhs.org/stories/options-in-online-officials-payment-systems",
        "sourceType": "news",
        "publishedAt": null,
        "supports": "Electronic payment systems reduce the tracking problem (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Date not seen; adoption by schools and associations varies."
      }
    ],
    "sources": [
      [
        "The Official Forum: basketball software thread",
        "https://forum.officiating.com/basketball/923-software.html"
      ],
      [
        "The Official Forum: AAU non-payment issues",
        "https://forum.officiating.com/basketball/96133-aau-non-payment-issues-print.html"
      ],
      [
        "The Official Forum: AssignByWeb problems",
        "https://forum.officiating.com/basketball/52339-assignbyweb-problems-print.html"
      ],
      [
        "The Official Forum: tax question",
        "https://forum.officiating.com/basketball/93642-tax-question.html"
      ],
      [
        "App Store: RefReady",
        "https://apps.apple.com/us/app/refready/id6765746933"
      ],
      [
        "App Store: Officials Assistant",
        "https://apps.apple.com/us/app/id1447764972"
      ],
      [
        "App Store: Refr Sports",
        "https://apps.apple.com/us/app/refr-sports/id1629866058"
      ],
      [
        "Refr Sports blog: best way to manage taxes as a referee",
        "https://www.refrsports.com/blog/best-way-to-manage-taxes-as-a-referee"
      ],
      [
        "NFHS: options in online officials payment systems",
        "https://nfhs.org/stories/options-in-online-officials-payment-systems"
      ]
    ]
  },
  {
    "id": "family-conservator-accounting",
    "name": "WardBooks",
    "title": "Annual court accounting prep for family members serving as conservators",
    "category": "Legal",
    "model": "B2C",
    "type": "SaaS",
    "summary": "A guided ledger for adult children and other family members appointed as conservators or guardians of the estate, turning bank activity into the annual accounting the probate court requires. Courts do flag late, unbalanced and undocumented accountings, and public fiduciaries charge for the work. But several states already provide free online filing or tracking tools, forms differ by state and county, family conservators file once a year for a few years, and the only customer voice found was a vague complaint about paperwork stress.",
    "buyer": "Family members (often an adult child) appointed by a probate court as conservator or guardian of the estate for one relative. The conservator is the user; fees may be paid from the protected person’s estate with court approval.",
    "problem": "Conservators must file an annual accounting, typically within 60 days of each appointment anniversary, listing money received and paid from each account, to whom and why, with bank statements and receipts. Courts and auditors report recurring defects: late filings, wrong periods, missing statements or schedules, and accounts that do not balance.",
    "solution": "If pursued: connect or upload the protected person’s bank statements, categorize transactions into the court’s schedules, flag missing receipts, reconcile opening and closing balances and produce a state-specific accounting form or attachment.",
    "revenue": "Hypothesis (unvalidated): $99-199 per annual accounting. Anchors seen are offers or fee schedules, not proof of buyers: Yuma County public fiduciary charges $350 for an annual or final accounting; Maricopa County lists $85 per hour for fiduciary work.",
    "gap": "Alternatives: free court tools (Texas Guardianship Online Reporting System, Pennsylvania Guardianship Tracking System, MyMNGuardian, Illinois 22nd Circuit Guardianship Accounting Program, Alaska’s income and expense tracking software), state paper forms and checklists, Thomson Reuters’ California accounting calculator for attorneys, professional fiduciary software (Tekoa, Trust Accountant), Quicken or Excel exports that several courts accept, bookkeepers and fiduciary tax firms, and the family’s attorney. A national consumer tool spanning states was not found, but state-by-state form differences are what make one expensive to build.",
    "timing": "Court oversight is tightening in some states (audit programs, online filing portals), which helps compliance demand but also means courts build their own free tools.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed probate or fiduciary accounting background. Each state needs its own output format, and errors carry legal consequences for users.",
    "risks": [
      "Free government substitutes: at least five state or county courts offer their own filing or tracking tools.",
      "Fragmentation: forms, schedules and deadlines differ by state and sometimes county.",
      "Episodic, short-lived customers: one filing per year, ending when the protected person dies.",
      "Liability and trust: a wrong accounting can bring court sanctions; users may prefer their attorney.",
      "Weak customer evidence: no family conservator was seen describing time or money spent on accountings.",
      "Evidence quality: every page fetch failed; all entries rely on search summaries."
    ],
    "pilot": [
      "Pick one state without a free court tool (to be confirmed) and interview 8 family conservators recruited through elder-law attorneys or caregiver groups. Ask how they prepared their last accounting, how long it took, what they paid an attorney or bookkeeper, and whether the court sent it back. Stop if fewer than 3 spent over 10 hours or paid over $300.",
      "If interviews pass, prepare 3 accountings by hand from statements for $149 each. Success means 2 pay and the court accepts the filings without correction. Stop if attorneys insist on preparing them or the court rejects the format."
    ],
    "assumptions": [
      "That family conservators struggle enough to pay is inferred from court guidance and audit checklists, not from customer reports.",
      "Which states lack free court tools has not been mapped.",
      "Whether an estate can reimburse a software fee without court approval is unknown and likely varies by state.",
      "The price range is a hypothesis with no buyer evidence."
    ],
    "level": "repeated-pain",
    "verdict": "Pass",
    "verdictRationale": "Courts and oversight bodies repeatedly describe the same accounting defects (late filings, missing statements, accounts that do not balance), and public fiduciaries charge hundreds of dollars per accounting, so the task is real and sometimes paid for. But several states give conservators free online tools, forms vary by jurisdiction, each customer files once a year for a limited time, and no family conservator was found describing the cost. A solo builder would face high per-state build cost and legal-risk support for small, short-lived revenue. Confidence is limited because every page fetch failed. This would move to Watch if several family conservators in one large state without a court tool reported paying $300 or more for preparation or having accountings returned.",
    "nextStep": "Shelve the idea. If revisiting, map which large states lack a free court filing tool and ask elder-law attorneys what they charge family conservators for annual accountings.",
    "evidence": "Researched report",
    "status": "Courts flag accounting errors, but free court tools exist and family demand is unconfirmed",
    "sourceNote": "All page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist, including agingcare.com), so every entry relies on search-result summaries and is unverified until re-fetched. Most sources are court and government pages; no Reddit or forum thread from a family conservator about accountings was found, and an AgingCare post calling paperwork stressful was not logged because it did not clearly concern accountings. A DimovTax page marketing conservatorship bookkeeping was seen but showed no pricing.",
    "addedAt": "2026-11-30",
    "reviewedAt": "2026-11-30",
    "evidenceLog": [
      {
        "observedAt": "2026-11-30",
        "observation": "The review protocol lists red flags including late accountings or reports, incorrect reporting periods, reports lacking standard forms, schedules or supporting documentation, and financial documents that do not balance or are mathematically inaccurate.",
        "label": "National Center for State Courts: Accounting Red Flags",
        "url": "https://ncfsc-web.squiz.cloud/__data/assets/pdf_file/0026/87191/Accounting-Red-Flags.pdf",
        "sourceType": "research",
        "publishedAt": null,
        "supports": "Accounting defects recur often enough for courts to codify them.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Red flags cover misconduct as well as honest errors and do not separate family from professional fiduciaries. Attribution to NCSC is from the search summary; date not seen."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "The clerk’s audit guidance lists recurring defects in guardianship accountings, such as missing bank statements for the final day of the period and missing invoices, and says forgetting schedule E is the most common mistake in final accountings.",
        "label": "Lake County (FL) Clerk: guardianship audits",
        "url": "https://www.lakecountyclerkfl.gov/departments/inspector-general/guardianship-audits/",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "Auditors see the same preparation mistakes repeatedly.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. One county; frequency counts not seen."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "A court handout for guardians of the estate stresses record keeping, saying sloppy records equals sloppy guardian.",
        "label": "Washington Courts: Reporting to the Court when you are Guardian of the Estate",
        "url": "https://www.courts.wa.gov/content/publicUpload/Guardian%20WINGS%20II/Reporting%20to%20the%20Court%20when%20you%20are%20Guardian%20of%20the%20Estate%20Handourt.pdf",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "Courts see record keeping as a weak point for lay guardians.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Guidance, not a measure of how often guardians struggle."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "Utah requires a conservator’s annual accounting within 60 days after each anniversary of appointment, alongside a separate annual guardian status report.",
        "label": "Utah Courts: Reports required from the guardian and conservator",
        "url": "https://www.utcourts.gov/howto/family/gc/reports.html",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "The obligation is recurring and deadline-bound.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. One state; deadlines vary elsewhere."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "Nebraska lets conservators attach a report from accounting software such as Excel or Quicken if it lists amounts received and paid from each account, to whom and for what purpose; some reporting can be waived for good cause, and a court-approved budget option exists.",
        "label": "Nebraska Supreme Court: Guardianship and conservatorship reporting requirements",
        "url": "https://supremecourt.nebraska.gov/book/export/html/2094",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "Generic tools already satisfy some courts (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. One state."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "Texas offers an online system that walks guardians through annual reports, annual accounts and inventories with a question-based guide; the annual account is due within 60 days of the anniversary of qualification.",
        "label": "Texas Guardianship Online Reporting System: Help",
        "url": "https://guardianship.txcourts.gov/Home/Help",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "A large state provides a free guided tool (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Whether use is free or mandatory was not confirmed."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "MyMNGuardian is an electronic tool for guardians or their attorneys to prepare, review and file annual reports.",
        "label": "Minnesota Judicial Branch: MyMNGuardian",
        "url": "https://mncourts.gov/mmg",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "Another state offers a free filing tool (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Scope (reports versus full accountings) not confirmed."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "The circuit’s Guardianship Accounting Program gives guardians a structured filing process with automated checks on reports.",
        "label": "22nd Judicial Circuit of Illinois: Guardianship Accounting Program",
        "url": "https://www.22ndcircuitil.gov/guardianship-accounting-program/",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "Even individual circuits build their own accounting tools (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. One county circuit."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "Alaska offers income and expense tracking software for personal use; the court does not see the data, and using it does not replace documentation such as bank statements and receipts.",
        "label": "Alaska Court System: Self-Help guardianship and conservatorship",
        "url": "https://courts.alaska.gov/shc/guardian-conservator/",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "Free tracking software is available to conservators (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Personal tracking only, not a filing system."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "Yuma County’s public fiduciary lists $350 for an annual or final accounting and a $500 annual administrative fee, taken only after court approval.",
        "label": "Yuma County: Public Fiduciary fee schedule",
        "url": "https://www.yumacountyaz.gov/government/public-fiduciary/fee-schedule",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "Preparing an accounting carries a recognized price when a fiduciary does it.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. A public fiduciary fee schedule, not evidence that family conservators pay anyone."
      }
    ],
    "sources": [
      [
        "National Center for State Courts: Accounting Red Flags",
        "https://ncfsc-web.squiz.cloud/__data/assets/pdf_file/0026/87191/Accounting-Red-Flags.pdf"
      ],
      [
        "Lake County (FL) Clerk: guardianship audits",
        "https://www.lakecountyclerkfl.gov/departments/inspector-general/guardianship-audits/"
      ],
      [
        "Washington Courts: Reporting to the Court when you are Guardian of the Estate",
        "https://www.courts.wa.gov/content/publicUpload/Guardian%20WINGS%20II/Reporting%20to%20the%20Court%20when%20you%20are%20Guardian%20of%20the%20Estate%20Handourt.pdf"
      ],
      [
        "Utah Courts: Reports required from the guardian and conservator",
        "https://www.utcourts.gov/howto/family/gc/reports.html"
      ],
      [
        "Nebraska Supreme Court: Guardianship and conservatorship reporting requirements",
        "https://supremecourt.nebraska.gov/book/export/html/2094"
      ],
      [
        "Texas Guardianship Online Reporting System: Help",
        "https://guardianship.txcourts.gov/Home/Help"
      ],
      [
        "Minnesota Judicial Branch: MyMNGuardian",
        "https://mncourts.gov/mmg"
      ],
      [
        "22nd Judicial Circuit of Illinois: Guardianship Accounting Program",
        "https://www.22ndcircuitil.gov/guardianship-accounting-program/"
      ],
      [
        "Alaska Court System: Self-Help guardianship and conservatorship",
        "https://courts.alaska.gov/shc/guardian-conservator/"
      ],
      [
        "Yuma County: Public Fiduciary fee schedule",
        "https://www.yumacountyaz.gov/government/public-fiduciary/fee-schedule"
      ]
    ]
  },
  {
    "id": "shared-kitchen-booking",
    "name": "PrepSlot",
    "title": "Booking and hourly billing for small shared commercial kitchens",
    "category": "Food & Beverage",
    "model": "B2B",
    "type": "SaaS",
    "summary": "Scheduling, hour tracking and invoicing for small shared-use and incubator commercial kitchens that rent time to caterers, food trucks and packaged-food startups. Manual booking and billing is a real cost: a student case study estimated automation would save one food hub director about 24 hours a month. But a dedicated incumbent (The Food Corridor, reported from $129 per month and powering 80+ kitchens) plus coworking platforms that target kitchens already serve a market of only several hundred facilities.",
    "buyer": "Owners or managers of independent shared-use, commissary or incubator kitchens renting hourly or monthly blocks to food businesses. The operator is the payer; many are nonprofits or economic-development programs.",
    "problem": "Operators take booking requests, check calendars by hand, track hours used against prepaid plans, bill overtime and chase payment, often personally. Most offer monthly prepaid hours with no rollover or pay-as-you-go, which makes usage tracking and billing rules fiddly.",
    "solution": "If pursued: a tenant booking calendar for stations and equipment, check-in hour tracking, prepaid-hour balances, automatic monthly invoices and card autopay, and compliance-document reminders.",
    "revenue": "Hypothesis (unvalidated): $49-99 per month per kitchen. Anchors seen are offers, not proof of buyers: The Food Corridor reported from $129 per month on one review site; a commissary spreadsheet system sells for $82 on Payhip.",
    "gap": "Alternatives: The Food Corridor (shared-kitchen-specific booking, billing and compliance), Spacebring and Optix (coworking platforms with shared-kitchen pages), Nexudus (evaluated by a food hub), Google Calendar plus QuickBooks, and paid spreadsheet systems. A cheaper tier for very small kitchens is the only possible opening, and no evidence was found that those kitchens are dissatisfied with current options.",
    "timing": "Shared kitchens grew quickly in the last decade (a 2023 operator survey reported 38% of incubator kitchens launched since 2020), but no new trigger for switching software was found.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed access to kitchen operators. Operators gather through The Food Corridor’s own network, which is controlled by the incumbent.",
    "risks": [
      "Dedicated incumbent: The Food Corridor serves 80+ facilities and runs the industry’s survey and toolkit.",
      "Small market: the number of shared kitchens is in the hundreds, not thousands.",
      "Budget-constrained buyers: many kitchens are nonprofits or grant-funded.",
      "Substitutes: coworking booking platforms and calendar-plus-accounting setups.",
      "Evidence quality: every page fetch failed; the time-savings figure comes from one student project."
    ],
    "pilot": [
      "Interview 8 shared kitchen operators with fewer than 20 tenants who do not use The Food Corridor. Ask how they booked and billed last month, how many hours it took, and why they have not bought kitchen software. Stop if fewer than 3 spend over 8 hours a month or most cite reasons other than price.",
      "If interviews pass, run booking and billing for 2 kitchens for one month at $59. Success means both pay for a second month. Stop if operators will not move tenants to a new booking flow."
    ],
    "assumptions": [
      "That small kitchens still schedule and bill by hand is supported only by one food hub case study and vendor marketing.",
      "The number of shared kitchens and how many use software are unknown.",
      "The Food Corridor’s current price was not confirmed.",
      "The price range is a hypothesis with no buyer evidence."
    ],
    "level": "costly-workaround",
    "verdict": "Pass",
    "verdictRationale": "Manual scheduling and billing has a measurable cost (an estimated 24 hours a month at one food hub) and operators commonly carry the work themselves. But a well-established, shared-kitchen-specific incumbent already covers booking, billing and compliance, coworking platforms compete too, the market numbers in the hundreds of facilities, and many buyers are budget-limited nonprofits. Confidence is limited because every page fetch failed and the cost estimate comes from a single student project. This would move to Watch if small operators described leaving or rejecting The Food Corridor on price or fit.",
    "nextStep": "Shelve the idea. If revisiting, interview operators who left The Food Corridor or chose spreadsheets over it.",
    "evidence": "Researched report",
    "status": "Manual booking costs operators time, but a dedicated incumbent serves a small market",
    "sourceNote": "All page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so every entry relies on search-result summaries and is unverified until re-fetched. Survey figures come from The Food Corridor, the main incumbent, whose 2023 survey had 199 responses per the summary; its methodology was not checked. A search summary cited a figure of nearly 625 kitchens in a Culinary Incubator database without a clearly identified page, so it is not logged as evidence. No independent reviews of The Food Corridor were found.",
    "addedAt": "2026-11-30",
    "reviewedAt": "2026-11-30",
    "evidenceLog": [
      {
        "observedAt": "2026-11-30",
        "observation": "The case study says scheduling and billing at the food hub took a lot of time because the director did them by hand, booking entrepreneurs into a Google Calendar, and estimates automated scheduling would save the director about 24 hours per month. The project evaluated Nexudus for booking and billing.",
        "label": "WPI student project: Worcester Regional Food Hub kitchen report",
        "url": "https://digital.wpi.edu/downloads/js956j49j?locale=de",
        "sourceType": "research",
        "publishedAt": null,
        "supports": "Manual booking and billing has a measurable time cost.",
        "level": "costly-workaround",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Student project about one facility; the savings figure is an estimate. Date not seen."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "Per the survey summary, 54% of shared kitchen operators offer monthly prepaid plans with no rollover and 39% offer pay-as-you-go for some renters; two-thirds of incubator kitchens opened after 2010 and 38% since 2020.",
        "label": "The Food Corridor: 2023 Shared Kitchen Operator Survey data summary",
        "url": "https://thefoodcorridor.com/toolkit-guide/chapter-21",
        "sourceType": "vendor",
        "publishedAt": "2023",
        "supports": "Billing models require tracking hours against plans.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Survey by the main incumbent; 199 responses per one summary; methodology not checked."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "The guide lists a kitchen operator’s duties as marketing and recruitment, onboarding, scheduling, billing and financial management, and special events.",
        "label": "The Food Corridor toolkit: staffing and team management",
        "url": "https://www.thefoodcorridor.com/toolkit-guide/staffing-and-team-management/",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Operators often carry scheduling and billing themselves.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Vendor guidance, not a measured burden."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "The toolkit notes that subscription systems streamline scheduling, invoicing and payments, manage multiple equipment and space calendars, and track client compliance documents.",
        "label": "SARE: Shared Kitchen Toolkit",
        "url": "https://projects.sare.org/media/pdf/M/A/Y/MAY18-Shared-Kitchen-Toolkit.pdf",
        "sourceType": "research",
        "publishedAt": null,
        "supports": "Software is the established answer for kitchen operations (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Date not seen; may predate current products."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "The Food Corridor is listed as shared kitchen management software; a review-site figure reported in search summaries put its starting price at $129 per month.",
        "label": "Capterra: The Food Corridor",
        "url": "https://www.capterra.ca/software/210722/the-food-corridor",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "A dedicated incumbent with published pricing exists (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. The $129 figure was attributed to \"one review site\" in a combined summary and may not come from this page. Price is an offer."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "In an interview, The Food Corridor was described as powering 80+ shared kitchen facilities across the US and Canada without owning any physical space.",
        "label": "The Spoon: In the future, shared kitchens will function like community centers",
        "url": "https://thespoon.tech/in-the-future-shared-kitchens-will-function-like-community-centers",
        "sourceType": "news",
        "publishedAt": null,
        "supports": "The incumbent already serves a large share of a small market (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Date not seen; the count may be outdated."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "Spacebring markets self-serve scheduling, automated invoicing and member onboarding for shared kitchens.",
        "label": "Spacebring: shared kitchen management software",
        "url": "https://www.spacebring.com/solutions/shared-kitchen-management-software",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Coworking platforms also target shared kitchens (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Vendor marketing; pricing not seen."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "Optix has a solutions page positioning its coworking software for shared kitchens.",
        "label": "Optix: coworking space software for shared kitchens",
        "url": "https://optixapp.com/solutions-page-shared-kitchens",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Another substitute targets the segment (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Vendor marketing; features and pricing not seen."
      },
      {
        "observedAt": "2026-11-30",
        "observation": "A commissary spreadsheet system covering member billing, bay bookings and accounts receivable tracking sells for $82.",
        "label": "Payhip: commissary kitchen spreadsheet system",
        "url": "https://payhip.com/b/jdJyt",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Some operators may buy spreadsheet systems instead of software (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Single seller listing; sales and reviews not seen."
      }
    ],
    "sources": [
      [
        "WPI student project: Worcester Regional Food Hub kitchen report",
        "https://digital.wpi.edu/downloads/js956j49j?locale=de"
      ],
      [
        "The Food Corridor: 2023 Shared Kitchen Operator Survey data summary",
        "https://thefoodcorridor.com/toolkit-guide/chapter-21"
      ],
      [
        "The Food Corridor toolkit: staffing and team management",
        "https://www.thefoodcorridor.com/toolkit-guide/staffing-and-team-management/"
      ],
      [
        "SARE: Shared Kitchen Toolkit",
        "https://projects.sare.org/media/pdf/M/A/Y/MAY18-Shared-Kitchen-Toolkit.pdf"
      ],
      [
        "Capterra: The Food Corridor",
        "https://www.capterra.ca/software/210722/the-food-corridor"
      ],
      [
        "The Spoon: In the future, shared kitchens will function like community centers",
        "https://thespoon.tech/in-the-future-shared-kitchens-will-function-like-community-centers"
      ],
      [
        "Spacebring: shared kitchen management software",
        "https://www.spacebring.com/solutions/shared-kitchen-management-software"
      ],
      [
        "Optix: coworking space software for shared kitchens",
        "https://optixapp.com/solutions-page-shared-kitchens"
      ],
      [
        "Payhip: commissary kitchen spreadsheet system",
        "https://payhip.com/b/jdJyt"
      ]
    ]
  },
  {
    "id": "interpreter-agency-ledger",
    "name": "LSA Ledger",
    "title": "Assignment, mileage and receivables tracker for freelance interpreters working for several agencies",
    "category": "Professional Services",
    "model": "B2C",
    "type": "SaaS",
    "summary": "One place for a freelance community or medical interpreter to log jobs from several language agencies, apply each agency’s rates, mileage and late-cancel rules, and see who owes what and how late. Late and slow agency payment is a real, repeated complaint (net-60 to net-90 terms, a 40+ interpreter dispute in Canada, a $280,000 missed-payment claim in Washington State). But the main cause is agency cash flow, which a tracker cannot fix, and free apps and templates already cover multi-agency job logging.",
    "buyer": "Self-employed community, medical and legal interpreters who take assignments from several language service agencies. The interpreter is the user and payer. BLS-based reporting puts about a third of roughly 78,000 US interpreter and translator jobs as self-employed (unverified).",
    "problem": "Each agency has its own scheduling portal, rates, minimums, mileage and cancellation rules and invoicing process, often a custom portal. Interpreters reconcile jobs, invoices and payments in spreadsheets and chase payments on terms that can run 60 to 90 days, sometimes facing outright non-payment.",
    "solution": "If pursued: a mobile log of assignments (manual entry or calendar import) with per-agency rate cards, automatic mileage and late-cancel charges, invoice generation per agency, an aging view of unpaid invoices with reminders, and year-end income and mileage totals for taxes.",
    "revenue": "Hypothesis (unvalidated): $5-10 per month per interpreter. No buyer evidence. Anchors are free: LingoForce is listed free on the App Store and Taskade offers a free interpreter invoice template.",
    "gap": "Alternatives: On The Spot! (multi-agency schedule view), LingoForce (free, built for interpreters managing jobs from several agencies), Timesheet (multi-client time and invoicing for translators), free Taskade and spreadsheet templates, and agency-run platforms (Propio Workforce OS, Fluency Mobile, uSked) that already handle assignments, time and mileage for that agency’s work. A combined assignments-plus-receivables view may be thinner in existing tools, but this was not verified against current product features.",
    "timing": "No new trigger found. BLS projects 2% employment growth for interpreters and translators over 2025-2035, slower than average, and AI interpretation adds pressure on freelance income.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed access to interpreter communities. Interpreters gather in professional associations (ATA, NAJIT, state medical interpreter groups) and on ProZ.",
    "risks": [
      "The core pain is agency cash flow and non-payment; tracking who owes what does not get interpreters paid faster.",
      "Free substitutes: LingoForce, Taskade templates, spreadsheets, and agencies’ own apps.",
      "Low willingness to pay: individual freelancers with modest incomes and slow-growing demand.",
      "Agencies control scheduling platforms, so automatic job import is unlikely without integrations agencies may refuse.",
      "Evidence quality: every page fetch failed; customer voices come from a few forum posts and news coverage of disputes."
    ],
    "pilot": [
      "Interview 10 freelance interpreters who work for at least 3 agencies. Ask how they tracked jobs and invoices last month, how many hours it took, which payments were late, and what they tried. Stop if fewer than 4 spend over 2 hours a month on it or most already use a free app they like.",
      "If interviews pass, offer a concierge receivables tracker for 5 interpreters at $8 per month for two months. Success means 3 pay for a second month. Stop if usage drops after the first invoice cycle."
    ],
    "assumptions": [
      "That multi-agency tracking costs interpreters meaningful time is supported only by forum thread titles and vendor copy.",
      "The share of US interpreters working for several agencies at once is unknown.",
      "The 32% self-employed figure comes from Slator’s reading of BLS, not the BLS page itself.",
      "The price range is a hypothesis with no buyer evidence."
    ],
    "level": "repeated-pain",
    "verdict": "Pass",
    "verdictRationale": "Freelance interpreters repeatedly report slow and missed agency payments, and multi-agency admin is a real chore. But the pain a buyer would pay to remove is getting paid, which depends on agencies, not on a tracker. Free apps and templates already target multi-agency job logging, agencies run their own assignment and expense apps, and the buyers are individual freelancers in a slow-growing occupation. Confidence is limited because every page fetch failed and no interpreter was asked about current tools. This would move to Watch if interviews showed interpreters losing measurable money to unbilled mileage, cancellations or forgotten invoices rather than to agency delay.",
    "nextStep": "Shelve the idea. If revisiting, ask interpreters in a state medical-interpreter association whether they have ever under-billed or forgotten an invoice, and how much it cost.",
    "evidence": "Researched report",
    "status": "Late agency payment is a repeated complaint, but free tools exist and a tracker does not fix it",
    "sourceNote": "All page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so every entry relies on search-result summaries and is unverified until re-fetched. Some forum entries rely only on thread titles. No Reddit threads surfaced in searches. A ProZ user’s colour-coded invoice spreadsheet was described in a search summary without a clear source page, so it is not logged. A landing page for a similar interpreter tool appeared in results but its claims were not logged as demand.",
    "addedAt": "2026-12-07",
    "reviewedAt": "2026-12-07",
    "evidenceLog": [
      {
        "observedAt": "2026-12-07",
        "observation": "Per the summary, CBC reported that more than 40 freelance interpreters contacted it with allegations of delayed payments or outright non-payment by Able Translations, whose usual freelancer terms allow payment within 60 to 90 days.",
        "label": "Slator: Canadian interpreter pay dispute gets national media attention",
        "url": "https://tech.slator.com/canadian-interpreter-pay-dispute-gets-national-media-attention/",
        "sourceType": "news",
        "publishedAt": null,
        "supports": "Many independent interpreters report late or missing agency payments.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. One agency dispute; allegations, not findings. Date not seen."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "Interpreters alleged more than 3,500 missed payments ranging from $6 to $494, totalling $280,000 and dating back to 2021. The state said interpreters are now paid on time since the contract moved to SOSi.",
        "label": "ATA: Washington interpreters demand state address more than $280K in missed payments",
        "url": "https://www.atanet.org/industry-news/washington-interpreters-demand-state-address-more-than-280k-in-missed-payments/",
        "sourceType": "news",
        "publishedAt": null,
        "supports": "Missed payments add up to real money and are hard for individuals to track.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. A state contract case, possibly resolved; individual payments are small. Date not seen."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "A freelance interpreter called net-60 and net-90 terms egregious for solo freelancers, who typically cannot float on net-90 payments.",
        "label": "Ask MetaFilter: How to handle late/mismanaged payments for freelance work",
        "url": "https://ask.metafilter.com/328010/How-to-handle-late-mismanaged-payments-for-freelance-work/amp",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Customer voice: long payment terms strain freelance interpreters.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. A single post; date not seen."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "A freelance language professional started a thread seeking agencies with short payment terms because of liquidity problems.",
        "label": "ProZ forum: Liquidity issues - looking for agencies with short payment terms",
        "url": "https://ces.proz.com/forum/money_matters/327041-liquidity_issues_looking_for_agencies_with_short_payment_terms.html",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Payment terms affect freelancers’ cash flow enough to drive agency choice.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Only the thread title was seen; the poster may be a translator rather than an interpreter."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "A freelancer started a thread about keeping track of work done during a month when invoices are sent weeks later.",
        "label": "ProZ forum: Keeping track of work done during the month, when invoicing weeks later",
        "url": "https://arm.proz.com/topic/356558",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Tracking work for later invoicing is a recognised chore.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Only the thread title was seen; replies and the poster’s role are unknown."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "The listing says linguists can see multiple schedules from different language service companies and track the status of their assignments.",
        "label": "App Store: On The Spot!",
        "url": "https://apps.apple.com/us/app/on-the-spot/id1458121126",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Multi-agency schedule tracking already exists (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Vendor copy; price, ratings and how many agencies it supports were not seen."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "Listed free; described as designed exclusively for language interpreters who need one app to manage all jobs accepted from agencies and businesses, with job creation, rates and a calendar view. Not enough ratings to show an overview.",
        "label": "App Store: LingoForce",
        "url": "https://apps.apple.com/au/app/lingoforce/id1450904610",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "A free interpreter-specific job manager exists (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Vendor copy; low rating count suggests limited adoption; developer name varies across regional listings."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "Markets multi-client time tracking with expenses, payment status tracking and PDF export, including turning a month of agency jobs into one invoice with each job as a line.",
        "label": "Timesheet: invoicing software for translators",
        "url": "https://timesheet.io/en/invoicing-software-translators",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "General freelancer invoicing tools already cover agency invoicing (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Vendor marketing; pricing not seen."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "A free interpreter invoicing template that handles travel time at half rate, mileage and late cancel fees.",
        "label": "Taskade: Interpreter Invoice template",
        "url": "https://www.taskade.com/app/interpreter-invoice-yonrl3n4w86q21a9",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Free templates cover interpreter-specific billing rules (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Template listing; usage not seen."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "Employment of interpreters and translators is projected to grow 2 percent from 2025 to 2035, slower than average; median annual wage was $60,170 in May 2025; self-employed interpreters frequently have variable schedules.",
        "label": "BLS Occupational Outlook Handbook: Interpreters and translators",
        "url": "https://www.bls.gov/OOH/media-and-communication/interpreters-and-translators.htm",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "Small, slow-growing buyer pool with modest incomes.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Wage figures exclude the self-employed."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "Slator reported the BLS estimate of about 78,300 interpreter and translator jobs in 2023, with nearly one-third (32%) self-employed.",
        "label": "Slator: US Labor Bureau’s job outlook for translators and interpreters worsens",
        "url": "https://tech.slator.com/?p=105543",
        "sourceType": "news",
        "publishedAt": "2025",
        "supports": "Rough size of the self-employed buyer pool (about 25,000 in the US).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. The 32% figure is Slator’s reading and was not seen on the BLS page; includes translators, not only interpreters."
      }
    ],
    "sources": [
      [
        "Slator: Canadian interpreter pay dispute gets national media attention",
        "https://tech.slator.com/canadian-interpreter-pay-dispute-gets-national-media-attention/"
      ],
      [
        "ATA: Washington interpreters demand state address more than $280K in missed payments",
        "https://www.atanet.org/industry-news/washington-interpreters-demand-state-address-more-than-280k-in-missed-payments/"
      ],
      [
        "Ask MetaFilter: How to handle late/mismanaged payments for freelance work",
        "https://ask.metafilter.com/328010/How-to-handle-late-mismanaged-payments-for-freelance-work/amp"
      ],
      [
        "ProZ forum: Liquidity issues - looking for agencies with short payment terms",
        "https://ces.proz.com/forum/money_matters/327041-liquidity_issues_looking_for_agencies_with_short_payment_terms.html"
      ],
      [
        "ProZ forum: Keeping track of work done during the month, when invoicing weeks later",
        "https://arm.proz.com/topic/356558"
      ],
      [
        "App Store: On The Spot!",
        "https://apps.apple.com/us/app/on-the-spot/id1458121126"
      ],
      [
        "App Store: LingoForce",
        "https://apps.apple.com/au/app/lingoforce/id1450904610"
      ],
      [
        "Timesheet: invoicing software for translators",
        "https://timesheet.io/en/invoicing-software-translators"
      ],
      [
        "Taskade: Interpreter Invoice template",
        "https://www.taskade.com/app/interpreter-invoice-yonrl3n4w86q21a9"
      ],
      [
        "BLS Occupational Outlook Handbook: Interpreters and translators",
        "https://www.bls.gov/OOH/media-and-communication/interpreters-and-translators.htm"
      ],
      [
        "Slator: US Labor Bureau’s job outlook for translators and interpreters worsens",
        "https://tech.slator.com/?p=105543"
      ]
    ]
  },
  {
    "id": "small-water-system-compliance",
    "name": "TapCalendar",
    "title": "Sampling and reporting calendar for very small drinking water systems",
    "category": "Utilities & Environment",
    "model": "B2B",
    "type": "SaaS",
    "summary": "A sampling-schedule, reminder and Consumer Confidence Report helper for very small community water systems (mobile home parks, small districts, HOAs) and the contract operators who run several of them. Missed monitoring is common: EPA’s 2023 compliance report says about 20% of public water systems (29,703) failed at least one monitoring or reporting requirement. But states already send per-system monitoring schedules, EPA offers a free CCR writer, free technical assistance exists, paid platforms target utilities, and very small systems are often financially strained.",
    "buyer": "Owners, boards or certified operators of community water systems serving a few hundred people, and contract operators who run sampling for several such systems. Payers are small districts, park owners or associations with tight budgets.",
    "problem": "Each system must collect coliform and other samples on schedules set by its state, report results, and issue an annual CCR. Missing a sample or a report is a violation that can bring a public notice and, in EPA-administered states, an administrative order naming both owner and operator.",
    "solution": "If pursued: import the state monitoring schedule for each system, send sample-due and report-due reminders to the operator, log lab results, flag make-up sampling windows, and prefill the annual CCR and Tier 3 public notices.",
    "revenue": "Hypothesis (unvalidated): $20-40 per system per month, sold to contract operators by the system. Anchors are offers, not proof of buyers: TapWaterData lists CCR tiers from $299 per report or $99 per month; Klir is estimated at $15,000-75,000 per year by a third-party listing.",
    "gap": "Alternatives: state monitoring schedules and summaries (Alaska’s lists sampling frequency and last report per system), state tracking tables (Texas), EPA’s free CCR iWriter and state CCR templates, free technical assistance for systems up to 10,000 people, and paid platforms (Klir, 120Water Sample Manager, WaterTrax, LabWare WATER, TapWaterData). A cheap reminder tool for contract operators juggling several tiny systems could be thinner in the market, but no operator was found asking for one.",
    "timing": "EPA’s Consumer Confidence Report Rule Revisions (final May 2024) apply to reports due July 1, 2027, which may prompt some systems to revisit how they produce CCRs. No evidence that small systems plan to buy software because of it.",
    "fit": "Unconfirmed assumptions. The builder is a solo software developer with no confirmed water-industry access. State rural water associations and certification-renewal trainings are the likely channels and are run by others.",
    "risks": [
      "Free substitutes: state-issued monitoring schedules, EPA CCR iWriter, state templates and free technical assistance.",
      "Budget-constrained buyers: financially strained small systems are the ones most likely to miss monitoring (UNC EFC).",
      "Fifty state variations in schedules, forms and reporting portals raise support burden.",
      "Even a CCR vendor tells clean small systems not to pay for software.",
      "Evidence quality: every page fetch failed and no operator or owner voices were found."
    ],
    "pilot": [
      "Interview 8 contract operators or small-system owners. Ask about their last missed or late sample, what it cost (re-sampling, public notice, staff time), and how they track schedules today. Stop if fewer than 3 had a monitoring violation or near miss in the past two years or most rely happily on the state schedule.",
      "If interviews pass, run reminders and CCR prep for 10 systems held by 2-3 contract operators at $25 per system per month for one year’s cycle. Success means operators renew after the first CCR. Stop if they will not enter state schedules or lab results."
    ],
    "assumptions": [
      "That missed monitoring is a tracking problem rather than a staffing or money problem is unproven.",
      "The number of contract operators running several very small systems is unknown.",
      "Paid platform prices were not confirmed; the Klir figure is a third-party estimate.",
      "The price range is a hypothesis with no buyer evidence."
    ],
    "level": "repeated-pain",
    "verdict": "Pass",
    "verdictRationale": "Government data shows missed monitoring and reporting is widespread (about a fifth of public water systems each year), and it carries real consequences. But states already provide per-system schedules, CCR writing has free federal and state tools, free technical assistance targets exactly these systems, and paid compliance platforms exist. The systems that miss monitoring most are often the least able to pay, and a 50-state rules engine is heavy for a solo builder. Confidence is limited: every page fetch failed, the violation data is not split by system size here, and no operators were heard from. This would move to Watch if contract operators described paying for re-sampling or penalties because of missed reminders across several systems.",
    "nextStep": "Shelve the idea. If revisiting, pull EPA ECHO violation data for systems serving 500 or fewer people in one state and interview contract operators named on those systems.",
    "evidence": "Researched report",
    "status": "Missed monitoring is common, but free state and federal tools and budget limits weaken the case",
    "sourceNote": "All page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so every entry relies on search-result summaries and is unverified until re-fetched. No customer or community sources (operator forums, Reddit) surfaced; demand evidence is government violation data, which shows a problem but not willingness to pay. A figure of 26.3% of systems under 500 people having at least one violation appeared in a summary without a clear source and is not logged.",
    "addedAt": "2026-12-07",
    "reviewedAt": "2026-12-07",
    "evidenceLog": [
      {
        "observedAt": "2026-12-07",
        "observation": "An excerpt of the 2023 report says twenty percent (29,703) of public water systems failed to meet at least one monitoring or reporting requirement.",
        "label": "EPA: Providing Safe Drinking Water in America, 2023 National Public Water Systems Compliance Report",
        "url": "https://www.epa.gov/compliance/providing-safe-drinking-water-america-2023-national-public-water-systems-compliance",
        "sourceType": "government",
        "publishedAt": "2023",
        "supports": "Missed monitoring and reporting is widespread.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Not split by system size in the summary; a violation is an outcome, not a buyer’s stated pain. Year of publication inferred from the title."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "The Inspector General reported that states reported monitoring and reporting violations for about 19 percent of all public water systems (29,157 of 151,137) in 2016.",
        "label": "EPA OIG report 17-P-0326 on drinking water monitoring and reporting",
        "url": "https://www.epa.gov/sites/default/files/2017-07/documents/_epaoig_20170718-17-p-0326.pdf",
        "sourceType": "government",
        "publishedAt": "2017-07-18",
        "supports": "The violation rate has been persistent for years.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Older data; not split by size."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "Small systems with financial difficulties were 67% more likely to have monitoring or reporting violations than those without; the authors note causation could run either way.",
        "label": "UNC Environmental Finance Center: Small water systems with financial difficulties are more likely to violate EPA regulations",
        "url": "https://efc.sog.unc.edu/2015/01",
        "sourceType": "research",
        "publishedAt": "2015-01",
        "supports": "The systems most likely to miss monitoring are financially strained (counterevidence on budget).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Full study and methodology not seen; dated."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "Per the summary, the order cites a Wyoming district for missing its June 2017 total coliform sample and names both the district treasurer and the chief operator.",
        "label": "EPA Region 8 administrative order SDWA-08-2018-0022",
        "url": "https://yosemite.epa.gov/OA/RHC/EPAAdmin.nsf/Filings/A19F03FFC6DF14E0852582CF001BCCB1/$File/SDWA-08-2018-0022%20%20Administrative%20Order.pdf",
        "sourceType": "government",
        "publishedAt": "2018",
        "supports": "A missed sample carries formal enforcement consequences for owner and operator.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. One case; Region 8 directly enforces in Wyoming, so consequences differ in other states."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "The Texas manual says operators can use its tables and O&M manual or develop their own system for tracking requirements, and should record date, time, location and collector for each sample.",
        "label": "TCEQ RG-501d: small public water system manual",
        "url": "https://www.tceq.texas.gov/downloads/assistance/publications/rg-501d.pdf/@@download/file/rg-501d.pdf",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "Operators are expected to track schedules themselves; the state supplies templates (partly counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. One state; date not seen."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "Alaska publishes a per-system monitoring summary listing sampling frequency and when the last operator report was submitted, including non-sampling items such as the CCR.",
        "label": "Alaska DEC: Navigating the monitoring summary",
        "url": "https://dec.alaska.gov/eh/dw/monitoring-summary/navigating-monitoring-summary/",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "States already give systems a schedule and status view (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. One state; other states vary."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "EPA points community water systems to CCR iWriter, a free web tool hosted on its SDWIS site that walks users through each section to produce a regulation-compliant CCR.",
        "label": "EPA: CCR compliance help",
        "url": "https://www.epa.gov/ccr/compliance-help",
        "sourceType": "government",
        "publishedAt": null,
        "supports": "A free federal tool covers CCR writing (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Current tool features not checked."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "Lists a free trial, Starter at $299 per CCR, Pro at $699 per CCR or $99 per month, and Full Service at $1,499; also says that if a small system meets five conditions it should not pay for software.",
        "label": "TapWaterData: CCR software pricing",
        "url": "https://www.tapwaterdata.com/ccr/ccr-software-pricing",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Paid CCR tools exist, and even a vendor says clean small systems can use free options (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Vendor prices are offers, not proof of buyers; promotional terms not confirmed."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "The listing says Klir sends reminders for approaching compliance due dates and estimates its price at $15,000-75,000 per year based on industry benchmarks.",
        "label": "Software Finder: Klir",
        "url": "https://softwarefinder.com/governance-risk-compliance-software/klir",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Compliance-calendar software exists for utilities, priced for larger buyers.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Third-party estimate, not a vendor price; no customer counts."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "Vendor news says Sample Manager simplifies how utilities manage sampling tasks, deadlines and data.",
        "label": "Water Online: 120Water launches Sample Manager",
        "url": "https://www.wateronline.com/doc/water-launches-sample-manager-to-bring-confidence-and-predictability-to-compliance-0001",
        "sourceType": "vendor",
        "publishedAt": "2025-11-18",
        "supports": "Funded vendors already target sampling schedules (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Vendor announcement; target system size and pricing not seen."
      },
      {
        "observedAt": "2026-12-07",
        "observation": "EPA announced the final Consumer Confidence Report Rule Revisions; systems are expected to comply beginning with reports due July 1, 2027, summarizing 2026 data.",
        "label": "EPA news release: final rule to improve public awareness of drinking water quality",
        "url": "https://epa.gov/newsreleases/epa-announces-final-rule-improve-public-awareness-drinking-water-quality",
        "sourceType": "government",
        "publishedAt": "2024-05-15",
        "supports": "A dated regulatory change could prompt systems to revisit CCR production.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Which revisions apply to systems under 10,000 people was not confirmed."
      }
    ],
    "sources": [
      [
        "EPA: Providing Safe Drinking Water in America, 2023 National Public Water Systems Compliance Report",
        "https://www.epa.gov/compliance/providing-safe-drinking-water-america-2023-national-public-water-systems-compliance"
      ],
      [
        "EPA OIG report 17-P-0326 on drinking water monitoring and reporting",
        "https://www.epa.gov/sites/default/files/2017-07/documents/_epaoig_20170718-17-p-0326.pdf"
      ],
      [
        "UNC Environmental Finance Center: Small water systems with financial difficulties are more likely to violate EPA regulations",
        "https://efc.sog.unc.edu/2015/01"
      ],
      [
        "EPA Region 8 administrative order SDWA-08-2018-0022",
        "https://yosemite.epa.gov/OA/RHC/EPAAdmin.nsf/Filings/A19F03FFC6DF14E0852582CF001BCCB1/$File/SDWA-08-2018-0022%20%20Administrative%20Order.pdf"
      ],
      [
        "TCEQ RG-501d: small public water system manual",
        "https://www.tceq.texas.gov/downloads/assistance/publications/rg-501d.pdf/@@download/file/rg-501d.pdf"
      ],
      [
        "Alaska DEC: Navigating the monitoring summary",
        "https://dec.alaska.gov/eh/dw/monitoring-summary/navigating-monitoring-summary/"
      ],
      [
        "EPA: CCR compliance help",
        "https://www.epa.gov/ccr/compliance-help"
      ],
      [
        "TapWaterData: CCR software pricing",
        "https://www.tapwaterdata.com/ccr/ccr-software-pricing"
      ],
      [
        "Software Finder: Klir",
        "https://softwarefinder.com/governance-risk-compliance-software/klir"
      ],
      [
        "Water Online: 120Water launches Sample Manager",
        "https://www.wateronline.com/doc/water-launches-sample-manager-to-bring-confidence-and-predictability-to-compliance-0001"
      ],
      [
        "EPA news release: final rule to improve public awareness of drinking water quality",
        "https://epa.gov/newsreleases/epa-announces-final-rule-improve-public-awareness-drinking-water-quality"
      ]
    ]
  },
  {
    "id": "actions-cost-attribution",
    "name": "CI Bill Lens",
    "title": "Per-workflow cost attribution and alerts for small teams paying for GitHub Actions",
    "category": "Developer Tools",
    "model": "B2B",
    "type": "SaaS",
    "summary": "A dashboard that turns a GitHub organization’s Actions usage into dollars per repository, workflow and pull request, with alerts when a change makes CI more expensive. GitHub’s 2026 pricing changes produced a lot of commentary and some complaints that billing shows totals rather than causes. But GitHub’s own usage reports now include repository and workflow path fields, a free open-source CLI already ranks cost per workflow, runner vendors bundle analytics, and GitHub says most small teams will not pay more.",
    "buyer": "Engineering leads or the one DevOps-minded engineer at startups and small software companies (roughly 5-50 developers) on GitHub Team plans whose Actions spend exceeds the included allowance. The engineer feels the problem; a founder or finance lead approves spend. Whether many such teams exceed the allowance is unverified.",
    "problem": "GitHub bills Actions as one monthly total. Users have asked for years which repository or workflow drives the bill, and a commenter on GitHub’s billing API discussion says summary endpoints aggregate by owner, which makes per-project attribution hard. 2026 changes (a shared dollar allowance, Copilot code review drawing Actions minutes on private repos, a self-hosted runner fee that was announced and then postponed) made costs harder to predict, according to blogs and vendor posts.",
    "solution": "If pursued: a GitHub App that ingests the detailed usage report and workflow run data, prices each run with the runner multipliers, shows cost per repository, workflow and pull request, comments on PRs that raise CI cost, and alerts on budget thresholds.",
    "revenue": "Hypothesis (unvalidated): $20-100 per organization per month. No buyer evidence. Anchors are free or bundled: the ci-bill crate is open source, cost calculators are free, and Blacksmith markets per-workflow analytics alongside cheaper runners.",
    "gap": "Thin. GitHub’s detailed usage report already includes repository and workflow_path, though only in the web interface, not the REST API. ci-bill (open source) ranks cost per workflow from that CSV. CICosts and CI Cost Diff target the same questions. Runner vendors (Blacksmith, Depot, RunsOn) compete on price and offer their own analytics, and switching runners usually saves more than measuring does. The only gap found is automating the detailed report (no API access) into alerts and PR comments, which GitHub could close by exposing the data.",
    "timing": "GitHub changed Actions pricing several times in 2026, which created attention (many blog posts and calculators). GitHub also cut hosted-runner prices and postponed the self-hosted fee, and said most individuals and small teams would see no increase, which weakens the urgency for small teams.",
    "fit": "Unconfirmed assumptions. A solo developer can plausibly build a GitHub App and reach developers through GitHub Marketplace, dev.to and Hacker News. Whether the builder can compete with free tools and with runner vendors that give analytics away is unknown.",
    "risks": [
      "Platform risk: GitHub can expose workflow-level cost in its UI or API and remove the reason to buy.",
      "Free substitutes: ci-bill, free calculators, and GitHub’s own detailed usage CSV.",
      "Runner vendors (Blacksmith, Depot, RunsOn) cut the bill directly and bundle analytics, which is a stronger pitch than measurement.",
      "Most small teams may stay within the included allowance, per GitHub’s own statement, so the buyer pool may be small.",
      "Much of the complaint evidence is vendor content or self-promotional dev.to posts, not independent customer voices."
    ],
    "pilot": [
      "Find 10 small teams that paid GitHub Actions overages in the last three months (ask in developer communities). Ask what the last bill was, whether they knew which workflow caused it, and what they did. Stop if fewer than 4 overspent by more than $100 a month or most solved it with the usage CSV or a runner switch.",
      "If interviews pass, run ci-bill-style reports by hand for 5 teams for one month at $30. Success means 3 pay for a second month. Stop if teams only want a one-time audit."
    ],
    "assumptions": [
      "That many small teams exceed the included Actions allowance is unverified; GitHub says most will not see higher costs.",
      "That GitHub will not expose workflow-level cost through its API soon is assumed.",
      "Copilot code review drawing Actions minutes and the shared dollar allowance come from secondary dev.to posts and were not confirmed on GitHub pages.",
      "The price range is a hypothesis with no buyer evidence."
    ],
    "level": "repeated-pain",
    "verdict": "Pass",
    "verdictRationale": "Users have asked for per-repository and per-workflow Actions cost for years, and 2026 pricing changes raised attention. But GitHub’s detailed usage report already carries repository and workflow path, a free open-source tool ranks workflow cost from it, runner vendors sell cheaper minutes with analytics included, and GitHub says most small teams will not pay more. A paid measurement tool sits between a free CSV and a vendor that cuts the bill. Confidence is limited because every page fetch failed and no team was asked about its bill. This would move to Watch if several small teams described recurring overages of hundreds of dollars a month they could not trace with the usage report.",
    "nextStep": "Shelve. If revisiting, check whether GitHub’s REST API still omits workflow_path from usage data, and ask 5 teams that switched to a third-party runner whether cost visibility or price drove the switch.",
    "evidence": "Researched report",
    "status": "Real attention after 2026 pricing changes, but free tools and GitHub’s own reports cover most of it",
    "sourceNote": "All page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist, including dev.to and github.blog), so every entry relies on search-result summaries and is unverified until re-fetched. Many complaint-style sources are dev.to posts by people promoting their own calculators, so they are logged as attention at most. No Hacker News thread about a specific surprise bill was found. Reddit was not reachable.",
    "addedAt": "2026-12-14",
    "reviewedAt": "2026-12-14",
    "evidenceLog": [
      {
        "observedAt": "2026-12-14",
        "observation": "Users asked for a per-repository breakdown of organization Actions billing. GitHub staff replied that there was no way to view it yet, that the Actions and Billing teams were working on it, and that the feedback was added to an internal feature request.",
        "label": "GitHub Community #26150: Billing in organization only shows total, not which repo",
        "url": "https://github.com/orgs/community/discussions/26150",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Customer voice: organizations want to know which repository drives Actions cost.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Date not seen; likely older than GitHub’s newer usage reports, which now include a repository field (see the billing reports entry)."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "A commenter argues the billing summary endpoints aggregate by owner, not by intent, which makes per-project attribution hard, and suggests tagging costs per job and reconciling against the billing API.",
        "label": "GitHub Community #178723: Manage budgets and track usage with new billing API updates",
        "url": "https://github.com/orgs/community/discussions/178723",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Programmatic cost attribution is still awkward for teams.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. One commenter; date not seen; may be a vendor or consultant."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "The usage report includes product, SKU, repository and workflow_path fields. workflow_path appears only in the detailed report, which is available in the web interface and not through the REST API /usage endpoint.",
        "label": "GitHub Docs: Billing reports",
        "url": "https://docs.github.com/en/billing/reference/billing-reports",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "GitHub already exposes per-repository and per-workflow usage, though not by API (counterevidence, plus a narrow automation gap).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Field availability may differ by plan; not confirmed in the product."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "GitHub says it postponed the announced billing change for self-hosted GitHub Actions to re-evaluate its approach, and opened a discussion to collect feedback.",
        "label": "GitHub Resources: Pricing changes for GitHub Actions",
        "url": "https://resources.github.com/actions/2026-pricing-changes-for-github-actions/",
        "sourceType": "vendor",
        "publishedAt": "2026",
        "supports": "The most-discussed new fee did not take effect, reducing urgency.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Exact date of the postponement not seen."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "Headline reports that GitHub cut hosted runner prices while adding a new usage fee. GitHub’s December 2025 changelog, as summarised in search results, said the vast majority of users, especially individuals and small teams, would see no price increase.",
        "label": "IT Brief: GitHub cuts Actions runner prices, adds new usage fee",
        "url": "https://itbrief.news/story/github-cuts-actions-runner-prices-adds-new-usage-fee",
        "sourceType": "news",
        "publishedAt": null,
        "supports": "Small teams are not clearly paying more (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Only the headline and a summary of GitHub’s changelog were seen; the changelog itself (github.blog) could not be fetched."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "Socket’s write-up says per-minute billing punished slower hardware and experimentation, especially for volunteers, hobbyists and small teams.",
        "label": "Socket: GitHub Actions pricing whiplash",
        "url": "https://socket.dev/blog/github-actions-pricing-whiplash",
        "sourceType": "news",
        "publishedAt": null,
        "supports": "Developers paid attention to the pricing changes.",
        "level": "attention",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Commentary from a developer-tools company, not a buyer; date not seen."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "Per the summary, Copilot code review consumes Actions minutes on private repositories from June 1, 2026, with an example of a Team plan losing about 40% of its $18 allowance to reviews; the included allowance became a shared dollar pool on October 28, 2026.",
        "label": "dev.to (kalemi): GitHub Actions pricing changes in 2026",
        "url": "https://dev.to/kalemi/github-actions-pricing-changes-in-2026-4g0j",
        "sourceType": "community",
        "publishedAt": "2026",
        "supports": "New ways for the allowance to drain create cost surprises.",
        "level": "attention",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Secondary blog; claims not confirmed on GitHub pages; the author also publishes runner-vendor explainers."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "An open-source CLI that ranks GitHub Actions cost per workflow from the billing usage CSV and points to likely causes; non-Actions products are lumped into one total.",
        "label": "docs.rs: ci-bill 0.1.0",
        "url": "https://docs.rs/crate/ci-bill/0.1.0",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "A free tool already answers “which workflow costs the most” (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Maintenance status and adoption not seen."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "A runner vendor says GitHub aggregates Actions into one monthly bill and that usage CSVs need manual dollar calculation, and markets its own per-workflow analytics with cheaper runners.",
        "label": "Blacksmith: How to get per-workflow cost breakdowns in GitHub Actions",
        "url": "https://info.blacksmith.sh/task/blog/how-to-get-per-workflow-cost-breakdowns-github-actions",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Runner vendors bundle cost analytics with lower prices (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Vendor marketing; date not seen."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "One comparison puts 100,000 Linux minutes a month at about $600 on GitHub runners, $400 on Blacksmith, $608 on Depot and $104 on RunsOn.",
        "label": "DevToolReviews: Actions runner costs 2026, Blacksmith vs Depot vs RunsOn",
        "url": "https://www.devtoolreviews.com/reviews/github-actions-runner-costs-blacksmith-vs-depot-vs-runson-2026",
        "sourceType": "vendor",
        "publishedAt": "2026",
        "supports": "Teams with meaningful spend can cut it by switching runners, a stronger fix than measurement.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Affiliate-style comparison; figures differ across sources and were not checked on vendor pages."
      }
    ],
    "sources": [
      [
        "GitHub Community #26150: Billing in organization only shows total, not which repo",
        "https://github.com/orgs/community/discussions/26150"
      ],
      [
        "GitHub Community #178723: Manage budgets and track usage with new billing API updates",
        "https://github.com/orgs/community/discussions/178723"
      ],
      [
        "GitHub Docs: Billing reports",
        "https://docs.github.com/en/billing/reference/billing-reports"
      ],
      [
        "GitHub Resources: Pricing changes for GitHub Actions",
        "https://resources.github.com/actions/2026-pricing-changes-for-github-actions/"
      ],
      [
        "IT Brief: GitHub cuts Actions runner prices, adds new usage fee",
        "https://itbrief.news/story/github-cuts-actions-runner-prices-adds-new-usage-fee"
      ],
      [
        "Socket: GitHub Actions pricing whiplash",
        "https://socket.dev/blog/github-actions-pricing-whiplash"
      ],
      [
        "dev.to (kalemi): GitHub Actions pricing changes in 2026",
        "https://dev.to/kalemi/github-actions-pricing-changes-in-2026-4g0j"
      ],
      [
        "docs.rs: ci-bill 0.1.0",
        "https://docs.rs/crate/ci-bill/0.1.0"
      ],
      [
        "Blacksmith: How to get per-workflow cost breakdowns in GitHub Actions",
        "https://info.blacksmith.sh/task/blog/how-to-get-per-workflow-cost-breakdowns-github-actions"
      ],
      [
        "DevToolReviews: Actions runner costs 2026, Blacksmith vs Depot vs RunsOn",
        "https://www.devtoolreviews.com/reviews/github-actions-runner-costs-blacksmith-vs-depot-vs-runson-2026"
      ]
    ]
  },
  {
    "id": "wedding-lead-roi",
    "name": "Booked From",
    "title": "Lead-source ROI tracker for wedding vendors paying for directory listings",
    "category": "Marketing",
    "model": "B2B",
    "type": "SaaS",
    "summary": "A tool that tells a wedding photographer, DJ or florist what each paid lead source (The Knot, WeddingWire, ads, referrals) actually returned in bookings and revenue, so they can decide whether to renew. Vendors do pay hundreds of dollars a month for directory listings and many complain the leads do not pay off. But the CRMs they already use (HoneyBook, Studio Ninja) report lead source, revenue by source and conversion, and the real complaint is the directory’s contract and lead quality, which a tracker cannot change.",
    "buyer": "Owners of small wedding businesses (photographers, videographers, DJs, florists, planners) who pay for a directory listing. The owner both feels the cost and pays.",
    "problem": "Directory subscriptions run on 12-month auto-renewing terms. Vendors report paying $164-400 a month and struggling to tell which bookings came from the listing; one photographer found WeddingWire bookings averaged $1,248 less than others. Reviews describe near-zero bookings, alleged fake leads and difficult cancellation.",
    "solution": "If pursued: tag every inquiry with its source (form field, tracking number or email parsing of directory lead notifications), match it to the booking and contract value in the vendor’s CRM, and show cost per booking and payback per source before each renewal date.",
    "revenue": "Hypothesis (unvalidated): $10-20 per month. No buyer evidence. A tracker competes with features already in the CRM the vendor pays for.",
    "gap": "Weak. HoneyBook’s Monthly Sales Report shows lead source distribution, revenue by source, conversion and time to book. Studio Ninja logs lead source from contact forms and reports which sources convert best. Any CRM plus a spreadsheet can compute cost per booking. A HoneyBook user did ask for one report combining lead source, time to book and reasons leads do not convert, so a narrow reporting gap may exist, but it is a feature request to an incumbent rather than a product.",
    "timing": "No new trigger found. Complaints about directory lead quality span several years, and a 2025 Senate letter to the FTC about alleged fake leads drew attention, but it concerns the directory’s conduct, not vendors’ tracking.",
    "fit": "Unconfirmed assumptions. A solo builder could build CRM integrations, but wedding vendors are reached through Facebook groups, podcasts and education brands that the builder has no confirmed access to.",
    "risks": [
      "The pain is the directory’s price, contract and lead quality; better attribution only confirms what owners already suspect.",
      "Incumbent CRMs (HoneyBook, Studio Ninja, Dubsado, VSCO Workspace) already track lead source and can add any missing report.",
      "Small owner-run businesses with seasonal cash flow and low willingness to add another subscription.",
      "Directory lead notifications and phone leads may be hard to attribute automatically without the directory’s cooperation.",
      "Evidence quality: every page fetch failed; customer voices are review-site posts and one photographer’s article."
    ],
    "pilot": [
      "Interview 10 wedding vendors who paid for a directory listing in the last year. Ask what they paid, how many bookings they traced to it, how they worked that out, and what they decided at renewal. Stop if most already know the answer from their CRM or simply cancelled.",
      "If several could not tell, offer a one-off attribution audit of last season’s bookings for $49. Success means 5 of 10 buy and at least 2 ask for ongoing tracking. Stop otherwise."
    ],
    "assumptions": [
      "That vendors cannot already see bookings by source in their CRM is contradicted by HoneyBook and Studio Ninja documentation; it may hold only for vendors without a CRM.",
      "Directory prices ($164-400 a month) come from individual vendor reports and a competitor’s article, not from The Knot.",
      "The price range is a hypothesis with no buyer evidence."
    ],
    "level": "existing-spend",
    "verdict": "Pass",
    "verdictRationale": "Wedding vendors clearly spend real money on directory listings and many say the leads do not pay off, so there is a budget and a pain. But what they would pay to fix is the lead quality and the contract, which software cannot change, and the CRMs most of them already pay for report lead source, revenue by source and conversion. A tracker would compete with free features in tools they already use. Confidence is limited because every page fetch failed and no vendor was asked how they decide whether to renew. This would move to Watch if interviews showed many vendors renewing or cancelling blind because their CRM cannot attribute directory leads.",
    "nextStep": "Shelve. If revisiting, ask 5 photographers in a wedding-business Facebook group how they decided whether to renew their last directory contract and whether their CRM’s lead-source report was enough.",
    "evidence": "Researched report",
    "status": "Vendors pay for listings and dislike the results, but CRMs already report lead source",
    "sourceNote": "All page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist, including fstoppers.com), so every entry relies on search-result summaries and is unverified until re-fetched. Trustpilot and BBB reviews are self-selected and unverified. planning.wedding sells a competing listing, so its figures are logged as vendor context. No Reddit threads surfaced.",
    "addedAt": "2026-12-14",
    "reviewedAt": "2026-12-14",
    "evidenceLog": [
      {
        "observedAt": "2026-12-14",
        "observation": "A photographer paying $164 a month for a featured WeddingWire listing says leads are extremely difficult to quantify and that WeddingWire bookings average $1,248 less than other bookings.",
        "label": "Fstoppers: Is paying to advertise on WeddingWire a waste of money?",
        "url": "https://fstoppers.com/business/paying-advertise-wedding-photographer-weddingwire-waste-money-166611",
        "sourceType": "news",
        "publishedAt": null,
        "supports": "Customer voice: vendors pay for listings and struggle to measure return.",
        "level": "existing-spend",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. One photographer’s experience; date not seen."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "WeddingWire has about 2,850 Trustpilot reviews. One vendor reports paying $221 a month for less than one wedding booking over four months; others say the plan produced no usable leads or that cancellation requests were ignored.",
        "label": "Trustpilot: WeddingWire reviews (page 7)",
        "url": "https://www.trustpilot.com/review/weddingwire.com?page=7",
        "sourceType": "review",
        "publishedAt": null,
        "supports": "Repeated complaints from paying vendors about return on listing spend.",
        "level": "existing-spend",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Self-selected, unverified reviews; reviews mix vendors and couples and several countries."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "A reviewer says that at the end of the year you are locked into, the contract auto-renews with a new contract and a new price without warning.",
        "label": "BBB: The Knot Worldwide customer reviews",
        "url": "https://prod.bbb.org/us/md/chevy-chase/profile/wedding-consultant/the-knot-worldwide-inc-0241-235980765/customer-reviews?page=2",
        "sourceType": "review",
        "publishedAt": null,
        "supports": "Renewal decisions are a recurring pain point for vendors.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Single unverified review; date not seen."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "Subscription vendor services have an initial twelve-month term and automatically renew for successive twelve-month terms unless the order form says otherwise.",
        "label": "The Knot Worldwide: U.S. Terms of Purchase",
        "url": "https://www.theknotww.com/terms-of-purchase",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Annual auto-renewal creates a recurring keep-or-cancel decision.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Order forms may differ."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "The letter describes a small business owner’s complaint, with screenshots, about allegedly fake leads as part of an alleged bait-and-switch, and cites a March 2025 New Yorker article on a “fake brides” problem.",
        "label": "Senator Grassley: letter to the FTC about The Knot",
        "url": "https://www.grassley.senate.gov/download/grassley-to-ftc_-the-knot-iii_redacted?download=1",
        "sourceType": "government",
        "publishedAt": "2025",
        "supports": "Lead quality concerns are serious enough to reach a senator, but they concern the directory’s conduct, which a tracker cannot fix.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Allegations, not findings; exact date of the letter not seen."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "The Monthly Sales Report has tabs for lead source distribution, revenue by source, conversion percentage and time to book; vendors can add up to 23 custom lead sources.",
        "label": "HoneyBook Help: About reports",
        "url": "https://help.honeybook.com/en/articles/2209117-about-reports",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "A popular wedding-vendor CRM already reports return by lead source (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Plan availability not seen."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "A user says reports cannot be filtered by lead source, time to book and reasons leads do not convert all in one report.",
        "label": "HoneyBook Community: More data on leads",
        "url": "https://community.honeybook.com/honeybook-product-talk-7/more-data-on-leads-6489",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "A narrow reporting gap exists inside an incumbent.",
        "level": "attention",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. One feature request; date and replies not seen; the poster may not be a wedding vendor."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "Describes Studio Ninja as tracking lead source and referral attribution, logging the lead source when a contact form creates a job, and reporting which sources convert best; Dubsado is described as more general-purpose.",
        "label": "Agiled: Studio Ninja vs Dubsado comparison",
        "url": "https://agiled.app/compare/studioninja-vs-dubsado",
        "sourceType": "vendor",
        "publishedAt": "2026",
        "supports": "Photographer-focused CRMs already cover lead-source attribution (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Comparison written by another software vendor."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "The Knot’s pro-facing site quotes an expert advising vendors to track cost per lead and conversion rate by channel, then follow the math.",
        "label": "WeddingPro: Marketing worth paying for",
        "url": "https://pros.weddingpro.com/blog/marketing-worth-paying-for/",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Even the directory tells vendors to measure return per channel, a method any CRM supports.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Published by the directory’s owner; date not seen."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "Says pricing is not public and that at a reported mid-range of $400 a month a listing commits a vendor to about $4,800 a year; a photographer averaging $3,000 a wedding needs two extra bookings a year to break even.",
        "label": "planning.wedding: Is The Knot worth it for vendors?",
        "url": "https://planning.wedding/is-the-knot-worth-it-for-vendors",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Rough size of the spend at stake for each vendor.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Written by a competitor selling a $19-a-month listing; figures are not from The Knot."
      }
    ],
    "sources": [
      [
        "Fstoppers: Is paying to advertise on WeddingWire a waste of money?",
        "https://fstoppers.com/business/paying-advertise-wedding-photographer-weddingwire-waste-money-166611"
      ],
      [
        "Trustpilot: WeddingWire reviews (page 7)",
        "https://www.trustpilot.com/review/weddingwire.com?page=7"
      ],
      [
        "BBB: The Knot Worldwide customer reviews",
        "https://prod.bbb.org/us/md/chevy-chase/profile/wedding-consultant/the-knot-worldwide-inc-0241-235980765/customer-reviews?page=2"
      ],
      [
        "The Knot Worldwide: U.S. Terms of Purchase",
        "https://www.theknotww.com/terms-of-purchase"
      ],
      [
        "Senator Grassley: letter to the FTC about The Knot",
        "https://www.grassley.senate.gov/download/grassley-to-ftc_-the-knot-iii_redacted?download=1"
      ],
      [
        "HoneyBook Help: About reports",
        "https://help.honeybook.com/en/articles/2209117-about-reports"
      ],
      [
        "HoneyBook Community: More data on leads",
        "https://community.honeybook.com/honeybook-product-talk-7/more-data-on-leads-6489"
      ],
      [
        "Agiled: Studio Ninja vs Dubsado comparison",
        "https://agiled.app/compare/studioninja-vs-dubsado"
      ],
      [
        "WeddingPro: Marketing worth paying for",
        "https://pros.weddingpro.com/blog/marketing-worth-paying-for/"
      ],
      [
        "planning.wedding: Is The Knot worth it for vendors?",
        "https://planning.wedding/is-the-knot-worth-it-for-vendors"
      ]
    ]
  },
  {
    "id": "hubspot-free-dedupe",
    "name": "Clean Slate CRM",
    "title": "Bulk duplicate cleanup for small businesses on HubSpot’s free and Starter plans",
    "category": "Data & Integrations",
    "model": "B2B",
    "type": "SaaS",
    "summary": "A cheap bulk merge tool for small businesses on HubSpot’s free or Starter tiers, where duplicates pile up from imports and forms but bulk duplicate management needs Data Hub Professional. The pain and the upgrade gap are real, but the HubSpot marketplace already has several dedupe apps, including free tiers up to 5,000-10,000 records, so the gap is filled.",
    "buyer": "Owners, marketers or operations staff at small businesses using HubSpot’s free or Starter CRM with a few thousand to tens of thousands of contacts. The user usually approves small app spend themselves.",
    "problem": "HubSpot surfaces likely duplicates but bulk management and custom duplicate rules require Data Hub Professional or Enterprise. Free-tier users say merging a 10,000+ contact directory by hand is impossible, and anyone cleaning heavily can hit HubSpot’s 250-merge limit per record.",
    "solution": "If pursued: a HubSpot marketplace app that finds duplicates with fuzzy rules, lets the user choose which values win, and merges in bulk on any HubSpot tier, priced below Data Hub Professional.",
    "revenue": "Hypothesis (unvalidated): $15-40 per month. Existing offers anchor the range: Koalify is $0 under 10,000 records (Pro reported at $25 a month billed yearly), Dedupely lists $40-140 a month, Insycle prices per 1,000 records.",
    "gap": "None found. Dedupely says it works on any HubSpot plan from Free to Enterprise and shows a 4.9 rating from 217 marketplace reviews. Koalify is free below 10,000 records. Dedupe Desk is free up to 5,000 contacts and companies. Insycle has a larger review base. HubSpot itself offers bulk duplicate management in Data Hub Professional. A new entrant would compete on price in a market that already has free tiers.",
    "timing": "No new trigger. HubSpot’s move from Operations Hub to Data Hub and the credit system did not change who gets bulk duplicate management.",
    "fit": "Unconfirmed assumptions. A solo builder can ship a HubSpot app and list it on the marketplace, which provides distribution. The builder has no confirmed edge against established dedupe vendors.",
    "risks": [
      "Crowded marketplace with free tiers (Koalify, Dedupe Desk) and established paid apps (Dedupely, Insycle).",
      "Platform risk: HubSpot can move bulk duplicate management down to Starter.",
      "Merging is destructive; a mistake in a customer’s CRM creates support load and liability.",
      "Free-tier HubSpot users chose a free CRM and have shown low willingness to pay."
    ],
    "pilot": [
      "Before building, install Koalify and Dedupe Desk on a test portal with seeded duplicates and list what they cannot do. Stop if they handle typical small-business cases.",
      "Only if a specific gap appears, ask 10 HubSpot free-tier users in the HubSpot Community whether that gap blocked them and what they paid to fix it. Stop if fewer than 3 describe paying or losing time to it."
    ],
    "assumptions": [
      "Marketplace prices come from HubSpot listings and G2 as seen in search summaries; HubSpot notes partner prices may be out of date.",
      "Rating counts are a rough sign of usage, not proof of paying customers.",
      "Whether HubSpot’s free tier now includes any bulk merge was not confirmed."
    ],
    "level": "existing-spend",
    "verdict": "Pass",
    "verdictRationale": "HubSpot free and Starter users clearly struggle with duplicates, and paid dedupe apps with many marketplace reviews show that people spend on the problem. But the specific gap, bulk merge below Data Hub Professional, is already served by several marketplace apps, two of them free for small databases. There is no evidence of a segment those apps fail. This would move to Watch only if testing showed a common duplicate case (for example, companies with different domains or deals and tickets) that the existing apps cannot merge.",
    "nextStep": "Shelve. Do not revisit unless HubSpot changes its duplicate tooling or a free-tier dedupe app shuts down.",
    "evidence": "Researched report",
    "status": "Real pain, already served by free and cheap marketplace apps",
    "sourceNote": "All page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so every entry relies on search-result summaries and is unverified until re-fetched. HubSpot Community replies that recommend third-party tools often come from vendors, so only the original posters’ problems are logged as customer voice. HubSpot’s pricing pages showed inconsistent Starter prices across versions; only the Professional price is used.",
    "addedAt": "2026-12-14",
    "reviewedAt": "2026-12-14",
    "evidenceLog": [
      {
        "observedAt": "2026-12-14",
        "observation": "A free-CRM user found the duplicate manager locked; an answer said free users can only identify and merge contacts manually, and the user replied that manually merging contacts in a 10k+ directory is highly impossible. A 2024 reply said bulk merging needs Operations Hub.",
        "label": "HubSpot Community: Bulk merging duplicate contacts",
        "url": "https://community.hubspot.com/t/bulk-merging-duplicate-contacts/113646",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Customer voice: free-tier users cannot clean duplicates at scale.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Single thread; exact dates not seen."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "An idea post (status Idea Submitted) from a user who hit HubSpot’s all-time limit of 250 merges on companies or contacts while cleaning up more than 300 duplicates.",
        "label": "HubSpot Community: Remove 250 merge limit",
        "url": "https://community.hubspot.com/t/remove-250-merge-limit/119014",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Heavy cleanup runs into platform limits.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. One user; date not seen; the limit applies per record, not per account."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "An ideas-forum request for a more efficient way to find and merge duplicate contacts.",
        "label": "HubSpot Community idea: More efficient way to find and merge duplicate contacts",
        "url": "https://community.hubspot.com/t5/HubSpot-Ideas/More-efficient-way-to-find-and-merge-duplicate-contacts/idc-p/187849",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Users ask HubSpot for better duplicate tools.",
        "level": "attention",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Only the title was seen; votes and date not seen."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "HubSpot compares records daily to surface likely duplicates. Custom duplicate rules and bulk management require Data Hub Professional or Enterprise, which display up to 30,000 and 100,000 duplicate pairs respectively.",
        "label": "HubSpot Knowledge Base: Manage duplicate records",
        "url": "https://knowledge.hubspot.com/records/manage-duplicate-records",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Confirms the tier gap that third-party apps fill.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Cached versions differ (one says 10,000 pairs); what free and Starter users get was not stated in the summary."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "Data Hub Professional is listed starting at $720 a month ($800 billed monthly) with one core seat; duplicate management and bulk duplicate management appear in the higher-tier feature lists.",
        "label": "HubSpot: Data Hub pricing",
        "url": "https://www.hubspot.com/pricing/data",
        "sourceType": "vendor",
        "publishedAt": "2026",
        "supports": "Upgrading for bulk dedupe is expensive for small businesses, which is why cheaper apps exist.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Starter prices differed across page versions; tier mapping of duplicate features was not clear in the summary."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "The listing shows a 4.9 rating from 217 ratings, requires a Dedupely subscription, and says it finds and merges duplicates on any HubSpot plan from Free to Enterprise, with unlimited matching and merging.",
        "label": "HubSpot Marketplace: Dedupely",
        "url": "https://ecosystem.hubspot.com/marketplace/listing/dedupely",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "A paid app built for this exact problem has many reviewers, suggesting existing spend.",
        "level": "existing-spend",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Vendor claims; ratings show usage, not how many pay or on which HubSpot tier."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "Plans listed at $40 (Starter), $80 (Basic) and $140 (Pro) per month, as provided by Dedupely.",
        "label": "G2: Dedupely pricing",
        "url": "https://www.g2.com/products/dedupely/pricing",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Price anchor for paid dedupe.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Vendor-supplied pricing; tier structure differs from the HubSpot listing."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "A $0 plan for portals under 10,000 records with unlimited merges, duplicate detection and users; pricing based on record count of selected objects. A third-party listing reports a Pro plan at $25 a month billed yearly.",
        "label": "HubSpot Marketplace: Koalify",
        "url": "https://ecosystem.hubspot.com/marketplace/listing/koalify-io",
        "sourceType": "vendor",
        "publishedAt": "2026-02-23",
        "supports": "Small HubSpot databases can already be deduplicated for free (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Eligibility wording differs between sources; Pro price is from a third party."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "A free plan scans up to 5,000 contacts and companies.",
        "label": "HubSpot Marketplace: Dedupe Desk",
        "url": "https://ecosystem.hubspot.com/marketplace/listing/dedupe-desk",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Another free option for small portals (counterevidence).",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. Paid tiers and adoption not seen."
      },
      {
        "observedAt": "2026-12-14",
        "observation": "Insycle has 187 G2 reviews averaging 4.7; reviewers credit it with saving hours merging HubSpot duplicates, while others call it expensive for larger HubSpot accounts.",
        "label": "G2: Insycle reviews",
        "url": "https://www.g2.com/products/insycle/reviews",
        "sourceType": "review",
        "publishedAt": null,
        "supports": "Buyers already pay for HubSpot dedupe, and some find incumbents pricey.",
        "level": "existing-spend",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (WebFetch could not resolve hosts outside the session allowlist), so wording is unverified. G2 reviews are self-selected; review count and rating vary by snapshot."
      }
    ],
    "sources": [
      [
        "HubSpot Community: Bulk merging duplicate contacts",
        "https://community.hubspot.com/t/bulk-merging-duplicate-contacts/113646"
      ],
      [
        "HubSpot Community: Remove 250 merge limit",
        "https://community.hubspot.com/t/remove-250-merge-limit/119014"
      ],
      [
        "HubSpot Community idea: More efficient way to find and merge duplicate contacts",
        "https://community.hubspot.com/t5/HubSpot-Ideas/More-efficient-way-to-find-and-merge-duplicate-contacts/idc-p/187849"
      ],
      [
        "HubSpot Knowledge Base: Manage duplicate records",
        "https://knowledge.hubspot.com/records/manage-duplicate-records"
      ],
      [
        "HubSpot: Data Hub pricing",
        "https://www.hubspot.com/pricing/data"
      ],
      [
        "HubSpot Marketplace: Dedupely",
        "https://ecosystem.hubspot.com/marketplace/listing/dedupely"
      ],
      [
        "G2: Dedupely pricing",
        "https://www.g2.com/products/dedupely/pricing"
      ],
      [
        "HubSpot Marketplace: Koalify",
        "https://ecosystem.hubspot.com/marketplace/listing/koalify-io"
      ],
      [
        "HubSpot Marketplace: Dedupe Desk",
        "https://ecosystem.hubspot.com/marketplace/listing/dedupe-desk"
      ],
      [
        "G2: Insycle reviews",
        "https://www.g2.com/products/insycle/reviews"
      ]
    ]
  },
  {
    "id": "tpt-direct-store",
    "name": "Off-TPT Shelf",
    "title": "A direct-sales storefront for Teachers Pay Teachers sellers who decline TPT’s new exclusivity",
    "category": "Education",
    "model": "B2C",
    "type": "SaaS",
    "summary": "A storefront and catalog-move tool for teacher-authors leaving TPT’s Premium tier, which retires on December 31, 2026. Sellers then choose between Exclusive (77.5% payout, sell only on TPT) and Basic (55% payout, sell anywhere). The anger is real and well timed. But Payhip, Sellfy, Getly and others already target these sellers with free or cheap plans, and what sellers lose by leaving TPT is its buyer traffic, which no storefront replaces.",
    "buyer": "Teacher-authors who sold on TPT’s Premium tier, already sell or want to sell on their own website, email list or other marketplaces, and so will not sign TPT’s exclusivity terms. The seller is a sole proprietor who feels the pain and pays.",
    "problem": "TPT closed Premium to new sellers on October 1, 2026 and replaced it with an Exclusive membership ($59.95 a year, 77.5% payout) that requires selling digital teaching resources only on TPT. Premium sellers who do not opt in by December 31, 2026 become Basic sellers (55% payout plus $0.30 per resource). Sellers with their own sites and email lists face a choice between giving up those channels and taking a large cut in TPT payout. Two petitions object to the change.",
    "solution": "If pursued: a storefront made for classroom resources that imports a seller’s TPT catalog (titles, previews, grade and subject tags), delivers files, handles school purchase orders and multi-license sales, and gathers buyer emails, priced below what the TPT payout gap costs a mid-size seller.",
    "revenue": "Hypothesis (unvalidated): $10-25 a month or 2-5% of sales. Existing offers anchor it low: Payhip’s free plan charges 5% per sale and its paid plans waive that fee, and Sellfy advertises zero transaction fees from $22 a month billed yearly. These are offers, not proof of buyers.",
    "gap": "None found that software can close. Payhip has a page aimed at TPT sellers and a free plan with a marketplace; Sellfy, Getly and other stores publish TPT-alternative guides; general tools (Shopify, Stan) also exist. What a seller loses by leaving TPT is the marketplace’s teacher traffic, not a checkout. A possible narrow gap is catalog migration from TPT, but whether TPT offers a usable product export was not confirmed in this run.",
    "timing": "Strong but brief. The Premium-to-Exclusive deadline is December 31, 2026. Sellers decide in the next ten days, and competitors are already courting them. A new product could not ship before the decision.",
    "fit": "Unconfirmed assumptions. A solo builder can ship a digital-download store, but has no confirmed access to TPT seller communities (mostly Facebook groups and seller podcasts) and no edge over funded storefront vendors.",
    "risks": [
      "Crowded: Payhip, Sellfy, Getly and general storefronts already target departing TPT sellers, some with free plans.",
      "Most sellers may stay on TPT. Some sources argue Exclusive pays off for anyone whose sales are mainly on TPT.",
      "Own-store sales depend on the seller’s own audience; the tool cannot provide buyers, which is the hard part.",
      "Teacher-authors are small, price-sensitive sole proprietors; many earn little.",
      "TPT could soften the terms after the petitions, removing the trigger."
    ],
    "pilot": [
      "Before building, read TPT’s Exclusive FAQs and the seller terms to confirm exactly what Basic sellers may do and whether a catalog export exists. Stop if exports are impossible and manual moves are the only route that competitors also offer.",
      "Ask 10 TPT sellers who chose Basic in January 2027 what they set up instead and what it lacks. Continue only if at least 4 name the same unmet need that Payhip or Sellfy do not cover and say they would pay for it."
    ],
    "assumptions": [
      "TPT terms and payout figures come from TPT’s seller page and help center as seen in search summaries, and match several third-party fee calculators; some third-party pages showed conflicting figures.",
      "The number of Premium sellers who will choose Basic is unknown.",
      "Seller blog posts were seen only by title; their content was not read."
    ],
    "level": "repeated-pain",
    "verdict": "Pass",
    "verdictRationale": "TPT’s exclusivity change is a real trigger: two petitions, seller blog posts and many fee calculators show that sellers are angry and choosing. But the job a departing seller needs done, selling downloads from their own site, is already served cheaply or for free by Payhip, Sellfy and others, several of which market directly to TPT sellers. The real loss, TPT’s buyer traffic, is not something a storefront fixes. No source showed a seller who tried existing stores and found a gap. This would move to Watch only if sellers who chose Basic report a specific unmet workflow, such as school purchase orders or catalog migration, that current stores fail.",
    "nextStep": "Shelve. Revisit in February 2027 by reading TPT seller forums and podcasts for what Basic sellers set up and what broke.",
    "evidence": "Researched report",
    "status": "Fresh trigger and seller anger; storefront alternatives already court these sellers",
    "sourceNote": "All page fetches failed in this run (the session’s network settings blocked every host tried), so every entry relies on search-result summaries and is unverified until re-fetched. The change.org petitions’ signature counts were not seen. Payhip, Sellfy and Getly are competitors with an interest in sellers leaving TPT, so their framing is marketing.",
    "addedAt": "2026-12-21",
    "reviewedAt": "2026-12-21",
    "evidenceLog": [
      {
        "observedAt": "2026-12-21",
        "observation": "TPT lists Basic at a one-time $29 fee with a 55% payout and a $0.30 transaction fee per resource, and Exclusive at $59.95 a year with a 77.5% payout and a $0.15 fee only on orders under $3. Exclusive sellers must sell digital educational resources only on TPT.",
        "label": "TPT: Become a Seller",
        "url": "https://www.teacherspayteachers.com/become-a-seller",
        "sourceType": "vendor",
        "publishedAt": "2026",
        "supports": "Defines the payout gap and the exclusivity condition that creates the trigger.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Figures matched several third-party fee calculators; one third-party guide listed conflicting numbers."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "Premium sellers who want to be Exclusive on January 1, 2027 must sign up by December 31, 2026, or their accounts convert to Basic on that date. Summaries from other sources say TPT waives the $29 Basic fee for converted Premium sellers and keeps their 80% payout through December 31, 2026.",
        "label": "TPT Help: Exclusive Seller FAQs for Existing Premium Sellers",
        "url": "https://help.teacherspayteachers.com/hc/en-us/articles/53904699940116-Exclusive-Seller-FAQs-for-Existing-Premium-Sellers",
        "sourceType": "vendor",
        "publishedAt": "2026",
        "supports": "Sets a hard decision deadline for every Premium seller.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. The fee waiver and 80% interim rate were reported by third-party pages, not seen on this page."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "Sellers ask TPT to remove or revise restrictions on selling resources through their own websites, memberships, storefronts or other platforms, and to give meaningful notice before major changes. The petition says sellers have invested significant time and money into websites, email lists, memberships, marketing and direct customer relationships.",
        "label": "Change.org petition: reconsider the new seller terms restricting off-platform sales",
        "url": "https://www.change.org/p/teachers-pay-teachers-reconsider-the-new-seller-terms-restricting-off-platform-sales",
        "sourceType": "community",
        "publishedAt": "2026-10-01",
        "supports": "Seller voice: the exclusivity terms collide with channels sellers already pay for.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Signature count not seen; petition authors are self-selected and organized."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "Sellers who built part of their small businesses around TPT ask it to keep Premium and offer Exclusive as an optional tier with a substantially higher payout. They say exclusivity gives up the ability to sell through a personal website, another marketplace or future channels.",
        "label": "Change.org petition: TPT keep Premium membership",
        "url": "https://www.change.org/p/teachers-pay-teachers-tpt-keep-premium-membership",
        "sourceType": "community",
        "publishedAt": "2026",
        "supports": "A second, independent seller objection to the same change.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Signature count and exact date not seen."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "A seller who also runs a membership site on their own domain published a post titled “Teachers Pay Teachers Wants Exclusivity but Pays Sellers Less.”",
        "label": "Montessori Physical Education blog: TPT wants exclusivity but pays sellers less",
        "url": "https://www.montessoriphysicaleducation.com/new-blog/tpt-wants-exclusivity-and-they-want-to-pay-me-less-for-it2026/10/23",
        "sourceType": "customer",
        "publishedAt": "2026-10-23",
        "supports": "Seller voice from someone with an existing direct channel.",
        "level": "attention",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Only the title and URL were seen; the post’s content was not read. Its own January 2025 membership pricing posts appeared in a separate result."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "A TPT seller and seller coach published a post titled “Teachers Pay Teachers Changes: Why I’m Selling Direct.”",
        "label": "Vicky Weber: Teachers Pay Teachers changes, why I’m selling direct",
        "url": "https://www.vickyweber.com/post/teachers-pay-teachers-changes",
        "sourceType": "customer",
        "publishedAt": null,
        "supports": "Shows at least one established seller choosing direct sales.",
        "level": "attention",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Only the title was seen; reasons and audience size unknown. The author sells coaching to other sellers, so the post may also be marketing."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "Payhip markets a TPT-alternative page. Its free plan charges 5% per sale plus PayPal or Stripe fees, paid plans waive the 5%, and it says the free plan has no feature gating. A Payhip marketplace opens to sellers after $10 in sales and staff approval.",
        "label": "Payhip: Teachers Pay Teachers alternative",
        "url": "https://payhip.com/tpt-alternatives",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Counterevidence: a free storefront aimed at TPT sellers already exists.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Vendor marketing; page title referred to 2025; marketplace terms came from another Payhip page."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "Sellfy compares nine TPT alternatives and advertises zero transaction fees from $22 a month billed yearly. It argues TPT Basic has no exclusivity, so TPT can stay the discovery channel while the seller’s own store serves their social and email audience.",
        "label": "Sellfy blog: Teachers Pay Teachers alternatives",
        "url": "https://sellfy.com/blog/teachers-pay-teachers-alternatives/",
        "sourceType": "vendor",
        "publishedAt": "2026",
        "supports": "Counterevidence: competitors already court departing sellers and frame Basic plus own store as the default.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Competitor marketing with an interest in the outcome."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "Getly says TPT retired Premium on October 1, 2026, and that selling the same resources elsewhere means a seller cannot be Exclusive for them.",
        "label": "Getly: Teachers Pay Teachers alternatives",
        "url": "https://www.getly.store/alternatives/teachers-pay-teachers",
        "sourceType": "vendor",
        "publishedAt": "2026",
        "supports": "Another store targeting the same sellers.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Competitor marketing; dates are its own account."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "A podcast for TPT sellers, from a business listed as offering web design, systems and marketing, says sales are way down for many TPT sellers.",
        "label": "Small Business Savvy podcast: navigating TPT seller burnout and slumps",
        "url": "https://www.buzzsprout.com/1998537/13486429-63-refuel-refocus-navigating-tpt-seller-burnout-and-slumps",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Services firms already sell websites and systems to TPT sellers; also suggests TPT income is under pressure.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. No figures or causes; publication date not seen and may predate the 2026 change."
      }
    ],
    "sources": [
      [
        "TPT: Become a Seller",
        "https://www.teacherspayteachers.com/become-a-seller"
      ],
      [
        "TPT Help: Exclusive Seller FAQs for Existing Premium Sellers",
        "https://help.teacherspayteachers.com/hc/en-us/articles/53904699940116-Exclusive-Seller-FAQs-for-Existing-Premium-Sellers"
      ],
      [
        "Change.org petition: reconsider the new seller terms restricting off-platform sales",
        "https://www.change.org/p/teachers-pay-teachers-reconsider-the-new-seller-terms-restricting-off-platform-sales"
      ],
      [
        "Change.org petition: TPT keep Premium membership",
        "https://www.change.org/p/teachers-pay-teachers-tpt-keep-premium-membership"
      ],
      [
        "Montessori Physical Education blog: TPT wants exclusivity but pays sellers less",
        "https://www.montessoriphysicaleducation.com/new-blog/tpt-wants-exclusivity-and-they-want-to-pay-me-less-for-it2026/10/23"
      ],
      [
        "Vicky Weber: Teachers Pay Teachers changes, why I’m selling direct",
        "https://www.vickyweber.com/post/teachers-pay-teachers-changes"
      ],
      [
        "Payhip: Teachers Pay Teachers alternative",
        "https://payhip.com/tpt-alternatives"
      ],
      [
        "Sellfy blog: Teachers Pay Teachers alternatives",
        "https://sellfy.com/blog/teachers-pay-teachers-alternatives/"
      ],
      [
        "Getly: Teachers Pay Teachers alternatives",
        "https://www.getly.store/alternatives/teachers-pay-teachers"
      ],
      [
        "Small Business Savvy podcast: navigating TPT seller burnout and slumps",
        "https://www.buzzsprout.com/1998537/13486429-63-refuel-refocus-navigating-tpt-seller-burnout-and-slumps"
      ]
    ]
  },
  {
    "id": "publisher-file-rescue",
    "name": "Pub Rescue",
    "title": "Converting old Microsoft Publisher files after Publisher’s retirement",
    "category": "Data & Integrations",
    "model": "B2C",
    "type": "Consumer software",
    "summary": "A conversion service for churches, clubs, schools and small offices with years of newsletters and flyers in Microsoft Publisher’s .pub format, which Microsoft retired in October 2026. Users are clearly upset, but free LibreOffice, Microsoft’s own batch-to-PDF script, $15-50 converter apps and paid Publisher replacements (PubKeep, Korva) already cover the job, and the buyers are price-sensitive.",
    "buyer": "Volunteers and office staff at small organizations (churches, clubs, schools, small businesses) and individuals who kept newsletters, brochures and templates in .pub files. Often the same person uses and pays, with small budgets.",
    "problem": "Microsoft ended Publisher support in October 2026, and Microsoft 365 subscribers lost access to the app. Users with archives of .pub files must convert them to PDF for keeping and to another editor to keep editing them. Microsoft’s batch script needs a working Publisher install, conversions can lose layout, and Word and PowerPoint do not open .pub files.",
    "solution": "If pursued: an upload-and-convert service that turns folders of .pub files into PDFs plus editable files (Word, Canva-compatible or an open layout format), with a side-by-side check of each page for layout errors.",
    "revenue": "Hypothesis (unvalidated): $19-49 one-time per archive, or a per-file price for large batches. Existing offers set the ceiling: iOS PUB Converter at $14.99, Mac converters at $39.99-49.99, Korva at a one-time $49, PubKeep at $149. These are offers, not proof of buyers.",
    "gap": "None found. LibreOffice Draw opens Publisher 2003-2021 files for free; Microsoft publishes a batch-to-PDF script; perpetual Office installs reportedly keep running; paid replacements (PubKeep, Korva, PubHarbor and others listed on AlternativeTo) and converter apps already exist. Remaining pain is layout fidelity in conversion, which every tool shares because the format is reverse-engineered.",
    "timing": "The trigger has passed: retirement took effect in October 2026, and replacements launched before and around it (PubKeep had an October 2026 founder price). Demand will fade as archives get converted once.",
    "fit": "Unconfirmed assumptions. A solo builder could wrap open-source import libraries in a web service, but faces one-time buyers, support for layout complaints, and competitors already covered by the tech press.",
    "risks": [
      "Free alternatives (LibreOffice Draw, Microsoft’s PowerShell script for users with Publisher still installed) cover most conversions.",
      "One-time need: each archive is converted once, so there is no recurring revenue.",
      "Paid replacements launched first and gained press coverage (TidBITS, Office Watch, The Register).",
      "Layout fidelity depends on reverse-engineered format libraries; complaints would land on the converter.",
      "Buyers are volunteers and small organizations with little budget."
    ],
    "pilot": [
      "Collect 20 real .pub newsletters from volunteers and convert them with LibreOffice and one paid tool. Stop if at least 17 convert acceptably for free.",
      "Only if free conversion fails often, offer a $29 done-for-you conversion in two church-administrator or Publisher-refugee Facebook groups. Stop if fewer than 5 pay within two weeks."
    ],
    "assumptions": [
      "Retirement dates differ across Microsoft page versions (October 1 or 13, 2026); this report uses October 2026.",
      "Whether perpetual-license Publisher keeps running indefinitely was reported in Microsoft Q&A answers, not confirmed in Microsoft’s own text in this run.",
      "Converter prices came from app store and press summaries and vary by country."
    ],
    "level": "repeated-pain",
    "verdict": "Pass",
    "verdictRationale": "Many users complain about losing Publisher, and some have years of files to rescue, so the pain is real and widespread. But the job is one-time, free tools already do most of it, and several paid replacements and converters launched before the deadline and were covered by the tech press. The buyers (volunteers, churches, small offices) have small budgets. This would move to Watch only if testing showed that free and paid tools mangle a common file type that many users hold, and that those users would pay to fix it.",
    "nextStep": "Shelve. No follow-up unless a test of real newsletters shows that conversion often fails.",
    "evidence": "Researched report",
    "status": "Widespread frustration; free and paid conversion routes already exist",
    "sourceNote": "All page fetches failed in this run (the session’s network settings blocked every host tried), so every entry relies on search-result summaries and is unverified until re-fetched. Several Microsoft Q&A threads were seen only by title. Press coverage of replacement apps may reflect vendor outreach.",
    "addedAt": "2026-12-21",
    "reviewedAt": "2026-12-21",
    "evidenceLog": [
      {
        "observedAt": "2026-12-21",
        "observation": "Microsoft says Publisher support ends in October 2026 and Microsoft 365 subscribers lose access. It recommends converting important .pub files to PDF for archiving or to Word for editing, suggests Word, PowerPoint or Designer for new work, and provides a sample PowerShell script (Convert-PubFileToPDF.ps1) that batch-converts .pub files to PDF but requires a working, licensed Publisher install.",
        "label": "Microsoft Support: Publisher will no longer be supported after October 2026",
        "url": "https://support.microsoft.com/en-us/office/microsoft-publisher-will-no-longer-be-supported-after-october-2026-ee6302a2-4bc7-4841-babf-8e9be3acbfd7",
        "sourceType": "vendor",
        "publishedAt": "2026",
        "supports": "Establishes the trigger and the official, free conversion route.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Page versions differ on the date (October 1 vs October 13, 2026)."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "One of many Microsoft Q&A threads protesting the retirement, alongside titles such as “Dropping Publisher stinks,” “Publisher Leaving” and “Why is Publisher being discontinued?” Answers say Microsoft has not signalled a reversal, and one notes that businesses, schools and individuals hold years of newsletters, brochures and templates in .pub format.",
        "label": "Microsoft Q&A: We rely on Publisher",
        "url": "https://learn.microsoft.com/en-us/answers/questions/5780492/we-rely-on-publisher",
        "sourceType": "community",
        "publishedAt": "2026",
        "supports": "Customer voice: users depend on Publisher and its file archive.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Only titles and summary text seen; the quoted answer could not be tied to a specific thread."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "A user asks how to migrate Publisher files and what replaces Publisher.",
        "label": "Microsoft Q&A: Can I migrate my Publisher files, what replaces it",
        "url": "https://learn.microsoft.com/en-us/answers/questions/5780232/can-i-migrate-my-publisher-files-what-replaces-it",
        "sourceType": "community",
        "publishedAt": "2026",
        "supports": "Users specifically seek a file migration path.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Only the title was seen; the answer content is unknown."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "Neowin reports that hundreds of people in several Facebook groups are voicing displeasure, including users upset that they will not be able to open existing Publisher files.",
        "label": "Neowin: People are furious that Microsoft is killing off Publisher",
        "url": "https://www.neowin.net/reports/people-are-furious-that-microsoft-is-killing-off-publisher/",
        "sourceType": "news",
        "publishedAt": null,
        "supports": "Independent report of broad frustration.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Publication date not seen; Facebook group posts were not checked directly."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "A university IT help desk notes that third-party tools in the Microsoft Store can view and convert .pub files, though the university does not support them.",
        "label": "UW–Madison KB: Microsoft Publisher end of life",
        "url": "https://kb.wisc.edu/helpdesk/164232",
        "sourceType": "research",
        "publishedAt": "2026",
        "supports": "Institutions point users to existing converters rather than a missing tool.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Classified as research for lack of a better source type; it is an IT help article."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "Says LibreOffice Draw (Windows, Mac, Linux) opens files from Publisher 2003 through 2021 and Microsoft 365, with older files less reliable. Lists PubKeep ($149, free trial) as the most Publisher-like replacement, and Affinity, PubKeep and Korva as Mac options. Advises keeping a PDF for faithful viewing plus an editable copy.",
        "label": "Office Watch: every way to open .pub files since Publisher died",
        "url": "https://office-watch.com/2026/open-pub-files-without-publisher/",
        "sourceType": "news",
        "publishedAt": "2026",
        "supports": "Counterevidence: free and paid routes already exist and are documented.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Snippets mixed this article with a sister Office Watch article; some details may come from either."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "TidBITS reports PubKeep, a Publisher replacement for Mac and Windows, with a 7-day trial, a $149 single-user license and a $99 founder price through October 31, 2026.",
        "label": "TidBITS: PubKeep coverage",
        "url": "https://tidbits.com/?p=76164",
        "sourceType": "news",
        "publishedAt": "2026",
        "supports": "A paid replacement launched ahead of the deadline.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Price is an offer; no sales figures."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "Korva, offline desktop publishing for macOS, Windows and Linux, is listed with a one-time $49 Pro license and a free first project.",
        "label": "Purshology: Korva directory listing",
        "url": "https://www.purshology.com/directory/korva/",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "A cheaper paid replacement also exists.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Vendor-supplied details in a directory; .pub import capability was implied by AlternativeTo listings, not confirmed."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "An iOS and iPad app listed at $14.99 in the US store that batch-converts Publisher files to Word, PDF and RTF. Separate Mac listings sell converters at $39.99 and $49.99.",
        "label": "Apple App Store: PUB Converter",
        "url": "https://apps.apple.com/us/app/pub-converter/id1367141608",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Converters already sell at low prices.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Prices vary by country; ratings and download counts not seen."
      }
    ],
    "sources": [
      [
        "Microsoft Support: Publisher will no longer be supported after October 2026",
        "https://support.microsoft.com/en-us/office/microsoft-publisher-will-no-longer-be-supported-after-october-2026-ee6302a2-4bc7-4841-babf-8e9be3acbfd7"
      ],
      [
        "Microsoft Q&A: We rely on Publisher",
        "https://learn.microsoft.com/en-us/answers/questions/5780492/we-rely-on-publisher"
      ],
      [
        "Microsoft Q&A: Can I migrate my Publisher files, what replaces it",
        "https://learn.microsoft.com/en-us/answers/questions/5780232/can-i-migrate-my-publisher-files-what-replaces-it"
      ],
      [
        "Neowin: People are furious that Microsoft is killing off Publisher",
        "https://www.neowin.net/reports/people-are-furious-that-microsoft-is-killing-off-publisher/"
      ],
      [
        "UW–Madison KB: Microsoft Publisher end of life",
        "https://kb.wisc.edu/helpdesk/164232"
      ],
      [
        "Office Watch: every way to open .pub files since Publisher died",
        "https://office-watch.com/2026/open-pub-files-without-publisher/"
      ],
      [
        "TidBITS: PubKeep coverage",
        "https://tidbits.com/?p=76164"
      ],
      [
        "Purshology: Korva directory listing",
        "https://www.purshology.com/directory/korva/"
      ],
      [
        "Apple App Store: PUB Converter",
        "https://apps.apple.com/us/app/pub-converter/id1367141608"
      ]
    ]
  },
  {
    "id": "square-qbo-reconcile",
    "name": "Clean Close for Square",
    "title": "Square-to-QuickBooks Online reconciliation for small retailers and cafés",
    "category": "Data & Integrations",
    "model": "B2B",
    "type": "SaaS",
    "summary": "A sync and reconciliation tool for small Square sellers whose QuickBooks Online books show duplicate income and fees that do not match deposits. The complaints are numerous, but Intuit’s own connector, Square’s Commerce Sync, Synder, and Amaka’s free tier already sync Square to QuickBooks. The usual fix is an accounting setup (one connection, a clearing account), which bookkeepers already sell.",
    "buyer": "Owners of small Square-based businesses (cafés, retail shops, salons) who keep their own QuickBooks Online books, and the freelance bookkeepers who serve them. The owner pays; a bookkeeper often chooses the tool.",
    "problem": "When both the bank feed and a Square connector bring sales into QuickBooks Online, income is recorded twice. Square pays out net of fees and refunds, so deposits never match gross sales, and users report fees imported wrongly. Fixing it means excluding duplicates, matching net deposits, or setting up a clearing account, which many owners do not know how to do.",
    "solution": "If pursued: a Square-to-QuickBooks sync that posts a daily summary to a clearing account, books fees separately, and matches each Square payout to its bank deposit, flagging any duplicates from the bank feed.",
    "revenue": "Hypothesis (unvalidated): $15-30 a month per Square location. No reliable competitor price was confirmed in this run; Square describes Commerce Sync as flat-rate without showing the amount, and Amaka offers a free tier.",
    "gap": "None found. Intuit’s Square connector imports sales individually or as a daily summary; Square lists Commerce Sync for nightly summary posting with deposit reconciliation; Square’s help center documents a Synder integration; Amaka syncs a daily summary for free. The common errors come from setup choices (two connections for the same money, no clearing account), which bookkeepers already fix as a service.",
    "timing": "No new trigger. Many visible threads date from 2018-2019; no 2025-2026 connector change was found.",
    "fit": "Unconfirmed assumptions. A solo builder can use both public APIs, but would compete with Intuit, Square’s own marketplace app and established sync vendors, and would carry the support load of other people’s books.",
    "risks": [
      "Crowded: Intuit’s connector, Square Commerce Sync, Synder and Amaka (free tier) already sync Square to QuickBooks.",
      "The root cause is often bookkeeping setup, not missing software; a bookkeeper’s one-time fix competes with a subscription.",
      "Errors in someone else’s books create support load and liability.",
      "Platform risk: Intuit or Square can improve their own connectors at any time."
    ],
    "pilot": [
      "Before building, set up a test Square account and QuickBooks Online file and run Intuit’s connector and Amaka with a clearing account. Stop if both produce clean reconciliations.",
      "Only if a failure appears, ask 10 bookkeepers who serve Square clients how often they see it and what they charge to fix it. Stop if fewer than 4 see it monthly."
    ],
    "assumptions": [
      "The number and age of complaint threads were judged from search results; many threads are old.",
      "Competitor prices were not confirmed; listings conflicted or showed no figures.",
      "Whether the Canadian connector still lacks daily summaries was not confirmed."
    ],
    "level": "repeated-pain",
    "verdict": "Pass",
    "verdictRationale": "Square users clearly struggle to reconcile sales, fees and deposits in QuickBooks Online, as many community threads show. But at least four products already sync Square to QuickBooks, including Intuit’s own connector, Square’s marketplace app and a free tier from Amaka, and the threads point to setup mistakes that bookkeepers fix rather than a missing tool. No source showed users who tried these tools and still could not reconcile. This would move to Watch if testing found a common case, such as partial refunds, tips or multi-location payouts, that the existing tools post wrongly.",
    "nextStep": "Shelve. Revisit only if Intuit or Square drops its connector or a test shows a repeatable failure in existing tools.",
    "evidence": "Researched report",
    "status": "Real setup pain, already served by several connectors and bookkeepers",
    "sourceNote": "All page fetches failed in this run (the session’s network settings blocked every host tried), so every entry relies on search-result summaries and is unverified until re-fetched. Several community threads were seen only by title, and many date from 2018-2019. Bookkeeping-firm and repair-service guides are marketing.",
    "addedAt": "2026-12-21",
    "reviewedAt": "2026-12-21",
    "evidenceLog": [
      {
        "observedAt": "2026-12-21",
        "observation": "A user reports the Square integration creating duplicate entries in QuickBooks Online. Related threads in the same results attribute duplicates to the bank feed and the Square app both importing the same sales, with one Intuit answer advising to keep only one connection for the same money.",
        "label": "QuickBooks Community: Square integration creating duplicate entries",
        "url": "https://quickbooks.intuit.com/learn-support/en-us/reports-and-accounting/square-integration-creating-duplicate-entries/00/1436507",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Customer voice: duplicate income from overlapping connections.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. The thread’s own text was seen only as a title; the cause and fix come from summaries of related threads. Date not seen."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "A user reports that Square fees in QuickBooks do not match Square’s records; summaries mention transactions with overstated Square fees and double transactions as a likely cause.",
        "label": "QuickBooks Community: Fees in QB not matching to Square",
        "url": "https://quickbooks.intuit.com/learn-support/en-us/reports-and-accounting/fees-in-qb-not-matching-to-square/00/1384899",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Fee mismatches are a recurring complaint.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Summary text may blend several threads; date not seen."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "A user says their Square transactions do not match their deposits in QuickBooks.",
        "label": "QuickBooks Community: Square transactions not the same as deposits",
        "url": "https://quickbooks.intuit.com/community/other-questions-88/hello-my-transaction-from-square-is-not-the-same-as-deposits-it-doesn-t-match-with-each-other-180287",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Deposits net of fees confuse owners.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Only the title was seen; date not seen."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "A Square seller reports that Square app transactions are messing up their QuickBooks Online books.",
        "label": "Square Community: Square app transactions messing up in QuickBooks Online",
        "url": "https://community.squareup.com/t5/Troubleshooting/Square-App-Transactions-messing-up-in-quickbooks-online/m-p/732933",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "The same pain appears on Square’s side, not only Intuit’s.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Only the title was seen; date not seen."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "A Canadian user reports that the Canadian version of the Square connection imports only individual transactions, not a daily summary.",
        "label": "QuickBooks Community: Square connect setup does not allow daily sync",
        "url": "https://quickbooks.intuit.com/community/other-questions-72/square-connect-set-up-does-not-allow-daily-sync-with-qb-142600",
        "sourceType": "community",
        "publishedAt": null,
        "supports": "Possible regional gap in Intuit’s connector.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. May be outdated; no date seen; regional behavior not confirmed."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "Intuit’s Square connection lets users import sales individually or as a daily summary, and Intuit recommends the daily summary because many individual transactions can cause performance issues.",
        "label": "QuickBooks Help: Connect your Square account to QuickBooks Online",
        "url": "https://quickbooks.intuit.com/learn-support/en-us/banking/connect-your-square-account-to-quickbooks-online/00/818576",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Counterevidence: the platform already offers summary posting.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Feature details beyond import mode not seen."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "Square lists Commerce Sync as a flat-rate, unlimited-sales app with multi-location support that transfers Square sales to QuickBooks or Xero nightly, by summary or by category, and handles deposit reconciliation.",
        "label": "Square App Marketplace: Commerce Sync for QuickBooks & Xero",
        "url": "https://squareup.com/us/en/app-marketplace/app/commerce-sync-for-quickbooks-xero",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Counterevidence: a reconciliation-focused app is already in Square’s marketplace.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Price amount not shown in summaries; vendor claims; usage not seen."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "Square’s help center says Square integrates with Synder to automate bookkeeping of Square sales in QuickBooks and Xero.",
        "label": "Square Help: Synder and Square",
        "url": "https://squareup.com/help/us/en/article/7542-synder-and-square",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Another established sync vendor is endorsed by Square.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Synder pricing conflicted across listings and is not used here."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "Amaka offers a free Square-to-QuickBooks integration that syncs a summary of the previous day’s sales into QuickBooks as an invoice.",
        "label": "Amaka: Square to QuickBooks integration",
        "url": "https://amaka.com/integrations/square/quickbooks/",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Counterevidence: a free summary sync exists.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Free-tier limits and paid prices not seen."
      },
      {
        "observedAt": "2026-12-21",
        "observation": "A bookkeeping firm publishes a guide explaining that Square payouts are net of fees and refunds, so they never equal gross sales, and that the connectors import transactions but do not reconcile the books on their own.",
        "label": "McKi Bookkeeping: why your Square deposits don’t match QuickBooks",
        "url": "https://mckibookkeeping.com/why-your-square-deposits-dont-match-quickbooks/",
        "sourceType": "vendor",
        "publishedAt": null,
        "supports": "Bookkeepers already sell the fix, which is mostly setup knowledge.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Marketing content; attribution of specific advice across several guides in the summary is uncertain."
      }
    ],
    "sources": [
      [
        "QuickBooks Community: Square integration creating duplicate entries",
        "https://quickbooks.intuit.com/learn-support/en-us/reports-and-accounting/square-integration-creating-duplicate-entries/00/1436507"
      ],
      [
        "QuickBooks Community: Fees in QB not matching to Square",
        "https://quickbooks.intuit.com/learn-support/en-us/reports-and-accounting/fees-in-qb-not-matching-to-square/00/1384899"
      ],
      [
        "QuickBooks Community: Square transactions not the same as deposits",
        "https://quickbooks.intuit.com/community/other-questions-88/hello-my-transaction-from-square-is-not-the-same-as-deposits-it-doesn-t-match-with-each-other-180287"
      ],
      [
        "Square Community: Square app transactions messing up in QuickBooks Online",
        "https://community.squareup.com/t5/Troubleshooting/Square-App-Transactions-messing-up-in-quickbooks-online/m-p/732933"
      ],
      [
        "QuickBooks Community: Square connect setup does not allow daily sync",
        "https://quickbooks.intuit.com/community/other-questions-72/square-connect-set-up-does-not-allow-daily-sync-with-qb-142600"
      ],
      [
        "QuickBooks Help: Connect your Square account to QuickBooks Online",
        "https://quickbooks.intuit.com/learn-support/en-us/banking/connect-your-square-account-to-quickbooks-online/00/818576"
      ],
      [
        "Square App Marketplace: Commerce Sync for QuickBooks & Xero",
        "https://squareup.com/us/en/app-marketplace/app/commerce-sync-for-quickbooks-xero"
      ],
      [
        "Square Help: Synder and Square",
        "https://squareup.com/help/us/en/article/7542-synder-and-square"
      ],
      [
        "Amaka: Square to QuickBooks integration",
        "https://amaka.com/integrations/square/quickbooks/"
      ],
      [
        "McKi Bookkeeping: why your Square deposits don’t match QuickBooks",
        "https://mckibookkeeping.com/why-your-square-deposits-dont-match-quickbooks/"
      ]
    ]
  },
  {
    "id": "delivery-dispute-recovery",
    "name": "Payout Guard",
    "title": "Delivery-app error charge disputes for independent restaurants",
    "category": "Food & Beverage",
    "model": "B2B",
    "type": "SaaS",
    "summary": "A tool that finds DoorDash, Uber Eats and Grubhub error charges deducted from an independent restaurant’s payouts and helps dispute them. The cost is real and operators say disputing is slow, but Otter, Loop, Voosh, Orders.co, Restaurant365 and Deliverect already sell automated recovery, some on a no-recovery-no-fee basis, and DoorDash says third-party dispute filing breaks its portal terms.",
    "buyer": "Owners or general managers of single-location or small multi-unit independent restaurants with steady third-party delivery volume. The owner feels the lost payout and approves spend.",
    "problem": "Delivery apps deduct error charges (missing or wrong items, customer refunds) from restaurant payouts. DoorDash says these can run from 25% to 100% of the item price plus tax. Disputing means reviewing each order in each merchant portal within a short window; operators describe it as complicated and time-consuming, so many do not file at all.",
    "solution": "If pursued: a read-only payout analyzer that pulls error charges from each delivery platform, matches them to POS and kitchen records, ranks which charges are worth disputing, and pre-fills evidence for the owner to submit themselves.",
    "revenue": "Hypothesis (unvalidated): a share of recovered money (for example 20-30%) or a flat $49-99 a month per location. No competitor price was confirmed in this run; Orders.co advertises “No Recovery, No Fee” and Loop shows only a demo request.",
    "gap": "None found for a new entrant. Otter (Revenue Recapture), Loop, Voosh, Orders.co, Restaurant365 and Deliverect (Reclaim) all advertise automated detection or filing of delivery disputes. Voosh was described as aimed at chains, but Otter and Orders.co sell to smaller operators, and Orders.co’s contingency model removes the price objection. The bigger obstacle is that DoorDash’s help center says using third parties to submit error-charge disputes goes against its portal terms, and it caps how many charges a merchant can dispute.",
    "timing": "Industry attention is rising: Otter published a 2026 report on delivery errors and fraud, and press has covered restaurants over- or double-billed by DoorDash. But the same attention has drawn many vendors in.",
    "fit": "Unconfirmed assumptions. A solo builder would need access to merchant payout data on three platforms that offer no open dispute API, would compete with funded vendors that already have integrations, and would carry platform risk from DoorDash’s terms.",
    "risks": [
      "DoorDash says third-party filing of error-charge disputes violates its Merchant Portal terms and limits how many charges a merchant can dispute.",
      "Crowded: Otter, Loop, Voosh, Orders.co, Restaurant365 and Deliverect already sell recovery, some on contingency.",
      "Data access depends on portal logins or POS integrations that platforms can block; Otter has publicly accused Toast of blocking its integration.",
      "Recovery rates and loss figures come mostly from vendors with an interest in the problem."
    ],
    "pilot": [
      "Before building, ask 10 independent restaurant owners with delivery volume whether they already use Otter, Orders.co or a POS add-on for disputes. Stop if 7 or more already use one or say the amounts are too small to bother.",
      "Only if several do not, review one month of payout statements by hand for 3 restaurants and measure disputable charges. Stop if disputable charges average under $150 a month per location."
    ],
    "assumptions": [
      "The 2.5-3% of revenue and 3.5% of orders figures come from vendors (Voosh’s CEO and Otter) and were not independently verified.",
      "Whether Uber Eats and Grubhub restrict third-party dispute filing the way DoorDash does was not checked.",
      "Competitor prices were not seen; Orders.co’s contingency rate is unknown."
    ],
    "level": "existing-spend",
    "verdict": "Pass",
    "verdictRationale": "The money lost to delivery error charges is real and operators say disputes are tedious, and vendor case studies show restaurant brands paying for automated recovery. But at least six vendors already sell this, one with no fee unless money is recovered, and DoorDash’s own terms prohibit third parties from filing disputes and cap how many a merchant may dispute, so any tool depends on a platform that can shut it out. No source showed an independent restaurant that tried these tools and found them lacking. This would move to Watch if delivery platforms opened a sanctioned dispute API, or if interviews found many independents with meaningful losses who are turned away by existing vendors.",
    "nextStep": "Shelve. Revisit only if a delivery platform publishes a dispute API for partners, or if owner interviews show existing vendors ignore single locations.",
    "evidence": "Researched report",
    "status": "Real losses, already served by several recovery vendors and constrained by platform terms",
    "sourceNote": "All page fetches failed in this run (the session’s network settings blocked every host tried), so every entry relies on search-result summaries and is unverified until re-fetched. Loss and recovery figures come from vendors or vendor executives quoted in trade press. Case studies are vendor-published. No Reddit or forum posts from restaurant owners were found in results.",
    "addedAt": "2026-12-28",
    "reviewedAt": "2026-12-28",
    "evidenceLog": [
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "Trade press reports that a Georgia café owner wins back about 60% of disputed delivery chargebacks but that the process costs him time. Voosh’s CEO is quoted saying 2.5% to 3% of operators’ total revenue is caught up in disputes with delivery providers, operators say filing is so complicated and time-consuming that many brands do not file, and one franchisee said that 99% of the time they were not at fault.",
        "label": "Restaurant Business: restaurants say they’re bearing the brunt of delivery chargebacks",
        "url": "https://www.restaurantbusinessonline.com/technology/restaurants-say-theyre-bearing-brunt-delivery-chargebacks",
        "sourceType": "news",
        "supports": "Operators lose money and time disputing error charges, and many give up.",
        "level": "costly-workaround",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Publication date not seen. The revenue share is a vendor executive’s estimate."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "DoorDash’s merchant help center says error charges are deducted from payouts and can be 25% to 100% of the item price plus tax; errors reported 72 hours or more after delivery are absorbed by DoorDash; merchants can dispute only a certain percentage of charges before contacting support; and using third parties to access the Merchant Portal or submit error-charge disputes goes against its portal terms.",
        "label": "DoorDash Merchant Help: Understanding error charges and disputes",
        "url": "https://help.doordash.com/en-us/merchants/article/what-are-order-error-adjustments",
        "sourceType": "vendor",
        "supports": "Defines the cost and shows the platform restricts third-party dispute filing.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Several regional versions of this page appeared; details were combined from their summaries and may differ by country."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": "2026",
        "observation": "Otter’s 2026 guide claims 3.5% of delivery orders are flagged for errors or disputes and projects $1.8 billion in US delivery refund and fraud-related losses in 2026.",
        "label": "Otter: The state of restaurant delivery errors and fraud 2026",
        "url": "https://www.tryotter.com/resource/guides/the-state-of-restaurant-delivery-errors-fraud-2026",
        "sourceType": "vendor",
        "supports": "Size of the problem, as claimed by a vendor.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Vendor figures with a commercial interest; methodology not seen."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "Otter publishes a case study in which the Mr. Pickle’s sandwich franchise uses Otter’s Revenue Recapture tool, which Otter says automatically detects delivery errors and files disputes.",
        "label": "Otter case study: Mr. Pickle’s and Revenue Recapture",
        "url": "https://www.tryotter.com/blog/case-study/mr.-pickles-sandwich-shop-a-west-coast-favorite-kn",
        "sourceType": "vendor",
        "supports": "A restaurant brand pays for automated dispute recovery from an established vendor.",
        "level": "existing-spend",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Vendor-published case study; results and price not seen. A franchise, not a single independent restaurant."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "A case study says Rally’s (Arizona) used Loop AI to cut order errors and chargebacks by 60%, saving about $5,000 a year. Loop is described elsewhere as automating chargeback and refund recovery and sales reconciliation, with QuickBooks Online and Sage Intacct integrations; its pricing was not shown.",
        "label": "Case study: Rally’s reduces order errors and chargebacks with Loop AI",
        "url": "https://www.casestudies.com/company/loop-ai/case-study/rallys-az-reduces-order-errors-and-chargebacks-by-60-using-loop",
        "sourceType": "vendor",
        "supports": "Spend on recovery software exists; the per-location saving is modest.",
        "level": "existing-spend",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Vendor-supplied case study; whether the saving covers one or several locations was not clear."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "Orders.co advertises automated dispute management for delivery orders under a “No Recovery, No Fee” model.",
        "label": "Orders.co: dispute management assistant",
        "url": "https://orders.co/dispute-management-assistant/",
        "sourceType": "vendor",
        "supports": "Counterevidence: a contingency-priced competitor removes the cost objection for small restaurants.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Contingency rate not seen; vendor claim."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "Restaurant365 markets automated dispute resolution software to recover lost restaurant revenue from delivery platforms.",
        "label": "Restaurant365: automated dispute resolution",
        "url": "https://www.restaurant365.com/accounting/automated-dispute-resolution/",
        "sourceType": "vendor",
        "supports": "Counterevidence: restaurant accounting platforms bundle dispute recovery.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Only the page title and a short description were seen; pricing not seen."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "Deliverect, a delivery-integration platform, lists a product called Reclaim among its offerings, which appeared in results for delivery chargeback recovery.",
        "label": "Deliverect: Reclaim",
        "url": "https://www.deliverect.com/en/reclaim-by-deliverect",
        "sourceType": "vendor",
        "supports": "Counterevidence: delivery middleware vendors also offer recovery.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Only the page title was seen; what Reclaim does was inferred from the search context and is unverified."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "A California bakery is reported to have paid about $100,000 extra to DoorDash after being double-billed for eight years, with advice on how to avoid delivery overcharges.",
        "label": "Moneywise: California bakery paid extra $100K to DoorDash after double-billing",
        "url": "https://moneywise.com/news/california-bakery-paid-extra-100k-to-doordash-after-being-double-billed-for-8-years-how-to-avoid-delivery-overcharges",
        "sourceType": "news",
        "supports": "Payout errors can go unnoticed for years without reconciliation.",
        "level": "costly-workaround",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. This concerns commission billing, not error charges; publication date not seen; a single case."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "Otter’s parent company has publicly accused Toast of blocking new Otter customers from sending online orders into Toast’s POS.",
        "label": "Nation’s Restaurant News: Kalanick calls out Toast for allegedly blocking Otter",
        "url": "https://nrn.com/restaurant-technology/travis-kalanick-calls-out-toast-for-allegedly-blocking-otter",
        "sourceType": "news",
        "supports": "Integration access in restaurant tech can be cut off by platforms, a risk for any new entrant.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. One side’s account of a commercial dispute; date not seen."
      }
    ],
    "sources": [
      [
        "Restaurant Business: restaurants say they’re bearing the brunt of delivery chargebacks",
        "https://www.restaurantbusinessonline.com/technology/restaurants-say-theyre-bearing-brunt-delivery-chargebacks"
      ],
      [
        "DoorDash Merchant Help: Understanding error charges and disputes",
        "https://help.doordash.com/en-us/merchants/article/what-are-order-error-adjustments"
      ],
      [
        "Otter: The state of restaurant delivery errors and fraud 2026",
        "https://www.tryotter.com/resource/guides/the-state-of-restaurant-delivery-errors-fraud-2026"
      ],
      [
        "Otter case study: Mr. Pickle’s and Revenue Recapture",
        "https://www.tryotter.com/blog/case-study/mr.-pickles-sandwich-shop-a-west-coast-favorite-kn"
      ],
      [
        "Case study: Rally’s reduces order errors and chargebacks with Loop AI",
        "https://www.casestudies.com/company/loop-ai/case-study/rallys-az-reduces-order-errors-and-chargebacks-by-60-using-loop"
      ],
      [
        "Orders.co: dispute management assistant",
        "https://orders.co/dispute-management-assistant/"
      ],
      [
        "Restaurant365: automated dispute resolution",
        "https://www.restaurant365.com/accounting/automated-dispute-resolution/"
      ],
      [
        "Deliverect: Reclaim",
        "https://www.deliverect.com/en/reclaim-by-deliverect"
      ],
      [
        "Moneywise: California bakery paid extra $100K to DoorDash after double-billing",
        "https://moneywise.com/news/california-bakery-paid-extra-100k-to-doordash-after-being-double-billed-for-8-years-how-to-avoid-delivery-overcharges"
      ],
      [
        "Nation’s Restaurant News: Kalanick calls out Toast for allegedly blocking Otter",
        "https://nrn.com/restaurant-technology/travis-kalanick-calls-out-toast-for-allegedly-blocking-otter"
      ]
    ]
  },
  {
    "id": "gmc-misrep-audit",
    "name": "Listing Clearance",
    "title": "Google Merchant Center “misrepresentation” suspension audit for small online shops",
    "category": "Commerce",
    "model": "B2B",
    "type": "SaaS",
    "summary": "A store audit that finds the inconsistencies behind Google Merchant Center “misrepresentation” suspensions so a small shop can fix them before appealing. Many merchants describe repeated rejected appeals, but free checkers and several Shopify apps already exist, freelancers sell fixes for $50-220, and Google’s review stays opaque whatever the tool says.",
    "buyer": "Owners of small Shopify and WooCommerce stores that rely on Google Shopping ads or free listings. The owner both feels the pain and pays.",
    "problem": "Google suspends Merchant Center accounts for “misrepresentation” without naming the exact cause. Merchants guess at fixes (policy pages, contact details, mismatched prices or shipping terms) and appeal; forum posts describe weeks or months of rejected appeals and cooldowns, during which Google Shopping traffic stops.",
    "solution": "If pursued: a crawler that compares a store’s policy pages, checkout shipping rates, product feed and business details against Google’s published requirements and produces a ranked fix list and an appeal checklist.",
    "revenue": "Hypothesis (unvalidated): a one-time audit at $29-79, or $9-19 a month for monitoring. Anchors are offers, not proof of buyers: one Upwork seller lists $50, $120 and $220 tiers for a fix, and AdNabu offers a free checker.",
    "gap": "None found. AdNabu offers a free misrepresentation checker; Shopify’s app store lists GMC Shield, ShieldKit, ShopSniff and ComplianceGuard AI (which has a free audit tier); Google itself tells merchants to run an online shop audit against its checklist; and many freelancers sell manual fixes. The core uncertainty is Google’s decision, which no audit tool can guarantee to satisfy.",
    "timing": "Complaints continue in 2025-2026 threads, and new Shopify apps for this keep appearing, which suggests the problem is active but also being competed for.",
    "fit": "Unconfirmed assumptions. The crawler is feasible for a solo builder, but outcomes depend on Google’s opaque review, refunds and support requests would follow failed appeals, and distribution would mean competing in a crowded Shopify app category.",
    "risks": [
      "Google does not reveal the trigger, so an audit can pass a store that stays suspended, damaging trust in the tool.",
      "Crowded: a free checker and at least four Shopify apps already target this, plus many low-cost freelancers.",
      "Demand is episodic: a merchant needs help once per suspension, then churns.",
      "Some suspensions reflect real problems (dropshipping claims, business identity) that software cannot fix."
    ],
    "pilot": [
      "Before building, run the free AdNabu checker and two Shopify apps on 5 suspended stores from public forum threads (with permission). Stop if they already flag the issues that forum replies later identified as the cause.",
      "Only if they miss common causes, offer a $49 manual audit in Shopify community threads. Stop if fewer than 5 of 30 merchants contacted pay."
    ],
    "assumptions": [
      "Forum thread counts and dates were judged from search-result titles; many threads were seen only by title.",
      "Shopify app details (checks, ratings, prices) come from listing summaries and were not verified.",
      "Freelancer prices come from one listing and are not a market average."
    ],
    "level": "repeated-pain",
    "verdict": "Pass",
    "verdictRationale": "Small shops clearly and repeatedly struggle with misrepresentation suspensions and rejected appeals, as many Shopify Community threads show. But the audit the idea would sell already exists free (AdNabu) and in several Shopify apps, Google tells merchants to run the same checklist, and freelancers sell fixes for under $250. Because Google never states the exact trigger, no tool can promise reinstatement, so the product would carry support and refund load from outcomes it cannot control. This would move to Watch if Google published machine-readable reasons or an appeal API, or if testing showed the existing checkers miss a common, detectable cause.",
    "nextStep": "Shelve. Revisit only if Google exposes specific suspension reasons, or if a test of existing checkers on real suspended stores shows they miss frequent causes.",
    "evidence": "Researched report",
    "status": "Real, repeated pain; free checkers, apps and cheap freelancers already cover the audit",
    "sourceNote": "All page fetches failed in this run (the session’s network settings blocked every host tried), so every entry relies on search-result summaries and is unverified until re-fetched. Several forum threads were seen by title only. Freelancer and app listings are seller offers, not evidence that anyone buys.",
    "addedAt": "2026-12-28",
    "reviewedAt": "2026-12-28",
    "evidenceLog": [
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "A merchant says they identified and fixed a likely cause of a misrepresentation suspension (a genuine price mismatch) but every appeal was still rejected, and notes that fixing one issue does not confirm it was the only signal.",
        "label": "Shopify Community: Merchant Center misrepresentation – likely cause fixed, all appeals still rejected",
        "url": "https://community.shopify.com/t/merchant-center-misrepresentation-likely-cause-identified-fixed-all-appeals-still-rejected-any-real-recovery-stories/658263",
        "sourceType": "community",
        "supports": "Customer voice: fixes do not reliably lead to reinstatement.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Date not seen."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "A Shopify merchant describes two months of struggling with a misrepresentation suspension and asks others to review their store.",
        "label": "Shopify Community: Suspension for misrepresentation – 2 months of struggling",
        "url": "https://community.shopify.com/t/suspension-for-misrepresentation-2-months-of-struggling-need-help-reviewing-my-shopify-store/583934",
        "sourceType": "community",
        "supports": "Suspensions can last months, implying lost Google Shopping sales.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Only the title was seen; date not seen."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "A merchant reports receiving a misrepresentation suspension right after starting a new website.",
        "label": "Shopify Community: Misrepresentation suspension right after starting a new website",
        "url": "https://community.shopify.com/t/received-google-merchant-center-misrepresentation-suspension-right-after-i-started-my-new-website/374862",
        "sourceType": "community",
        "supports": "New stores hit the problem early.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Only the title was seen; date not seen."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "Other threads in the same results report that each rejected review starts a cooldown, that one user was on their last allowed appeal, and that Google does not say exactly what triggered a suspension.",
        "label": "Shopify Community: Help with Google Merchant Center suspension for misrepresentation",
        "url": "https://community.shopify.com/t/help-with-google-merchant-center-suspension-for-misrepresentation/371794",
        "sourceType": "community",
        "supports": "Opaque reasons and appeal limits are recurring complaints.",
        "level": "repeated-pain",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. The summary blended several threads; which statement came from this specific thread is uncertain. Appeal limits and cooldowns are users’ claims, not confirmed Google policy."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "Google’s misrepresentation policy page tells merchants who believe the suspension is an error to submit an appeal and explain why.",
        "label": "Google Merchant Center Help: Misrepresentation policy",
        "url": "https://support.google.com/merchants/answer/6150127",
        "sourceType": "vendor",
        "supports": "The decision and appeal stay with Google.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Policy details beyond the appeal guidance were not seen."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "Google’s help article on fixing Merchant Center policy issues says merchants using the Shopify Google & YouTube app should run an online shop audit against the misrepresentation policy and editorial requirements, then request a review.",
        "label": "Google Merchant Center Help: Fix Merchant Center policy warnings and issues",
        "url": "https://support.google.com/merchants/answer/13693195?hl=en",
        "sourceType": "vendor",
        "supports": "Counterevidence: Google already prescribes the self-audit.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. The checklist itself was not seen in full."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "A Search Engine Land guide says shipping methods, handling and shipping times, costs, return timelines, refund process, exceptions and restocking fees must exactly match between Merchant Center and the store’s policy pages.",
        "label": "Search Engine Land: How to fix a suspended Google Merchant Center account",
        "url": "https://searchengineland.com/fix-suspended-google-merchant-center-account-474404",
        "sourceType": "news",
        "supports": "Many causes are detectable consistency checks, which existing tools also target.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Publication date not seen; one practitioner’s case study."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "AdNabu offers a free AI-powered Misrepresentation Checker that crawls a store’s homepage, contact page, policy pages and product listings for Google Shopping policy issues.",
        "label": "AdNabu: Google Merchant Center Misrepresentation Checker",
        "url": "https://adnabu.com/free-tools/misrepresentation-checker",
        "sourceType": "vendor",
        "supports": "Counterevidence: the core audit is already free.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Accuracy not verified."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "GMC Shield on the Shopify App Store says it combines 25 deterministic compliance checks with AI to detect contradictions across refund policy, shipping policy, FAQ, footer and live checkout shipping rates. Results also listed ShieldKit (a 10-point scan), ShopSniff and ComplianceGuard AI (free audit-only tier, 3.7 rating from 3 reviews).",
        "label": "Shopify App Store: GMC Shield – Misrepresentation",
        "url": "https://apps.shopify.com/gmc-shield-ai",
        "sourceType": "vendor",
        "supports": "Counterevidence: several Shopify apps already sell this audit.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Listing claims; prices and install counts not seen. The other apps’ details came from the same summary."
      },
      {
        "observedAt": "2026-12-28",
        "publishedAt": null,
        "observation": "An Upwork seller offers to recover suspended Merchant Center accounts with Starter $50, Standard $120 and Advanced $220 tiers; many similar Fiverr gigs appeared in results.",
        "label": "Upwork service: Recover suspended Google Merchant account (misrepresentation)",
        "url": "https://www.upwork.com/services/product/marketing-a-approved-google-merchant-center-account-after-misrepresentation-1910585954507252841",
        "sourceType": "vendor",
        "supports": "Cheap manual fixes set a low price ceiling.",
        "level": "context",
        "limitations": "Seen only in search-result summaries; page fetches failed in this run (this session’s network settings blocked the host), so wording is unverified. Seller offer, not proof of buyers; one listing, not a market average."
      }
    ],
    "sources": [
      [
        "Shopify Community: Merchant Center misrepresentation – likely cause fixed, all appeals still rejected",
        "https://community.shopify.com/t/merchant-center-misrepresentation-likely-cause-identified-fixed-all-appeals-still-rejected-any-real-recovery-stories/658263"
      ],
      [
        "Shopify Community: Suspension for misrepresentation – 2 months of struggling",
        "https://community.shopify.com/t/suspension-for-misrepresentation-2-months-of-struggling-need-help-reviewing-my-shopify-store/583934"
      ],
      [
        "Shopify Community: Misrepresentation suspension right after starting a new website",
        "https://community.shopify.com/t/received-google-merchant-center-misrepresentation-suspension-right-after-i-started-my-new-website/374862"
      ],
      [
        "Shopify Community: Help with Google Merchant Center suspension for misrepresentation",
        "https://community.shopify.com/t/help-with-google-merchant-center-suspension-for-misrepresentation/371794"
      ],
      [
        "Google Merchant Center Help: Misrepresentation policy",
        "https://support.google.com/merchants/answer/6150127"
      ],
      [
        "Google Merchant Center Help: Fix Merchant Center policy warnings and issues",
        "https://support.google.com/merchants/answer/13693195?hl=en"
      ],
      [
        "Search Engine Land: How to fix a suspended Google Merchant Center account",
        "https://searchengineland.com/fix-suspended-google-merchant-center-account-474404"
      ],
      [
        "AdNabu: Google Merchant Center Misrepresentation Checker",
        "https://adnabu.com/free-tools/misrepresentation-checker"
      ],
      [
        "Shopify App Store: GMC Shield – Misrepresentation",
        "https://apps.shopify.com/gmc-shield-ai"
      ],
      [
        "Upwork service: Recover suspended Google Merchant account (misrepresentation)",
        "https://www.upwork.com/services/product/marketing-a-approved-google-merchant-center-account-after-misrepresentation-1910585954507252841"
      ]
    ]
  }
];

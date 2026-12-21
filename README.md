# Setu

Voice-first visit closeout for India's frontline health workers: speak the visit, get a checked report before you leave the doorstep.

Status: working prototype, used by 18 ASHA workers in sessions in August 2026, with me beside each one, not on household visits, and on fictional notes rather than real patient records. No paid deployment, no outcome numbers, and this README says so rather than implying otherwise.

Built as the major project of the BITSoM and Masai Product Management with Generative and Agentic AI programme (2026).

---

## The problem

The visit ends at the doorstep. The paperwork does not.

- Reporting happens after hours, in a batch, from memory. Workers recall four to six visits at once (my own account, not a sourced figure), which is where households get mixed up.
- The same information is written three times: a notebook, the register, then the app.
- Reports come back for missing fields. Blank is read as "forgot", not as "not applicable", so a field the worker never measured becomes a rejection.
- A time-motion study cited in the project documents puts average register maintenance at 41 minutes per report. The study is not named in my records.

The problem is not typing speed. It is re-writing: the same facts passing through three artefacts, then being checked for gaps after the fact.

## Who it is for

- User: ASHA workers and other frontline health workers, including ANMs, Anganwadi workers and NGO community health volunteers.
- Buyer: NGO and CSR health programmes, state health missions, and district health administrations.
- The user does not choose the product and does not pay for it. That split drives the whole go-to-market, and it is why the pilot is district-shaped rather than app-store-shaped.

## What I did

- Five JTBD interviews against the assigned problem statement, respondents anonymised as R1 to R5, using a 12 question script that ended with a prototype reaction and a voice versus tap probe.
- Turned the interviews into ten insights, each mapped to the feature or decision it drives.
- Prioritised the same eight features three ways, then with MoSCoW, so the ranking is not an artefact of one framework.
- Wrote the PRD: one fixed report schema, eight features, five test gates, release criteria.
- Built the clickable MVP, including the working core in this repo.
- Sized the market, separated buyer from user, and wrote the launch plan.
- Tracked the build plan on a Jira board.

## The two decisions the research forced

Both are documented in [DECISIONS.md](DECISIONS.md), with the evidence and the page reference.

1. **Hybrid input.** Voice for the narrative, tap and select for numbers and coded fields. Phase 1 assumed voice-first throughout; the interviews showed workers prefer speaking descriptions and tapping values, so forcing voice everywhere would have cost correction time.
2. **A cap of three clarifying questions per record.** Beyond three, the product flags the field for the worker instead of asking again. Phase 1 said "minimum clarification" with no ceiling; the interviews put the tolerance at two or three questions, not ten.

## Market

- TAM: about 1M ASHA workers nationally. This is the one figure in the sizing that is sourced rather than assumed; the source is not named in my records.
- SAM: roughly 300,000 to 350,000. **Assumption**, not sourced.
- SOM: one pilot district, roughly 150 to 400 workers. **Assumption**, not sourced.

The beachhead is an NGO or CSR funded ASHA cohort in a single dialect district with unreliable connectivity, running handwritten plus duplicate app entry.

## What is proven, and what is not

Proven, and visible in the demo:

- The core loop runs: capture, structure, check, confirm, save.
- The rules fill what they can, leave the rest blank, and flag conflicts rather than deciding.
- The confirmation gate blocks saving until the worker ticks that they checked every field.

Not proven, and stated as not established in the project documents:

- Net minutes saved per report.
- Extraction accuracy on real field speech.
- Sustained repeat usage.
- Willingness of any buyer to pay.

18 ASHA workers have used it. That is use, not a pilot with outcome data: no moderated usability test has been completed, and no before and after numbers have been collected. The pilot design and its pass or kill gates exist, and are summarised in [PRD-SUMMARY.md](PRD-SUMMARY.md).

## What I would do

Stop adding features and run the timed test: a moderated session with five to eight workers, the same visits done by hand and then on Setu, timed both ways. The cost is that the pilot stays at eighteen users in one district until that clears, and there is no revenue while it runs. The risk is that the test says the loop does not save time, which changes the product rather than the pitch. With another month I would have the number this whole value case rests on, net minutes saved per report with correction time included, measured by me rather than cited.

## The demo

Live: https://krishaadave.github.io/setu-visit-closeout/

Local: open `demo/index.html` in Chrome. No build step and no dependencies.

An earlier deployment on a different host is frozen at an older build. It is not maintained, and it does not carry later fixes, including the one that flags a note naming more than one person or age. Use the live link above.

![The structured report step](demo/screenshot.png)

What it does: capture a visit note by speaking or by typing, check the transcript, get a structured draft where each field is marked AUTO-FILLED or NEEDS REVIEW, edit it, read it back, tick the confirmation, and save. Records stay in this browser only.

![The visit closeout loop with the confirmation gate](docs/closeout-flow.svg)

*The closeout loop, with the confirmation gate before the saved report. The stages are the rules in [core/setu-core.js](core/setu-core.js) and [core/rules.md](core/rules.md); nothing in this diagram is a measured outcome.*


What it is not: structuring is rule-based pattern matching on the device, not a language model. Voice capture uses the browser's speech service. The data is fictional and it is not a medical device.

## The rules as code and as data

The demo is the runnable artefact, but one HTML file is a poor place to read a rule set or to test one, so the rules are also here as code and as data:
![The ten report fields and their two states](docs/report-schema.svg)

*The ten fields and the note each one is filled from, with the two states a field can end in. The field list and states are [schema/report_schema.json](schema/report_schema.json).*


- `core/setu-core.js` is the demo's parser, copied verbatim, with a module export and the confirmation gate helper added. It has no DOM dependencies, so it runs under Node.
- `schema/report_schema.json` names the ten fields, the three states, the gate and the invariants.
- `core/rules.md` states each rule in words, with the decision it comes from and what it must refuse.
- `tests/setu-core.test.js` runs 19 checks with no dependencies: `node tests/setu-core.test.js`.

The rules are deterministic pattern matching on the device. No model is in this path and no network call is made.

## Repo map

| File | What is in it |
| --- | --- |
| [DECISIONS.md](DECISIONS.md) | Ten research driven decisions, the evidence for each, and what changed from Phase 1 |
| [PRD-SUMMARY.md](PRD-SUMMARY.md) | Problem, users, scope, the eight features, the test gates, the open questions |
| [NEXT.md](NEXT.md) | What is not done, and what I would measure first |
| [LIMITS.md](LIMITS.md) | What is recorded, what is not, and what the code here cannot show |
| [demo/index.html](demo/index.html) | The working core, self-contained |
| [core/setu-core.js](core/setu-core.js) | The same rule engine without the browser: the demo's parser copied verbatim, plus the confirmation gate |
| [core/rules.md](core/rules.md) | The rules in words: what each may fill, what it must refuse, and which decision it comes from |
| [schema/report_schema.json](schema/report_schema.json) | The ten fields, their states, the gate, and the invariants |
| [tests/setu-core.test.js](tests/setu-core.test.js) | 19 checks of the rules and the gate, no dependencies: `node tests/setu-core.test.js` |

## Limits

Fictional data only. Not for real patient records. Not a medical device. Nothing is synced anywhere.

Related: [setu-product-strategy](https://github.com/krishaadave/setu-product-strategy) is the 12 month vision and roadmap for this product, [setu-usage-and-iteration-record](https://github.com/krishaadave/setu-usage-and-iteration-record) is the record of who used Setu, what their pushback changed, and what the live build still gets wrong, and [support-copilot-demo](https://github.com/krishaadave/support-copilot-demo) is a clickable demo of the support copilot workflow.

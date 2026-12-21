# Limits: what is recorded here, and what is not

This file exists so that nobody has to guess which parts of this repo are evidence and which are method. The README and NEXT.md make the claims; this file says what backs each one.

## What is real

- **The interviews.** Five in-depth conversations in Hindi with frontline ASHA workers in October 2026, anonymised as R1 to R5 in [DECISIONS.md](DECISIONS.md). The recordings are mine and are not published here.
- **The prototype.** `demo/index.html` and `core/setu-core.js` run the loop the README describes: capture, structure, check, confirm, save. `tests/setu-core.test.js` runs 19 checks of the rules and the gate.
- **The two research-forced decisions**, hybrid input and a cap of three clarifying questions, each tied to the interview that produced it.
- **The 18 ASHA workers who used the prototype** in sessions in August 2026, with me beside each worker, not on household visits. That count is my own record of my own sessions.

## What is not recorded

- **How the eighteen were counted.** There is no attendance list, no per-session log and no sign-up sheet. The number rests on my record of the sessions and cannot be checked from this repository.
- **The sessions themselves.** No notes, recordings, timings, completion rates or per-worker scores from August are published here.
- **What the workers did afterwards.** No repeat use, no return visits, no measure of whether anyone kept using it once I was not in the room.
- **Net minutes saved per report.** Never measured, and it is the number the whole value case depends on.
- **Extraction accuracy on real field speech.** Testing so far used fictional notes and synthetic audio.
- **A moderated usability test.** Gate 5 is written and specified, not run.
- **Any pilot, buyer or revenue.** No paid deployment, no signed pilot, no willingness to pay.
- **The 41-minute time-motion study.** It is cited from the project documents. The study is not in this repo and I have not reproduced it.
- **The market sizing beyond the one sourced figure.** TAM is sourced; SAM and SOM are labelled assumptions.

## What the code here cannot show

The demo and the tests prove that the rules and the confirmation gate behave as specified on fictional data. They cannot show that the loop survives a real worker, a real dialect or a real register, and nothing in this repo measures time.

## What a reader should not conclude

- That Setu saves time. That is the hypothesis the timed test exists to settle, not a result.
- That eighteen workers adopted it. Eighteen used it in a session with me in the room; adoption is unmeasured.
- That the interviews are a usability test. They were conversations before the build.
- That 41 minutes is my measurement. It is cited.

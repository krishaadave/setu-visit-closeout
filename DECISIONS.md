# Decision log

Every entry below is a decision the research drove, the evidence behind it, and what it changed from the earlier phase of the project. Evidence codes R1 to R5 are the five anonymised interview respondents: R1 to R3 and R5 are ASHA workers, R4 is an ASHA facilitator who sees other workers' submissions before they go up.

Page references are to the Phase 2 project document, sections 08 and 09, and to the capstone deck.

---

## Research driven decisions

### D1. Capture has to work offline, at the doorstep
- **Evidence:** Reporting happens in a batch at night, not per visit (R1, R2, R3), which is exactly where cross-household recall errors come from. R4 warned that network in her ward is unreliable in the hours workers do visits, and said a tool that needed signal at the doorstep would be abandoned within a week.
- **Chose:** one-tap offline capture, with the saved-on-device state made explicit. Offline moves from an open risk to a hard requirement.
- **Changed from Phase 1:** Phase 1 listed offline as a risk. It became a build requirement.
- **Reference:** p17, I-1.

### D2. The promise is "written once", not "written faster"
- **Evidence:** Workers did not describe typing as the burden. They described writing the same facts three times: notebook, register, app (R2 confirmed the three-copy pattern independently).
- **Chose:** the value message and the pilot's pass or fail metric moved from faster writing to written once, measured as net minutes saved per report.
- **Changed from Phase 1:** sharpened the value proposition and the metric.
- **Reference:** p17, I-2.

### D3. Hybrid input: voice for the narrative, taps for numbers and codes
- **Evidence:** Voice is preferred for description; taps and selects are preferred for numbers and coded fields (R1, R3, R5). R5 said she would rather re-record than fiddle with editing.
- **Chose:** voice for narrative, tap or select for numeric and coded fields. Forcing voice everywhere adds correction work.
- **Changed from Phase 1:** this is a real design change. Phase 1 listed voice versus tap as an open question and assumed voice-first throughout.
- **Reference:** p17, I-3; p12, F2.

### D4. Blank and "not applicable" are different states
- **Evidence:** R1 left a field blank rather than write N/A, and the blank was read as "forgot", so the report came back. R4 said a meaningful share of returns are the same two or three fields each time.
- **Chose:** an explicit N/A or not-measured state, carried as a first class field, distinct from missing.
- **Changed from Phase 1:** confirmed the Phase 1 N/A design and named it as a real cause of rejection.
- **Reference:** p17, I-4.

### D5. Contradictions are surfaced, never auto-resolved
- **Evidence:** Same-record contradictions genuinely happen, usually because the household corrects itself mid-conversation (R3 gave the clearest example, the same fever duration told two ways in one sitting).
- **Chose:** the check shows both values and lets the worker choose. The product never picks one.
- **Changed from Phase 1:** confirmed.
- **Reference:** p17, I-5.

### D6. Clarifying questions are capped at three
- **Evidence:** R3 put the tolerance plainly: two or three questions is fine, not ten. R5 loses confidence when asked to place facts into fields she is unsure of.
- **Chose:** a hard cap of three clarification prompts per record. Beyond that, flag the field for the worker rather than ask again.
- **Changed from Phase 1:** Phase 1 said "minimum clarification" with no numeric ceiling. The cap is new.
- **Reference:** p18, I-6.

### D7. The worker confirms, and can see where each value came from
- **Evidence:** Accountability anxiety came up unprompted. R2's first question was who is responsible if the report is wrong, and she would not use a tool that submits on its own. R3's objection was about whose name is on the record.
- **Chose:** an explicit confirmation with no bypass, plus a provenance view so each field traces back to the spoken phrase. Saving stays locked until the worker confirms.
- **Changed from Phase 1:** confirmed the confirmation principle and added provenance as the concrete trust mechanism.
- **Reference:** p18, I-7.

### D8. The recording is private to the worker
- **Evidence:** R2 asked whether her supervisor would see the recording and needed to be told no before she continued.
- **Chose:** audio is worker-private with short retention by default. The supervisor receives the confirmed record, never the raw audio.
- **Changed from Phase 1:** new requirement, not present in Phase 1.
- **Reference:** p18, I-8.

### D9. Structuring is where the value sits for new workers
- **Evidence:** R5, the newest worker, knows the facts but not always which field they belong to.
- **Chose:** structuring is the core value for newer workers, and provenance doubles as on-the-job schema learning.
- **Changed from Phase 1:** strengthened the argument for AI rather than a form.
- **Reference:** p18, I-9.

### D10. Read-back stays, with speed control
- **Evidence:** Read-back is preferred over reading the screen, especially while moving (R5, R1).
- **Chose:** audio read-back retained, with playback speed control added.
- **Changed from Phase 1:** confirmed an open question in favour of read-back.
- **Reference:** p18, I-10.

---

## Product level decisions

### D11. Deterministic rules for checks, a bounded model for the questions
- **Evidence:** a check that varies run to run is not a check.
- **Chose:** plain deterministic rules for required fields, contradictions, N/A logic, the clarification cap and the confirmation gate. The model is used for extraction against a locked JSON schema, and for one bounded clarification loop that decides what to ask and when to stop. It cannot act in the world: it cannot submit, edit a confirmed record, or resolve a contradiction.
- **Reference:** p23.

### D12. The confirmation gate is an architectural invariant, not a backlog item
- **Evidence:** the whole trust case rests on nothing being filed without the worker's say so.
- **Chose:** no silent handoff from reality to record. Any story that would create a bypass path is rejected at planning, not at review. The gate is built into the data model from day one.
- **Reference:** p27.

### D13. Two week sprints, waterfall rejected
- **Evidence:** the unknown in this product is user behaviour, not engineering.
- **Chose:** fixed length sprints that force a demonstrable increment every two weeks, so worker feedback can change the build. It already did between Phase 1 and Phase 2.
- **Reference:** p27.

### D14. Prioritise three ways, then MoSCoW
- **Evidence:** one framework distorts. RICE scores the confirmation gate highest but it is a constraint, not a rankable feature.
- **Chose:** RICE, Kano and MoSCoW applied to the same eight features, then a build order that starts with the constraint: confirmation gate, capture, structuring, checks, hybrid input, read-back, queue states, provenance.
- **Reference:** p19 to p20.

### D15. Sell to the institution, not the worker
- **Evidence:** the buyer is an organisation, there is no self-serve path to a district cohort, and the user does not individually choose the product.
- **Chose:** an offline-led, online-delivered channel. The buyer is an NGO, CSR programme or district health administration; the user is onboarded through her cohort, at the monthly block meeting, with institutional endorsement as the trust mechanism.
- **Reference:** p38 to p42.

---

## What the research does not establish

The five interviews establish the batch-at-night recall problem, the three-copy re-writing burden, the blank versus N/A rejection cause, low clarification tolerance, accountability anxiety, and a clear voice-for-narrative and tap-for-numbers preference.

They do not establish net minutes saved, extraction accuracy on real field speech, sustained repeat usage, or willingness of any buyer to pay. Those are pilot stage measurements, and the test gates are designed to produce them.

Reference: p18.

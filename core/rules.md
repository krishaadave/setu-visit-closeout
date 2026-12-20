# The rules, written down

**Status: extracted and documented on 20 December 2026** from the working core in
`demo/index.html`. The code is the authority: `core/setu-core.js` is the demo's
parser copied verbatim, so this document and the demo cannot drift apart without
the test suite failing. The tests are in `tests/setu-core.test.js`
(`node tests/setu-core.test.js`, 19 checks, no dependencies).

The field list and the states are in [`schema/report_schema.json`](../schema/report_schema.json).
This file is about behaviour: what each rule may fill, what it must refuse, and
which decision in [DECISIONS.md](../DECISIONS.md) it comes from.

## The shape of the rules

Structuring is pattern matching on the device. There is no model in this path and
no network call: the same note produces the same report every time, which is what
makes a check a check (D11).

Every rule does one of four things:

1. **Fill** a field from a pattern the note clearly supports.
2. **Flag** a field the note did not settle, and say why in the worker's language.
3. **Ask** when the note contains two answers, instead of choosing (D5).
4. **Record a state** when the worker said she did not measure something, or denied
   a symptom (D4).

Nothing else. A rule never guesses, never averages, never picks the last value
mentioned.

## Field rules

| Field | Fills when | Never fills when | Decision |
| --- | --- | --- | --- |
| Beneficiary | a name sits next to a household phrase (`X ke ghar`, `visited X`, Devanagari equivalents) | always proposed, never asserted: the field stays review even when a name is found | D7 |
| Age | a number or number word after `umar` / `age`, or before `saal` / `years` | two ages are present, or no age is stated | D5 |
| Visit type | a clear pregnancy or newborn keyword in English, Hinglish or Devanagari | the keywords are absent, even if other fields hint at the visit type | D3 |
| BP | a pair of plausible readings (60-260 over 30-180, systolic above diastolic) | two different readings are present, or the machine was said not to work | D4, D5 |
| Weight | a number with kg, kilo or kilogram | the measurement was denied, or no weight is stated | D4 |
| Fever duration | a number or number word next to a fever term and `din` / `days`, in either order | two durations are present, or the fever was denied | D4, D5 |
| Danger signs | at least one non-negated mention of the seven sign categories | every mention is negated (then it records the denial) | D4 |
| Referral | a referral term plus one destination | two destinations are present, or the referral was denied | D4, D5 |
| Advice | rest, ORS, IFA/iron, medicine terms | nothing matched | D2 |
| Follow-up | the clause after `agli visit` / `next visit` | nothing matched | D2 |

## The contradiction rule

A note can contain two answers to the same question, and the reason is ordinary:
the household corrects itself mid-conversation, or the worker asks twice and gets
two readings. The rule collects **every** candidate, and when there is more than
one it writes a question into the field:

> multiple readings found: 148/94 and 140/90 - type the final one

The field stays in review, the worker types the value she believes, and the record
keeps her answer. The product never resolves a contradiction (D5), because a
resolved contradiction is a fabricated fact with a plausible shape.

## The negation rule

A symptom the worker says is absent is not a symptom. Each sign is checked against
the sentence it appears in, and a negated mention does not count as a positive one.
If every mention is negated, the field records the denial rather than going blank:

> None reported (denied: breathlessness)

The same rule covers "wajan nahi le payi" (I could not take the weight), which
becomes `Not measured`, and "bukhar nahi hai" (there is no fever), which becomes
`Not reported (denied in note)`.

## The not-applicable rule

Blank and not-applicable are different states (D4). A field the worker could not
measure is `Not measured`; a field she did not mention is left for her to fill. The
difference is the difference between a report that comes back for a missing value
and one that does not, and it is the reason a blank is never silently filled.

## The gate rule

A record cannot be saved until the worker ticks that she checked every field
against the spoken note (D7, D12). The check is in `canSave(fields, acknowledged)`
and it is not a warning dialog: the save action is disabled until the confirmation
exists.

What blocks the save is the absence of the tick, not the presence of a flagged
field. A field still in review is shown to her as a count and does not stop her
ticking; the tick is her statement that she has checked those fields too and
settled them herself. That is the difference between the tool refusing to save and
the tool saving something she has not read.

The record also keeps the note it was built from, so any field can be traced back
to the words the worker actually spoke.

## Rules that are specified but not in this build

Stated here so the gap is not mistaken for a feature:

- **The three-question cap (D6).** The cap belongs to the AI path, where a model
  decides what to ask. This build has no clarification loop at all: it fills, flags
  and asks the worker to decide. The cap is specified in the PRD and enforced
  nowhere in this repository.
- **Per-field provenance.** The record carries the source note, so a field can be
  traced by reading it. The demo does not highlight the phrase each value came
  from; that view is specified (F4) and not built.
- **Offline capture and sync.** Specified, not built. The demo stores records in
  the browser's local storage and the app itself sends nothing anywhere. The one
  exception is voice capture: in internet mode the browser's speech service
  processes the audio while the worker speaks, which the demo says on screen, and
  which is why on-device recognition is offered where the browser supports it.
- **Extraction on real field speech.** All testing so far used fictional notes and
  synthetic audio. There is no accuracy number here, and none is claimed.

## What the rules do not do

- No clinical judgement, thresholds or advice. This is not a medical device.
- No date arithmetic: "agli visit somwar ko" stays as spoken, because turning it
  into a calendar date is a decision, and a wrong one would be invisible.
- No doses: medicine is recorded as mentioned, with a note to confirm the details.
- No normalisation of names or places into identifiers.

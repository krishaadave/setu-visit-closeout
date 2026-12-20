# PRD summary

A one page summary of the product requirements. The full document is the Phase 2 project document; this is the version a reader can scan.

## Problem statement

Assigned, and carried verbatim:

> How can better access to reliable health information for non-English-speaking and under-served communities be enabled, using voice and text based AI agents?

Setu answers it from the worker's side: reduce the reporting burden first, because the report is what stands between a household visit and a usable record.

## Users and jobs

| Who | Job they are trying to get done |
| --- | --- |
| ASHA worker (user) | Close out a household visit on the spot, in her own language, and not have the report come back |
| ASHA facilitator (secondary user) | Stop chasing the same two or three incomplete fields on other people's submissions |
| NGO, CSR programme, district health administration (buyer) | Get complete, timely field records without adding headcount |

The user does not choose the product and does not pay for it. The buyer does both. That split shapes the pilot and the channel.

## Scope

In: one report, one district, one language configuration, one dialect.

Out, with reasons: clinical advice, a patient facing chatbot, a supervisor dashboard, cross-visit memory, ABDM integration, multi-dialect support. Each was cut to keep the pilot small enough to measure.

## The eight features

| # | Feature | What it does |
| --- | --- | --- |
| F1 | One-tap offline voice capture | Records a spoken visit note with zero connectivity; the saved-on-device state is explicit |
| F2 | Hybrid input | Voice for the narrative, tap or select for numeric and coded fields |
| F3 | Structured extraction | Maps free speech onto one fixed government report schema; every field is populated, flagged, or N/A |
| F4 | Provenance view | Each field traces back to the spoken phrase it came from |
| F5 | Missing field and contradiction check | Flags gaps and same-record conflicts; never auto-resolves |
| F6 | Audio read-back | Reads the report back in her language, with playback speed control |
| F7 | Explicit confirmation | One confirm action, no bypass. Nothing is saved without it |
| F8 | Queue with visible states | Queued versus submitted, stated honestly, with retry |

Build order: F7 first as the governing constraint, then F1, F3, F5, F2, F6, F8, F4.

## How it is built

- Speech to text: Indic ASR, with on-device fallback for short utterances. Benchmarked on real field audio, not on a vendor's published error rate.
- Extraction: a hosted model with a locked JSON schema and constrained decoding at temperature 0, so the output shape cannot drift.
- Checks: plain deterministic rules, no model in the loop. A check that varies run to run is not a check.
- Read-back: Indic text to speech, cached locally so it works while walking.
- Sync: a queue with idempotency keys and explicit user-visible states.
- Data: India region only, short audio retention by default, personal data minimised at capture.

## How it is tested before any worker sees it

Five gates. A build does not reach a worker's phone until all five pass.

1. **Deterministic logic.** Every rule has a test, plus adversarial fixtures: all fields empty, all fields contradictory, cap exceeded. Pass: full rule coverage and no path that lets an unconfirmed record into the queue.
2. **Extraction quality.** A golden set of held-out, noisy, code-switched recordings with human-labelled ground truth, run again on every model or prompt change. Pass: per-field accuracy above the pilot threshold, and zero fabricated values. A field the worker did not state must never be populated.
3. **GenAI safety, bias and hallucination.** Adversarial summaries that omit required fields, and hedged language ("maybe two days") that must not silently become a value. Any fabrication or lost uncertainty marker fails the release.
4. **Device and field conditions.** Low-end Android handsets, airplane mode, throttled and flapping networks, app kill mid-recording, low battery, background noise. Pass: zero data loss in every failure mode, and capture never blocked by connectivity.
5. **Usability with real workers.** Moderated task-based testing with 5 to 8 workers, timed against a handwritten baseline, with think-aloud on the check screen. Pass: unassisted completion and correction time materially below the handwritten baseline. This is the kill condition.

## Release criteria

All five gates pass, zero fabrication and zero data loss are confirmed, the confirmation gate is proven by an automated test, per-stratum extraction accuracy shows no weak dialect group, closed beta shows unassisted completion with correction time below baseline, and the data protection review is signed off.

## The metric that decides

Net minutes saved per report, measured against a handwritten baseline. It is the pilot's first pass or fail test, and it is measured rather than asserted.

## Open questions

- Is three the right cap on clarifying questions, or is it two?
- Does the provenance view measurably improve confirmation quality, or is it a comfort feature?
- What is the right audio retention window: short enough for privacy, long enough for dispute resolution?
- Does removing the parallel paper pass require a formal partner sign-off?
- What is a defensible upper bound on structuring latency before a worker stops waiting and moves on?

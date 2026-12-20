# The demo

One self-contained HTML file. No build step, no dependencies, no server. Open `index.html` in Chrome.

![The structured report step](screenshot.png)

## What to try

1. **Start a visit note.**
2. **Load a fictional sample**, or type a note in Hindi, Hinglish or English. Voice capture also works in Chrome with microphone permission.
3. **Structure the report.** Fields it can pattern-match are filled and marked AUTO-FILLED. Anything unclear or missing is left for you and marked NEEDS REVIEW.
4. **Continue to review.** Edit any field. Read-back uses the device voice.
5. **Tick the confirmation, then save.** Saving stays locked until the box is ticked. That is the product's main trust claim, working.

Records are stored in this browser only, under local storage key `setu_records_v1`.

## What it is

- A working core of the closeout loop: capture, structure, check, confirm, save.
- Structuring is deterministic rule-based pattern matching on the device, not a language model. It fills what it can and flags the rest.
- Fictional data only. Not for real patient records. Not a medical device.

## What it is not

- Not the full product. Offline sync, the provenance view and the queue states are specified in the PRD and not built here.
- Not a test result. No usability test has been run on it yet.

## Note on this copy

This is the working core build as hosted, with one change: a data URI favicon was added so the page makes no missing-file request. No behaviour was changed.

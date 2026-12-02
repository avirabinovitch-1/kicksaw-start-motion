<!-- Copy of plugins/start-motion/shared/decisions.md, written by scripts/sync-agents.py. Do not edit here. -->

# Decisions: the log, the four kinds, and what waits

How the kit records a design or build choice, who makes it, and what keeps moving while it is open. Used by `/start-motion:design`, and by the build design and build stages of the separate Start Motion Build plugin (`/start-motion-build:build-design`, `/start-motion-build:build`) for those who have it. The home of this text is `plugins/start-motion/shared/decisions.md`; the copies in each skill's `references/` are written by `scripts/sync-agents.py`.

The rule behind all of it: anything that does not need a person moves forward, and anything that does is made plain, logged and put in front of the right person in one place. A decision never stops a whole run. Only the work that depends on it waits.

## What goes in the log

A choice goes in the log when a real alternative existed and someone could later ask why we went this way: an object model, a relationship type, standard against custom, configuration against code, how a new automation joins an existing one, an access model, an integration pattern, something retired. It also goes in when the kit's own rules (simple and sound) were set aside for a reason.

Not in the log: names the design or the builder gave, formatting, order of build tasks, anything the SOW or the client already settled word for word with no other way to read it. Those live where they already live.

## Where it lives

The **Decisions** tab of the client's requirements list (the Google Sheet in the client's Drive folder, next to Requirements and Open items). One row per decision. The SC, SA and PM all have it, it is already shared, and the stories and the readout already point at that sheet.

If the tab is missing (older client sheets), add it with the header row below, freeze the header, add dropdowns for Kind and Status, and say so in the report. Where the session cannot reach the sheet (Codex, or Claude Code with no Sheets connector), write the same rows to `docs/decisions.md` in the client's repo, say so, and copy them into the sheet the next time it can be reached. Never keep two live copies on purpose.

Columns, found by header name:

| Column | What goes in it |
|---|---|
| ID | D-01, D-02 and on. Never reused. |
| Decision | The question, in one plain line: "How does a referral link to its referring provider?" |
| Kind | Clear, Recommended, SA call or Client call (below). |
| Status | Proposed, Decided, Superseded or Dropped. |
| Options and trade-offs | Each option on its own line: "A · Lookup to Contact: one record per provider, reportable; providers must be Contacts first." Two or three options. A Clear row may have one line. |
| Recommended | Claude's pick and the reason in one line, or "No lean" with what it turns on. |
| Chosen | The option chosen, or the person's own wording. Empty until decided. |
| Why | Why it was chosen, in a line the client could read. |
| What would change it | The fact that would reopen it ("if providers ever need portal access"). |
| Requirements | The requirement IDs it serves. |
| Affects | The design section, stories and build tasks that depend on it. |
| Raised in | Design (date), Build design (date), Task E1.2-T1, or the call (S-05). |
| Decided by | A person's name, or "Claude" for a Clear row (see below). |
| Date | The date it was decided. |
| Source | Where the decision was made: "SA in chat, Nov 12", the call and timestamp, a Slack thread, the Open items number for a client call. |
| Superseded by | The ID of the decision that replaced it. |

Internal reasoning (effort, margin, the relationship) stays in this tab. What the client reads is the design's Key decisions section, written from the Chosen and Why columns.

## The four kinds

Sort every logged choice into one of these the moment it comes up. When unsure between two, take the one that involves the person more.

**Clear.** One answer is sound and the rest are not, under the SOW, the org, what the client said, or the kit's simple-and-sound rules (`/start-motion:design` 3b). Claude makes the call, writes the row with Status Decided and Decided by "Claude", and moves on. Nothing waits. The SA sees every Clear row in one short list and can reopen any of them; approving the design accepts the rest, and each is then marked "Claude · accepted by <SA> with the design, <date>".

**Recommended.** More than one answer is sound and Claude has a pick it can defend in one line. Write the row with Status Proposed, the pick in Recommended, Chosen empty. The work goes ahead on the pick: the design is written with it and the section carries a small "Recommended · D-04" marker. It only has to be confirmed before the design goes Final, or before a build task that depends on it is approved.

**SA call.** A real trade-off where a careful architect could go either way (cost against flexibility, a pattern the client will live with for years, how far to bend the org's existing build), or where Claude has no defensible lean. Write the row with Status Proposed and every option's trade-off; put a lean in Recommended if there is one, otherwise "No lean". The design is written on the lean and the place is marked ("Written on Claude's pick · D-07"); with no lean, that part is left Open. The decision sits in the section it affects, with its options, for the SA to answer. Everything that does not depend on it keeps moving.

**Client call.** Only the client can answer (a business rule, a policy, a third party). Write the row and an Open items question for the SC or PM, and put the Open items number in Source. Write the options and a lean so the SC can ask it well. When the question has more than one real answer and the choice changes what gets built or how the client's team works, it goes to the client as a decision slide (`/start-motion:decision`; the standard is that skill's `references/decision-slide.md`): the options, what Kicksaw recommends, why, and the trade-offs. For that slide, each line in Options and trade-offs ends with the option's two levels, and the hours behind the first stay on this tab: "Effort Low (4 to 6 hrs). Change Low." The dependent work waits exactly as for an SA call. When `/start-motion:discovery-call` or a refinement closes that Open items question, the decision row closes with it.

## What moves and what waits

| | Nothing waits | Waits |
|---|---|---|
| Clear | Everything | Nothing |
| Recommended | Drafting, stories, planning, on the pick | The design going Final; approving a build task that depends on it |
| SA call, Client call | Every section, story and task that does not depend on it | The dependent section being settled (written on Claude's lean and marked, or left Open when there is no lean), stories whose criteria turn on it (open question with the D-ID), build tasks that depend on it (designed but marked "waits on D-07", never built) |

A run never stops because a decision is open. It finishes everything else and ends with the decisions waiting, in one place.

## Putting decisions in front of the person

At the end of a run that leaves rows Proposed (and when a build design is ready for the SA, for the decisions it depends on), show the decision picker: `references/decision-picker.html`, wherever the session can show an interactive visual. Claude chat and Cowork both can. Change only the `CFG` line at the top of its script; send the rest as it is.

`/start-motion:design` is the exception in one case: after a Run with it draft, the SA answers inside the design document (Next decision takes them to each one), and the document gives them one message to paste into the chat. That message has the same shape as the picker's and is written back the same way. The design skill's `references/design-content.md` has it.

- `client` (the client's name), `stage` ("Solution design", "Build design", "Build"), `review` (the link to the design and build review page, with `#needs-you`), and `approve` (the approval label, only at a stage that is approved in the picker; otherwise leave it out. A build design is approved from its review page, never in the picker, so it is left out there).
- `calls`: SA calls, the one most other work waits on first. Each: `id`, `q` (a short title: "Crisis follow-up after a referral is closed"), `ask` (the question in one plain sentence, as you would ask it across a table: what is being decided, between what), `why` (what it holds up), `said` (the client's own words with speaker, call and timestamp, when a call touched it), `today` (what the org has now, from the org summary), `reqs` (the requirement IDs and statements), `opts`, `lean` (an option's `k`, or empty), `lean_why` (one sentence), `change_if` (the What would change it column).
- each option in `opts`: `k` (A, B, C), `name`, `sum` (what the option is, in one short sentence), `gain`, `cost`, `risk`, `builds` (what it creates or changes, a few words each; API names are shown as code on their own), `undo` ("Easy", "Hard once records exist in production"), `effort` ("Low", "Medium", "High"). The picker lines these up row by row across the options, so fill the same rows for every option; a row left out shows as "Not given".
- `recs`: Recommended rows: `id`, `q`, `pick`, `why`, `alt` (the other way, in a clause), and `built` (the task that already built on it, so the SA sees what changing it would cost).
- `withclient`: Client calls: `id`, `q`, `ref` ("Q-14 with the SC"), `why`.
- `clear`: Clear rows: `id`, `q`, `chosen`, `why`.

Every fact in the picker comes from somewhere the SA could check: the requirements list, a transcript, the org summary, the design or the build design. Never write an option, a risk or a quote you cannot point to; leave the field out instead.

What the SA can do in it: pick an option, write their own, or say "I need more first" with what they need (a sandbox test, a question to the client, a colleague's view); confirm, change or ask for more on each recommendation (nothing is confirmed until they say so; "Confirm all" is one click); note a lean on a client call; reopen any call Claude made; approve the stage when `approve` is set; and give a reason for any decision, which becomes the Why. The send button summarizes what will happen.

One line above it, for example: "Two calls need you for Harborlight, three recommendations to confirm, and eleven I made. Everything else is drafted." The picker returns the answers as a message; write them straight into the log.

Only where no visual can be shown (Claude Code in a terminal, Codex), send this, filled in:

```
Decisions for [Client] · [stage]

Need you (pick one each):
D-07 · [question] ([what it affects])
  A · [name]: [pro]. [con].
  B · [name]: [pro]. [con].
  Lean: B, [one line why]

Confirm (I went ahead on these):
D-04 · [question]: [pick], [why]

Made (reopen any):
D-01 · [question]: [chosen]
D-02 · ...

Answer in one line, for example: "D-07 B because ..., confirm all, reopen D-02, D-08 need more: the LWC effort".
```

Client calls appear in the picker so the SA can see them, marked "Client call · Q-14 with the SC"; the SA can note a lean, but the row stays Proposed until the client answers.

## Writing the answers back

- "I need more first": the row stays Proposed. Do what was asked in this run when you can (research it, check the org summary, draft the question for the SC), add what you found to the row's options, and put it back in front of the SA; when it needs someone else (a sandbox test, the client), say who and log it in Source.
- "Not confirmed yet" on a recommendation: it stays Proposed and the work on it continues; it is listed again at the next picker.
- A pick, or the person's own wording: Chosen, Decided by (the person's name, from the session or as they gave it), Date, Source ("SA in chat, <date>"), Status Decided. Write Why from the option's trade-off and anything the person said; if they gave no reason, Why is the option's pro line.
- "Confirm": Chosen takes the Recommended pick.
- "Reopen" on a Clear row: it becomes an SA call; write its options and put it in the next picker, or in this run if the person is still here.
- A changed decision is never edited: write a new row, set the old one to Superseded with Superseded by. Then update everything in Affects.
- Approval, when sent: record it as the stage says (the design's status), never on Claude's own say. A build design is approved from its review page, with the message that page's Approve button hands back.
- Rebuild the design and build review page from the updated log (Start Motion Build's `references/build-review.md`, "It follows the decisions") and republish it to the same link, once a build design exists.
- Then act on it in the same run: update the design section (remove the Open callout, fold the choice in), take the D-ID off the story's open question, mark the build tasks unblocked. Say in one line what changed because of it.

## How the agents use the log

- Agents are handed the **Decided** rows that touch their work, never the Proposed ones and never anyone's reasoning beyond the Why column.
- The builder builds to them. When the task, the design and a Decided row disagree, it stops and says so under Needs a person.
- A reviewer does not flag a choice a Decided row records (a lookup the SA chose over a formula is not "heavier than needed"). It does flag work that contradicts a Decided row, citing the ID, and a choice with a real alternative that no row records, so it gets logged. A Decided row never excuses something that breaks a hard rule: production, deletion, records, a platform or SOW limit.
- When the builder stops for a decision, the stage command writes it as a Proposed row (Raised in: the task), sets aside only that story and the ones built on it, and carries on with the rest.

# Changelog

## 0.2.6 (draft, 2026-12-29): Stories about core records are checked against every call

From Avi's corrections to the Pace build (Dec 28 and 29). PLSD-115 quoted three exact lines of a call and asked for four account types. On the same call, and on a later one, the client said one account can have all four roles. The source checker opens the cited lines, so it had no way to see it.

- `source-checker`: for rows that say what a record is or how records relate, it searches every call and client document it was handed. Other rows are checked as before.
- `/user-stories` hands it every call link and the client's documents. `/update-stories` does when a change is about a record's structure.
- No new step for the SC. A finding shows where source findings already show, and never holds a story back from Jira.
- Not run on a real client yet.

## 0.2.5 (2026-12-27): A finished solution design to work from

- `/design`: a second example ships with the command, a finished design for a made-up company (Calder Ridge Building Services). Its shape and depth come from a real Kicksaw design; the company, people, dates, quotes and content are invented (Avi, Dec 27: recreate it, no client names). Harborlight stays as the short first draft with its decisions open. `scripts/release.py` builds both.
- Solution design page: a long TBD tag wraps on a phone instead of running off the edge.
- `scripts/refresh-page-skills.py` matches the 0.2.3 wording of the design command, so the Start Motion page's copy boxes can be refreshed again.

## 0.2.4 (2026-12-25): Saved edits hold on the charter and status report, later calls go to Jira, and the Dec 23 fixes

From the Dec 25 review of the plugin. The Dec 23 fixes were written as 0.2.3 on their own branch and never merged; they ship here.

- Charter and status report pages: two ways an edit could be lost are fixed (Brian Bepple reported edits not showing on Dec 18; these may be the cause, he has not confirmed it).
  - The fields stay locked until the saved edits have loaded. Before, anything typed in the first moments was overwritten by the older saved copy, or shown on the page and never saved.
  - A value corrected in the chat now shows when the same week or version is published again. Before, the older saved edits hid it. Fields that were not corrected keep the consultant's edits, and the page names what the correction replaced.
  - `/status-report` and `/charter` read the saved edits before they publish the same week or version again, and start from them.
- `/discovery-call`: once stories are in Jira, a call goes to `/update-stories`. If the SC says discovery is still running, the call goes into the discovery documents and any story with a Jira key is left to `/update-stories`.
- `/kickoff`: the two topographic pattern files ship with the plugin. They were only in the Kicksaw Slides design system, which most people cannot open, so their decks were built without the pattern.
- `/design` and `/readout`: three example links that no longer open are gone. `/design` points at the Harborlight example that ships with it.
- Descriptions: `decision`, `update-stories`, `user-stories`, `status-report` and `refinement` were over the 1,024 character limit and were cut off in the command list, losing the plain requests at the end. All five are shortened and keep every request phrase. Three descriptions with a colon in them (`decision`, `design`, `user-stories`) are quoted, so tools other than Claude can read them.
- `user-stories` said in three places that `/refinement` folds in a refinement call. It is `/update-stories` (since 0.1.11). The story reviewer's description names `/update-stories` as one of its callers.
- `new-client`: the Project instructions line lists every command (Core gains refinement, update-stories and decision; Managed Services gains update-stories).
- `decision` writes a run-log row like every other command.
- Status report: a missing hours figure shows a hyphen, not an em dash, on the client's report and on the review card. Recorded in `ms-builders.json` as a difference from James's builder.
- Listing: "the seven delivery stages" is "the delivery stages". README: the `.plugin` file line is gone (there are no release files), and the layout lists the two new files.
- New `scripts/release.py`: eight checks (descriptions, versions, commands, copies, cards, builds, dashes, whats-new) and `--set <version>` to stamp the version into plugin.json, marketplace.json and every run-log row.
- New `whats-new.json`: the change log people read, one plain entry per release back to 0.1.0. Not yet shown anywhere; the Start Motion page tab comes next.
- A client's pick after discovery (Avi, Dec 23: either command, both should work). `/update-stories` closes the row on the Decisions tab when the client makes a pick on a logged decision, on a refinement call or any later call, email or Slack message. It is the one write that command makes to the requirements list. `/decision` records a pick at any time, however it came. `shared/decision-slide.md`, `decision` and the `update-stories` method file say the same.

## 0.2.3 (2026-12-24): The design command describes Start Motion Build as it is now

Avi (Dec 24): both plugins have to work well with each other. The design command still described the build plugin as it was before Nov 14.

- `/start-motion:design`: the org reader runs in Cowork as well as Claude Code; the design links to the build design document (there is no build plan or design and build review page any more); the build is checked against its own build standards (there is no Salesforce quality reviewer).
- `decisions.md`, the design content list and `drive-copies.md` name the build design document too.
- README: the current stages of the build plugin.
- How stories and criteria are written is not changed. Start Motion Build 0.12.0 reads them as they are.

## 0.2.2 (2026-12-18): Overage line off the client's status report

Brian Bepple flagged in the managed services methodology channel that the report told the client to "Raise any overage now, not at month end." That is guidance for the consultant, not text for the client.

- Status report: the Running ahead hours note now reads only "More hours used than expected for this point in the month." The consultant's guidance on raising overage early stays in the page's How to fill this in panel and the method, which the client doesn't see.

## 0.2.1 (2026-12-10): Make the PDF from the button on the page

Avi (Dec 10): you shouldn't have to type "make the PDF"; you should just click the button. Typing it still works, but the button is the main way.

- Both builder pages (charter and status report): the main button is now Make the PDF, in place of Download PDF. It warns about anything still blank, any check that still flags and, on the charter, any Check before sending item not ticked (Make it anyway or Keep editing). Then it builds the PDF on the page, saves it to the client's Drive folder with the consultant's own Google Drive connector, downloads a copy and shows the file name with an Open in Drive link. A second PDF from the same visit gets the time in its name, so an earlier one is never replaced.
- The folder comes from the command: `prefill.json` takes `"pdf": {"folderId", "folderName"}` (the engagement documents folder or the client folder for a charter; Status reports or the client folder for a report). The page declares `mcp` with Google Drive `create_file` only; the first time, claude.ai asks the consultant to allow it.
- When Drive can't be reached (not connected, needs reconnecting, not allowed, no folder), the page says which, still downloads the copy, and says to add it to the folder or ask Claude in the chat.
- Each PDF the button makes is noted on the page (db `pdfs/...`), so the command can report the Drive link and write the run log when the consultant comes back to the chat.
- `/charter` and `/status-report`: the handover tells the consultant to press Make the PDF; "make the PDF" in the chat still makes the same PDF from the page and puts it in the chat too. The Start Motion page says the same in 01 and 02, and its copy-the-instructions boxes carry the new skill text.

## 0.2.0 (2026-12-11): Managed services track, with /charter and /status-report

James asked for the managed services pieces (Dec 10): the service charter, the weekly status report, managed services modes in the existing commands and a Managed Services track on the page. Avi's top priority, for James and Katelin to test before Dec 21.

- New `/start-motion:charter` (MS 01 Onboard and Align). Reads the TaskRay project, the client's Drive folder (executed SOW or order form, PSA, handoff doc, proposal and rate card only where the signed documents are silent) and any existing charter. Shows every field of James's charter builder on a review card with its source, inferred values to confirm, conflicts and the builder's own checks. Build publishes the client's charter page, renders the PDF and saves it to the Drive folder. Updates publish the next version.
- New `/start-motion:status-report` (MS 02 Deliver & Optimize). Hours used from TaskRay time, the month's allotment from TaskRay allocation, else the charter, else the order form, with the pace against the month. The week's work from the client's Jira board or Notion; when the board cannot be opened, the card asks the consultant to type each section and suggests items from the time-entry notes. Internal time is left off. Build republishes the client's report page as this week's and saves the PDF.
- James's two builders are copied into the plugin (`shared/ms-builders/`), since a shared artifact cannot be copied to disk during a run. `ms-builders.json` records the builder versions they came from, so the kit check can flag when James changes his. Differences from James's pages: the fonts are the same faces from Google Fonts; edits saved in a browser no longer show over the next charter version or the next week's report.
- `shared/ms-ai-drafts.md`: where the track and each Salesforce fact come from, and the rule that a charter or report is a draft until a named person has checked it.
- `/new-client` works out the track (Core or Managed Services) from the TaskRay project, checks the TaskRay fields and writes the track and TaskRay link into the Project instructions. `/handoff` gains a managed services mode (the six-item knowledge-transfer checklist, two business days). `/kickoff` opens the picker on the client's track, and its Status recap slide links the client's real status report page once one exists.
- The PDF is made after the consultant has looked over the page (Avi, Dec 10: the consultant must be able to change the page before the PDF is made, since some values can't be pulled or need a tweak). Build publishes the page and stops. Edits on the page save to the page itself (its `db`, owner and editors only), not just the browser. When the consultant says it's ready, the command reads the saved edits, says what changed, makes the PDF from them, saves it to Drive and puts it in the chat. The page's Download PDF button is on too (`downloads`).
- Status report opens with a date card (Avi, Dec 10): the report covers the dates picked, defaulting to the past week (the 7 days ending today), with this week so far, last week Monday to Sunday, the past two weeks or any other dates; Continue gathers the report. The card also has a Service line choice, set to Managed services; SOW projects shows as Coming soon until it has its own status report template (Avi, Dec 10). Hours still show for the month so far.
- Charter: "Check before sending" on the page is a tick list. Each item names its field, ticks itself when that field is changed or filled, and can be ticked by hand to confirm a value as it is; the header counts what is done. Before making the PDF, the command names any item not ticked.
- Charter: when a charter already exists, the command asks first whether this is an update on the same term (1.1) or a new term (2.0), before reading the documents.
- Both pages: a Next blank button next to Reset steps through the blank fields, and Keep editing on the blank warning takes you to the first one. Before making the PDF, the command lists anything still blank and asks whether to go ahead (Avi, Dec 10).
- Start Motion page: a Core / Managed Services switch above the rail. The Managed Services track has Overview, Start here, Roles and tools, 00 Qualify and Contract, 01 Onboard and Align, 02 Deliver and Optimize, 03 Renew, Expand or Transition, 04 Account Health, Required and At a glance, with Brightwater Health Plan example pages. Core is unchanged. The kit inventory lists both new commands and a Managed Services assets table.

## 0.1.11 (2026-12-10): Update stories, for everything the client says after the stories are in Jira

Avi (Dec 10): once out of discovery, nothing writes to the requirements list and Jira is the record, so the kit needs a way to take any later call transcript, email or Slack message and work out, point by point, whether it changes an existing story or needs a new one, then push it to Jira once the SC confirms. Not Managed Services only; for every project.

- New skill, `/start-motion:update-stories`. One command for every input after the first backlog: refinement calls, check-ins, emails, Slack threads, pasted text. It reads the input against every story on the board and sorts each point into changes a story, new story, or no change with the reason.
- One card in the chat, approved by Avi on Dec 10 (`skills/update-stories/references/update-card.html`), in the look of the `/user-stories` review list: Needs a decision, Worth a look, Ready and No change; the client's words beside every change; only the criteria and questions that change, with the old text struck through; a preview of the dated block that goes into the Description; the status after the push. Every line edits in place. One button pushes.
- Nothing the client said is left out. A point that needs a decision is either the recommendation, or "Ask the client first", which puts the question and the quotes on the story and leaves the criteria as they are.
- A Done story is never reopened; the change becomes a new story. A story the client already refined stays Refined, and the change is logged on it. A new ask goes into Jira right away, with the scope check after.
- Jira by default. A Notion database or any other board works once the consultant confirms which field holds what; the mapping is saved in the client's Project. Nothing Notion-specific is built.
- `/start-motion:refinement` keeps the prep, the briefing and the deck; folding in the call afterwards is now `/update-stories`. `/start-motion:user-stories` says the same once its stories are in Jira.
- The Start Motion page: Refinement step 6 runs `/update-stories` and carries its instructions; the fold-in prompts on Stories and Refinement use it; the kit inventory lists it (`scripts/patch-page-update-stories.py`).
- Designed on the Fred Hutch Project Cadence Meeting of Dec 10 against FHCCNSMS; nothing was pushed to that board. Not yet run end to end on a client.

## 2026-12-07 (no version change): Kickoff redesign, first four slides

Avi (Dec 7): the kickoff slides read as stale; the goal is world-class slides. Approved after review: Goals and success (go-live date large on a navy panel, goals as a numbered list with quotes), How we work (the project path with a numbered sprint loop, example story in a navy band), Discovery sessions (a timeline grouped by week ending at the readout), Communication and tools (the meeting rhythm as a four-week calendar, with tools and who decides). The rest of the deck follows in the same direction.

## 2026-12-07 (no version change): Kickoff adds Roles and responsibilities and Discovery confirms what we build

Avi (Dec 7): bring in the two slides added to the TOG kickoff deck, a roles and responsibilities slide and a slide that tells the client the readout is checked against the SOW before anything is built.

- Two new core slides on the SOW project path, so the standard deck is 15 slides:
  - **Roles and responsibilities** (`roles`), right after Meet the client team. One card per project role (usually Executive sponsor, Product owner, Business team, Technical team), each with its Kicksaw people, its client people, the time it takes and three or four things it does. The product owner card is highlighted. Hours come from the SOW's client responsibilities; without them the usual ranges are used and the PM confirms them at kickoff.
  - **Discovery confirms what we build** (`scope`), right after Discovery sessions. The SOW is the starting point, the readout is checked against it, and the client signs off before build. Three commitments that keep their wording: we flag differences from the SOW before discovery closes, discovery ends only once the client signs off, and anything that affects timeline or cost is raised before work starts. Anything beyond the SOW is listed in the readout for a later phase or a change order.
- Client time commitments by role stays optional, now only for when the client's hours change a lot from phase to phase, since Roles and responsibilities already shows overall hours.
- Managed services: Roles and responsibilities is core on both tracks. Discovery confirms what we build is optional and off by default on the Project track (worded against the order form) and not shown on Traditional MS.
- The readout skill's section 11, Aligning with the SOW, now says it is the section this kickoff slide promised the client.
- New templates, picker thumbnails and manifest entries; the slide picker, `kickoff-templates.md` and `method.md` (two new lines in the bar) are updated. The Start Motion page's Kickoff stage gets the same change.
- Roles and responsibilities redesigned the same night (Avi: the first version read as text in boxes): an icon per role, a five-segment time bar, initials circles for the Kicksaw and client people, three short checked duties.
- From: the TOG Network Solutions kickoff deck (Oct 23, 2026), slides 6 and 8.
- Fix (Avi, Dec 7: running `/start-motion:kickoff` for Conduct AI in Cowork went straight to a deck without letting him pick slides). The kickoff skill told Claude to show the slide picker only in Claude chat and listed Cowork under "Everywhere else", so Cowork got the plain-text list, which did not say to wait. The picker now shows in Claude chat and Cowork (loading the visual tool first if needed); the text version is only for Claude Code and Codex; and the skill now stops for the picks every time unless the request already carries a slide list or an outline, is a change to an existing deck, or the person says to skip picking. Discovery plan and discovery call had the same "Claude chat only" wording on their cards and now name Cowork too.

## 2026-12-02 (no version change): Client decisions start with the consultant explaining the decision

Avi (Dec 2): the consultant is where the decision comes from, so the command needs a good way to ask them for it, in the same kind of card the other stages use, and they need to pick the slide layout along the way.

- `/start-motion:decision` now runs in two steps for the SC: Explain it, then Check and build. The client comes from the Claude Project; the command never asks which client.
- New opening card, `skills/decision/references/decision-start.html`: says what to cover (the decision, the options, what we recommend and why, the trade-offs, who decides and by when, level of effort if they have it) and gives one box to explain it in their own words. Skipped when the request already explains the decision.
- New review card, `skills/decision/references/decision-review.html`: the decision the way the slide will read. Anything that did not come from the SC is marked. It asks only for what is missing, and a missing line can be left for Claude to draft. The SC moves the recommendation, sets the levels, picks the layout (side by side or recommendation first) and builds.
- If Claude sees another real option, it raises it as a suggestion. It is on the slide only when the SC adds it.
- Level of effort is now optional on the slide. When the SC did not give one, the card asks whether to include it; it is never guessed onto the slide. Change for the team stays on every slide.
- `shared/decision-slide.md` and the skill's `method.md` say the same.

## 2026-12-02 (no version change): Client decisions, a slide for any time a client has to choose

DJ asked (Dec 2) where the method covers client decisions: the options, what Kicksaw recommends, the impact, the trade-offs. Avi set the standard the same day: the consultant can talk to the specifics, and the client gets four things: the options, what we recommend, why we recommend it, and the trade-offs. Not yet run on a client.

- New skill, `/start-motion:decision` (any stage). It works out the two to four real options from the Decisions tab, the stories, the design, the calls and the org, shows the SC the options, the recommendation, why and the trade-offs in the chat, then builds one decision slide, on its own or added to a Slides deck that exists. It logs the decision on the Decisions tab and, when the answer comes by email or Slack, records the pick.
- The slide (Avi approved the look Dec 2): the recommendation is always Option A, first on the left, in navy with a "Kicksaw recommends" badge, on a light slide. It carries Why and Trade-off; every other option carries one Pro and one Con. Every option has a picture (a Salesforce screen or a diagram) and two levels, Level of effort and Change for the team, shown as Low, Medium or High. Hours stay on the Decisions tab. A third row only when the decision turns on it. The line above the title says who decides and by when.
- Three finished slides and one stylesheet in `shared/`, copied into the skills that use them by `scripts/sync-agents.py`: `decision-cards-2`, `decision-cards-3`, `decision-first` (the recommendation takes the left half; for three or four options) and `decision.css`. Every class starts with `dc-`, so the stylesheet can be added to another deck's.
- The standard is `shared/decision-slide.md`: the four things, the test for when a question gets the slide (more than one real answer, only the client can choose, it changes what gets built or how their team works), the layouts, the record on the Decisions tab and what happens after the client answers.
- `/start-motion:refinement`: a question that passes the test takes a decision slide after its story slide. Its card on the story slide points to it. The answer is folded in like any other.
- `/start-motion:readout`: the deck adds a decision slide for each open design decision the client has to choose between before sign-off, three at most.
- `shared/decisions.md`: a Client call that passes the test goes to the client as a decision slide, and each option line carries its two levels.
- The Start Motion page has a Client decisions section (live Dec 2). Its "arrives with the next plugin release" note comes off with this change.
- Links (Dec 2, after the merge): the Start Motion page link in the README, plugin.json and every `references/method.md` now points at the live page on the Kicksaw account. The Kicksaw Slides design system and the Kickoff Deck Library were rebuilt on the Kicksaw account and their links repointed. Template previews in the discovery and readout skills point at the Kicksaw-account templates. `scripts/refresh-page-skills.py` now also writes the decision skill's text to the page.
- Not part of this change: decision slides in status reports, UAT progress decks and Warp stand-up decks. Those decks are built outside this plugin; until they carry the slide, `/start-motion:decision` builds it beside them.

## 2026-11-30 (no version change): Managed services path in the kickoff picker

- Kickoff, Managed services track (Avi, Nov 30; asked for by James Forde and Katelin Fromuth). The kickoff picker now opens with "What kind of engagement is this?": SOW project (the default, unchanged) or Managed services. Managed services opens "Which kind of managed services?": Project (build-first, POC, AVP) or Traditional MS (ongoing, backlog-driven). The track preselects the slide set and each slide's default content.
- Managed services slide sets: Win themes, Week by week calendar and Client time commitments are not shown; Discovery playback preview is Project only; Risks is optional and off by default for Project and not shown for Traditional MS; Timeline is optional, on by default for Project and off for Traditional MS, drawn as a roadmap of high-level initiatives; Discovery sessions become Planning sessions for Traditional MS (reverse demo, org assessment, planning and prioritization); Next steps default to service charter sign-off, access requests and the first priority review; Salesforce terms also covers client and industry terms. No commercials on any slide.
- What we're building reads the order form in place of the SOW (and a signed proposal when one exists).
- How we work on both tracks uses the cycle layout, built from four picks (how work is planned, priority review with the client, when the client sees finished work, status recap) and a notes box. Each track starts with defaults. Notes win over a pick, and the plan says so before building. Notes alone are enough.
- New slides: Status recap (completed work, upcoming work, risks and blockers, hours used; shows the recap cadence; a bracketed spot for the weekly status report template), two How we work cycles (`how-we-work-ms-sprints`, `how-we-work-ms-priority`) and `planning-sessions`, with picker thumbnails and manifest entries.
- Not part of this change: engagement size picks, the managed services service charter, the status report template itself.

## /user-stories: Work together or Run with it (2026-11-25, no version change)

Avi, Nov 25: start taking the story-by-story stop out of the stories stage, so the backlog is a first draft and the people responsible review it. The Google Sheet stays the working place through discovery; once the scope is signed, the SC can have everything go straight to Jira. Not yet run on a client's backlog; the first run is with Avi.

- Once the epic plan is confirmed, the SC picks how to work on a mode picker in the chat (`references/stories-mode-picker.html`), in Kicksaw blue: **Work together** (the default, today's flow: one story at a time, created in Jira when the SC approves it) or **Run with it**. The choice can be saved as the person's default and changed at any point. `references/stories-mode.md` holds the whole of it.
- **Run with it:** Claude finishes every story on its best calls, runs the two reviewers, creates the whole backlog in Jira as New in one run, and shows a review list (`references/review-list.html`). A run that stops partway picks up from the first story without a key.
- **The review list** groups the stories into Needs a decision, Worth a look and Clean. Every row opens with a caret to the problem, what Claude would do about it, and the full story. A wording recommendation is applied with one click. Any line of the story (user story, description, each criterion) is edited where it sits, with what changed marked and the old wording kept underneath; criteria can be added and removed; a note box takes anything that is not wording, such as a split. One button sends every changed story and every story ticked as reviewed.
- Ticking a story as reviewed never changes its status in Jira (Avi, Nov 25: do not move it to the client for approval). The tick sets the story's row on the User stories tab to Reviewed by SC, and the story stays New until the SC sends it to the client themselves. No new label or field in Jira.
- In Run with it, a finding only the SC can settle (a source mismatch, a split or merge, a story beyond the SOW) no longer waits: Claude makes its best call, creates the story, and flags it on the list. Reviewer findings stay on the list, never in Jira.
- Unattended with no saved default, the stories are finished on the sheet and nothing is created in Jira.
- `references/method.md` names the two ways of working. The Start Motion page's User stories stage needs the same.

## Feedback from the Tog pilot: references, first estimates, clean quotes, the readout deck (2026-11-25, no version change)

Four changes from Jon Conway's feedback in #discovery-skill-feedback. None has been run on a client's backlog yet.

- **A References block on every story** (Jon, Nov 16). The Description ends with one line per code the story uses (S-ID, Q number, W-ID, D-ID): what it is in plain words and what the reader does with it. The codes stay inline and Source traceability is unchanged. `/discovery-call` writes it, `/user-stories` checks it, `/refinement` keeps it in step.
- **A first estimate in story points on every story** (Jon, Nov 16; Avi, Nov 25: the estimate is a first draft and the people responsible review it). `/user-stories` estimates each finished story, shows it to the SC with the story, and fills the project's story points field when the story is created in Jira. The SC and SA confirm or change it when they size after refinement; `/refinement` revisits it when a session changes a story's criteria. The scale is the project's own when it has one, otherwise Fibonacci with 0.5 for a very small change, calibrated on stories already sized. Not taken from the request: a cap of 8 points with a forced split (stories are still split by behavior, a large estimate is only flagged) and a fixed 1 point for 1 hour (used only where the project says so).
- **Quotes written into the discovery documents are lightly cleaned of filler** (Jon, Nov 10), the way story quotes already are.
- **The readout deck is cut in the same run as the readout and kept in sync** (Jon, Nov 10; approved Nov 11): ten to fourteen slides, told as crawl, walk, run, with a slide on how refinement works.
- The Start Motion page's skill texts need a refresh to match (`scripts/refresh-page-skills.py`).

## /refinement builds the deck straight from the pick (2026-11-14, no version change)

Avi, Nov 14: refinement was still clunky because it did not create the deck automatically. Not yet run on a client's backlog.

- Once the SC picks the stories, `/start-motion:refinement` reads and reviews them, works up the questions and builds the deck in one run. The stop that showed the questions and proposals and waited for "build" is gone.
- The SC's review moves to after the deck exists (new section 4, the SC's second look): the reply carries the link to the draft deck and a short list to check against it (proposals to check first, each question with its proposal and where it came from, points to confirm, what was left out, questions to add to Jira).
- The briefing comes before the deck (Avi, Nov 14): it is written in the chat as soon as the questions are worked up, and the deck is built right after it in the same run. The slide list is settled first so the briefing's slide numbers hold.
- Changes the SC asks for are made in the same deck, with the questions renumbered and the briefing updated where it is affected. The deck is a draft until the SC says it is ready to send.
- From a review of the consultant's experience (Nov 14): the status report and the story picker arrive in one reply, and a session that has not been folded in no longer holds the picker back; a request that names a sprint, an epic or keys opens the picker on them; after the pick the SC is told in a line what is coming; the second look no longer repeats every question (the deck and the briefing carry them) and gives only what needs the SC's eye: proposals without a firm basis, questions the review added, what was left out; the SC can change wording in the deck directly, and the skill reads the deck before it changes it; the briefing carries a note to paste when sending the deck; the run log waits until the SC says the deck is ready.
- `references/method.md` matches. The Start Motion page's Refinement steps need the same change.

## /refinement, stage 3 (2026-11-12, no version change)

Refinement sessions get their own command, stage 3 (Avi, Nov 12; project doc `claude/refinement-section-2026-11-12.md`). Tested on the Fred Hutch backlog (sprint 2, eight stories, read-only on Jira) before it merged. The version stays 0.1.10 so 0.1.11 keeps its number.

- New `/start-motion:refinement`. Before a session the SC picks the stories by sprint, by epic or one by one, on a clickable story list in the chat (`references/story-picker.html`; a text list where no visual can be shown). Each row shows the story's open question count and whether it carries a design question.
- The skill reads and reviews every picked story itself and adds what is missing (Avi, Nov 12: do not rely on the Open Questions field alone): criteria resting on something unconfirmed, contradictions between stories or with a later comment, cases not covered, unsettled dependencies, choices the client has not seen. It reads the Jira comments: a client answer in a comment becomes a point to confirm, a new point becomes a question. The SC sees where each question came from and can drop any.
- Every open question is worked up with what we know and Kicksaw's proposal, and the SC sees the proposals before anything is built. Where the sources give no basis for a proposal, the slide says so; nothing is invented.
- The refinement deck is built from finished slides (`templates/refinement/`, shown with Tidewell Solar): cover, today's stories, each story with its questions, a detail slide where a question needs a picture (things grouped, a rule over time, who can do what), the acceptance criteria to confirm as they read in Jira, and where we landed. A short story fits on one slide; a long one takes two. `references/refinement-deck.md`.
- With the deck, the SC gets a briefing in the chat, written so someone who was not in discovery could run the call from it: what the session is for, what to do before it, how to open it, each story in turn (what its questions decide, what to listen for, which criteria to slow down on), what to do when an answer is not ready and why, and what happens after.
- Fold-in moved here from `/user-stories`, with three additions: it reads the session's deck, uses notes the SC took on the call as pointers into the recording, and records an agreement with a proposal in the Refined on block.
- `/user-stories` ends when the stories are in Jira. Its prep and fold-in sections are replaced by a pointer to `/refinement`, and its description no longer answers to "prep refinement" or "fold in today's refinement".
- The story reviewer is started by `/refinement` before each session (`scripts/sync-agents.py`).
- From the first run on Fred Hutch (Nov 12): what counts as not yet approved follows the project's own statuses and how the client records approval; the picker shows the date of the client's latest comment and fits long Jira keys; on a large backlog it lists the next three sprints.
- After the review, the list is cut to the questions that unlock the sprint (Avi, Nov 12: the first review's 20 questions were too many). A question goes to the client only when the answer changes what gets built this sprint, only the client can answer it, and it is not already decided. Questions that are one decision are merged, even across stories. There is no target number. Everything cut is listed for the SC.
- A story with nothing open gets no slides: it is one line on Today's stories and is approved in Jira.
- Deck styling pass: question cards carry the same labelled parts (the question, What we know, Our proposal) and are as tall as their words; criteria markers are pills with an even text width; brand colors only (blue for a question, navy for a point to confirm); three steps under a short Today's stories list.
- `scripts/refresh-page-skills.py` fills nine skill texts on the Start Motion page, which gets a Refinement section in stage 3.

## After 0.1.10 (2026-11-12, no version change)

Two small changes merged ahead of 0.1.11 (the whole-scope design, not yet pushed). The version stays 0.1.10 so 0.1.11 keeps its number.

- **The story reviewer is advice to the SC, never a blocker** (Avi, Nov 12). It reports gaps (places where the architect or tester would have to guess), each with the question to ask the client, and wording points in one line per story. Pass or fail and "stops the build" are gone. In `/discovery-call`, a gap the transcript does not settle becomes a question on the Open items tab. In `/user-stories`, a gap no longer keeps an edited story out of Jira; it goes in as an open question. The reviewer also reads the stories before each refinement session and its gaps join the agenda. A status is never refused or held back because of a gap. Not yet run on a client's stories.
- **Decisions: the build plan stage is named the build design stage**, to match the private Start Motion Build plugin. A build design is approved from its review page, never in the decision picker. No change to how `/design` works. The design skill and README still say "build plan" in four places; that rename goes in with 0.1.11.

## 0.1.10 (2026-11-11)

The design is written at the level of shape and decisions (Avi, Nov 11, from the HLS E1 run; project doc `claude/build-agent-test/design-level-handoff-2026-11-11.md`). Run on HLS, 0.1.8 produced a design at build depth: every field, value and validation rule, 25 logged decisions, about 30 reviewer findings. An architect could not write that at the point in a project where the design is written.

- `/design` says what level it is written at. In: objects and how they relate, record types where the process differs, who owns the automation, the access approach, integration patterns, the decisions and the open questions. Out: individual fields, picklist values, validation rules, page and layout names, which permission each set carries. Those are worked out a sprint or an epic at a time, when that slice is built.
- The data model table carries no field lists; a field is named only when it is structural. A new object's spec is its relationships, ownership, record types where they differ and its automation owner. Security gives the approach by layer. Reporting says which reports exist, for whom and on which objects.
- Stories that already exist are read to understand a capability. Their field tables, values and rule wording are not copied into the design.
- A design decision is structural. Component choices are made and logged when the capability is built.
- Design reviewer: reviews at the same level. Coverage is per capability and requirement; a missing field, value, rule, page or permission is never a finding; feasibility is raised only where it would break the shape.
- README: stage numbers match the methodology (1.1 to 2.2).
- Not in this release: the same change on the build plan side (it is where the detail for a slice is designed) lives in the private Start Motion Build plugin.

## 0.1.9 (2026-11-11)

Solution design: two ways to work, the data model first, and decisions made inside the design (Avi, Nov 11). Built from a mockup Avi reviewed the same day (project doc `claude/design-decisions-prototype-2026-11-11.md`). Tested in a browser on the Harborlight example; not yet run end to end on a client.

- Working mode. A new `/design` starts in the chat with one choice: Build together or Run with it, on a clickable picker (`shared/design-mode-picker.html`, the same look as the build stages' picker) with a collapsed explainer and "Use this every time I start a design". A saved default skips the picker. `shared/design-mode.md`.
- The data model comes first. The step that asked the SA to approve a list of sections is gone. In either mode the first thing produced is the data model, one automation owner per object, access in brief, and the few structural decisions most of the design is built on.
- Build together. Everything in the chat: the SA decides the structural decisions first, then each capability comes as a short brief with its decisions in the decision picker, and the SA confirms before the next.
- Run with it. Claude shows the data model it is designing to and keeps going, drafts every section on its own picks and marks each place where the choice was the SA's. The one stop: a structural decision with no defensible pick.
- Decisions inside the design. The design page has a bar that counts what is answered, one marker per decision and Next decision, which goes to each choice in the section it affects. Structural decisions come first and everything else is locked until they are applied. The SA can pick, write their own, ask for more first, confirm or change a recommendation, reopen a call Claude made, and comment on any section. Send to Claude gives one message to paste into the chat; Claude logs the answers, rewrites only the sections they touch and says what changed.
- The design is a content file. `/design` writes `design-content.json` and `scripts/build-design.py` builds the page from it with `templates/Kicksaw Solution Design.template.html`; nobody writes the page's HTML by hand, and an update changes only the sections it touches. The script prints a CHECK for each problem. `references/design-content.md` and a full example, `references/design-content-example.json`.
- Clickable cards in Cowork. The decision picker and the mode picker are shown wherever the session can show an interactive visual, Cowork included; plain text only where none can be shown. Both fall back to text to copy if the chat cannot take the answer directly.
- Drafts are lighter. The client-facing "What it means for [client]" tables are added when the design is made ready to share, not in drafts. A draft's PDF is made when the design goes Final or someone asks; the content file is saved with every version. The design reviewer runs when a draft is complete, not part way through.
- Fixed: the report step listed the design reviewer's findings twice.
- Not in this release: the Start Motion page still shows the 0.1.8 design skill text and kit inventory. The private Start Motion Build plugin keeps its own copies of `decisions.md` and `decision-picker.html`; refresh them with `scripts/sync-agents.py --refresh-from`.

## 0.1.8 (2026-11-11)

Decisions, the whole-solution design and Drive copies (Avi, Nov 10 and 11). The build stages that were developed alongside these (build plan, build and their agents) moved to a separate private plugin, Start Motion Build, so only the people Avi grants access get them (Avi, Nov 11).

- Decisions tab. Every design choice with a real alternative gets a row on a new Decisions tab of the requirements list: the question, the options and their trade-offs, Claude's pick or lean, what was chosen, why, who decided and when. Four kinds: Clear (Claude decides and logs it; the SA can reopen any), Recommended (the SA confirms before the design goes Final), SA call and Client call. A decision never stops a run: only the work that depends on it waits. `shared/decisions.md`.
- Decision picker. In Claude chat, open decisions are put to the SA in one clickable picker (`shared/decision-picker.html`): what is being decided and why it matters, the options side by side with Claude's lean, write-your-own, Confirm or Change on recommendations, Reopen on Claude's calls, and "I need more first".
- `/design` logs every choice as it drafts, writes a Key decisions section, marks Recommended and Open sections with their IDs, and will not go Final with an SA call open. `/discovery-call` and `/user-stories` refinement close a decision row when the client answers it.
- Solution map. `/design` covers every epic in the signed scope and carries a Solution map (every object with the epics that use it, one automation owner per object and moment, shared values, sharing, permission set structure, naming, and the structural questions several epics depend on), so the build can go a slice at a time without boxing in the next.
- Design reviewer, wider. It is handed the workflows, the decided rows and the later epics' requirements, and reports workflow steps the design gives no home, work against a decision, choices nobody logged, and choices that close a door on a later epic.
- Design, readout and review page live in Drive. The master copy of each is an HTML file in the client's Drive folder with a PDF beside it, one running document saved as a new file per version, so none lives only in one person's Claude account. `shared/drive-copies.md`.
- Reading the org. With Start Motion Build installed and a terminal, `/design` starts its org reader; otherwise it uses the org summary or build log in the client's folder and says so.

## 0.1.7 (2026-11-10)

Review agents (Avi, Nov 10). The first phase of the agents: three reviewers, each with one job, a cold read and a fixed answer shape. Tested on Nov 10 against seeded fixtures (project doc `claude/agents-test-report-2026-11-10.md`); all three pass after one wording fix each.

- Source checker and story reviewer. `/discovery-call` runs both on the rows and stories a call added or changed (new step 4b). `/user-stories` runs both on an epic's stories before the SC sees them, and the story reviewer again before a story the SC edited goes to Jira. What the transcript plainly settles is fixed (a quote that differs from the transcript, a wrong timestamp or speaker, a missing trigger the client stated, a quote sitting inside the criteria). A requirement found narrower or broader than what the client said is never reworded on its own; it goes to the SC with the source lines beside it. Fixes may touch rows and stories the SC has edited: only what the finding names changes, each change is listed, and a reviewed story goes back to Draft. Two passes at most.
- Design reviewer. `/design` has the design checked after a draft, after an update and before it is shared (new step 4b): requirements the design does not cover, collisions with what the org already has, anything beyond the confirmed scope, anything heavier than it needs to be, and detail presented as fact that nobody confirmed. The design starts from the most recent written record of the org when the client has one.
- Simple and sound. `/design` has a new section 3b: only what the scope needs, standard before custom, configuration before code, one copy of every fact (a lookup, formula or roll-up before a flat field repeating another record, with the cases where a flat field is right), one automation per object and event, access through permission sets, nothing removed quietly. The design reviewer checks the same list.
- Reports say whether each reviewer ran as a separate agent or as a second pass in the same conversation (Claude chat), and put the clear findings first.
- Every skill that starts a reviewer carries a copy of it at `references/agents/`, written by `scripts/sync-agents.py`.

## 0.1.6 (2026-11-06)

- Requirements list scope (Avi, Nov 6): the Scope column's values are In SOW and Beyond SOW (was Past SOW), in every skill, story footer ("Priority: Beyond SOW") and the discovery call's start card. A new Scope decision column sits right of Scope with Raised with PM, Change order, Future phase and Dropped; empty on a Beyond SOW row means not yet reviewed. The discovery call writes Beyond SOW rows with Scope decision empty and lists the undecided ones on its report for the PM. The SC or PM fills Scope decision; Claude never fills it unless told what was decided.
- Conflict is a new Status value. When a call contradicts an earlier row or a closed decision, the discovery call sets the row to Conflict, keeps the earlier statement, adds the new quote under it and opens the blocking open item as before. When the SC settles it, the row goes back to Heard or Confirmed with the statement updated. Reports list the rows in Conflict.
- Readout: nothing is finalized and no sign-off is recorded while a requirement row is in Conflict; the skill lists them and stops. Before sign-off it lists every Beyond SOW row with its Scope decision for the PM and flags any still empty.
- Columns are found by header name, not letter ("the User stories column", not column Q). The discovery call reads the Requirements header row first; on an older sheet (Tog's, for one) it inserts a missing Scope decision column with its dropdown, renames Past SOW values to Beyond SOW, adds Conflict to the Status dropdown, and says so in the report.

## 0.1.5 (2026-11-04)

- Aligned with Kicksaw's Delivery Methodology (Avi, Nov 4): stages renumbered to sit inside the methodology's Implementation stages, names unchanged. Stage 0 (00 Pre-Sales); 1.1 Kickoff, 1.2 Discovery, 1.3 Readout, 1.4 Scope sign-off (01 Clarify & Align); 2.1 Solution design, 2.2 User stories (02 Design Foundation). Every skill description carries the new number.
- Handoff: the recorded handoff call with sales is held on every project; the command that builds the handoff document stays optional.
- Start Motion page v67: methodology panel on the Overview, handoff call required, SA accountable and SC responsible for user stories, Client Partner at the readout dry run, success criteria and communication plan at kickoff, client readiness before the kickoff deck, architecture diagram and delivery readiness in the design, change and adoption impacts as an optional design section, and five contradictions fixed.

## 0.1.4 (2026-11-02)

- Discovery call (Avi, Nov 2): every run checks tl;dv for client calls since the last one processed. A missed call is shown before anything else (in Claude chat, on the start card with "Process all in order" or "Process today's only"); calls are processed oldest first, and none is skipped silently.
- Start Motion page: "After every client call: /discovery-call [Client]" leads the Stage 2 after-every-call step, and the command card says setup happens once, through /new-client, and that the command asks before setting anything up.

## 0.1.3 (2026-11-02)

- Discovery call (Avi, Nov 2): the call is written straight into the four discovery documents, and the SC reviews it in the documents themselves (editing the requirements list directly, commenting on the workflow document and the What we heard page). "Fold in my comments" applies the comments, replies on each and resolves it, and the next run folds in any left open. Three kinds of change are never written silently: a conflict adds the new quote beside the old one and opens a blocking question instead of replacing anything; Past SOW items are written but tagged and listed for the PM; session adds, moves, splits, merges, cancellations and attendee changes stay suggestions. The SC's own edits in the sheet always stand. In Claude chat the report is a card (`references/start-card.html`): what needs the SC's eyes, then each document with its link and what moved, with buttons to fold in comments, draft the client follow-up email or draft the next session's agenda.
- Start card: items can link (`url`); the found block, the "not here" line and the summary take their own headings (`okTitle`, `naTitle`, `badTitle`, `sum`).

## 0.1.2 (2026-11-02)

- Discovery plan (Avi, Nov 2): in Claude chat the stage opens with a start card (`references/start-card.html`): what was found, with only missing items shown in full, and the intake questions as a short form prefilled from the client settings (kickoff Monday, length in weeks with the end date shown, session days, remote or on site, weeks that run differently, what the SC knows). Once built, the plan is reported as a review card (`references/plan-review.html`): the known, confirm and unknown counts, the coverage check, the risks, every session by week with who is in the room and what it must leave with, Change on any session, answer boxes for the SC-only questions, and buttons to put the sessions on the kickoff deck or draft the inputs request. Session prep uses the start card for its headlines with a Build the session deck button. Elsewhere the stage asks and reports in text as before.

## 0.1.1 (2026-11-02)

- Kickoff (Avi, Nov 2): picking slides in Claude no longer means reading a block of text. The skill looks at the SOW and the client's folder first, then proposes the deck: every core slide plus the optional slides whose reason holds, each with its reason. In Claude chat it shows a visual slide picker (`references/slide-picker.html`): a picture of every slide, tick boxes, A/B layout buttons, full-size pictures on click, and a Build this deck button that sends the picks back. Elsewhere it sends a short text version. Layouts start on A and can change after the build; owners stay out of the question and go in the plan and speaker notes.
- Kickoff: 32 slide pictures added at `skills/kickoff/thumbs/`, served to the picker through jsDelivr.

## 0.1.0 (2026-10-30), first build, not yet released

Skills built from the skill texts embedded in the live Start Motion page (version 1793311819-6881, Oct 30, 2026), one skill per stage command, with these additions on every skill:

- A Start section: the skill reads `references/method.md`, looks before it asks, and reports where the client stands against the stage's readiness list (the "Before you build" checklists on the page become what the command checks on open). A command that finds the client's documents missing offers to set them up right there.
- A one-message intake that works like the page's builder: the slide list (kickoff) and the section list (readout) shown in full with the optional items marked; the person answers once; the skill reads it back in one line, then shows the plan and waits, as the page does. No preset standard set. The readout's two settings (what we heard played back or future state only; dates solid or not) come prefilled from the Discovery documents note and can be changed.
- `references/method.md` per skill: what the stage is for, the checks before you accept, the bar, the calls the skill cannot make, and the link to the stage on the Start Motion page.
- A Next line at the end of every report naming the command that follows.
- The standing lines people used to paste from the page prompts moved into the skill's rules.
- Templates, logos and scripts carried inside each skill: discovery page templates and logos (discovery-plan, discovery-call), the readout template, build script and content example (readout), the kickoff slide templates, manifest, icons, brand files and tokens (kickoff), the Discovery documents note shape (discovery-call).
- The run log row names the plugin version.

- Shared outputs (Avi, Oct 30): the skills keep working out of the SC's Claude Project, and also save three things into the client's Drive folder (the Discovery subfolder, next to the requirements list) as they are written: the Discovery documents note as a Google Doc, every session note, and the readout sign-off record. The discovery call and user stories skills read those Drive copies when the project copy is not there, so anyone on the client can find the outputs.

- New client setup (Avi, Oct 30): `/start-motion:new-client` sets a client up once before the first stage: finds the signed SOW and whatever sales shared, finds or makes the client's Drive folder and its Discovery subfolder, says whether the person is in a Claude Project for the client (strongly recommended, not required) and which connectors are missing, offers the discovery documents setup, and names the first stage. The stage commands point to it when nothing at all exists for a client. The Start here page on Start Motion is the page version of the same steps, with the one-time install.
- Sales handoff (Avi, Oct 30): the kit assumes delivery gets the SOW plus whatever sales shared; no named sales calls folder and no transcript expectation. The discovery plan skill and the Discovery documents note no longer name a Sales Notes folder.
- The reading rule across the kit (Avi, Oct 30): the handoff, kickoff, discovery plan and discovery call skills read the whole client folder, every subfolder included; "01. Sales Handoff" is gone with "Sales Notes"; the readiness reports say what is there beyond the SOW in one clause instead of listing a handoff packet or transcripts as missing (`scripts/edits_0_2_0.py` is the record).
- Handoff is optional (Avi, Oct 30): it runs when sales shares a packet beyond the SOW; a folder holding only the SOW is reported as "nothing to hand off yet" and the skill stops; nothing downstream waits for it. The skill, its method reference and its description say so, and the handoff doc is saved in the Discovery subfolder, never at the top level. new-client hands back the text for the client Project's instructions.
- The em dash check in `build-readout.py` is written as a Python escape so the file carries none.
- Project instructions cut to three lines (Avi, Nov 2): the block new-client hands back now carries only the client, the Drive folder and the plugin line. The Kicksaw team, the client contacts and the document links were never read from the instructions; every stage reads them from the client folder and the Discovery documents note.

Commands: `/start-motion:new-client`, `/start-motion:handoff`, `kickoff`, `discovery-plan`, `discovery-call`, `readout`, `design`, `user-stories`.

Known gaps in this build: the kickoff brand folder has no topographic pattern PNGs (they live in the Kicksaw Slides design system; the skill builds without the pattern when it cannot read them). The kickoff icons were regenerated from Font Awesome Free (the same source the design system used), white on transparent, 256 px.

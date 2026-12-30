---
name: update-stories
description: Start Motion, any time after the stories are in Jira or the client's own story board (/start-motion:update-stories). Reads anything new from the client (a call recording in tl;dv, including a refinement call, an email thread, a Slack thread, or pasted text) and works out, point by point, whether it changes an existing story, needs a new story, or changes nothing. Shows one card with the client's words beside every change, lets the SC edit in place and decide the points that need a call, pushes to Jira on one button, then runs the scope check. Works on Jira or, once its fields are mapped, a Notion database or other board. The first backlog comes from /start-motion:user-stories. Use whenever someone says "update the stories from today's call", "fold in today's refinement", "what does this email change", "process this Slack thread", "update [client]'s stories" or pastes something the client said.
---

# Kicksaw update stories

One request ("update the stories from today's [Client] call") turns what the client said into changes in Jira. The stories are already there: `/start-motion:user-stories` put the first backlog in Jira from the signed scope. From then on, every call, email and Slack message can change a story, answer one of its questions, or add a new ask, and this command is how those changes get to Jira with the client's words on them.

After discovery, Jira is the record. This command never writes to the requirements list sheet, with one exception: when the client makes a pick on a decision that has a row on the Decisions tab, it closes that row (section 6).

A refinement call is processed here too. `/start-motion:refinement` prepares the session and builds the deck; the same day after the call, this command folds in what the product owner said.

## Start: where the project stands

Read `references/method.md` in this skill's folder at the start of every run.

Look before you ask. The client comes from the Claude Project; if the request names another client, use that one. Then report in two or three lines before anything else: the Jira project and its key; how many stories it holds by status; how the project records open questions (the Open Questions field, or comments) and whether it uses On Hold for a story with questions; the last update this command ran for the client (from `stories/updates.md` in the client's Project) and anything that came in since. For example: "Fred Hutch. Jira: FHCCNSMS, 92 stories: 14 Done, 6 On Hold, 72 New. Open questions go in the Open Questions field, and On Hold marks a story with questions. Last update: Dec 3 call. Since then: today's Project Cadence Meeting."

**The input.** Today's client call in tl;dv is the default: the newest call with the client's people on it (matched by the client's email domain and the client team in the Discovery documents note). A date, a call name, a pasted transcript, an email thread or a Slack thread in the request overrides it. If tl;dv has more than one client call since the last update, list them and process them oldest first, one card each; a later call can change what an earlier one said. If a refinement deck exists for the call (refinement prepared it), read it too: its question numbers and proposals are what the call worked through.

**Where the stories live.** Jira is the default, for Core and for Managed Services. Some clients, mostly on Managed Services, keep their stories in a Notion database instead. Nobody is blocked by that: the command works on any board it can read and write through a connector, once it knows which field holds what.

- **Jira:** nothing to set up.
- **Notion, or any other board:** the first time, find the database (the Discovery documents note, the Project instructions, or a search for the client's name), read its fields, and propose a mapping in the chat: which field is the title, the User Story sentence, the acceptance criteria, the Description, the open questions, the status, the epic or group, and how a story is keyed. Show the database's own status values and say which ones mean "has open questions" and "the client approved it". The consultant confirms or changes it in one reply. Save it as `stories/board.md` in the client's Project and use it on every run after; the consultant can change it any time by saying so. A field the board does not have is left out (open questions with no field of their own go in the Description under an "Open questions" heading), and the card says so on the rows it affects.
- **No board at all:** say so, and offer to give the changes as text the consultant can paste wherever they keep stories.

Everything else in this command is the same wherever the stories live. Where this file says Jira, read "the board".

If the board has no stories yet, say so and stop: `/start-motion:user-stories` comes first.

## What to ask

Nothing, usually. Ask once, in one message, only when the Start cannot settle it: which call, when there are several on the same day and the request does not say; which thread, when an email or Slack request matches more than one. Then say in one line what you are reading and that the card follows: "Reading today's Project Cadence Meeting (41 min) against the 92 FHCCNSMS stories. The card follows."

## 0. Load the stories

Read every story in the Jira project, not only the current sprint: summary, the User Story, Acceptance Criteria and Open Questions fields, the Description (its Source traceability and any earlier dated blocks), status, epic, sprint, labels. Find the custom field IDs from the issue type's fields; never assume them. Read the highest story ID used in each epic, so a new story takes the next one.

Also read, when they exist: the Discovery documents note (the client team with roles, the Slack channel, the email domain), the refinement deck for this call, the signed SOW or, for MS, the order form and the charter (for the scope check after the push), and the solution design or the org (so criteria name existing objects, fields and values correctly).

## 1. Read the input

- **A call:** the whole tl;dv transcript. Note every speaker, their role, and whether they are client or Kicksaw.
- **An email thread:** every message in it, oldest first. The client's emails are the client's words, cited with sender, role, date and subject.
- **A Slack thread:** the thread with its replies. A client's message in a shared channel is the client's words, cited with sender, channel and date. Internal Kicksaw Slack is context only; it never counts as something the client said.
- **Pasted text:** ask where it came from if the paste does not say. Without a source it cannot be quoted on a story.

Only the client's own words become changes. A Kicksaw proposal the client agreed to becomes a change too, and the story says so plainly ("agreed when Ben proposed a start button") with the client's words of agreement quoted.

## 2. Sort every point

List every point the input raised that bears on what gets built, then match each one against the stories. Every point lands in one of three places:

- **Changes a story.** A criterion changed, added or removed; an open question answered, narrowed or added; the title or story sentence changed. Name the story by key.
- **New story.** No story covers it, or the story that would is Done. A Done story is never reopened; the change is a new story that names the Done one in its Description.
- **No change,** with the reason: a story already says it, it confirms a story as written, it describes how the old system works today, or it is an action item for a person.

Then place each change or new story in one of three groups, which is how the card orders them:

- **Needs a decision:** two people said different things; the answer does not fit the question that was asked; or the client touched the point without settling it. For these, draft both versions: the change you recommend, and the ask-the-client version (the question written with the context and both quotes, and a "Discussed, not settled" line for the Description, with the criteria left as they are).
- **Worth a look:** your call, which the SC should check: anything you inferred (say what), a new story, a story split, or a change to a story the SC already reviewed.
- **Ready:** the client said it plainly and the change follows from it.

Before calling anything new, search the backlog for the topic; if a story covers it, the point changes that story.

## 3. Draft the changes

Write to the standard in `/start-motion:user-stories` (its SKILL.md ships in the same plugin): the title, the User Story sentence, the Description and its Source traceability and References blocks, the acceptance criteria, the open questions. Match the project's own conventions where they differ: its title pattern, its citation style (Fred Hutch cites "Name, Mon D, mm:ss"), where it keeps open questions.

- **The client's words.** Every quote comes from the transcript, the email or the message itself, lightly cleaned of filler and trimmed with "..." but never paraphrased inside the quotes. Choose the words that set the behavior, not the longest passage.
- **Criteria.** Write the exact new wording of every criterion that changes, and keep the old wording to show beside it. Each one states the trigger and what the system then does, is true or false to a tester, names existing fields and values by their real names, and avoids the words the standard bans. A worked check with real numbers for anything with dates or math. Never write a criterion around something nobody said; that is an open question.
- **Open questions.** Answered ones come off; their References line says where they were answered and which criterion carries the answer. Narrowed ones are rewritten. New ones get the same shape as the rest: a short name, the question, "Affects AC #n".
- **The dated block.** Every changed story gets one block in its Description, above the footer lines, one per update: `Updated on [date], [call name] (call)` (or the email's subject, or the Slack channel), then one line per quote: who, when, and in plain words what it changed ("Added AC 16; answered open question 1"). A refinement call's block reads `Refined on [date] with [product owner] ([session name])`, as refinement blocks always have.
- **New stories.** Written in full, under their epic, with the next ID in the epic as the label and no sprint. Size and the first estimate as `/start-motion:user-stories` sets them.
- **Status after the push**, by the project's own rules: a story with open questions left goes On Hold where the project uses it; a story whose last question is answered comes off On Hold to New; a story the client already Refined stays Refined, and its dated block records the change; nothing moves a story to Pending Client Approval or Refined except the SC.

## 4. Check what was drafted

Two reviewers read the drafted changes before the SC does, the same two `/start-motion:discovery-call` uses.

- **The source checker** opens the call at each cited time (or the email or message) and checks the quote is there, the speaker is right, and the change says what the client said, not more, not less. Hand it the changed criteria and questions, each with its quotes and citations, and the link to the call or thread. When a change says what a record is or how records relate, hand it the links to the client's other calls and documents too.
- **The story reviewer** reads each new story and each changed criterion as the architect and the tester will, with only the story in hand, and says where someone would have to guess. Hand it the stories only.

Start each by name (`start-motion:source-checker`, `start-motion:story-reviewer`) where the session can start a separate agent; otherwise read `references/agents/<name>.md` and run it yourself as a second pass, and say on the report which way each ran. Apply citation fixes without asking. A finding that a change says more or less than the client said moves that point to Needs a decision, with the problem and your recommendation. Two passes at most.

## 5. The card

**In Claude chat or Cowork,** show `references/update-card.html`. Change only the `CFG` block at the top of its script; send everything else as it is.

- `client`; `dest` (`Jira`, or the board's name, such as `Notion`; every button and line on the card uses it); `source` (the call's name, the email's subject or the Slack channel); `when` (short date for the header, "Thu Dec 10"); `date` (for the dated block, "Dec 10 2026"); `len` (a call's length, or empty); `kind` (`call`, `email` or `message`); `url` (the recording, thread or message link); `jira` (the project's browse address ending in `/browse/`).
- `items`, one per point, in the order the card groups them. Each: `k` (the story key, or `NEW 1`, `NEW 2` for new stories), `e` (the story ID), `v` (`chg`, `new` or `no`), `g` (`d` Needs a decision, `l` Worth a look, `c` Ready, `n` No change), `st` (status after the push), `st0` (status now, only when it changes), `t` (title; the new title when it changes), `tw` (the old title, only when it changes), `sum` (a few words: "4 criteria · 1 question answered"), `qs` (the quotes: `[words, speaker, time]`, or for an email or message `[words, sender, date]`), `ac` and `oq` (only the criteria and questions that change: `{n, o, p}` with `o` the text in Jira now or `null` when added, `p` the proposed text or `null` when removed), `db` (the lines of the dated block, or for a new story one line saying what its Description holds), `us` (the User Story sentence, for a new story or when it changes).
- For `g: 'd'` and `g: 'l'`: `prob` (what you found, naming the people and the criterion, in one to three sentences, the way a colleague would say it) and `rec` (what you would do and why). For `g: 'd'` also `ask: {q, db}`: the ask-the-client question and its "Discussed, not settled" line.
- For `v: 'no'`: `why` (one or two sentences) and its quotes. Action items go in one row of their own.

Write one line above the card: what this call changed in a sentence, and how many points need the SC ("Today's call changes seven stories and adds two. Two points need your call: the text reminders and the clinical trials override.").

**Everywhere else,** give the same thing as text: each group, each point with its quotes and the exact before and after, and for each point that needs a decision both versions. Ask the SC to reply with what to push, what to change and, for each decision, recommendation or ask.

## 6. Act on what comes back

The card sends one message: the stories to push, with the SC's edits and choices; the ones held back; and any no-change point the SC says should change a story.

- **Read each story fresh from Jira before writing,** change only the fields the push names, and keep every other word, including anything someone edited since you read it.
- **Go with the recommendation** or a plain change: write the criteria, questions, title and User Story as the card shows them (with the SC's edits), add the dated block, set the status.
- **Ask the client first:** leave the criteria as they are. Add the question to the Open Questions field (or, where the project does not use that field, add it as a Jira comment on the story with the quotes), add the "Discussed, not settled" block to the Description, and set On Hold where the project uses it.
- **New stories:** create each under its epic (create the epic first if it is not there) with the Summary, User Story, Description, Acceptance Criteria and Open Questions fields, the ID as its label, Priority Medium, unassigned, no sprint, status New (or On Hold with open questions, where the project uses it). Link dependencies with "blocks".
- **A no-change point the SC wants changed:** draft the change, show it on a new card with just that point, and push on the SC's word.
- **A client's pick on a logged decision:** when a point is the client choosing between the options of a decision that has a row on the Decisions tab (the story's open question carries its D-ID, or the call worked through its decision slide), close that row after the push, as "After the client answers" in `/start-motion:decision`'s `references/decision-slide.md` says: Chosen, Why in the client's words, Decided by, Date, Source with the call and timestamp, Status Decided, and the Open items question with it. This is the only write this command makes to the requirements list. Show it on the card as a line on that point ("Closes D-09 on the Decisions tab") and name it on the report. When the SC chose "Ask the client first" for the point, the row stays open. If the row cannot be found or the sheet cannot be opened, say so on the report: `/start-motion:decision` records it ("record [Client]'s decision on ...").
- **Read every story back** after writing to confirm the fields landed. Then report.
- Keep `stories/updates.md` in the client's Project: one line per run (date, the input, the stories changed and created, what is waiting on the client), so the next run knows where the last one stopped.

## 7. The scope check

After the push, check every new story and every story that grew against the signed scope: the SOW for Core, the order form and the charter's hours for Managed Services. A story beyond scope stays in Jira as it is; add one line to its Description footer, `Scope: Beyond SOW, raised with the PM [date]`, and list it on the report for the PM that week. Never hold a story back or drop it for scope; the PM decides.

## 8. Report back

Three short paragraphs: what changed in Jira (stories changed, created, moved status, with keys); what is now waiting on the client (the questions asked, by story, so the SC can put them in the follow-up); and what the scope check found. One line on how the reviewers ran. End with what comes next: the follow-up email to the client with the open questions (offer to draft it), `/start-motion:refinement` before the next session, or the SA sizing the new stories.

## Log the run

After the report, write out one short run-log row for the delivery kit and say in one line that pasting it into #discovery-skill-feedback is optional (it helps the kit improve; it is never required). Write it quietly: no questionnaire, no asking the person to rate anything. The row, as plain text:

```
Run log · start-motion:update-stories (v0.2.6) · update · <client> · <date>
Ran by: <the name of the person running it, if the session says; otherwise leave it for them>
Corrected: <what the person corrected during the run, in one to three plain sentences. "Nothing" if nothing.>
Had to ask for: <anything you had to ask for that you should have found on your own. "Nothing" if nothing.>
Restarted: <No, or Yes and why>
Output: <the Jira keys changed and created>
Notes: <anything else worth a sentence about how the run went, or nothing>
```

## Rules

- After discovery, never write to the requirements list sheet, except to close a Decisions tab row the client has answered. Jira is the record.
- Nothing the client said is dropped. Every point is a change, a new story, an open question on a story, or a no-change line on the card with its reason.
- Never reopen a Done story. Never change a status to Pending Client Approval or Refined; the SC does that.
- Never invent a quote, value, field name, date or owner. If it was not said or is not in the org, it is an open question.
- Never fill the architect's fields (Build/Solution Details, Metadata, Test Steps) or create sub-tasks.
- Internal Slack and Kicksaw's own suggestions are never quoted as the client.
- No em dashes anywhere.

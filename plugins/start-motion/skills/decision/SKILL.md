---
name: decision
description: "Start Motion, any stage (/start-motion:decision). Builds a client decision slide for a Kicksaw project, any time a client has a choice to make: the options, what Kicksaw recommends, why, and the trade-offs. The SC explains the decision on a card, checks it on a review card and picks the slide layout; the slide is built on its own or added to a deck that already exists, and the decision is logged on the Decisions tab. After the client answers, records the pick. Use whenever someone says \"make a decision slide for [client]\", \"the client needs to decide between\", \"put the options in front of [client]\", \"options and a recommendation for [client]\", \"add a decision slide to this deck\" or \"record [client]'s decision on\"."
---

# Kicksaw client decisions

Two requests. "Build a decision slide for [Client]" before the client is asked: the SC explains the decision, and gets one slide that gives the client the options, what Kicksaw recommends, why, and the trade-offs. "Record [Client]'s decision on [the decision]" after they answer, when the answer did not come on a call another skill processes.

This is not a stage. A decision can come up at the readout, in design, in refinement, in testing or in a status report, and the slide is the same every time. `/start-motion:readout` and `/start-motion:refinement` add this slide to their own decks when a question needs it; this skill is for a decision that comes up between decks, or one being added to a deck that already exists.

The consultant can talk to the specifics and the technicalities in the room. The slide keeps the decision itself clear.

## Where the decision comes from

The consultant. They were in the room, they know what the client is choosing between and what Kicksaw would do. The project (the Decisions tab, the stories, the design, the calls, the org) is where you check what they said and find what they left out. Two steps for the SC, and they see which one they are on: Explain it, then Check and build. Keep it short for them: one box to explain, one card to check, then the slide. Ask only for what is missing.

The client is the Claude Project the SC is working in. Take the client's name from the Project (its name, its Discovery documents note, its folder). Never ask the SC which client it is when they are in a client's Project. Only when the session is in no client's Project and the request names none, ask in one line before anything else.

Read `references/method.md` and `references/decision-slide.md` in this skill's folder at the start of every run. The second is the standard: the four things every slide carries, the test for when a question gets a slide, the layouts and the rules.

## 1. Explain it: the SC tells you the decision

**When the request already explains the decision** (it names at least two options, or a recommendation, or points at where it was discussed), skip the card and go to step 2 with what you were given.

**Otherwise, in Claude chat or Cowork, when you can show an interactive visual,** show the opening card: `references/decision-start.html`. Write one line above it ("Tell me about the decision and I will turn it into the slide.") and change only the `CFG` line at the top of its script:

- `client`: the client's name, from the Project.

The card tells the SC what to cover (the decision, the options, what we recommend and why, the trade-offs, who decides and by when, and the level of effort if they have it) and gives them one box to explain it in their own words. That is all it asks. It sends back a message that starts "Decision for [Client] · /decision". Never add fields to it; the SC explains it the way they would to a colleague and you do the sorting. If they say where it was discussed, read it. If they say they are not sure of the options, suggest some.

**Where no visual can be shown,** ask in the chat, in this shape, and wait:

```
Tell me about the decision, the way you would explain it to a colleague. It helps to cover:
- the decision: what [Client] has to choose, and why it has come up now
- the options: each way we could do it
- what we recommend, and why
- the trade-offs: what each option costs them
- who decides, and by when
- the level of effort per option, if you have it (optional)
If it was discussed on a call, in Slack or on a story, tell me where and I will read it. If you are not sure of all the options, say so and I will suggest some.
```

## 2. Check and build: sort what they said, check it, show it back once

Sort what the SC said into the slide: the title, who decides and by when, the options, which one we recommend, Why and Trade-off for our pick, a Pro and a Con for each other option, the levels, and the picture each option will carry. Keep the SC's own words where they fit a line.

Then read, without asking, to check it and fill the gaps:

- wherever the SC said it was discussed (the call on tl;dv, the Slack thread, the story)
- the Decisions tab and the Open items tab of the client's requirements list: is this decision already a row
- the stories it touches in Jira, with their open questions and comments
- the solution design and the signed readout, where they cover it
- the org summary when there is one, or the org itself when the session can read it: what exists today that an option would change

Rules for this step:

- **Every line carries where it came from:** `you` (the SC said it), `project` (a source you can name), or `claude` (your own suggestion). Nothing you suggested is ever shown as the SC's.
- **A third real option.** If you see a way to do it that the SC did not give, and Kicksaw would build it, raise it. It goes on the card as a suggestion that is not on the slide until the SC adds it. If the SC said they are not sure of the options, suggest the options and leave the choice of recommendation to them. Never add an option only to make ours look better.
- **The recommendation is the SC's.** When they gave one, use it. When they did not, put the option you would lean to first with `recSrc:'claude'`, so the card marks the recommendation as your suggestion, and the SC keeps it or picks another. A slide never goes out without one.
- **Level of effort is optional.** When the SC gave it (hours or a size), turn it into Low, Medium or High and show it. When they did not, do not guess one: the card asks whether they want it on the slide, with "Leave it off" already picked. Hours never go on the slide.
- **Change for the team** is on every slide. Give your first read when the SC did not say, marked as yours.
- **Where the project disagrees with the SC,** say so in one line above the card ("The Decisions tab has this as D-09 with a lean to blocking; you said warn. I used yours."), and use what the SC said.
- **Apply the test** in `references/decision-slide.md`. When it fails (one sensible answer, or ours to decide), say so in one line and say what to do in its place: the one line to put to the client, or logging it as our call. Build the slide only if the SC says to build it anyway.

**In Claude chat or Cowork, when you can show an interactive visual,** show the review card: `references/decision-review.html`. Write one line above it saying what is missing or what you added ("Two options from you, and I see a third worth a look. Still needed: the trade-off on our pick."). Change only the `CFG` line at the top of its script:

- `client`, `title` (states the recommendation), `who`, `by` (`''` when not given)
- `recSrc`: `'you'` when the SC gave the recommendation, `'claude'` when it is your suggestion
- `layout`: your suggestion, `'cards'` (side by side) or `'first'` (recommendation first). It is already picked on the card; the SC changes it with one click or leaves it.
- `checked`: one short phrase naming what you checked it against ("Sprint 2 refinement (Nov 4), TS-27 and the duplicate rule in the org"); `''` when you could reach nothing.
- `options`: one per option, the recommendation first. Each has `name`, `src` (`'you'`, `'project'` or `'claude'`), `rec` (true on one), `desc` (one line on what it is), `lines` (for the recommendation `{k:'Why'}` and `{k:'Trade-off'}`, for the others `{k:'Pro'}` and `{k:'Con'}`, each with `t` the text and `src`; leave `t` empty when you have nothing the SC or a source supports, and the card shows a box for it), `effort` (`'Low'`, `'Medium'`, `'High'`, or `''` when the SC gave none) and `change` (always set, your first read when the SC did not say). An option with `src:'claude'` is shown as a suggestion with an "Add this option" button.

The card shows the decision the way the slide will read. Lines the SC gave are shown plain; anything else is marked "From the project" or "Suggested by Claude". It asks only for what is missing, and a missing line can be left for you to draft. The SC can move the recommendation, add your suggested option, set the levels, answer the level of effort question, **pick the slide layout**, and write any other change in one line. "Build the slide" sends back a message that starts "Decision for [Client] · /decision · build". Build from it straight away. Do not show a third card or ask again.

**Where no visual can be shown,** show the same thing in this shape, and wait:

```
Decision for [Client] · [who decides] · by [date]
[The decision, as the slide title will state it]

A · [name] (our recommendation) [from you]
  Why: [one sentence] [from you]
  Trade-off: [one line, or MISSING]
  Change for the team: [level]   Level of effort: [level, or "not given"]
  Picture: [the screen or diagram]

B · [name] [from you]
  Pro: [one line]   Con: [one line]
  Change for the team: [level]   Level of effort: [...]

Also worth a look (my suggestion, not on the slide unless you say so): [name], [one line].
Checked against: [D-09 · Sprint 2 refinement, Nov 4 · TS-27].
Still needed: [the trade-off on A · the date].
Do you want level of effort on the slide? You did not give one.
Which layout: side by side, or recommendation first?
```

When the build message ends with "Draft these and tell me what you wrote", draft those lines from the sources, build the slide, and list what you drafted in the reply so the SC can change it. Do not stop to ask first. Any Level of effort the SC asked for and nobody has set is your first read: say in the reply that the SA needs to confirm it before the slide is shown.

## 3. Build the slide

`references/decision-slide.md` has the three slides, what each holds, and how the stylesheet goes into a deck.

1. Build from the Slides artifact type, not a .pptx, unless a file format is named. For a deck of its own, create it, named "[Client] decision: [the decision in a few words], [date]", and apply the Kicksaw Slides design system the way the Slides type's instructions say, as `/start-motion:kickoff` does. For a deck that exists, read it first and follow "A Slides deck that already exists" in the reference.
2. Put `templates/decision/decision.css` in as the reference says.
3. Copy the slide file for the layout the SC picked (side by side is `decision-cards-2` or `decision-cards-3` by the number of options; recommendation first is `decision-first`) into the deck as `project/slides/<id>.html` with an id of its own. Keep its markup and classes; change only the words and the pictures.
4. Draw each option's picture as the reference says. For a Salesforce screen, use the client's labels and made-up records.
5. Write the speaker notes for this client: Option A and why first, then the others and what each costs, then the ask. Nothing internal.
6. Look at the built slide before you hand it over. Check that no card's text runs past its card, that the levels read on every option, and that the recommendation is first on the left. When a line does not fit, shorten the line; never shrink the type.

## 4. Log it and hand it over

- Write the decision to the Decisions tab as "The record" in the reference says: a new row when there is none, the same row brought up to date when there is. Add the Open items question if it has none. Put the D-ID on the open question of each story the decision holds up.
- Reply in a few lines: the link; the slide number when it went into a deck; what the SA still has to confirm; and how to present it in one sentence ("Start with A and why, then B, and ask Dana for her pick before you leave the slide").
- Then check the slide against the bar in `references/method.md` and say which lines, if any, are not met yet.

To change the slide afterwards, the SC asks in plain words ("make B the recommendation", "add a third row for timeline", "switch to decision-first"). A changed recommendation changes the order: the recommendation is always Option A, so the options are relettered on the slide and on the row.

## 5. Record the answer

When the answer came on a call another skill has processed (`/start-motion:discovery-call` during discovery, `/start-motion:update-stories` after it), that skill has already recorded it; check the row on the Decisions tab, and if it is closed there is nothing to do here. Otherwise, whenever the SC says "record [Client]'s decision on [the decision]", however the answer came:

- Ask for the client's words and where they came from (the email, the Slack thread, who said it and when) if the request does not carry them. Never record a pick on the SC's summary alone when the client's own words can be had.
- Follow "After the client answers" in the reference: close the row and the Open items question, update the stories the pick changes in Jira and show the SC each change before it is saved, and tell the PM when the pick changes scope or the timeline.
- Say in two lines what changed because of it.

## Log the run

After the handover, write out one short run-log row for the delivery kit and say in one line that pasting it into #discovery-skill-feedback is optional (it helps the kit improve; it is never required). Write it quietly: no questionnaire, no asking the person to rate anything. The row, as plain text:

```
Run log · start-motion:decision (v0.2.4) · decision · <client> · <date>
Ran by: <the name of the person running it, if the session says; otherwise leave it for them>
Corrected: <what the person corrected during the run, in one to three plain sentences: a line they rewrote, an option they added or dropped, a recommendation they changed. "Nothing" if nothing.>
Had to ask for: <anything you had to ask for that you should have found on your own. "Nothing" if nothing.>
Restarted: <No, or Yes and why>
Output: <the link to the slide or the deck it went into>
Notes: <anything else worth a sentence about how the run went, or nothing>
```

Nothing about the run depends on this; a run is never blocked by its log.

## Rules

- A decision slide never goes to a client without a recommendation, and never with an option Kicksaw would not build.
- The recommendation is always Option A, first on the left.
- Hours, cost and build details stay on the Decisions tab. They are never on the slide or in its notes.
- The decision comes from the SC. An option, a recommendation or a line the SC did not give is shown as your suggestion and goes on the slide only when they say so.
- Only what the SC or the sources say. Where a level, a cost or a quote is your own read, say so to the SC.
- Level of effort goes on the slide only when the SC wants it there. Ask when it was not given.
- The slide and the Decisions tab say the same thing. Change one, change the other in the same run.
- No em dashes in anything the client will read.

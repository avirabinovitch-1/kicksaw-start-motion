---
name: decision
description: Start Motion, any stage (/start-motion:decision). Builds a client decision slide for a Kicksaw project, any time a client has a choice to make. Works out the two to four real options from the calls, the stories, the design and the org, picks Kicksaw's recommendation, and shows the SC the options, the recommendation, why, and the trade-offs in the chat before building anything. Then builds the slide from the finished decision slides (the recommendation first on the left, a picture on every option, Level of effort and Change for the team as Low, Medium or High), on its own or added to a deck that already exists, and logs the decision on the Decisions tab. After the client answers, records the pick. Use whenever someone says "make a decision slide for [client]", "the client needs to decide between", "put the options in front of [client]", "options and a recommendation for [client]", "add a decision slide to this deck" or "record [client]'s decision on".
---

# Kicksaw client decisions

Two requests. "Build a decision slide for [Client]: [the decision]" before the client is asked: the SC gets one slide that gives the client the options, what Kicksaw recommends, why, and the trade-offs. "Record [Client]'s decision on [the decision]" after they answer, when the answer did not come on a call another skill processes.

This is not a stage. A decision can come up at the readout, in design, in refinement, in testing or in a status report, and the slide is the same every time. `/start-motion:readout` and `/start-motion:refinement` add this slide to their own decks when a question needs it; this skill is for a decision that comes up between decks, or one being added to a deck that already exists.

The consultant can talk to the specifics and the technicalities in the room. The slide keeps the decision itself clear.

## Start: what is being decided

Read `references/method.md` and `references/decision-slide.md` in this skill's folder at the start of every run. The second is the standard: the four things every slide carries, the test for when a question gets a slide, the layouts and the rules.

Look before you ask. The client's name and the decision come from the request. If the decision is missing, ask for it in one line ("What does [Client] need to decide?"); that is the one thing to ask before looking anywhere. Then read, without asking:

- the Decisions tab and the Open items tab of the client's requirements list: is this decision already a row, and what do its options and lean say
- the stories it touches in Jira, with their open questions and comments
- the solution design and the signed readout, where they cover it
- the session notes, and the tl;dv transcript for any call that discussed it. The client's own words on it go in your notes for the SC, cited with speaker, call and timestamp
- the org summary when there is one, or the org itself when the session can read it: what exists today that an option would change

Then apply the test in `references/decision-slide.md`. Say what you found in two or three lines before anything else. For example: "Tidewell: duplicate leads. Already D-09 on the Decisions tab, a client call, with two options and a lean to warning. Dana raised it on Sprint 2 refinement (Nov 4, 00:31:10). It passes the test: two real answers, hers to choose, and it changes TS-27."

If it fails the test, say so and say what to do in its place, then stop unless the SC says to build it anyway:

- one sensible answer: give the SC the one line to put to the client ("We propose X. Can you confirm?")
- the SC or SA can decide it: say whose call it is, and offer to log it on the Decisions tab

## 1. Work out the options and the recommendation

- **The options.** Two to four, each something Kicksaw would build. Take them from the Decisions row when it has them; check them against the org and the design, and add one only when a source supports it. When only one real option exists, it is not a decision slide.
- **The recommendation.** One option, with the reason in one sentence about the client's work. Take the lean from the Decisions row, the design or a decision already logged. Where the sources give no basis for a recommendation, do not invent one: tell the SC "No recommendation yet" with what it turns on, and ask the SC and SA for theirs. A slide never goes out without one.
- **The trade-offs.** For the recommendation, what it costs the client. For each other option, one Pro and one Con. Only what the sources support.
- **The levels.** Level of effort and Change for the team for every option, as `references/decision-slide.md` says. Mark each Level of effort as "SA set" or "my first read".
- **A third row,** only when this decision turns on it.
- **The picture** each option will carry: which screen, or which diagram.
- **Who decides and by when.** From the request, the Open items question or the Discovery documents note. Ask the SC for whichever is missing, in the same message as the options.

Every fact comes from somewhere the SC could check. Never write an option, a cost or a quote you cannot point to.

## 2. Show the SC before building

In the chat, in this shape, and wait for the SC:

```
Decision for [Client] · [who decides] · by [date]
[The decision, as the slide title will state it]

A · [name] (our recommendation)
  Why: [one sentence]
  Trade-off: [one line]
  Level of effort: [Low/Medium/High] ([SA set / my first read])   Change for the team: [level]
  Picture: [the screen or diagram]

B · [name]
  Pro: [one line]   Con: [one line]
  Level of effort: [level]   Change for the team: [level]
  Picture: [...]

Layout: [decision-cards-2 / decision-cards-3 / decision-first], because [one clause].
Where it goes: [a deck of its own / after slide n of <deck>].
From: [D-09 · Sprint 2 refinement, Nov 4 · TS-27].
Still needed: [the SA to confirm Level of effort on B · the date].
```

One line under it: "Say build, or tell me what to change." The SC can change the recommendation, drop or add an option, change a level or pick the other layout. If the SC says "just build it", build on your best reading and list what you assumed.

## 3. Build the slide

`references/decision-slide.md` has the three slides, what each holds, and how the stylesheet goes into a deck.

1. Build from the Slides artifact type, not a .pptx, unless a file format is named. For a deck of its own, create it, named "[Client] decision: [the decision in a few words], [date]", and apply the Kicksaw Slides design system the way the Slides type's instructions say, as `/start-motion:kickoff` does. For a deck that exists, read it first and follow "A Slides deck that already exists" in the reference.
2. Put `templates/decision/decision.css` in as the reference says.
3. Copy the slide file for the layout into the deck as `project/slides/<id>.html` with an id of its own. Keep its markup and classes; change only the words and the pictures.
4. Draw each option's picture as the reference says. For a Salesforce screen, use the client's labels and made-up records.
5. Write the speaker notes for this client: Option A and why first, then the others and what each costs, then the ask. Nothing internal.
6. Look at the built slide before you hand it over. Check that no card's text runs past its card, that the two levels read on every option, and that the recommendation is first on the left. When a line does not fit, shorten the line; never shrink the type.

## 4. Log it and hand it over

- Write the decision to the Decisions tab as "The record" in the reference says: a new row when there is none, the same row brought up to date when there is. Add the Open items question if it has none. Put the D-ID on the open question of each story the decision holds up.
- Reply in a few lines: the link; the slide number when it went into a deck; what the SA still has to confirm; and how to present it in one sentence ("Start with A and why, then B, and ask Dana for her pick before you leave the slide").
- Then check the slide against the bar in `references/method.md` and say which lines, if any, are not met yet.

To change the slide afterwards, the SC asks in plain words ("make B the recommendation", "add a third row for timeline", "switch to decision-first"). A changed recommendation changes the order: the recommendation is always Option A, so the options are relettered on the slide and on the row.

## 5. Record the answer

When the answer came on a call, the skill that processes the call records it (`/start-motion:discovery-call`, or `/start-motion:refinement` folding in a session), and there is nothing to do here. When it came another way, and the SC says "record [Client]'s decision on [the decision]":

- Ask for the client's words and where they came from (the email, the Slack thread, who said it and when) if the request does not carry them. Never record a pick on the SC's summary alone when the client's own words can be had.
- Follow "After the client answers" in the reference: close the row and the Open items question, update the stories the pick changes in Jira and show the SC each change before it is saved, and tell the PM when the pick changes scope or the timeline.
- Say in two lines what changed because of it.

## Rules

- A decision slide never goes to a client without a recommendation, and never with an option Kicksaw would not build.
- The recommendation is always Option A, first on the left.
- Hours, cost and build details stay on the Decisions tab. They are never on the slide or in its notes.
- Only what the sources say. Where a level, a cost or a quote is your own read, say so to the SC.
- The slide and the Decisions tab say the same thing. Change one, change the other in the same run.
- No em dashes in anything the client will read.

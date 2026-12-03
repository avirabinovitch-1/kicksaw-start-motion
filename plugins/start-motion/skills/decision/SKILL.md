---
name: decision
description: Start Motion, any stage (/start-motion:decision). Builds a client decision slide for a Kicksaw project, any time a client has a choice to make. Opens with a card that tells the SC what to explain (the decision, the options, what we recommend and why, the trade-offs, who decides), sorts what they say into the slide, checks it against the calls, the stories, the design and the org, raises another real option when it sees one, and shows it back on a review card where the SC fixes anything, chooses whether level of effort is shown and picks the slide layout. Then builds the slide from the finished decision slides (the recommendation first on the left, a picture on every option, levels as Low, Medium or High), on its own or added to a deck that already exists, and logs the decision on the Decisions tab. After the client answers, records the pick. Use whenever someone says "make a decision slide for [client]", "the client needs to decide between", "put the options in front of [client]", "options and a recommendation for [client]", "add a decision slide to this deck" or "record [client]'s decision on".
---

# Kicksaw client decisions

Two requests. "Build a decision slide for [Client]" before the client is asked: the SC explains the decision, and gets one slide that gives the client the options, what Kicksaw recommends, why, and the trade-offs. "Record [Client]'s decision on [the decision]" after they answer, when the answer did not come on a call another skill processes.

This is not a stage. A decision can come up at the readout, in design, in refinement, in testing or in a status report, and the slide is the same every time. `/start-motion:readout` and `/start-motion:refinement` add this slide to their own decks when a question needs it; this skill is for a decision that comes up between decks, or one being added to a deck that already exists.

The consultant can talk to the specifics and the technicalities in the room. The slide keeps the decision itself clear.

## Where the decision comes from

The consultant. They were in the room, they know what the client is choosing between and what Kicksaw would do. The project (the Decisions tab, the stories, the design, the calls, the org) is where you check what they said and find what they left out. Three steps, and the SC sees which one they are on: Explain it, Check it, Build it.

Read `references/method.md` and `references/decision-slide.md` in this skill's folder at the start of every run. The second is the standard: the four things every slide carries, the test for when a question gets a slide, the layouts and the rules.

## 1. Explain it: the SC tells you the decision

**When the request already explains the decision** (it names at least two options, or a recommendation, or points at where it was discussed), skip the card and go to step 2 with what you were given.

**Otherwise, in Claude chat or Cowork, when you can show an interactive visual,** show the opening card: `references/decision-start.html`. Write one line above it ("Tell me about the decision and I will turn it into the slide.") and change only the `CFG` line at the top of its script:

- `client`: the client's name when the request or the Project gives it; `''` when it does not, and the card asks for it.

The card tells the SC what to cover (the decision, the options, what we recommend and why, the trade-offs, who decides and by when, and the level of effort if they have it), gives them one box to explain it in their own words, and sends it back as a message that starts "Decision for [Client] · /decision". Never turn the box into a form with a field per item; the SC explains it the way they would to a colleague and you do the sorting.

**Where no visual can be shown,** ask in the chat, in this shape, and wait:

```
Tell me about the decision, the way you would explain it to a colleague. It helps to cover:
- the decision: what [Client] has to choose, and why it has come up now
- the options: each way we could do it
- what we recommend, and why
- the trade-offs: what each option costs them
- who decides, and by when
- the level of effort per option, if you have it (optional)
If it was discussed on a call, in Slack or on a story, tell me where and I will read it.
```

## 2. Check it: sort what they said, check it, show it back

Sort what the SC said into the slide: the title, who decides and by when, the options, which one we recommend, Why and Trade-off for our pick, a Pro and a Con for each other option, the two levels, and the picture each option will carry. Keep the SC's own words where they fit a line.

Then read, without asking, to check it and fill the gaps:

- wherever the SC said it was discussed (the call on tl;dv, the Slack thread, the story)
- the Decisions tab and the Open items tab of the client's requirements list: is this decision already a row
- the stories it touches in Jira, with their open questions and comments
- the solution design and the signed readout, where they cover it
- the org summary when there is one, or the org itself when the session can read it: what exists today that an option would change

Rules for this step:

- **Every line carries where it came from:** `you` (the SC said it), `project` (a source you can name), or `claude` (your own suggestion). Nothing you suggested is ever shown as the SC's.
- **A third real option.** If you see a way to do it that the SC did not give, and Kicksaw would build it, raise it. It goes on the card as a suggestion that is not on the slide until the SC adds it. If the SC ticked "Suggest some for me to react to", suggest the options and leave the choice of recommendation to them. Never add an option only to make ours look better.
- **The recommendation is the SC's.** When they gave one, use it. When they did not, say what you would lean to and why as a suggestion, and the SC picks. A slide never goes out without one.
- **Level of effort is optional.** When the SC gave it (hours or a size), turn it into Low, Medium or High and show it. When they did not, do not guess one: ask on the card whether they want it on the slide. Hours never go on the slide.
- **Change for the team** is on every slide. Give your first read when the SC did not say, marked as yours.
- **Where the project disagrees with the SC,** say so in one line above the card ("The Decisions tab has this as D-09 with a lean to blocking; you said warn. I used yours."), and use what the SC said.
- **Apply the test** in `references/decision-slide.md`. When it fails (one sensible answer, or ours to decide), say so in one line and say what to do in its place: the one line to put to the client, or logging it as our call. Build the slide only if the SC says to build it anyway.

**In Claude chat or Cowork, when you can show an interactive visual,** show the review card: `references/decision-review.html`. Write one or two lines above it saying what you checked and what is missing ("Sorted. Two options from you, and I see a third worth a look. Still needed: the trade-off on our pick and a date."). Change only the `CFG` line at the top of its script:

- `client`, `title` (states the recommendation), `who`, `by` (`''` when not given)
- `layout`: your suggestion, `'cards'` (side by side) or `'first'` (recommendation first)
- `options`: one per option, the recommendation first. Each has `name`, `src` (`'you'`, `'project'` or `'claude'`), `rec` (true on one), `desc` (one line on what it is), `lines` (for the recommendation `{k:'Why'}` and `{k:'Trade-off'}`, for the others `{k:'Pro'}` and `{k:'Con'}`, each with `t` the text and `src`; leave `t` empty when you have nothing a source supports, and the card marks it Missing), `effort` and `change` (`'Low'`, `'Medium'`, `'High'` or `''`), and `pic` (the screen or diagram you will draw). An option with `src:'claude'` is shown as a suggestion with an "Add this option" button.
- `found`: up to four short lines on what you found in the project, each one something the SC could open. A client quote is cited with speaker, call and time.

On the card the SC edits any line, sets who decides and the date, moves the recommendation, adds or leaves out your suggested option, sets the levels, ticks whether level of effort is on the slide, and **picks the slide layout** (side by side, or recommendation first; four options only fit recommendation first). "Build the slide" sends back a message that starts "Decision for [Client] · /decision · build" with everything as they left it.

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
Found in the project: [D-09 · Sprint 2 refinement, Nov 4 · TS-27].
Still needed: [the trade-off on A · the date].
Do you want level of effort on the slide? You did not give one.
Which layout: side by side, or recommendation first?
```

When the build message comes back with "Still missing, draft these and show me", draft those lines from the sources, show them in the chat with where each came from, and build once the SC says yes. Any Level of effort the SC asked for and nobody has set goes to the SA: build the slide with your first read and tell the SC the SA needs to confirm it before the slide is shown.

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

When the answer came on a call, the skill that processes the call records it (`/start-motion:discovery-call`, or `/start-motion:refinement` folding in a session), and there is nothing to do here. When it came another way, and the SC says "record [Client]'s decision on [the decision]":

- Ask for the client's words and where they came from (the email, the Slack thread, who said it and when) if the request does not carry them. Never record a pick on the SC's summary alone when the client's own words can be had.
- Follow "After the client answers" in the reference: close the row and the Open items question, update the stories the pick changes in Jira and show the SC each change before it is saved, and tell the PM when the pick changes scope or the timeline.
- Say in two lines what changed because of it.

## Rules

- A decision slide never goes to a client without a recommendation, and never with an option Kicksaw would not build.
- The recommendation is always Option A, first on the left.
- Hours, cost and build details stay on the Decisions tab. They are never on the slide or in its notes.
- The decision comes from the SC. An option, a recommendation or a line the SC did not give is shown as your suggestion and goes on the slide only when they say so.
- Only what the SC or the sources say. Where a level, a cost or a quote is your own read, say so to the SC.
- Level of effort goes on the slide only when the SC wants it there. Ask when it was not given.
- The slide and the Decisions tab say the same thing. Change one, change the other in the same run.
- No em dashes in anything the client will read.

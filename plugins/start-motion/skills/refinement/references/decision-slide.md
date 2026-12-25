<!-- Copy of plugins/start-motion/shared/decision-slide.md, written by scripts/sync-agents.py. Do not edit here. -->

# Client decision slides

How the kit puts a decision in front of a client. Used by `/start-motion:decision`, and by `/start-motion:readout` and `/start-motion:refinement` when a deck they build carries a decision. The home of this text is `plugins/start-motion/shared/decision-slide.md`; the copies in each skill's `references/` are written by `scripts/sync-agents.py`.

The standard, in Avi's words (Dec 2, 2026): you should be able to talk to the specifics and the technicalities, but at the end of the day the client gets four things. Here are the options. Here is what we recommend. Here is why we recommend it. Here are your trade-offs.

## Where the decision comes from

The consultant explains the decision in their own words: what the client has to choose, the options, what we recommend and why, the trade-offs, who decides. `/start-motion:decision` opens with a card that says what to cover, then shows it back on a review card with where each line came from (the consultant, the project, or Claude's suggestion). The project is where what they said gets checked. An option or a recommendation the consultant did not give is a suggestion until they add it. The consultant picks the slide layout on the review card.

## The four things on every slide

- **The options.** Two to four real ways to do it, side by side. Every option is something Kicksaw would build; never add one only to make ours look better. Each has a picture: a Salesforce screen when there is one, a diagram when there is not. An option goes without a picture only when there is truly nothing to draw.
- **What we recommend.** One option. It is always Option A, first on the left, in navy, with the "Kicksaw recommends" badge. The slide title states it ("Duplicate leads: warn reps, don't block them").
- **Why we recommend it.** One plain sentence on that option, in terms of the client's own work, not the technology.
- **The trade-offs.** The recommended option carries its own Trade-off line: what our pick costs the client. Every other option carries one Pro and one Con. Every option carries Change for the team, and Level of effort when the consultant wants it on the slide.

The line above the title reads "DECISION NEEDED · [who decides] · BY [date]". Who decides is a role or a name the client would recognize. The date is the day the answer is needed to keep the work moving; if nobody has set one, ask the SC, and leave "BY [date]" off when there is none.

## The levels

Each is shown as Low, Medium or High, as a three-step meter with the word beside it. Never a color alone.

- **Level of effort.** Optional. How much work the option is for Kicksaw to build. The consultant says whether it goes on the slide; when they did not give one at the start, ask, and never guess one onto the slide. It is sized in hours, and the hours never go on the slide or in its notes. Take it from what the consultant said or from the option's line on the Decisions tab when the SA has set it. When it is wanted and nobody has set it, give your own first read from the design and the org, and tell the SC in the chat that the SA needs to confirm it before the slide is shown. When it is left off, remove the Level of effort row from every option on the slide; if one option has it, every option has it.
- **Change for the team.** On every slide. How much the client's people have to do differently: new steps, new habits, training.
- **A third row,** only when it helps this decision: how fast something happens, what it means for sales, a risk to data. If one option has it, every option has it. Its value can be a level or a short word ("Minutes", "Hours").

## When a question gets the slide

A question goes to the client as a decision slide only when all three are true:

- There is more than one real answer.
- Only the client can choose. If the SC or SA can make a sensible call, they make it, and it is logged on the Decisions tab.
- The choice changes what gets built, or how the client's team works.

A question with one sensible answer stays a line: what we propose, and a yes from the client. A deck full of decision slides makes each one harder to answer. If more than three questions in one deck pass the test, show the SC the list and ask which ones need the slide on this call.

## The slides

Three finished slide files in the Slides format, in `templates/decision/`, shown with Tidewell Solar, a fictional client. Copy the slide and change the words. Never redraw a layout.

| Slide file | What it is | Use it when | Holds |
|---|---|---|---|
| `decision-cards-2` | Two options in equal cards | Two options. The default | A Salesforce screen or a diagram on each, a two-line description, Why and Trade-off or Pro and Con, two or three level rows |
| `decision-cards-3` | Three options in equal cards | Three options | A diagram on each (screens get too small), a two-line description of up to about 70 characters, one-line Why, Trade-off, Pro and Con of up to about 38 characters, two or three level rows |
| `decision-first` | Our recommendation takes the left half; the others are listed on the right | Three or four options, or the client mostly needs to confirm our pick | Left: the recommendation with a large picture, Why, Trade-off and both levels. Right: up to three other options, each with a name, one line, a small picture, one Con and both levels |

Four options always use `decision-first`. There is no layout for five: two of them are the same option, or one is not real.

The slides share one stylesheet, `templates/decision/decision.css`. Every class in it starts with `dc-`, so it can sit in the same deck as another skill's styles.

- **A deck of its own:** `decision.css` goes in as `project/deck.css`, unchanged.
- **A deck another skill is building** (readout, refinement): add the contents of `decision.css` to the end of that deck's `project/deck.css`, once, and leave the rest of the file as it is.
- **A Slides deck that already exists:** read its `project/deck.json`. When it has a `format` key, add the stylesheet to its `project/deck.css` the same way and add the slide after the slide the SC names. When it has no `format` key, or it is a Google Slides or PowerPoint deck, build the decision slide as a one-slide deck of its own and tell the SC it sits beside their deck.

Each slide file is one `<section class="dc">`. Give it an id of its own (`decision-d07`), keep its markup and classes, and change only the words and the pictures. An option card is added by copying an existing one or removed whole, within what the layout holds. Never shrink text and never change sizes, colors or spacing.

The pictures on the slide come from the Kicksaw Slides design system installed in the deck: `project/ds/kicksaw-slides/brand/logo-full-color.svg` and the faint pattern `project/ds/kicksaw-slides/brand/topo-navy.png`. When the pattern file cannot be put in the deck, remove the `dc-topo` line; the slide is complete without it. The same files are in this skill's `brand/` folder.

## The pictures inside the options

- **A Salesforce screen** is drawn as a small inline SVG that looks like stock Salesforce: standard components, standard objects, the client's own labels. Show only the part of the screen that differs between the options (the error, the banner, the field). Records on it are made up, never another client's.
- **A diagram** is a small inline SVG in the design system's colors: navy and blue lines, a pale blue box for where the record starts, grey boxes for where it ends up. Two to six boxes. The same diagram style on every option of one slide, so the difference between them is what stands out.
- Text inside a picture is never under 24px at slide size.

## Rules the slides already follow

- The slide background is always light. The recommended option is the navy card; the others are grey. Never a navy slide.
- Kicksaw Brand Playbook colors only. Orange is the title rule and nothing else.
- Titles are Inter Bold with the orange rule; everything else is Source Sans 3. Nothing under 24px.
- The footer carries the deck's own footer text and slide number.
- Nothing internal is on the slide or in its notes: hours, cost, margin, build details.
- Speaker notes say how to present it: Option A and why first, then the others and what each costs, then ask for the pick. Remove the template's "Layout:" guidance and keep one last line naming the layout.
- No em dashes. Curly quotes and apostrophes.

## The record: the Decisions tab

The slide and the Decisions tab of the client's requirements list always say the same thing. The kit's standard for that tab is `decisions.md` (in `/start-motion:design` and `/start-motion:decision`, at `references/decisions.md`); this is how a client decision uses it.

- Before the slide is built, the decision has a row: Kind "Client call", Status Proposed, the question in Decision, and an Open items question with its number in Source.
- **Options and trade-offs** holds one line per option, in the order they appear on the slide, recommendation first: "A · Warn and allow the save: reps keep moving on the call; duplicates stay until the weekly merge. Effort Low (4 to 6 hrs). Change Low." The hours live here and only here.
- **Recommended** holds the pick and the Why sentence from the slide.
- When the slide's options or recommendation change, change the row in the same run.
- When no Decisions tab can be reached, say so, build the slide, and give the SC the row to paste.

## After the client answers

The pick is recorded the same day, by whichever skill processes the call (`/start-motion:discovery-call` during discovery; `/start-motion:update-stories` once the stories are in Jira, for a refinement call and any later call, email or Slack message), or by `/start-motion:decision` at any time ("record [Client]'s decision on [the decision]"). Either one works, and they record the same thing:

- The row on the Decisions tab: Chosen, Why in the client's words, Decided by the client's speaker, Date, Source with the call and timestamp (or the email or thread), Status Decided. The Open items question closes with it.
- The stories the pick changes are updated in Jira, as a refinement answer is: a dated block in the Description with the client's quote and what it changed.
- A decision the client did not make gets an owner and a date, in Open items.
- A pick that goes against our recommendation is recorded the same way, with no comment. If it changes scope or the timeline, tell the PM that day.

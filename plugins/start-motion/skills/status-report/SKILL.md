---
name: status-report
description: Start Motion managed services, 02 Deliver & Optimize (/start-motion:status-report). Builds a Kicksaw managed services client's weekly status report. Opens with a card to pick the service line and the dates (the past week by default). Gathers hours from TaskRay time, the month's allotment, the week's work from the client's Jira board or Notion, risks, next week's sessions and open items from the last report, and shows it on a review card where the consultant fixes anything. Then publishes the client's report page; its Make the PDF button saves the PDF to the client's Drive folder and downloads a copy. Use whenever someone says "status report for [client]", "weekly status", "this week's report" or "build the status report" on a managed services client.
---

# Kicksaw managed services weekly status report

One request ("this week's status report") gets the report built, checked and saved: the consultant picks the dates, checks the report on one card, changes anything on the published page, and presses Make the PDF on the page, which saves the PDF to the client's Drive folder and downloads a copy. Anything the command could not find is asked for in one box per section, never guessed.

Read `references/method.md` and `references/ms-ai-drafts.md` in this skill's folder at the start of every run. The second says where every Salesforce fact lives and the rule that the report is a draft until a named person checks it.

## 1. Start: pick the dates

The client is the Claude Project. Never ask which client when the session is in one. Read the track line and the TaskRay project link from the Project instructions.

Before reading any work, settle the dates the report covers.

**In Claude chat or Cowork, when you can show an interactive visual,** show `references/status-start.html` with no text above it. Change only the `CFG` line: `client`, `today` (the consultant's date) and `lines`, left as it is in the file. `lines` lists the service lines; only Managed services has a status report template today, so it is the one selected and the others show as Coming soon and cannot be picked. When another service line gets its own template, set its `ready` to true here and add that template's build. The card also defaults to the past week (the 7 days ending today) and offers this week so far, last week (Monday to Sunday), the past two weeks, or any other dates.

"Continue" sends back a message that starts "Status report for [Client] · /status-report · dates" with `service_line`, `from` and `to`. Build with the template for that service line (only `managed-services` today). Go straight on to gather for those dates. Do not show the start card again. If the request already names dates ("status report for Dec 1 to Dec 5"), skip the card and use them.

**Where no visual can be shown,** ask in one line: "Report on [date] to [today] (the past week), or other dates?" and wait.

The report's "Week of" is the `from` date and its "as of" date is the `to` date.

## 2. Gather

Read only, everything. Follow `references/ms-ai-drafts.md` for the Salesforce fields.

- **Hours used:** the sum of TaskRay time on the project from the 1st of the month of the `to` date up to the `to` date. Hours are always shown for the month so far, whatever the dates picked. Leave out nothing: the report shows all hours used. The entries' notes help you write the work items; they never go on the report as they are.
- **Allotment:** this month's `Monthly_Resource_Allocation__c` rows for the project. When there are none, the charter's monthly hours (the client's charter page, or its PDF in Drive), then the order form. Say which on the card. When none of them says, leave it blank: the card asks.
- **Term:** month of the term and term length from the charter or the order form's dates.
- **Work from Jira**, when the board can be opened. The project key is in the Jira link (see `references/ms-ai-drafts.md`):
  - Completed: issues moved to a done status between `from` and `to`
  - In progress: issues in an in-progress status
  - Upcoming: the next issues in rank order in the backlog or the next sprint, with their due date
  - Risks and issues: issues that are flagged, blocked, or have "blocked" in their status
  - Actions and decisions: issues waiting on the client (a "Waiting on client" or similar status, or assigned to a client person)
- **Work from Notion**, when the project uses Notion: the same, from the linked page or database.
- **No board, or one you cannot open:** leave those lists empty and add them to `ask`. Do not build the lists from TaskRay notes on your own; the consultant types the items in the card's box. You may suggest items from the notes of TaskRay entries between `from` and `to` in the line above the card.
- **Next week's sessions:** client meetings in the consultant's calendar for the 7 days after `to` (names, times, attendees from the client's domain). When the calendar is not connected, add `sess` to `ask`.
- **Carried forward:** open risks and open actions from the last report, with "Carried from last week" as their source. Closed ones drop off.
- **Escalation and decisions:** never filled by you. You may suggest an escalation (a high risk open two weeks, hours over allotment) as a suggestion on the card.

### Writing the items

- Every item is in the client's words: what it does for them, not how we built it. "New cases now land with the regional team", not "Updated the case assignment flow".
- The ticket key goes in its own column.
- **Internal items stay off:** internal meetings, sandbox refreshes, our own tooling, time logged against setup tasks, anything about cost or margin. List what you left off in `off` so the consultant can see it.
- Each item carries `src`: where it came from ("Jira, Done Dec 9", "Carried from last week", "Calendar").

### Suggestions, never on the report on their own

- **Overage:** when hours used run ahead of the month (more than 10% over expected), suggest an hours note with the hours over at this pace by month end, worked out from the month so far. When over the allotment, say overage hours need written approval.
- **Escalation:** a high risk open two weeks or more, or a client action past due.
Put each in `sug`. They reach the report only if the consultant ticks them.

## 3. The review card

**In Claude chat or Cowork, when you can show an interactive visual,** show `references/status-review.html`. One line above it saying what needs the consultant ("I could not open the Jira board, so the work sections are boxes for you. Hours are running ahead."). Change only the `CFG` line:

- `client`, `checked` (one short phrase naming what you read)
- `values`: the builder's fields (`ms-builders/status/core.js`, `META`) and its six lists (`done`, `prog`, `risks`, `acts`, `next`, `sess`), each row with the builder's columns and a `src`
- `src`: `{allot: 'TaskRay allocation' | 'Charter' | 'Order form' | '', used: 'TaskRay time, as of <date>'}`
- `ask`: the list ids you could not fill
- `off`: what you left off as internal, a few words each
- `sug`: the suggestions above

"Build this week's report" sends back a message that starts "Status report for [Client] · /status-report · build", with the values, what the consultant typed in each box, and the suggestions they ticked. Build from it straight away. Turn what they typed into rows in the client's words, in the right list. Do not show the card again.

**Where no visual can be shown,** show the same in the chat: the hours headline, each section with its items and sources, a line for each section you could not fill asking for it, the suggestions marked as suggestions, and wait.

## 4. Build the page

Work in the session's working folder.

1. Write `prefill.json` in the builder's shape: `{"values": {...}, "sources": {...}, "pdf": {...}}`, with the six lists inside `values`. Drop the `src` keys from the rows. `pdf` is where the page's Make the PDF button saves the file: `{"folderId": <the Drive folder's id>, "folderName": <its name>}`, the "Status reports" folder inside the client folder when there is one, otherwise the client folder (the same folder as step 5). Leave `pdf` out only when you could not find the client's Drive folder; the button then downloads the PDF and says it was not saved to Drive.
2. Build the page: `python3 ms-builders/scripts/build-page.py status prefill.json "<Client> Weekly Status Report.html"`.
3. Publish it. The first week is a new artifact titled "[Client] Weekly Status Report". Every week after is a new version of the same page, labelled "Week of [the from date]", so the page always shows the latest week and its history keeps the rest. **Publishing the same week again** (a correction asked for in the chat): read the page's saved edits first (`drafts/<the from date as yyyy-mm-dd>`, as in step 5), start `prefill.json` from those values and change only what was asked. A list is replaced whole, so carry over every row the consultant edited. When the saved document has no `base` (a page made before 0.2.4), also write the new values to its `values`, or the older edits will still show. Then ask them to reload the page if they have it open.
4. Declare the page's capabilities on every publish, first week or a new week: `{"downloads": true, "db": {"rules": [{"path": "", "read": "admin", "write": "admin"}]}, "mcp": {"servers": [{"server": "Google Drive", "tools": ["create_file"]}]}}`. `db` saves the consultant's edits on the page itself, readable and changeable only by the page's owner and its editors, so the PDF can be made from them, and records each PDF the button makes. `mcp` lets the page's Make the PDF button save the PDF to the Drive folder with the consultant's own Google Drive connector; the first time, claude.ai asks them to allow it. `downloads` lets the button download a copy.
5. Stop and hand over, in two or three lines: the page is ready to look over and change. Every field and row on the left updates the report on the right; edits save to the page as they are made. When it reads right, they press Make the PDF on the page: it warns about anything still blank, saves the PDF to the client's Drive folder (named in words), downloads a copy and shows a link to it. The first time, claude.ai asks them to allow the page to use Google Drive. They can also tell you here ("make the PDF") and you make it from the page as they left it. Do not make the PDF before one of those.

## 5. Make the PDF

The page's Make the PDF button is the main way, and needs nothing from you. When the consultant comes back to the chat after using it, read the page's db document `pdfs/<the from date as yyyy-mm-dd>`: its `files` list each PDF the button made, with its name, Drive link and time, or `"drive": "not saved"` when Drive could not be reached. Report from it (step 6). If it was not saved to Drive, offer to make it here.

When the consultant asks you instead ("make the PDF", "it's ready", "done"):

1. Read the page's saved edits with the Artifact tool's db read: the document `drafts/<the from date as yyyy-mm-dd>` on the report's artifact. Its `values` are the report as the consultant left it. `base` in the same document holds what the page was filled with when those edits were made: where `prefill.json` now has a different value from `base`, that value was corrected in the chat since, so use the one in `prefill.json`. If nothing is saved for this week, nobody changed the page: use `prefill.json`.
2. Say in one line what changed on the page since the card ("Changed on the page: allotment, two items in Upcoming work"), or "No changes on the page". If any field is still blank, or a check on the page still flags something, list them in one line and ask whether to make the PDF with those as highlighted gaps or fill them on the page first. Wait for the answer; "make it anyway" goes ahead.
3. Write the values to `final.json` (`{"values": {...}}`) and render the PDF: `node ms-builders/scripts/build-pdf.js status final.json "<Client> Weekly Status Report <from date as yyyy-mm-dd>.pdf"`. Install `pdf-lib` and `@pdf-lib/fontkit` with `npm install --no-save` first if they are missing.
4. Save the PDF to the client's Drive folder with the Google Drive connector, in a "Status reports" folder inside it when there is one, otherwise the client folder. One file per week; never replace an earlier week. If they ask for the PDF again after more changes, save it as a new file with the time in its name.
5. Put the same PDF in the chat as a file the consultant can open and download (the session's send-file tool).

If node cannot run, say so in one line and point the consultant to the page's Make the PDF button, which saves to Drive itself. Everything else still runs.

## 6. Report back

A few lines:

- The hours headline in one sentence ("31.5 of 60 hours used, running ahead: about 8 over by month end at this pace")
- The page, the Drive PDF, and the PDF itself in the chat when you made it here
- What is blank on the report
- Suggested escalations and overage notes the consultant did not tick, so they can decide
- Who checked it: "Checked by [name] on [date]"
- Send the PDF to the client on the day the charter names (the status report day)

## Log the run

After the report, write one run-log row and say in one line that pasting it into the managed services methodology channel is optional.

```
Run log · start-motion:status-report (v0.2.4) · 02 Deliver & Optimize · <client> · <from> to <to>
Ran by: <name if the session says; otherwise leave it for them>
Checked by: <the person who pressed Build this week's report>
Sources reached: <TaskRay time, allocation or charter, Jira or Notion, calendar, the last report>
Had to ask for: <the sections that were boxes>
Corrected: <what the consultant changed on the card and on the page, one to three sentences, or "Nothing">
Output: <the page link and the Drive PDF link>
```

## Rules

- No em dashes in anything the client reads.
- Hours come from TaskRay time. Never estimate hours used.
- Never guess a work item, a risk or a session. Ask in the section's box.
- No red, yellow or green ratings for the client. The pace label is the builder's own.
- Internal items stay off the report.
- Never write to Kicksaw's Salesforce org, the client's Jira board or Notion.

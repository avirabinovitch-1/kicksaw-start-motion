---
name: charter
description: Start Motion managed services, 01 Onboard and Align (/start-motion:charter). Builds or updates a Kicksaw managed services service charter for a client from the executed SOW or order form, the PSA, the handoff or knowledge-transfer doc and the proposal. Reads the sources, shows every charter field on a review card in the chat with where it came from, blanks, conflicts and the builder's checks, then publishes the client's charter page from James Forde's charter builder for the consultant to change anything. The page's Make the PDF button saves the PDF to the client's Drive folder and downloads a copy; asked in the chat, the command makes the same PDF from the page and puts it in the chat too. Use whenever someone says "build the charter for [client]", "service charter", "update the charter", "new charter version" or "charter for [client]" on a managed services client.
---

# Kicksaw managed services charter

One request ("build the charter") gets a filled, checked charter: the consultant checks every value on one card, changes anything on the published page, and presses Make the PDF on the page, which saves the PDF to the client's Drive folder and downloads a copy. Updating a charter is the same command; it publishes the next version.

Read `references/method.md` and `references/ms-ai-drafts.md` in this skill's folder at the start of every run. The second says where the client, the track and each Salesforce fact come from, and the rule that a charter is a draft until a named person has checked it.

## 1. Start: what already exists

The client is the Claude Project the consultant is working in, as for every Start Motion command. Never ask which client when the session is in a client's Project. Read the Project instructions for the track line and the TaskRay project link.

If the track line says Core Delivery, say in one line that the charter is a managed services document and ask whether to go on. If there is no track line, work the track out as `references/ms-ai-drafts.md` says.

Look before you ask, then report in a few lines:

1. **The TaskRay project** in Kicksaw's Salesforce (read only): its name, owner, start and end dates, the account's Drive folder, the Jira or Notion link.
2. **The client's Drive folder and everything in it**, every subfolder. Find the documents by what they are, not by folder name: the executed SOW or order form, the executed PSA or MSA, the handoff or knowledge-transfer doc, the proposal, any rate card. An executed document is the countersigned one (signatures, or "Executed" or "Signed" in the name). Note drafts and redlines and do not use them.
3. **An existing charter.** A page named "[Client] Service Charter" among the person's artifacts, and any "Service Charter" PDF in the Drive folder. Its version number.
4. **The consultant's own calendar and recent calls** for the kickoff date and who was there, only if the connectors are there.

For example: "Electromed. TaskRay: Electromed- FY 2027 Managed Services Support (AOD), Katelin Fromuth, Aug 24, 2026 to Jun 30, 2027. Drive: Electromed folder; executed order form and PSA found, no handoff doc. Existing charter: none. Building version 1.0."

**When a charter already exists, settle the version before reading the documents,** because a new term changes which order form counts. Say what exists and ask one question, then wait: "Aspen Hope Center has charter version 1.0 (term Nov 2, 2026 to Jan 31, 2027). Is this an update on the same term (version 1.1) or a new term (version 2.0)?" Same term reads the documents behind the current charter plus anything newer; a new term reads the order form or SOW for the new term and leaves the old one aside. When no charter exists, build version 1.0 without asking.

If the executed order form or SOW is not anywhere, stop and ask for it in one line. Nothing else stops the run.

## 2. Read the sources and fill the fields

The fields are the builder's own, in `ms-builders/charter/core.js` (`FIELDS`). Read the field list from that file at run time; never work from memory of it.

Read the sources in this order, and take each value from the first one that says it:

1. The executed SOW or order form
2. The executed PSA or MSA
3. The handoff or knowledge-transfer doc
4. The proposal and any rate card, only where the signed documents are silent

Rules:

- **Every value carries where it came from**, as a short label with the section where there is one ("Order form §2", "PSA §9.1"). These go in `src` on the card.
- **A value you worked out rather than read** (the notice date from "60 days before the end", the status report day from the kickoff deck, a default for the planning cycle) goes in `inf`. The card marks it "Inferred, confirm".
- **When two sources disagree**, use the higher one in the order above, and put the other in `conflicts` with its source. Never average or pick the more convenient one.
- **Leave a field blank** when no source says it. Never guess a name, a rate or a date. Blanks show on the card and as highlighted gaps in the charter.
- **Money** is a plain number (10800, not "$10,800"). Dates are YYYY-MM-DD. Hours are whole numbers.
- **People:** the client's decision maker and day-to-day contact come from the order form or the handoff doc. Kicksaw's functional architect and consultants come from the TaskRay project and the handoff doc. Use names only.
- **Scope** is one sentence in the client's terms, from the order form's description of services, under 240 characters.
- **Version:** 1.0 for a first charter. For an update, the next minor version (1.0 to 1.1), unless the consultant says it is a new term, which is the next major version (2.0).
- **Date** is today.

## 3. The review card

**In Claude chat or Cowork, when you can show an interactive visual,** show `references/charter-review.html`. Write one line above it saying what needs the consultant ("Three fields to confirm and one conflict on the hourly rate. The escalation point is blank."). Change only the `CFG` line at the top of its script:

- `client`, `version`, `existing` (the client's charter page link when updating, else `''`)
- `checked`: one short phrase naming the sources read ("the executed order form, the executed PSA and the sales handoff doc")
- `values`: every field id from the builder, `''` where blank
- `src`, `inf`, `conflicts` as above

The card shows every field grouped as the builder groups them (Engagement, Contract, People, Ways of working), with its source, blanks highlighted, conflicts to settle, and the builder's own checks running as the consultant types (the fee against hours times rate, the notice date against the end date, the rest). Every field is editable. "Build the charter" sends back a message that starts "Charter for [Client] · /charter · build" followed by the values. Build from it straight away. Do not show the card again or ask again.

**Where no visual can be shown,** list the fields in the chat in the same groups, one line each with its value and source, mark blanks, inferred values and conflicts, list the checks that fail, and ask the consultant to reply with changes or "build".

## 4. Build the page

Work in the session's working folder. The scripts are in this skill's folder.

1. Write the values to `prefill.json` in the builder's shape: `{"values": {...}, "sources": {...}, "notes": [...], "pdf": {...}}`. `sources` carries the source labels for the fields that kept their source value (so the page shows "From Order form §2"). `notes` lists, in plain words, anything still to confirm: each inferred value the consultant kept, each conflict they kept, and the blanks (grouped, a few fields to a line). Write each note as `{"f": <the field id, or a list of ids>, "t": <the text>}`. The page shows them under "Check before sending" with a tick box each: a note ticks itself once its field is changed or filled, and the consultant can tick one to confirm a value as it is. `pdf` is where the page's Make the PDF button saves the file: `{"folderId": <the Drive folder's id>, "folderName": <its name>}`, the folder that holds the client's engagement documents when there is one, otherwise the client folder (the same folder as step 5). Leave `pdf` out only when you could not find the client's Drive folder; the button then downloads the PDF and says it was not saved to Drive.
2. Build the page: `python3 ms-builders/scripts/build-page.py charter prefill.json "<Client> Service Charter.html"`.
3. Publish it as an artifact from that file (the Artifact tool, with the file's path). A first charter is a new artifact titled "[Client] Service Charter". An update publishes a new version of the client's existing charter page, labelled "Version [n]". **Publishing the same version again** (a correction asked for in the chat): read the page's saved edits first (`drafts/v<version>`, as in step 5), start `prefill.json` from those values and change only what was asked. When the saved document has no `base` (a page made before 0.2.4), also write the new values to its `values`, or the older edits will still show. Then ask the consultant to reload the page if they have it open.
4. Declare the page's capabilities on every publish, new page or new version: `{"downloads": true, "db": {"rules": [{"path": "", "read": "admin", "write": "admin"}]}, "mcp": {"servers": [{"server": "Google Drive", "tools": ["create_file"]}]}}`. `db` saves the consultant's edits on the page itself, readable and changeable only by the page's owner and its editors, so the PDF can be made from them, and records each PDF the button makes. `mcp` lets the page's Make the PDF button save the PDF to the Drive folder with the consultant's own Google Drive connector; the first time, claude.ai asks them to allow it. `downloads` lets the button download a copy.
5. Stop and hand over, in two or three lines: the page is ready to look over and change. Every field on the left updates the charter on the right; edits save to the page as they are made. When it reads right, they press Make the PDF on the page: it warns about anything still blank or not ticked, saves the PDF to the client's Drive folder (named in words), downloads a copy and shows a link to it. The first time, claude.ai asks them to allow the page to use Google Drive. They can also tell you here ("make the PDF") and you make it from the page as they left it. Do not make the PDF before one of those.

## 5. Make the PDF

The page's Make the PDF button is the main way, and needs nothing from you. When the consultant comes back to the chat after using it, read the page's db document `pdfs/v<version>` (the same name rule as below): its `files` list each PDF the button made, with its name, Drive link and time, or `"drive": "not saved"` when Drive could not be reached. Report from it (step 6). If it was not saved to Drive, offer to make it here.

When the consultant asks you instead ("make the PDF", "it's ready", "done"):

1. Read the page's saved edits with the Artifact tool's db read: the document `drafts/v<version>` on the charter's artifact, with every character other than letters and digits in the version replaced by `_` (version 1.0 is `drafts/v1_0`). Its `values` are the charter as the consultant left it. `base` in the same document holds what the page was filled with when those edits were made: where `prefill.json` now has a different value from `base`, that value was corrected in the chat since, so use the one in `prefill.json`. If nothing is saved, nobody changed the page: use `prefill.json`.
2. Say in one line what changed on the page since the card ("Changed on the page: day-to-day contact, status report day"), or "No changes on the page". If any field is still blank, a check on the page still flags something, or a "Check before sending" item is not ticked (the saved values carry the ticks as `__checks`), list them in one line and ask whether to make the PDF with those as highlighted gaps or fill them on the page first. Wait for the answer; "make it anyway" goes ahead.
3. Write the values to `final.json` (`{"values": {...}}`) and render the PDF: `node ms-builders/scripts/build-pdf.js charter final.json "<Client> Kicksaw Managed Services - Service Charter v<version>.pdf"`. If `pdf-lib` is missing, run `npm install --no-save pdf-lib @pdf-lib/fontkit` in the working folder first. The script refuses to build while a field has an error, and says which: send them back to that field on the page.
4. Save the PDF to the client's Drive folder with the Google Drive connector (create file, the PDF as content, `application/pdf`, conversion off). Put it in the folder that holds the client's engagement documents when there is one; otherwise in the client folder itself. Never replace an earlier version's PDF; each version is its own file. If they ask for the PDF again after more changes, save it as a new file with the time in its name.
5. Put the same PDF in the chat as a file the consultant can open and download (the session's send-file tool).

If node cannot run in the session, say so in one line and point the consultant to the page's Make the PDF button, which saves to Drive itself. Everything else still runs.

## 6. Report back

A few lines:

- The page link (the card already carries it, so name it in words), the Drive link to the PDF, and the PDF itself in the chat when you made it here
- What is still blank, and what the consultant kept as inferred without changing
- Who checked it: "Checked by [the consultant's name] on [date]"
- Next: share the charter with the client after kickoff and get it acknowledged in writing, or walk through it on a recorded call. Then `/start-motion:status-report` each week.

Then check the charter against the bar in `references/method.md` and say which lines are not met yet.

## Log the run

After the report, write one run-log row and say in one line that pasting it into the managed services methodology channel is optional. No questionnaire.

```
Run log · start-motion:charter (v0.2.4) · 01 Onboard and Align · <client> · <date>
Ran by: <the consultant's name if the session says; otherwise leave it for them>
Checked by: <the person who pressed Build the charter>
Corrected: <what the consultant changed on the card and on the page, in one to three plain sentences. "Nothing" if nothing.>
Had to ask for: <anything you had to ask for that you should have found. "Nothing" if nothing.>
Blanks left: <field names, or "None">
Output: <the page link and the Drive PDF link>
Notes: <anything else worth a sentence, or nothing>
```

## Rules

- No em dashes in anything the client reads.
- Signed documents first. A proposal or rate card never overrides an executed document.
- Never guess a value. Blank is better than wrong.
- The charter's words are James's builder's. Do not rewrite the charter text; fill the fields.
- Fees and contract terms stay in the client's charter page and PDF. They never go on the Start Motion page or into a run log.
- Never write to Kicksaw's Salesforce org.

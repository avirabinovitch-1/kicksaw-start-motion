<!-- Copy of plugins/start-motion/shared/ms-ai-drafts.md, written by scripts/sync-agents.py. Do not edit here. -->

# Managed services: drafts, people and run logs

Shared by every managed services command (`/start-motion:charter`, `/start-motion:status-report`). Copied into each skill by `scripts/sync-agents.py`; edit it in `plugins/start-motion/shared/`.

## A draft until a named person checks it

The managed services method says anything AI drafts for a client is a draft until a named person has checked it. So:

- The review card is where the consultant checks it. Nothing reaches the client, the published page or the Drive folder before they press the build button.
- The report back always names who checked it: "Checked by [name] on [date]" goes in the run log, and the page's version label carries the date.
- A value the command worked out rather than read is marked "Inferred, confirm" on the card, and the report back lists the ones the consultant kept without changing.
- Nothing internal goes to the client: no hourly cost, no margin, no internal Slack, no names of people outside the client's team who were not on the order form.

## Where the client and track come from

`/start-motion:new-client` writes two lines into the client's Claude Project instructions on the managed services track:

```
Track: Managed services (Traditional MS)
TaskRay project: https://kicksaw.lightning.force.com/lightning/r/TASKRAY__Project__c/<Id>/view
```

The engagement model is `Traditional MS` or `Project`. Every MS command reads these two lines first. When they are missing, it works them out the way `/start-motion:new-client` does (the TaskRay project's name ends in "(AOD)" or its Primary Service Line is Managed Services; an order form or MSA in place of a SOW) and says which it found.

## Kicksaw's Salesforce: where each fact lives

Read only. The command never writes to Kicksaw's Salesforce org.

| Fact | Where | Notes |
|---|---|---|
| The client's project | `TASKRAY__Project__c` | MS projects end in "(AOD)" or have `Delivery_Team__c = 'Managed Services'`. Leave out Jumpstarts and Restarts (`Is_Jumpstart__c`, `Delivery_Team__c = 'Jumpstart'`, "Restart" in the name): they carry the same tag |
| Drive folder | `Account.Client_Folder_GDrive__c`, through `TASKRAY__trAccount__c` | |
| Jira | `TASKRAY__Project__c.Jira_Project_URL__c` | Two shapes: `/projects/KEY` or `/jira/software/c/projects/KEY/boards/N`. The key is the path segment after `projects/` |
| Notion | `TASKRAY__Project__c.Notion_Project_Page_URL__c` | |
| Start and end | `TASKRAY__Project_Start__c`, `TASKRAY__Project_End__c` | The term on the order form wins when they differ |
| This month's allotment | `Monthly_Resource_Allocation__c` rows where `TaskRay_Project__c` is the project's 15-character Id and `Date__c = THIS_MONTH`; sum `Monthly_Hours__c`, else `Hours__c` | Most MS projects have none. Fall back to the charter, then the order form |
| Hours used | `TASKRAY__trTaskTime__c` where `TASKRAY__Project__c` is the project and `TASKRAY__Date__c` is this month; sum `TASKRAY__Hours__c` | Always there. Each row has the person (`TASKRAY__Owner__r.Name`), the date and a note. The note is in `Notes_Long_Text__c`, else `Notes__c`; `TASKRAY__Notes__c` is usually empty |
| Owner | `TASKRAY__Project__c.Owner` | |

If a field is empty, say so and who fills it (the project owner in TaskRay, or the account owner for the Drive folder). Never stop for it.

## Run logs

After the report back, write one run-log row as the other commands do. For managed services commands, the row goes to the managed services methodology channel; pasting it is optional. The weekday kit check reads that channel as well as #discovery-skill-feedback.

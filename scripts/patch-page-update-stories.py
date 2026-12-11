"""Adds /start-motion:update-stories to a saved copy of the Start Motion page, as part of the Refinement stage.

Usage: python3 -I scripts/patch-page-update-stories.py --page index.html --out index.us.html
Then:  python3 -I scripts/refresh-page-skills.py --page index.us.html --out index.us.html
       (writes the update-stories and refinement skill texts into their copy boxes)

What changes, and only this:
- Refinement, How to create it: step 1 names /update-stories for the fold-in; step 6 runs it, says it also takes any
  call, email or Slack message between sessions, and carries the skill's copy box.
- Refinement, the stage flow's last box and the kit strip name the command.
- User stories, step 7 (fold in the answers): the prompt uses /update-stories.
- The prompt tool's skill names for the two fold-in prompts, and the fold-in option that pointed at the
  requirements list (Jira is the record after discovery).
- Kit inventory: a row in the grid and in the list.
Stops if a piece it edits is not found.
"""
import argparse, sys
ap = argparse.ArgumentParser(); ap.add_argument('--page', required=True); ap.add_argument('--out', required=True)
a = ap.parse_args()
page = open(a.page, encoding='utf-8').read()


def must(old, new, count=1):
    global page
    n = page.count(old)
    if n != count:
        sys.exit('expected %d, found %d: %s' % (count, n, old[:90]))
    page = page.replace(old, new)


FOLD = ("Use the /start-motion:update-stories skill to fold in today's [Client] refinement session: "
        "show me every change it makes to the stories, with the product owner's words beside it, "
        "and push to Jira when I confirm.")

# 1. Refinement, How to create it, step 1
must("builds the deck for you to look over, and folds the answers into Jira afterwards.</p>",
     "builds the deck for you to look over. After the call, <code>/update-stories</code> folds the answers into Jira.</p>")

# 2. Refinement, step 6
old6 = page[page.index('<p class="path-when">After each session · same day</p>\n          <h3>Fold in the answers</h3>',
                       page.index('data-panel="rf-build"')):]
old6 = old6[:old6.index('</li>')]
new6 = '''<p class="path-when">After each session · same day</p>
          <h3>Fold in the answers</h3>
          <p>Run <code>/update-stories</code> on the recording. It reads the deck and the call, and shows you one card: every story the call changed, with the product owner's words beside the exact change in Jira, any new story, and what changed nothing and why. Where two people said different things, or an answer did not settle the question, you choose: go with the recommendation, or ask the client first, which puts the question and the quotes on the story and leaves the criteria as they are. Nothing reaches Jira until you push.</p>
          <div class="wic"><b>Work directly in Claude.</b> Type <code>/update-stories</code> (in Cowork and Claude Code, <code>/start-motion:update-stories</code>). The same command takes any call, email or Slack message from the client between sessions, so a change never waits for the next refinement. After discovery, Jira is the record: nothing goes back to the requirements list.</div>
          <div class="prompt">
            <code id="refFoldText">''' + FOLD + '''</code>
            <button type="button" class="btn" id="copyRefFold">Copy</button>
          </div>
          <div class="path-actions">
            <button type="button" class="btn primary" id="copyUpdSkill">Copy the instructions</button>
          </div>
          <details class="peek"><summary>See the instructions</summary>
          <pre class="code skill" id="updSkillText"><code>(written by refresh-page-skills.py)</code></pre>
          </details>
        </div>
      '''
must(old6, new6)

# 3. Refinement, the stage flow's last box
must("<small>Taken from the recording: criteria updated, questions closed, and the stories the product owner approved moved on in the workflow</small>",
     "<small>Folded in from the recording with /update-stories: criteria updated, questions closed or asked, and every change confirmed on one card</small>")

# 4. Refinement, kit strip
must("<small>/start-motion:refinement: the story list, the review, the briefing, the deck, and the fold-in</small></div></div>",
     "<small>/start-motion:refinement: the story list, the review, the briefing and the deck</small></div></div>\n"
     "      <div class=\"tool\"><i>Skill</i><div><b>Update stories<span class=\"st pilot\">Draft</span></b><small>/start-motion:update-stories: folds in the call, and any email or Slack message, with one card to confirm</small></div></div>")

# 5. User stories, step 7
must("<code id=\"storyFoldText\">Use the /start-motion:refinement skill to fold in today's [Client] refinement session: update the stories it changed, mark the questions it answered, flag any change that departs from the signed readout so the PM can decide whether it needs a change order, and show me each change before it goes to Jira.</code>",
     '<code id="storyFoldText">' + FOLD + '</code>')

# 6. The prompt tool: skill names, and the option that pointed at the requirements list
must("storyFoldText: '/start-motion:refinement',", "storyFoldText: '/start-motion:update-stories',")
must("refFoldText: '/start-motion:refinement'", "refFoldText: '/start-motion:update-stories'")
must("add: 'Where a change alters scope or a decision, say which line of the requirements list, the readout or the design needs updating too.'",
     "add: 'Where a change alters scope or a decision, say whether the readout or the design needs updating too.'")

# 7. Copy button
must("wireCopy('copyRefFold', 'refFoldText', 'Copy');",
     "wireCopy('copyRefFold', 'refFoldText', 'Copy'); wireCopy('copyUpdSkill', 'updSkillText', 'Copy the instructions');")

# 8. Kit inventory: grid row after Refinement, and list row after Refinement
grid_ref = page.index('data-kv="refinement">Refinement</a></th>')
row_end = page.index('</tr>', grid_ref) + len('</tr>')
grid_row = ('\n<tr><th scope="row"><a href="#kv-update" class="kv-rl" data-kv="update">Update stories</a></th>'
            + '<td class="kv-c"></td>' * 7
            + '<td class="kv-c"><span class="kv-dot m" aria-label="made or run here"></span></td><td class="kv-c"></td></tr>')
page = page[:row_end] + grid_row + page[row_end:]

list_ref = page.index('<tr id="kv-refinement">')
row_end = page.index('</tr>', list_ref) + len('</tr>')
list_row = ('\n<tr id="kv-update"><td><b>Update stories</b><span class="st pilot">Draft</span><code>/start-motion:update-stories</code></td>'
            '<td>Every story a call, email or Slack message changed, with the client\'s words beside each change, confirmed on one card and pushed to Jira</td>'
            '<td>The stories in Jira, the call recording or the thread, the refinement deck when there is one</td>'
            '<td><span class="kv-sns"><button type="button" class="kv-sn m" data-go="refinement" title="Open Stage 3 · Refinement">3</button></span></td>'
            '<td class="kv-acts"><button type="button" class="kv-btn primary" data-copy="updSkillText">Copy instructions</button>'
            '<button type="button" class="kv-btn" data-jump="refinement|rf-build|copyUpdSkill">Open in Stage 3</button></td></tr>')
page = page[:row_end] + list_row + page[row_end:]
must('<td>The refinement deck, the SC\'s briefing for the call, and the answers folded into Jira</td>',
     '<td>The refinement deck and the SC\'s briefing for the call</td>')

open(a.out, 'w', encoding='utf-8').write(page)
print('patched')

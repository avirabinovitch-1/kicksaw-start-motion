"""Add Roles and responsibilities and Discovery confirms what we build to the Kickoff stage of a saved copy
of the Start Motion page (Dec 7, 2026). Runs on any page version that still has the Kickoff slide picker
as of Dec 2026; stops if anything it expects is missing. Run refresh-page-skills.py after it for the skill text,
and publish thumbs/roles.webp and thumbs/scope.webp next to index.html.

Usage: python3 -I scripts/patch-page-kickoff-roles-scope.py --page index.html --out index.patched.html
"""
import argparse, json, re, sys, html as H

# Library deck order after the Dec 7 change (Kicksaw Kickoff Deck Library); the 4th value in each
# picker row's data-lays is the 1-based slide number in this deck.
LIB = ["cover","agenda","why","goals","team-kicksaw","team-client","roles","building","timeline","how-we-work",
 "discovery","scope","communication","risks","next-steps","thanks","readback","readout-preview","time","win-themes",
 "terms","screenshot","alternates","cover-b","agenda-b","divider","why-b","statement","team-kicksaw-b","team-client-b",
 "timeline-b","timeline-c","how-we-work-b","risks-b","next-steps-b","thanks-b","status-recap","how-we-work-ms-sprints",
 "how-we-work-ms-priority","planning-sessions"]

ap = argparse.ArgumentParser(); ap.add_argument('--page', required=True); ap.add_argument('--out', required=True)
a = ap.parse_args()
s = open(a.page, encoding='utf-8').read()
if 'data-slide="Roles and responsibilities"' in s: sys.exit('already patched')

def once(old, new):
    global s
    n = s.count(old)
    if n != 1: sys.exit('expected once, found %d: %s' % (n, old[:80]))
    s = s.replace(old, new)

def row(slide, owner, kind, tmpl, layname, small, opt=False, hidden_ms=False):
    lays = H.escape(json.dumps([["A", tmpl, layname, LIB.index(tmpl) + 1]]), quote=True)
    optcls = ' opt' if opt else ''
    chk = '' if opt else ' checked'
    optlbl = ' <span class="pk-opt">Optional</span>' if opt else ''
    return ('            <div class="pk-row pkv%s" data-lays="%s"><label class="pk-hit"><input type="checkbox" data-slide="%s" data-owner="%s" data-kind="%s"%s><span class="pk-ix"></span></label>'
            '<button type="button" class="pk-thumb" title="See the layouts full size"><img src="thumbs/%s.webp" alt="%s layout" loading="lazy"><span class="pk-zoom">View</span></button>'
            '<div class="pk-main"><span class="t">%s%s<small>%s</small></span><p class="pk-one">One layout · %s</p></div><span class="tag own">%s</span></div>\n'
            % (optcls, lays, slide, owner, kind, chk, tmpl, slide, slide, optlbl, small, layname, owner))

# 1. Picker rows
i = s.find('data-slide="Meet the client team"'); 
if i < 0: sys.exit('no client team row')
j = s.find('<span class="tag own">PM</span></div>\n', i) + len('<span class="tag own">PM</span></div>\n')
s = s[:j] + row('Roles and responsibilities', 'PM', 'core', 'roles', 'Role cards', 'Each role with its Kicksaw and client people, hours and duties') + s[j:]
i = s.find('data-slide="Discovery playback preview"')
j = s.find('<span class="tag own">SC</span></div>\n', i) + len('<span class="tag own">SC</span></div>\n')
s = s[:j] + row('Discovery confirms what we build', 'SC', 'core', 'scope', 'SOW to sign-off', 'The SOW is the starting point; the readout is checked against it before sign-off') + s[j:]

# 2. Library slide numbers in every picker row
def renum(m):
    lays = json.loads(H.unescape(m.group(1)))
    for l in lays:
        if l[1] in LIB: l[3] = LIB.index(l[1]) + 1
    return 'data-lays="%s"' % H.escape(json.dumps(lays), quote=True)
s = re.sub(r'data-lays="(\[\[&quot;[^"]*)"', renum, s)

# 3. Client time commitments now only for phase-by-phase hours
once('Client time commitments by role <span class="pk-opt">Optional</span><small>For clients new to a project this size</small>',
     'Client time commitments by role <span class="pk-opt">Optional</span><small>When hours change a lot from phase to phase</small>')

# 4. Managed services visibility: roles shows on both tracks (no entry); scope is Project only and off by default
once("'Discovery playback preview': 'project', 'Risks", "'Discovery playback preview': 'project', 'Discovery confirms what we build': 'project', 'Risks")
once("var OFF_BY_DEFAULT = { 'Risks and how the client can help': 1, 'Discovery playback preview': 1 };",
     "var OFF_BY_DEFAULT = { 'Risks and how the client can help': 1, 'Discovery playback preview': 1, 'Discovery confirms what we build': 1 };")

# 5. Slide set list on What to think about
once('<span>13 core slides</span>', '<span>15 core slides</span>')
old_rows = re.search(r'(<div class="mf-row"><span class="ix">07</span><span class="t">What we\'re building.*?<span class="ix">13</span><span class="t">Questions and thank you</span><span class="tag own">All</span></div>)', s, re.S)
if not old_rows: sys.exit('slide set rows not found')
new_rows = '''<div class="mf-row"><span class="ix">07</span><span class="t">Roles and responsibilities<small>Each role: Kicksaw and client people, hours, duties</small></span><span class="tag own">PM</span></div>
          <div class="mf-row"><span class="ix">08</span><span class="t">What we're building<small>This phase and future phase</small></span><span class="tag own">SC</span></div>
          <div class="mf-row"><span class="ix">09</span><span class="t">How we work<small>Stories, AC, sprints with demos, one example story</small></span><span class="tag own">SC</span></div>
          <div class="mf-row"><span class="ix">10</span><span class="t">Discovery sessions <span class="tag crit">Critical</span><small>Focus, agenda and attendees for each session</small></span><span class="tag own">SC</span></div>
          <div class="mf-row"><span class="ix">11</span><span class="t">Discovery confirms what we build<small>The readout is checked against the SOW before sign-off</small></span><span class="tag own">SC</span></div>
          <div class="mf-row"><span class="ix">12</span><span class="t">Communication and tools</span><span class="tag own">PM</span></div>
          <div class="mf-row"><span class="ix">13</span><span class="t">Risks and how the client can help</span><span class="tag own">PM</span></div>
          <div class="mf-row"><span class="ix">14</span><span class="t">Next steps<small>Action and owner table</small></span><span class="tag own">PM</span></div>
          <div class="mf-row"><span class="ix">15</span><span class="t">Questions and thank you</span><span class="tag own">All</span></div>'''
s = s[:old_rows.start()] + new_rows + s[old_rows.end():]
once('<span class="t">Client time commitments by role<small>When the client is new to a project this size</small>',
     '<span class="t">Client time commitments by role<small>When the client\'s hours change a lot from phase to phase</small>')

# 6. The bar
once('<li>Client roles are named: business sponsor, project champion, product owner, SMEs</li>',
     '<li>Client roles are named: business sponsor, project champion, product owner, SMEs</li>\n            <li>Roles and responsibilities pairs each role with its Kicksaw and client people, the time it takes and what it does</li>')
once('<li>Discovery sessions each have a focus, agenda and attendees</li>',
     '<li>Discovery sessions each have a focus, agenda and attendees</li>\n            <li>The client knows the SOW is the starting point, the readout is checked against it, and nothing is built or committed to before they sign off</li>')

open(a.out, 'w', encoding='utf-8').write(s)
print('patched')

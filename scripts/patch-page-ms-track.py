"""Adds the Managed services path to the kickoff slide picker on a saved copy of the Start Motion page.

Usage: python3 -I scripts/patch-page-ms-track.py --page index.html --out index.ms.html

Only the kickoff stage's "How to create it" picker, the kickoff skill copy box and the kit inventory change.
The SOW project path (the existing rows, their defaults, their prompt) is left as it is; the managed services
picks live in memory and never write over the saved SOW picks. Stops if a piece it edits is not found.
"""
import argparse, html, json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ap = argparse.ArgumentParser(); ap.add_argument('--page', required=True); ap.add_argument('--out', required=True)
a = ap.parse_args()
page = open(a.page, encoding='utf-8').read()

def must_replace(s, old, new, count=1):
    if s.count(old) < 1: sys.exit('not found: ' + old[:90])
    return s.replace(old, new, count)

# 1. the kickoff skill copy box carries the plugin's current text
skill = open(os.path.join(ROOT, 'plugins/start-motion/skills/kickoff/SKILL.md'), encoding='utf-8').read().rstrip('\n')
m = re.search(r'(<pre[^>]*\bid="skillText"[^>]*>)(.*?)(</pre>)', page, re.S)
if not m: sys.exit('no skillText block')
page = page[:m.start(2)] + '<code>' + html.escape(skill, quote=False) + '</code>' + page[m.end(2):]

# 2. css
css = '''<style id="ms-css">
.pk-row[hidden], .ms-cad[hidden], .ms-q2[hidden], .ms-chips[hidden], .pk-lays[hidden] { display: none !important; }
.ms-top { max-width: 980px; display: grid; gap: 14px; margin: 6px 0 16px; padding: 14px 16px; border: 1px solid var(--rule); border-radius: 8px; background: var(--surface); }
.ms-q > b { display: block; font: 700 11.5px/1.2 var(--sans); letter-spacing: .09em; text-transform: uppercase; color: var(--muted); margin-bottom: 8px; }
.ms-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.ms-chips button { font: 600 14px/1.2 var(--sans); color: var(--ink); background: var(--bg); border: 1px solid var(--rule-strong); border-radius: 999px; padding: 8px 15px; cursor: pointer; }
.ms-chips button small { font-weight: 400; color: var(--muted); margin-left: 6px; }
.ms-chips button.on { background: var(--navy); border-color: var(--navy); color: #fff; }
.ms-chips button.on small { color: #cfe3f2; }
.ms-chips button[disabled] { opacity: .4; cursor: not-allowed; }
.ms-hint { font-size: 13.5px; color: var(--ink-2); margin: 0; }
.ms-cad { display: grid; gap: 14px; padding: 14px 16px; border-top: 1px solid var(--rule); background: var(--surface); }
.ms-cad textarea { font: 15px/1.4 var(--sans); color: var(--ink); background: var(--bg); border: 1px solid var(--rule-strong); border-radius: 6px; padding: 8px 10px; width: 100%; box-sizing: border-box; resize: vertical; }
</style>
'''
page = must_replace(page, '<!-- KIT INVENTORY (v58) -->', css + '<!-- KIT INVENTORY (v58) -->')

# 3. the two questions, above the picker
def chips(attr, items):
    return '<div class="ms-chips">' + ''.join('<button type="button" %s="%s"%s>%s%s</button>' % (attr, k, ' class="on"' if on else '', t, ('<small>%s</small>' % sm) if sm else '') for k, t, sm, on in items) + '</div>'
top = ('<div class="ms-top" id="msTop"><div class="ms-q"><b>What kind of engagement is this?</b>'
  + chips('data-eng', [('sow', 'SOW project', '', True), ('ms', 'Managed services', '', False)]) + '</div>'
  + '<div class="ms-q ms-q2" id="msQ2" hidden><b>Which kind of managed services?</b>'
  + chips('data-trk', [('project', 'Project', 'build-first, POC, AVP', True), ('trad', 'Traditional MS', 'ongoing, backlog-driven', False)]) + '</div>'
  + '<p class="ms-hint" id="msHint" hidden>Managed services: Claude reads the order form in place of the SOW, and no prices or commercials go on any slide. The track picks the slides and what each one says by default; add or drop anything.</p></div>\n          ')
page = must_replace(page, '<div class="picker" id="slidePicker">', top + '<div class="picker" id="slidePicker">')

# 4. new rows (Status recap after Communication and tools; Planning sessions after Discovery sessions) and the cadence panel after How we work
def row(slide, owner, thumb, lay_name, sub):
    lays = json.dumps([["A", thumb, lay_name, 0]]).replace('"', '&quot;')
    return ('<div class="pk-row pkv" hidden data-ms-only="1" data-lays="%s"><label class="pk-hit"><input type="checkbox" data-slide="%s" data-owner="%s" data-kind="core" checked><span class="pk-ix"></span></label>'
      '<button type="button" class="pk-thumb" title="See the layouts full size"><img src="thumbs/%s.webp" alt="%s layout" loading="lazy"><span class="pk-zoom">View</span></button>'
      '<div class="pk-main"><span class="t">%s<small>%s</small></span><p class="pk-one">One layout · %s</p></div><span class="tag own">%s</span></div>') % (lays, slide, owner, thumb, slide, slide, sub, lay_name, owner)
status_row = row('Status recap', 'PM', 'status-recap', 'Four parts', 'Completed work, upcoming work, risks and blockers, hours used')
plan_row = row('Planning sessions', 'SC', 'planning-sessions', 'Session cards', 'Reverse demo, org assessment, planning and prioritization')
def cadgroup(title, key, opts):
    return '<div class="ms-q"><b>%s</b><div class="ms-chips" data-cad="%s">%s</div></div>' % (title, key, ''.join('<button type="button" data-v="%s">%s</button>' % (v, t) for v, t in opts))
cad = ('<div class="ms-cad" id="msCad" hidden>'
  + '<div class="ms-q"><b>How work is planned</b><div class="ms-chips" data-cad="plan"><button type="button" data-v="fixed">Fixed sprints</button><button type="button" data-v="priority">Priority-driven</button></div><div class="ms-chips" data-cad="len" style="margin-top:8px"><button type="button" data-v="1">1 week</button><button type="button" data-v="2">2 weeks</button><button type="button" data-v="3">3 weeks</button><button type="button" data-v="4">4 weeks</button></div></div>'
  + cadgroup('Priority review with the client', 'review', [('weekly', 'Weekly'), ('two', 'Every two weeks'), ('monthly', 'Monthly'), ('quarterly', 'Quarterly')])
  + cadgroup('When the client sees finished work', 'seen', [('sprint', 'End of each sprint'), ('call', 'At the weekly status call'), ('done', 'As each item is done')])
  + cadgroup('Status recap', 'recap', [('weekly', 'Weekly'), ('two', 'Every two weeks')])
  + '<div class="ms-q"><b>Anything else about how this engagement works</b><textarea id="msHnotes" rows="2" placeholder="For example: separate priority lists for two teams, or releases tied to the client\'s change board"></textarea></div></div>')
def after_row(p, slide, extra):
    i = p.index('data-slide="%s"' % slide)
    j = p.index('<div class="pk-row', i - 400) if False else None
    end = p.index('<span class="tag', i)
    end = p.index('</div>', end) + len('</div>')
    return p[:end] + '\n            ' + extra + p[end:]
page = after_row(page, 'Communication and tools', status_row)
page = after_row(page, 'Discovery sessions', plan_row)
page = after_row(page, 'How we work', cad)

# 5. picker script: managed services mode
IIFE_START = "/* Kickoff slide picker: rewrites the prompt */"
i0 = page.index(IIFE_START); i1 = page.index("wireCopy('copyAsk', 'askText', 'Copy');", i0)
js = page[i0:i1]
js = must_replace(js, "var boxes = box.querySelectorAll('input[type=checkbox]');",
  "var boxes = box.querySelectorAll('input[type=checkbox]');\n    var msMode = false, msLay = {};")
js = must_replace(js, "var v = store.get('pick.lay.' + b.dataset.slide); var L = lays(row);",
  "var v = msMode ? msLay[b.dataset.slide] : store.get('pick.lay.' + b.dataset.slide); var L = lays(row);")
js = must_replace(js, "function setLay(row, letter) { var b = row.querySelector('input'); store.set('pick.lay.' + b.dataset.slide, letter); paint(row); build(); }",
  "function setLay(row, letter) { var b = row.querySelector('input'); if (msMode) msLay[b.dataset.slide] = letter; else store.set('pick.lay.' + b.dataset.slide, letter); paint(row); build(); }")
js = must_replace(js, "a.href = 'https://claude.ai/artifact/EooMRC9rhebaLnRQzEBvce#slide-' + l[3]; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Open in the example deck ↗'; acts.appendChild(a);",
  "if (l[3]) { a.href = 'https://claude.ai/artifact/EooMRC9rhebaLnRQzEBvce#slide-' + l[3]; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Open in the example deck ↗'; acts.appendChild(a); }")
js = must_replace(js, "function build() {\n      var on = [], offCore = [], n = 0;", "function build() {\n      if (msMode) return buildMs();\n      var on = [], offCore = [], n = 0;")
js = must_replace(js, "var row = b.closest('.pk-row'), L = row ? lays(row) : [], c = row ? curLay(row) : null;", "var row = b.closest('.pk-row'), L = row ? lays(row) : [], c = row ? curLay(row) : null;\n        if (row && row.hidden) return;")
js = must_replace(js, "boxes.forEach(function (b) { b.addEventListener('change', function () { store.set('pick.' + b.dataset.slide, b.checked ? '1' : '0'); build(); }); });",
  "boxes.forEach(function (b) { b.addEventListener('change', function () { if (!msMode) store.set('pick.' + b.dataset.slide, b.checked ? '1' : '0'); build(); }); });")
ms = r'''
    /* Managed services: a second path. Picks live in memory only, so the saved SOW picks are never overwritten. */
    var VIS = { 'Win themes': '', 'Week by week calendar': '', 'Client time commitments by role': '', 'Discovery playback preview': 'project', 'Risks and how the client can help': 'project', 'Discovery sessions': 'project', 'Planning sessions': 'trad', 'Status recap': 'project trad' };
    var OFF_BY_DEFAULT = { 'Risks and how the client can help': 1, 'Discovery playback preview': 1 };
    var eng = 'sow', trk = 'project', sowState = null, sowLays = null, cadv = { plan: 'fixed', len: '2', review: 'two', seen: 'sprint', recap: 'weekly' }, touched = {};
    var RV = { weekly: 'weekly', two: 'every two weeks', monthly: 'monthly', quarterly: 'quarterly' };
    var msTop = document.getElementById('msTop'), msQ2 = document.getElementById('msQ2'), msHint = document.getElementById('msHint'), msCad = document.getElementById('msCad'), msHn = document.getElementById('msHnotes');
    var howRow = null; boxes.forEach(function (b) { if (b.dataset.slide === 'How we work') howRow = b.closest('.pk-row'); });
    var howOrig = howRow ? howRow.dataset.lays : null, howLays = howRow ? howRow.querySelector('.pk-lays') : null;
    function cadDefaults() {
      var d = trk === 'trad' ? { plan: 'priority', len: '2', review: 'monthly', seen: 'call', recap: 'weekly' } : { plan: 'fixed', len: '2', review: 'two', seen: 'sprint', recap: 'weekly' };
      for (var k in d) { if (!touched[k]) cadv[k] = d[k]; }
      if (cadv.plan === 'priority' && cadv.seen === 'sprint') cadv.seen = 'call';
    }
    function paintCad() {
      msCad.querySelectorAll('[data-cad]').forEach(function (g) {
        var k = g.dataset.cad;
        if (k === 'len') g.hidden = cadv.plan !== 'fixed';
        g.querySelectorAll('button').forEach(function (bt) {
          bt.classList.toggle('on', String(cadv[k]) === bt.dataset.v);
          bt.disabled = (k === 'seen' && bt.dataset.v === 'sprint' && cadv.plan !== 'fixed');
        });
      });
      if (howRow) {
        howRow.dataset.lays = JSON.stringify([['B', cadv.plan === 'fixed' ? 'how-we-work-ms-sprints' : 'how-we-work-ms-priority', 'Cycle', 0]]);
        paint(howRow);
      }
    }
    function applyMsDefaults() {
      boxes.forEach(function (b) {
        if (b.disabled && b.dataset.slide !== 'Discovery sessions' ) return;
        var s = b.dataset.slide, row = b.closest('.pk-row'), vis = VIS[s];
        var show = vis === undefined || vis.split(' ').indexOf(trk) > -1;
        row.hidden = !show;
        if (b.dataset.slide === 'Discovery sessions') { /* lock stays on whenever the row is shown */ b.checked = true; return; }
        if (!show) return;
        var isCore = b.dataset.kind === 'core' && !OFF_BY_DEFAULT[s];
        b.checked = isCore || (s === 'Timeline' && trk === 'project');
      });
    }
    function setEng(e) {
      if (e === eng) return;
      if (e === 'ms') {
        sowState = []; boxes.forEach(function (b) { sowState.push(b.checked); });
        msMode = true; msLay = {};
        howRow.dataset.lays = howOrig; if (howLays) howLays.hidden = true;
        cadDefaults(); applyMsDefaults(); msCad.hidden = false; paintCad();
      } else {
        msMode = false;
        boxes.forEach(function (b, i) { var row = b.closest('.pk-row'); row.hidden = !!row.dataset.msOnly; if (!b.disabled && sowState) b.checked = sowState[i]; });
        howRow.dataset.lays = howOrig; if (howLays) howLays.hidden = false; msCad.hidden = true;
        rows.forEach(paint);
      }
      eng = e; msQ2.hidden = msHint.hidden = (e !== 'ms');
      msTop.querySelectorAll('[data-eng]').forEach(function (bt) { bt.classList.toggle('on', bt.dataset.eng === e); });
      rows.forEach(paint);
      build();
    }
    function setTrk(t) {
      trk = t; msTop.querySelectorAll('[data-trk]').forEach(function (bt) { bt.classList.toggle('on', bt.dataset.trk === t); });
      cadDefaults(); applyMsDefaults(); paintCad(); build();
    }
    msTop.querySelectorAll('[data-eng]').forEach(function (bt) { bt.addEventListener('click', function () { setEng(bt.dataset.eng); }); });
    msTop.querySelectorAll('[data-trk]').forEach(function (bt) { bt.addEventListener('click', function () { if (eng === 'ms') setTrk(bt.dataset.trk); }); });
    msCad.querySelectorAll('[data-cad] button').forEach(function (bt) { bt.addEventListener('click', function () {
      var k = bt.parentNode.dataset.cad; cadv[k] = bt.dataset.v; touched[k] = 1;
      if (k === 'plan' && bt.dataset.v === 'priority' && cadv.seen === 'sprint') cadv.seen = 'call';
      paintCad(); build(); }); });
    msHn.addEventListener('input', function () { build(); });
    function buildMs() {
      var on = [], offCore = [], n = 0;
      boxes.forEach(function (b) {
        var row = b.closest('.pk-row'); if (row.hidden) return;
        var s = b.dataset.slide, L = lays(row), c = curLay(row);
        var lay = s === 'How we work' ? ' · layout B (cycle)' : ((L.length > 1 && c) ? ' · layout ' + c[0] + ' (' + c[2].toLowerCase() + ')' : '');
        if (b.checked) { n++; on.push(n + '. ' + s + lay + ' [' + b.dataset.owner + ']'); }
        else if (b.dataset.kind === 'core' && !OFF_BY_DEFAULT[s]) offCore.push(s);
      });
      var client = (cl.value || '').trim() || '[Client]', date = (dt.value || '').trim() || '[Monday date]';
      var tn = trk === 'trad' ? 'Traditional MS' : 'Project', f = cadv.plan === 'fixed';
      var seen = { sprint: 'at the end of each sprint', call: 'at the weekly status call', done: 'as each item is done' }[cadv.seen];
      var txt = 'Use the /start-motion:kickoff skill to make the Managed services kickoff deck for ' + client + ', kicking off ' + date + '. This is a Managed services engagement, ' + tn + ' track. Start from the order form in place of the SOW, and read the signed proposal if there is one. Never put prices or commercials on a slide.\n\n'
        + 'Build exactly these slides, in this order, each from its kickoff template. Where a layout letter is given, use that layout; otherwise use A. The owner in brackets presents it; put that in the speaker notes:\n' + on.join('\n');
      if (offCore.length) txt += '\n\nLeave out these core slides on purpose: ' + offCore.join(', ') + '.';
      txt += '\n\nHow we work picks: ' + (f ? 'fixed ' + cadv.len + '-week sprints' : 'priority-driven, no fixed sprint length') + '; priority review with the client ' + RV[cadv.review] + '; the client sees finished work ' + seen + '; status recap ' + (cadv.recap === 'weekly' ? 'weekly' : 'every two weeks') + '.';
      var hn = (msHn.value || '').trim(); if (hn) txt += '\nHow we work notes: ' + hn;
      var notes = (nt.value || '').trim(); if (notes) txt += '\n\nAlso: ' + notes;
      txt += '\n\nThe agenda slide shows topics only; presenters go in the speaker notes.\n\nShow me the plan before you build.';
      out.textContent = txt; ct.textContent = n + ' slides';
    }
'''
js = must_replace(js, "    build();\n  })();", ms + "    build();\n  })();")
page = page[:i0] + js + page[i1:]

# 6. kit inventory
page = must_replace(page, "<dt>You get</dt><dd>Claude proposes the optional slides from the SOW, with a reason for each. You pick slides and layouts on the slide picker and press Build. Out comes a Slides deck in the Kicksaw brand, with real headshots and screenshots.</dd>",
  "<dt>You get</dt><dd>Claude proposes the optional slides from the SOW, with a reason for each. You pick slides and layouts on the slide picker and press Build. Out comes a Slides deck in the Kicksaw brand, with real headshots and screenshots. For managed services, the first pick is SOW project or Managed services; Managed services then asks Project or Traditional MS, reads the order form in place of the SOW, and adds four picks and a notes box for how the engagement works.</dd>")
page = must_replace(page, "<td>Kickoff deck skill; readout builder for the readout deck</td>", "<td>Kickoff deck skill (SOW project and Managed services paths); readout builder for the readout deck</td>")
page = must_replace(page, '<small>Slides type · Kicksaw Design System</small>', '<small>Slides type · Kicksaw Design System · includes the Managed services slides: Status recap, Planning sessions and two How we work cycles</small>')
open(a.out, 'w', encoding='utf-8').write(page)
print('wrote', a.out, len(page))

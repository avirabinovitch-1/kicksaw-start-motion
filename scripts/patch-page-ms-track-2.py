"""Adds the Managed Services track to a saved copy of the Start Motion page.

Usage: python3 -I scripts/patch-page-ms-track-2.py --page index.html --out index.ms.html [--charter URL] [--status URL]

What it changes:
- Core-only sections get data-track="core". Client decisions, Kit inventory and Feedback stay shared (no track).
- The MS sections (scripts/ms-page/*.html) are added: the stages before Client decisions, Required and At a glance
  after the Core ones. They carry data-track="ms".
- A "Core Delivery / Managed Services" switch beside the stage rail. Core is the default and remembered per browser.
  The rail, the pager and scroll view show only the chosen track; a link to a section on the other track switches.
- The kit inventory gets the two MS skills and the MS assets.
The Core sections' markup and content are not touched beyond the data-track attribute. Stops if a piece is missing.
"""
import argparse, html, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ap = argparse.ArgumentParser(); ap.add_argument('--page', required=True); ap.add_argument('--out', required=True)
ap.add_argument('--charter', default='#'); ap.add_argument('--status', default='#')
a = ap.parse_args()
page = open(a.page, encoding='utf-8').read()

def must_replace(s, old, new, count=1):
    if s.count(old) < 1: sys.exit('not found: ' + old[:90])
    return s.replace(old, new, count)

if 'id="ms-overview"' in page: sys.exit('the page already has the Managed Services track')

# 1. Core-only sections
CORE = ['overview', 'start', 'roles', 'handoff', 'kickoff', 'discovery', 'readout', 'signoff', 'design', 'stories', 'refinement', 'status', 'required', 'glance']
for sid in CORE:
    m = re.search(r'<section class="slide( stage)?" id="%s"' % re.escape(sid), page)
    if not m: sys.exit('no section ' + sid)
    page = page[:m.end()] + ' data-track="core"' + page[m.end():]

# 2. the MS sections, with the skill texts and the example links
def skill_text(name):
    return html.escape(open(os.path.join(ROOT, 'plugins/start-motion/skills', name, 'SKILL.md'), encoding='utf-8').read().rstrip('\n'), quote=False)
ms = open(os.path.join(ROOT, 'scripts/ms-page/ms-sections.html'), encoding='utf-8').read()
ms = ms.replace('<pre class="code skill" id="chSkillText"><code></code></pre>', '<pre class="code skill" id="chSkillText"><code>' + skill_text('charter') + '</code></pre>')
ms = ms.replace('<pre class="code skill" id="srSkillText"><code></code></pre>', '<pre class="code skill" id="srSkillText"><code>' + skill_text('status-report') + '</code></pre>')
ms = ms.replace('__BW_CHARTER__', a.charter).replace('__BW_STATUS__', a.status)
end = open(os.path.join(ROOT, 'scripts/ms-page/ms-sections-end.html'), encoding='utf-8').read()
page = must_replace(page, '<section class="slide" id="decisions"', ms + '\n<section class="slide" id="decisions"')
page = must_replace(page, '<section class="slide" id="kit"', end + '\n<section class="slide" id="kit"')

# 3. css
css = '''<style id="ms-track-css">
.rail .shell { flex-wrap: wrap; }
.trk-br { flex-basis: 100%; height: 0; }
.trk { display: inline-flex; flex: none; gap: 2px; padding: 3px; margin: 10px 0 2px; border: 1px solid var(--rule-strong); border-radius: 999px; background: var(--bg); align-self: center; }
.trk button { font: 600 12.5px/1.2 var(--sans); color: var(--ink-2); background: transparent; border: 0; border-radius: 999px; padding: 6px 12px; cursor: pointer; white-space: nowrap; }
.trk button[aria-pressed="true"] { background: var(--navy); color: #fff; }
.trk button:focus-visible { outline: 3px solid var(--cyan, #44C8F5); outline-offset: 1px; }
#rail li.trk-off { display: none !important; }
body.trk-core .slide[data-track="ms"], body.trk-ms .slide[data-track="core"] { display: none !important; }
.mso { margin: 8px 0 28px; }
.mso-row { display: flex; align-items: stretch; gap: 8px; flex-wrap: wrap; }
.mso-st, .mso-loop { flex: 1 1 150px; border: 1px solid var(--rule-strong); border-radius: 10px; padding: 14px; background: var(--surface); display: flex; flex-direction: column; gap: 4px; }
.mso-loop { flex: 2 1 260px; border: 2px solid var(--navy); }
.mso-loop ol { margin: 6px 0; padding-left: 20px; font-size: 14px; }
.mso-st b, .mso-loop b, .mso-band b { font: 700 16px/1.25 var(--sans); color: var(--navy); }
.mso small, .mso-band span { font-size: 13px; color: var(--muted); }
.mso-n { font: 700 12px/1 var(--sans); letter-spacing: .08em; color: var(--orange, #DD6443); }
.mso-ar { align-self: center; color: var(--muted); font-size: 20px; }
.mso-band { margin-top: 10px; display: flex; gap: 12px; align-items: baseline; flex-wrap: wrap; border-radius: 10px; padding: 12px 14px; background: var(--navy); }
.mso-band b, .mso-band .mso-n { color: #fff; } .mso-band span { color: #cfe3f2; }
.ms-soon { margin-top: 28px; padding: 14px 16px; border: 1px dashed var(--rule-strong); border-radius: 8px; }
.ms-soon > b { display: block; font: 700 11.5px/1.2 var(--sans); letter-spacing: .09em; text-transform: uppercase; color: var(--muted); margin-bottom: 8px; }
.ms-soon ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.ms-soon li { display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; font-size: 14.5px; }
.ms-soon li span { color: var(--muted); font-size: 13.5px; }
@media (max-width: 720px) { .trk { margin: 0 0 6px; } .mso-ar { display: none; } }
</style>
'''
page = must_replace(page, '<!-- KIT INVENTORY (v58) -->', css + '<!-- KIT INVENTORY (v58) -->')

# 4. the switch, before the rail list
page = must_replace(page, '<div class="shell"><ol id="rail"></ol>',
    '<div class="shell"><div class="trk" role="group" aria-label="Track"><button type="button" data-trk="core" aria-pressed="true">Core Delivery</button><button type="button" data-trk="ms" aria-pressed="false">Managed Services</button></div><span class="trk-br" aria-hidden="true"></span><ol id="rail"></ol>')

# 5. the track script, after the page's own scripts
js = '''<script id="ms-track-js">
(function () {
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var rail = document.getElementById('rail'); if (!rail) return;
  var btns = Array.prototype.slice.call(rail.querySelectorAll('button'));
  var KEY = 'startmotion.track', cur = 'core';
  try { cur = localStorage.getItem(KEY) === 'ms' ? 'ms' : 'core'; } catch (e) {}
  // MS stages (00 to 04) look like stages on the rail
  slides.forEach(function (s, i) { if (s.dataset.track === 'ms' && /^0\\d$/.test(s.dataset.n || '')) btns[i].classList.remove('meta'); });
  // a break before the MS Required tab, as the Core one has
  var reqMs = slides.map(function (s) { return s.id; }).indexOf('ms-required');
  if (reqMs > 0) { var li0 = btns[reqMs].parentNode, sp = li0.previousElementSibling, br = document.createElement('li'); br.className = 'break'; br.setAttribute('aria-hidden', 'true'); if (sp && !sp.querySelector('button')) rail.replaceChild(br, sp); else rail.insertBefore(br, li0); }
  function inTrack(s) { return !s.dataset.track || s.dataset.track === cur; }
  function active() { for (var i = 0; i < slides.length; i++) if (slides[i].classList.contains('active')) return i; return 0; }
  function apply() {
    document.body.classList.toggle('trk-core', cur === 'core'); document.body.classList.toggle('trk-ms', cur === 'ms');
    document.querySelectorAll('.trk button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.trk === cur ? 'true' : 'false'); });
    Array.prototype.forEach.call(rail.children, function (li) { if (!li.querySelector('button')) li.classList.add('trk-off'); });
    var first = true;
    btns.forEach(function (b, i) {
      var li = b.parentNode, on = inTrack(slides[i]), prev = li.previousElementSibling;
      li.classList.toggle('trk-off', !on);
      if (on) { if (prev && !prev.querySelector('button') && !first) prev.classList.remove('trk-off'); first = false; }
    });
    pos();
  }
  function shown() { return slides.map(function (s, i) { return i; }).filter(function (i) { return inTrack(slides[i]); }); }
  function pos() { var list = shown(), k = list.indexOf(active()), p = document.getElementById('pos'); if (p && k >= 0) p.textContent = (k + 1) + ' / ' + list.length;
    var pr = document.getElementById('prev'), nx = document.getElementById('next'); if (pr && k >= 0) pr.disabled = k === 0; if (nx && k >= 0) nx.disabled = k === list.length - 1; }
  function goTo(i) { if (btns[i]) btns[i].click(); }
  function setTrack(t, keep) {
    if (t === cur) return; cur = t; try { localStorage.setItem(KEY, t); } catch (e) {}
    apply();
    if (!keep && !inTrack(slides[active()])) goTo(shown()[0]);
  }
  document.querySelectorAll('.trk button').forEach(function (b) { b.addEventListener('click', function () { setTrack(b.dataset.trk); }); });
  // the pager steps through the chosen track only
  ['prev', 'next'].forEach(function (id) {
    var el = document.getElementById(id); if (!el) return;
    el.addEventListener('click', function (e) {
      var list = shown(), k = list.indexOf(active()); if (k < 0) return;
      var j = list[k + (id === 'next' ? 1 : -1)]; e.stopImmediatePropagation(); e.preventDefault(); if (j != null) goTo(j);
    }, true);
  });
  // links to a section on the other track switch to it
  function follow() { var i = active(), s = slides[i]; if (s && s.dataset.track && s.dataset.track !== cur) setTrack(s.dataset.track, true); else pos(); }
  new MutationObserver(function () { follow(); }).observe(document.querySelector('main') || document.body, { attributes: true, subtree: true, attributeFilter: ['class'] });
  window.addEventListener('hashchange', function () { setTimeout(follow, 0); });
  // copy buttons on the MS sections
  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-ms-copy]'); if (!c) return;
    var src = document.getElementById(c.getAttribute('data-ms-copy')); if (!src) return;
    var label = c.textContent, done = function () { c.textContent = 'Copied'; setTimeout(function () { c.textContent = label; }, 1600); };
    try { navigator.clipboard.writeText(src.textContent).then(done, function () {}); } catch (err) {}
  });
  apply(); follow();
  if (!inTrack(slides[active()])) goTo(shown()[0]);
})();
</script>
'''
page = must_replace(page, '<script id="kv-js">', js + '<script id="kv-js">')

# 6. kit inventory: the two MS skills and the MS assets
rows = '''<tr class="kv-g"><td colspan="5">Managed Services track</td></tr>
<tr id="kv-charter"><td><b>Service charter</b><span class="st pilot">Pilot</span><code>/start-motion:charter</code></td><td>The client's service charter page and its PDF in the Drive folder, built from James's builder</td><td>The executed order form or SOW, the PSA, the handoff doc</td><td><span class="kv-sns"><button type="button" class="kv-sn m" data-go="ms-onboard" title="Open 01 Onboard and Align">01</button></span></td><td class="kv-acts"><button type="button" class="kv-btn primary" data-copy="chSkillText">Copy instructions</button><button type="button" class="kv-btn" data-jump="ms-onboard|mo-build|">Open in 01</button></td></tr>
<tr id="kv-msstatus"><td><b>Weekly status report</b><span class="st pilot">Pilot</span><code>/start-motion:status-report</code></td><td>This week's report page and its PDF in the Drive folder, built from James's builder</td><td>TaskRay time and allocation, Jira or Notion, the calendar, last week's report</td><td><span class="kv-sns"><button type="button" class="kv-sn m" data-go="ms-deliver" title="Open 02 Deliver and Optimize">02</button></span></td><td class="kv-acts"><button type="button" class="kv-btn primary" data-copy="srSkillText">Copy instructions</button><button type="button" class="kv-btn" data-jump="ms-deliver|md-build|">Open in 02</button></td></tr>
'''
page = must_replace(page, '<tr id="kv-tests">', rows + '<tr id="kv-tests">')

ms_assets = '''<div class="kv-h" id="kv-ms"><h3>Managed Services assets</h3><p>From the managed services team's Asset Roadmap, which stays the place the team keeps status and dates. Updated from it in each release.</p></div>
<div class="tbl-wrap"><table class="kv-list"><thead><tr><th>Asset</th><th>Stage</th><th>Status</th><th>Owner</th><th>When</th></tr></thead><tbody>
<tr><td><b>IKT checklist</b></td><td>00, 01</td><td><span class="st live">Available</span></td><td>James, with Roshni</td><td>Now</td></tr>
<tr><td><b>Managed Services Agreement</b></td><td>00</td><td><span class="st pilot">In progress</span></td><td>Sales</td><td>Now</td></tr>
<tr><td><b>Kickoff deck</b> <code>/start-motion:kickoff</code></td><td>01</td><td><span class="st live">Available</span></td><td>Katelin, James</td><td>Live</td></tr>
<tr><td><b>Service charter</b> <code>/start-motion:charter</code></td><td>01</td><td><span class="st pilot">Pilot</span></td><td>Katelin, James</td><td>December</td></tr>
<tr><td><b>Weekly status report</b> <code>/start-motion:status-report</code></td><td>02</td><td><span class="st pilot">Pilot</span></td><td>Katelin, James</td><td>December</td></tr>
<tr><td><b>Intake and Work Board (Jira)</b></td><td>01, 02</td><td><span class="st pilot">In progress</span></td><td>Delivery team</td><td>Q1 2027</td></tr>
<tr><td><b>Discovery readout and story template</b></td><td>02</td><td><span class="st">Planned</span></td><td>Erick, Brandi</td><td>Q1 2027</td></tr>
<tr><td><b>Testing, UAT and acceptance templates</b></td><td>02</td><td><span class="st">Planned</span></td><td>Erick, Brandi</td><td>Q1 2027</td></tr>
<tr><td><b>Development and deployment guide</b></td><td>02</td><td><span class="st">Planned</span></td><td>Erick</td><td>Q1 2027</td></tr>
<tr><td><b>Technical documentation and components glossary</b></td><td>02</td><td><span class="st">Planned</span></td><td>Erick</td><td>Q1 2027</td></tr>
<tr><td><b>Jira migration</b></td><td>02</td><td><span class="st">Planned</span></td><td>Delivery team</td><td>Q2 to Q3 2027</td></tr>
<tr><td><b>Renewal and transition pack</b></td><td>03</td><td><span class="st pilot">In progress</span></td><td>Branden Sorbo, Katelin, James</td><td>January 2027</td></tr>
<tr><td><b>Renew, expand and transition training</b></td><td>03</td><td><span class="st pilot">In progress</span></td><td>Branden, Mia</td><td>Q1 2027</td></tr>
<tr><td><b>Customer Pulse channel</b></td><td>04</td><td><span class="st">Planned</span></td><td>James, Erick</td><td>January 2027</td></tr>
<tr><td><b>Service review and value summary</b></td><td>04</td><td><span class="st pilot">In progress</span></td><td>Branden Sorbo, Katelin, James</td><td>January 2027</td></tr>
<tr><td><b>Account health and org assessment</b></td><td>04</td><td><span class="st">Not set</span></td><td>Delivery</td><td>Q1 2027</td></tr>
<tr><td><b>QBR templates</b></td><td>04</td><td><span class="st pilot">In progress</span></td><td>Sales</td><td>Q1 2027</td></tr>
<tr><td><b>Runbooks and escalation playbook</b></td><td>04</td><td><span class="st">Planned</span></td><td>Delivery</td><td>Q1 2027</td></tr>
<tr><td><b>CSAT for managed services</b></td><td>04</td><td><span class="st">Not set</span></td><td>Brandi O'Brien</td><td>Q1 2027</td></tr>
</tbody></table></div>
'''
page = must_replace(page, '<div class="kv-h" id="kv-agents">', ms_assets + '<div class="kv-h" id="kv-agents">')

open(a.out, 'w', encoding='utf-8').write(page)
print('wrote', a.out, len(page))

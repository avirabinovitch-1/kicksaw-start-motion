"""Checks a release before it goes out, and stamps a new version everywhere it is written.

Check:  python3 -I scripts/release.py                 runs every check, exits 1 if any fails
Stamp:  python3 -I scripts/release.py --set 0.2.4     writes the version into plugin.json, marketplace.json and
                                                      every run-log row, then runs the checks

A release is ready when the checks pass. Then: commit, merge to main, and tag it (git tag v0.2.4 && git push --tags).

The checks, and why each one is here:
  descriptions   a command's description is cut off past 1,024 characters, and the end is where the plain requests
                 that start the command are listed
  versions       plugin.json, marketplace.json and the run-log row in every command say the same version
  commands       every /start-motion:<name> written anywhere in the plugin or the README is a real command
  copies         the copies of the agents and shared files are in step (scripts/sync-agents.py --check)
  cards          the script in every clickable card parses
  builds         the readout and design build scripts run on their example files
  dashes         no em dash in anything the plugin ships
  whats-new      whats-new.json has an entry for this version, with the fields the page needs
"""
import io, json, os, re, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PLUGIN = os.path.join(ROOT, 'plugins', 'start-motion')
SKILLS = os.path.join(PLUGIN, 'skills')
LIMIT = 1024
EM = '\u2014'
TEXT = ('.md', '.html', '.json', '.js', '.css', '.py')
SKIP = ('fonts.json',)

problems = []


def rd(p):
    return io.open(p, encoding='utf-8').read()


def bad(check, msg):
    problems.append((check, msg))


def commands():
    return sorted(d for d in os.listdir(SKILLS) if os.path.isfile(os.path.join(SKILLS, d, 'SKILL.md')))


def shipped():
    for base, _, files in os.walk(PLUGIN):
        for f in files:
            if f.endswith(TEXT) and f not in SKIP:
                yield os.path.join(base, f)


def rel(p):
    return os.path.relpath(p, ROOT)


def version():
    return json.loads(rd(os.path.join(PLUGIN, '.claude-plugin', 'plugin.json')))['version']


def set_version(new):
    if not re.fullmatch(r'\d+\.\d+\.\d+', new):
        sys.exit('--set takes a version like 0.2.4')
    for p in (os.path.join(PLUGIN, '.claude-plugin', 'plugin.json'), os.path.join(ROOT, '.claude-plugin', 'marketplace.json')):
        t, n = re.subn(r'"version": "\d+\.\d+\.\d+"', '"version": "%s"' % new, rd(p))
        if n != 1:
            sys.exit('%s: expected one version line, found %d' % (rel(p), n))
        io.open(p, 'w', encoding='utf-8', newline='').write(t)
    for c in commands():
        p = os.path.join(SKILLS, c, 'SKILL.md')
        t, n = re.subn(r'(Run log · start-motion:[a-z-]+ \(v)\d+\.\d+\.\d+(\))', r'\g<1>%s\2' % new, rd(p))
        if n:
            io.open(p, 'w', encoding='utf-8', newline='').write(t)
    print('version set to %s' % new)


def check_descriptions():
    files = [os.path.join(SKILLS, c, 'SKILL.md') for c in commands()]
    files += [os.path.join(PLUGIN, 'agents', f) for f in sorted(os.listdir(os.path.join(PLUGIN, 'agents')))]
    for p in files:
        m = re.search(r'(?m)^description:\s*(.*)$', rd(p))
        if not m:
            bad('descriptions', '%s has no description' % rel(p))
        elif len(m.group(1)) > LIMIT:
            bad('descriptions', '%s is %d characters; the limit is %d' % (rel(p), len(m.group(1)), LIMIT))


def check_versions():
    v = version()
    mk = json.loads(rd(os.path.join(ROOT, '.claude-plugin', 'marketplace.json')))
    for pl in mk.get('plugins', []):
        if pl.get('version') != v:
            bad('versions', 'marketplace.json says %s; plugin.json says %s' % (pl.get('version'), v))
    for c in commands():
        rows = re.findall(r'Run log · start-motion:([a-z-]+) \(v(\d+\.\d+\.\d+)\)', rd(os.path.join(SKILLS, c, 'SKILL.md')))
        if len(rows) != 1:
            bad('versions', '%s: expected one run-log row, found %d' % (c, len(rows)))
        elif rows[0] != (c, v):
            bad('versions', '%s: run-log row says %s v%s; expected %s v%s' % (c, rows[0][0], rows[0][1], c, v))


def check_commands():
    real = set(commands())
    files = list(shipped()) + [os.path.join(ROOT, 'README.md'), os.path.join(ROOT, 'whats-new.json')]
    for p in files:
        if not os.path.exists(p):
            continue
        for name in set(re.findall(r'/start-motion:([a-z][a-z-]*[a-z])', rd(p))):
            if name not in real:
                bad('commands', '%s names /start-motion:%s, which is not a command' % (rel(p), name))


def check_copies():
    r = subprocess.run([sys.executable, '-I', os.path.join(ROOT, 'scripts', 'sync-agents.py'), '--check'], capture_output=True, text=True)
    if r.returncode != 0:
        bad('copies', (r.stdout + r.stderr).strip().splitlines()[-1] if (r.stdout + r.stderr).strip() else 'sync-agents --check failed')


def check_cards():
    node = subprocess.run(['node', '--version'], capture_output=True, text=True).returncode == 0 if _has('node') else False
    if not node:
        print('  cards: skipped, node is not installed')
        return
    for c in commands():
        ref = os.path.join(SKILLS, c, 'references')
        if not os.path.isdir(ref):
            continue
        for f in sorted(os.listdir(ref)):
            if not f.endswith('.html'):
                continue
            scripts = re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>', rd(os.path.join(ref, f)), re.S)
            for i, s in enumerate(scripts):
                with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as t:
                    t.write(s)
                r = subprocess.run(['node', '--check', t.name], capture_output=True, text=True)
                os.unlink(t.name)
                if r.returncode != 0:
                    line = [l for l in r.stderr.splitlines() if 'Error' in l]
                    bad('cards', '%s/references/%s, script %d: %s' % (c, f, i + 1, line[0] if line else 'does not parse'))


def _has(cmd):
    from shutil import which
    return which(cmd) is not None


def check_builds():
    with tempfile.TemporaryDirectory() as d:
        ds = os.path.join(SKILLS, 'design')
        for ex in ('design-content-example.json', 'design-example-finished.json'):
            out_page = os.path.join(d, ex + '.html')
            r = subprocess.run([sys.executable, '-I', os.path.join(ds, 'scripts', 'build-design.py'),
                                '--template', os.path.join(ds, 'templates', 'Kicksaw Solution Design.template.html'),
                                '--content', os.path.join(ds, 'references', ex),
                                '--out', out_page], capture_output=True, text=True)
            out = r.stdout + r.stderr
            if r.returncode != 0 or not os.path.exists(out_page):
                bad('builds', 'build-design.py failed on %s: %s' % (ex, out.strip()[-200:]))
            elif re.search(r'(?m)^CHECK', out):
                bad('builds', 'build-design.py prints a CHECK on %s: %s' % (ex, re.search(r'(?m)^CHECK.*', out).group(0)[:160]))
        ro, dc = os.path.join(SKILLS, 'readout'), os.path.join(SKILLS, 'discovery-call', 'templates')
        r = subprocess.run([sys.executable, '-I', os.path.join(ro, 'scripts', 'build-readout.py'),
                            '--template', os.path.join(ro, 'templates', 'Kicksaw Solution Readout.template.html'),
                            '--content', os.path.join(ro, 'references', 'content-example.json'),
                            '--workflows', os.path.join(dc, 'Kicksaw Workflow Document.template.html'),
                            '--heard', os.path.join(dc, 'Kicksaw What We Heard.template.html'),
                            '--allow-template', '--out', os.path.join(d, 'readout.html')], capture_output=True, text=True)
        if r.returncode != 0 or not os.path.exists(os.path.join(d, 'readout.html')):
            bad('builds', 'build-readout.py failed on its example: %s' % (r.stdout + r.stderr).strip()[-200:])


def check_dashes():
    for p in shipped():
        # a line that tests for the dash, or lists it among characters a font can draw, is code and not text
        n = sum(l.count(EM) for l in rd(p).splitlines() if ".replace(/[" not in l and "' in raw" not in l)
        if n:
            bad('dashes', '%s has %d em dash%s' % (rel(p), n, '' if n == 1 else 'es'))


def check_whats_new():
    p = os.path.join(ROOT, 'whats-new.json')
    if not os.path.exists(p):
        bad('whats-new', 'whats-new.json is missing')
        return
    try:
        data = json.loads(rd(p))
    except ValueError as e:
        bad('whats-new', 'whats-new.json does not parse: %s' % e)
        return
    entries = data.get('entries', [])
    v = version()
    if not any(e.get('version') == v for e in entries):
        bad('whats-new', 'no entry for version %s' % v)
    real = set(commands())
    for i, e in enumerate(entries):
        where = 'entry %d (%s)' % (i + 1, e.get('date', '?'))
        for k in ('date', 'kind', 'title', 'notice', 'commands'):
            if not e.get(k):
                bad('whats-new', '%s has no %s' % (where, k))
        if e.get('kind') not in ('New', 'Changed', 'Fixed'):
            bad('whats-new', '%s: kind must be New, Changed or Fixed' % where)
        for c in e.get('commands', []):
            if c not in real:
                bad('whats-new', '%s names %s, which is not a command' % (where, c))
        text = ' '.join(str(e.get(k, '')) for k in ('title', 'notice', 'todo'))
        if EM in text:
            bad('whats-new', '%s has an em dash' % where)
        if re.search(r'\bClaude\b', text):
            bad('whats-new', '%s names Claude; the Start Motion page does not' % where)
    dates = [e.get('date', '') for e in entries]
    if dates != sorted(dates, reverse=True):
        bad('whats-new', 'entries are not newest first')


CHECKS = [('descriptions', check_descriptions), ('versions', check_versions), ('commands', check_commands),
          ('copies', check_copies), ('cards', check_cards), ('builds', check_builds), ('dashes', check_dashes),
          ('whats-new', check_whats_new)]

if __name__ == '__main__':
    if '--set' in sys.argv:
        set_version(sys.argv[sys.argv.index('--set') + 1])
    print('Start Motion %s' % version())
    for name, fn in CHECKS:
        before = len(problems)
        fn()
        print('  %-13s %s' % (name, 'ok' if len(problems) == before else 'FAILED'))
    if problems:
        print()
        for check, msg in problems:
            print('  %s: %s' % (check, msg))
        sys.exit(1)
    print('Ready to release.')

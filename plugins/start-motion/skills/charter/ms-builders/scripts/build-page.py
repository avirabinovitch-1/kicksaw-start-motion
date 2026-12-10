# Copy of plugins/start-motion/shared/ms-builders/scripts/build-page.py, written by scripts/sync-agents.py. Do not edit here.
#!/usr/bin/env python3
"""Builds a client's builder page (charter or status report) from the plugin's copy of the builder.
   python3 build-page.py <charter|status> <prefill.json> <out.html>
   prefill.json: {"values":{...},"sources":{...},"notes":[...]} (status also takes "weeks", see its core.js).
   The page is then published as an artifact from <out.html>. Standard library only."""
import json, sys, pathlib
kind, prefill_path, out = sys.argv[1:4]
root = pathlib.Path(__file__).resolve().parent.parent
cfg = json.loads((root.parent / "ms-builders.json").read_text())[kind]
pre = json.loads(pathlib.Path(prefill_path).read_text())
client = (pre.get("values") or {}).get("client", "").strip()
title = (client + " " if client else "") + cfg["page_title"]
safe = lambda s: s.replace("</", "<\\/")
html = (root / kind / "page.template.html").read_text()
for k, v in {"__TITLE__": title, "__BUILDER_VERSION__": cfg["copied_version"],
             "__PREFILL__": safe(json.dumps(pre, ensure_ascii=False)),
             "__FONTS__": (root / "fonts.json").read_text(),
             "__CORE__": (root / kind / "core.js").read_text()}.items():
    html = html.replace(k, v)
pathlib.Path(out).write_text(html)
print(json.dumps({"page": out, "title": title, "bytes": len(html.encode())}))

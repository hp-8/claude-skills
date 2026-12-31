#!/usr/bin/env python3
"""Packs each plugin in .claude-plugin/marketplace.json into dist/<name>.zip for uploading."""
import json
import pathlib
import zipfile

root = pathlib.Path(__file__).resolve().parent.parent
market = json.loads((root / ".claude-plugin/marketplace.json").read_text())
(root / "dist").mkdir(exist_ok=True)
for plugin in market["plugins"]:
    about = {k: plugin[k] for k in ("name", "version", "description")} | {"author": market["owner"]}
    out = root / "dist" / f"{plugin['name']}.zip"
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr(".claude-plugin/plugin.json", json.dumps(about, indent=2))
        for folder in (root / s for s in plugin["skills"]):
            for f in sorted(folder.rglob("*")):
                if f.is_file() and "__pycache__" not in f.parts:
                    z.write(f, pathlib.Path("skills") / folder.name / f.relative_to(folder))
    print(out.relative_to(root), f"{len(plugin['skills'])} skills")

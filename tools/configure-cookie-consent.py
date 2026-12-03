#!/usr/bin/env python3
"""Generate/remove consent entry points in this no-build, bilingual static site."""
import argparse
from pathlib import Path
import re

COOKIE_CONSENT_ENABLED = False
ROOT = Path(__file__).resolve().parents[1]
TAG = '<!-- lumekori-consent --><link rel="stylesheet" href="/assets/consent/ui.css"><script type="module" src="/assets/consent/ui.js"></script><!-- /lumekori-consent -->'
MARKER = re.compile(r'<!-- lumekori-consent -->[^\r\n]*?<!-- /lumekori-consent -->\r?\n?')


def configure(root, enabled, check=False):
    drift = []
    for page in sorted(root.rglob("*.html")):
        parts = page.relative_to(root).parts
        if any(part.startswith(".") or part in ("tools", "node_modules") for part in parts):
            continue
        before = page.read_bytes().decode("utf-8")
        after = MARKER.sub("", before)
        # Production pages share this footer and use the complete document shell.
        eligible = 'class="preview-meta"' in after and not any("preview" in p for p in parts)
        if enabled and eligible:
            if after.count("</body>") != 1:
                raise ValueError(f"Expected one closing body in {page}")
            after = after.replace("</body>", TAG + "</body>", 1)
        if after != before:
            drift.append(page)
            if not check:
                page.write_bytes(after.encode("utf-8"))
    return drift


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    changed = configure(args.root, COOKIE_CONSENT_ENABLED, args.check)
    if args.check and changed:
        print(*changed, sep="\n")
        raise SystemExit("Consent markup differs from configuration.")
    print(f"Consent enabled: {COOKIE_CONSENT_ENABLED}; {len(changed)} page(s) updated.")

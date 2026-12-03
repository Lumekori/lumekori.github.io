#!/usr/bin/env python3
"""Local Chromium smoke and consent scenarios (pip install playwright)."""
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import argparse
import importlib.util
import shutil
import tempfile
import threading

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
KEY = "lumekori:cookie-consent"
spec = importlib.util.spec_from_file_location("configure", ROOT / "tools/configure-cookie-consent.py")
config = importlib.util.module_from_spec(spec)
spec.loader.exec_module(config)


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


@contextmanager
def serve(root):
    http = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=str(root)))
    thread = threading.Thread(target=http.serve_forever, daemon=True)
    thread.start()
    try:
        yield f"http://127.0.0.1:{http.server_port}"
    finally:
        http.shutdown()
        http.server_close()


def context(browser, width, dark):
    return browser.new_context(viewport={"width": width, "height": 810},
                               color_scheme="dark" if dark else "light",
                               reduced_motion="reduce", service_workers="block")


def run(browser, off, on, axe):
    paths = ('/', '/es/', '/products/', '/nao/', '/es/nao/', '/nao/testers/',
             '/es/nao/testers/', '/privacy/', '/support/', '/404.html')
    for width, dark in ((360, False), (768, True), (1440, False)):
        with context(browser, width, dark) as ctx:
            page = ctx.new_page()
            calls = []
            page.on("request", lambda request: calls.append(request.url))
            page.route("**/*", lambda route: route.continue_()
                       if route.request.url.startswith(off) else route.abort())
            for path in paths:
                response = page.goto(off + path, wait_until="load")
                assert response.status == 200, path
                expect(page.locator(".preview-meta")).to_have_count(1)
                expect(page.locator("main")).to_have_count(1)
                expect(page.locator("[data-theme-toggle], [data-lmk-footer-theme-switch]").first).to_be_attached()
                expect(page.locator("[class^=lmk-consent],#preview-cookie-button,#preview-cookie-info")).to_have_count(0)
                assert page.evaluate("(key)=>localStorage.getItem(key)", KEY) is None
                assert not ctx.cookies()
            assert not any("/assets/consent/" in url for url in calls)

    for width, dark, es in ((360, True, True), (768, False, False), (1440, True, False)):
        with context(browser, width, dark) as ctx:
            page = ctx.new_page()
            calls = []
            page.on("request", lambda request: calls.append(request.url))
            ctx.route("**/*", lambda route: route.continue_()
                      if route.request.url.startswith(on) else route.abort())
            root = on + ("/es/" if es else "/")
            page.goto(root)
            notice = page.locator(".lmk-consent-notice")
            expect(notice).to_be_visible()
            assert page.evaluate("(key)=>localStorage.getItem(key)", KEY) is None
            assert not ctx.cookies()
            assert page.evaluate("""() => [...document.querySelectorAll('.lmk-consent-notice .decision')]
              .map(x=>[getComputedStyle(x).backgroundColor,getComputedStyle(x).color].join('/'))
              .every((x,_,a)=>x===a[0])""")
            assert notice.bounding_box()["width"] <= width
            prefs = page.get_by_role("button", name="Preferencias de cookies" if es else "Cookie preferences")
            open_button = notice.get_by_role("button", name="Configurar" if es else "Customize")
            open_button.focus()
            page.keyboard.press("Enter")
            dialog = page.get_by_role("dialog")
            expect(dialog).to_be_visible()
            expect(dialog.get_by_role("button", name="Cerrar" if es else "Close")).to_be_focused()
            assert dialog.bounding_box()["width"] <= width
            expect(dialog.get_by_role("checkbox", name="Necesarias" if es else "Necessary")).to_be_disabled()
            page.keyboard.press("Tab")
            assert page.evaluate("document.activeElement.closest('dialog') !== null")
            if axe:
                page.add_script_tag(path=axe)
                result = page.evaluate("""async () => (await axe.run('.lmk-consent-dialog',
                  {runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(x=>x.id)""")
                assert not result, result
            page.keyboard.press("Escape")
            expect(dialog).to_be_hidden()
            expect(open_button).to_be_focused()
            open_button.press("Enter")
            dialog.get_by_role("checkbox", name="Analítica" if es else "Analytics").check()
            dialog.get_by_role("button", name="Guardar preferencias" if es else "Save preferences").click()
            expect(notice).to_be_hidden()
            record = page.evaluate("(key)=>JSON.parse(localStorage.getItem(key))", KEY)
            assert record["selection"] == dict(necessary=True, preferences=False, analytics=True, advertising=False)
            page.reload()
            expect(notice).to_be_hidden()
            other = ctx.new_page()
            other.goto(root)
            expect(other.locator(".lmk-consent-notice")).to_be_hidden()
            prefs.click()
            expect(dialog.get_by_role("checkbox", name="Analítica" if es else "Analytics")).to_be_checked()
            dialog.get_by_role("button", name="Rechazar opcionales" if es else "Reject optional").click()
            assert other.evaluate("(key)=>JSON.parse(localStorage.getItem(key)).selection.analytics", KEY) is False
            prefs.click()
            dialog.get_by_role("button", name="Aceptar todas" if es else "Accept all").click()
            assert all(page.evaluate("(key)=>JSON.parse(localStorage.getItem(key)).selection", KEY).values())
            page.evaluate("(key)=>localStorage.setItem(key,'corrupt')", KEY)
            page.reload()
            expect(notice).to_be_visible()
            assert not ctx.cookies()
            assert {url.split('/assets/consent/')[-1] for url in calls if '/assets/consent/' in url} == {
                'ui.css', 'ui.js', 'state.js', 'services.js'}
    print("30 disabled route/viewport combinations and 3 enabled flows passed.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--chromium")
    parser.add_argument("--axe", help="Optional path to axe.min.js")
    args = parser.parse_args()
    assert not config.COOKIE_CONSENT_ENABLED
    assert not config.configure(ROOT, False, check=True)
    with tempfile.TemporaryDirectory() as folder:
        enabled = Path(folder) / "test"
        shutil.copytree(ROOT, enabled, ignore=shutil.ignore_patterns(".git", "__pycache__"))
        changed = config.configure(enabled, True)
        assert len(changed) == 36, len(changed)
        assert not config.configure(enabled, True, check=True)
        with serve(ROOT) as off, serve(enabled) as on, sync_playwright() as p:
            browser = p.chromium.launch(executable_path=args.chromium, args=["--no-sandbox"])
            run(browser, off, on, args.axe)
            browser.close()
        assert len(config.configure(enabled, False)) == 36
        assert not config.configure(enabled, False, check=True)


if __name__ == "__main__":
    main()

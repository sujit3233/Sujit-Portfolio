import pathlib
import subprocess
import sys
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
server = subprocess.Popen([sys.executable, "-m", "http.server", "8765", "--bind", "127.0.0.1"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    import time
    import urllib.request
    for _ in range(40):
        try:
            urllib.request.urlopen("http://127.0.0.1:8765/", timeout=1).close()
            break
        except OSError:
            time.sleep(.1)
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for width,height in [(1440,900),(768,1024),(390,844),(320,640)]:
            page = browser.new_page(viewport={"width":width,"height":height})
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.goto("http://127.0.0.1:8765/")
            assert "Sujit" in page.title()
            assert page.locator("h1").inner_text().replace("\n"," ").startswith("Sujit")
            assert page.locator(".portrait img").evaluate("(img) => img.complete && img.naturalWidth > 0")
            assert page.request.get("http://127.0.0.1:8765/assets/resume.pdf").ok
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), f"Horizontal overflow at {width}"
            page.locator("#theme").click()
            assert page.locator("html").get_attribute("data-theme") == "light"
            page.reload()
            assert page.locator("html").get_attribute("data-theme") == "light"
            if width <= 530:
                page.locator("#menu").click()
                assert page.locator("#menu").get_attribute("aria-expanded") == "true"
                page.locator("#navigation a[href='#work']").click()
                assert page.locator("#menu").get_attribute("aria-expanded") == "false"
            assert page.locator("#work article").count() == 5
            page.locator("[data-filter='ai']").click()
            assert page.locator("#work article:visible").count() == 2
            page.locator("[data-filter='all']").click()
            assert page.locator("#work article:visible").count() == 5
            page.locator("[data-command='whoami']").click()
            assert "Sujit Moharkar" in page.locator("#terminal-output").inner_text()
            assert not errors, errors
            page.close()
        browser.close()
    print("Portfolio browser smoke tests passed at 4 viewport sizes.")
finally:
    server.terminate()
    server.wait()

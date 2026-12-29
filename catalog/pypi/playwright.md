---
schema_version: 3
description: Playwright automates Chromium, Firefox and WebKit browsers through a Python API.
description_source: https://pypi.org/pypi/playwright/1.66.1/json
latest_known_version: 1.66.1
latest_known_version_source: https://pypi.org/pypi/playwright/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The page navigation API directs the selected browser to open a URL.
aliases: []
registry: pypi/playwright
id: playwright
name: Playwright for Python
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The browser engine, its version and the visited endpoint determine HTTPS key exchange.
  sources:
    - url: https://raw.githubusercontent.com/microsoft/playwright-python/v1.66.1/README.md
      title: Playwright for Python 1.66.1 README.md
      published: null
      accessed: 2026-12-29
      quote: Playwright is a Python library to automate [Chromium](https://www.chromium.org/Home), [Firefox](https://www.mozilla.org/en-US/firefox/new/) and [WebKit](https://webkit.org/) browsers with a single API.
    - url: https://raw.githubusercontent.com/microsoft/playwright-python/v1.66.1/README.md
      title: Playwright for Python 1.66.1 README.md
      published: null
      accessed: 2026-12-29
      quote: page.goto('http://playwright.dev')
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The selected browser verifies the certificate chain presented by the visited site.
  sources:
    - url: https://raw.githubusercontent.com/microsoft/playwright-python/v1.66.1/README.md
      title: Playwright for Python 1.66.1 README.md
      published: null
      accessed: 2026-12-29
      quote: Playwright is a Python library to automate [Chromium](https://www.chromium.org/Home), [Firefox](https://www.mozilla.org/en-US/firefox/new/) and [WebKit](https://webkit.org/) browsers with a single API.
    - url: https://raw.githubusercontent.com/microsoft/playwright-python/v1.66.1/README.md
      title: Playwright for Python 1.66.1 README.md
      published: null
      accessed: 2026-12-29
      quote: page.goto('http://playwright.dev')
summary: Page navigation uses the selected browser. Its key exchange and certificate signatures depend on the browser and site.
last_verified: 2026-12-29
confidence: unverified
upstream_url: https://github.com/microsoft/playwright-python
dependencies:
  - target: pypi/greenlet
    constraint: <4.0.0,>=3.1.1
    usage: runtime
    source: https://pypi.org/pypi/playwright/1.66.1/json
    basis: declared
---

Page navigation uses the selected browser. Its key exchange and certificate signatures depend on the browser and site.

This assessment covers page navigation. Browser downloads and connections to remote automation servers require separate review.

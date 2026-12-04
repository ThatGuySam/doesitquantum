import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFile, cp, open, readFile, readdir, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const target = resolve(root, process.env.CARGO_TARGET_DIR || "target");
const fixtures = resolve(process.env.SCANNER_PARITY_FIXTURES);
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE
  ? pathToFileURL(resolve(process.env.PLAYWRIGHT_MODULE)).href
  : "playwright-core");
const chromiumPath = process.env.CHROMIUM || "/usr/bin/chromium";
const prefix = "/local-scan/";
const types = new Map([
  ["index.html", "text/html; charset=utf-8"],
  ["scanner.js", "text/javascript; charset=utf-8"],
  ["local-inputs.js", "text/javascript; charset=utf-8"],
  ["scan-worker.js", "text/javascript; charset=utf-8"],
  ["scanner.css", "text/css; charset=utf-8"],
  ["diq_scanner.wasm", "application/wasm"],
]);
const received = [];
const server = createServer(async (request, response) => {
  received.push(`${request.method} ${request.url}`);
  const path = request.url === prefix ? "index.html" : request.url.slice(prefix.length);
  if (request.method !== "GET" || !request.url.startsWith(prefix) || !types.has(path)) {
    response.writeHead(404).end();
    return;
  }
  try {
    const bytes = await readFile(join(target, "web", path));
    response.writeHead(200, {
      "Content-Type": types.get(path),
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    }).end(bytes);
  } catch {
    response.writeHead(500).end();
  }
});
await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
const url = `http://127.0.0.1:${server.address().port}${prefix}`;
let browser;
try {
  browser = await chromium.launch({ executablePath: chromiumPath, headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  const requests = [];
  const pageErrors = [];
  context.on("request", request => {
    if (/^https?:/.test(request.url())) requests.push(`${request.method()} ${request.url()}`);
  });
  page.on("websocket", socket => requests.push(socket.url()));
  page.on("pageerror", error => pageErrors.push(error.message));

  await page.goto(url);
  await state(page, "ready");
  const initial = [...received];
  assert.equal(initial.length, types.size, JSON.stringify(initial));
  assert.ok(initial.some(line => line.endsWith("diq_scanner.wasm")));
  const blockedDirective = await page.evaluate(async () => {
    const blocked = new Promise(resolve => document.addEventListener(
      "securitypolicyviolation", event => resolve(event.effectiveDirective), { once: true },
    ));
    void fetch("./csp-probe").catch(() => {});
    return Promise.race([blocked, new Promise(resolve => setTimeout(() => resolve(null), 1000))]);
  });
  assert.equal(blockedDirective, "connect-src");
  assert.deepEqual(received, initial);
  const netStart = requests.length;

  const compared = [];
  for (const name of ["blind", "formats", "tables", "ntt", "Fixture.app"]) {
    const folder = name === "Fixture.app";
    const paths = folder ? [name] : (await readdir(join(fixtures, name)))
      .sort().map(file => join(name, file));
    const expected = native(paths, folder);
    const report = await pick(page, paths.map(path => join(fixtures, path)), folder);
    assert.deepEqual(report, expected, name);
    compared.push(...report.files);
  }

  // Test a drop with file-derived sentinels in both the name and content.
  const sentinelPath = "private-path-8f19a7f4.bin";
  const sentinelBytes = new TextEncoder().encode("private-content-96e748b1");
  await writeFile(join(fixtures, sentinelPath), sentinelBytes);
  const dataTransfer = await page.evaluateHandle(({ path, bytes }) => {
    const transfer = new DataTransfer();
    transfer.items.add(new File([new Uint8Array(bytes)], path));
    return transfer;
  }, { path: sentinelPath, bytes: [...sentinelBytes] });
  await page.locator("#drop-zone").dispatchEvent("drop", { dataTransfer });
  assert.deepEqual(await completed(page), native([sentinelPath]));
  await dataTransfer.dispose();

  const large = await makeLargeFixture();
  const largePath = join(fixtures, large);
  const largeReport = await pick(page, [largePath]);
  assert.deepEqual(largeReport, native([large]));
  const findings = largeReport.files[0].findings;
  assert.equal(findings.filter(finding => finding.matched === "ML-KEM-768").length, 1);
  assert.ok(findings.some(finding => finding.matched === "OpenSSL 3.6.5"));
  assert.equal(findings.filter(finding => finding.matched === "ML-DSA-65").length, 0);
  const { wasmMemoryBytes, largestRead } = await page.locator("#results").evaluate(node => node.dataset);
  assert.ok(Number(wasmMemoryBytes) <= 64 * 1024 * 1024);
  assert.equal(Number(largestRead), 256 * 1024);

  const largeBundle = "LargeFixture.app";
  const bundlePath = join(fixtures, largeBundle);
  await cp(join(fixtures, "Fixture.app"), bundlePath, { recursive: true });
  await copyFile(largePath, join(bundlePath, "Contents", "MacOS", "test-bin"));
  const bundleReport = await dropDirectory(page, bundlePath);
  assert.deepEqual(bundleReport, native([largeBundle], true));
  const bundleMemory = Number(await page.locator("#results").getAttribute("data-wasm-memory-bytes"));
  assert.ok(bundleMemory <= 64 * 1024 * 1024);

  // Force the next scan to run with Chromium offline. Cancel as soon as the
  // worker begins reading, then start a fresh scan with the retained assets.
  await context.setOffline(true);
  await page.evaluate(() => {
    const status = document.querySelector("#status");
    const observer = new MutationObserver(() => {
      if (status.dataset.state !== "reading") return;
      observer.disconnect();
      document.querySelector("#cancel").click();
    });
    observer.observe(status, { attributes: true });
  });
  await page.locator("#file-input").setInputFiles([largePath]);
  await state(page, "cancelled");
  assert.equal(await page.locator("#results").isVisible(), false);
  assert.deepEqual(await pick(page, [join(fixtures, "formats/key.der")]), native(["formats/key.der"]));
  assert.deepEqual(pageErrors, []);
  assert.deepEqual(requests.slice(netStart), []);
  assert.deepEqual(received.slice(initial.length), []);

  console.log(`Chromium ${browser.version()}: CLI/Wasm JSON parity for ${compared.length + bundleReport.files.length + 2} records.`);
  console.log(`After initialization: 0 Chromium HTTP(S)/WebSocket requests, 0 server requests.`);
  console.log(`60 MiB ELF: max read ${largestRead} bytes, Wasm linear memory ${wasmMemoryBytes} bytes. Large dropped bundle: ${bundleMemory} bytes Wasm linear memory. Offline cancel and rescan passed.`);
} finally {
  try {
    await browser?.close();
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
}

async function state(page, value) {
  await page.locator(`#status[data-state="${value}"]`).waitFor({ timeout: 15_000 });
}

async function completed(page) {
  await state(page, "complete");
  return JSON.parse(await page.locator("#report").textContent());
}

async function pick(page, paths, folder = false) {
  await page.locator(folder ? "#folder-input" : "#file-input").setInputFiles(folder ? paths[0] : paths);
  return completed(page);
}

async function dropDirectory(page, path) {
  const session = await page.context().newCDPSession(page);
  const zone = await page.locator("#drop-zone").boundingBox();
  const target = {
    x: zone.x + zone.width / 2,
    y: zone.y + zone.height / 2,
    data: { files: [path], items: [], dragOperationsMask: 1 },
  };
  try {
    for (const type of ["dragEnter", "dragOver", "drop"]) {
      await session.send("Input.dispatchDragEvent", { type, ...target });
    }
    return await completed(page);
  } finally {
    await session.detach();
  }
}

function native(paths, folder = false) {
  const report = JSON.parse(execFileSync(join(target, "debug/diq-scanner"), ["--json", "--", ...paths], {
    cwd: fixtures,
    maxBuffer: 16 * 1024 * 1024,
  }));
  if (!folder) {
    // The file picker exposes basenames. The CLI labels use the invoked paths.
    for (const file of report.files) {
      const path = file.path;
      const basename = path.split("/").at(-1);
      file.path = basename;
      for (const row of [...file.findings, ...file.metadata, ...file.coverage]) {
        const loc = row.location || row;
        loc.component = basename + loc.component.slice(path.length);
        if (row.wording) row.wording = row.wording.replace(path, basename);
      }
      file.partial = file.partial.map(note => note.replace(path, basename));
    }
  }
  return report;
}

async function makeLargeFixture() {
  const slab = join(fixtures, "stream-slab");
  const fd = await open(slab, "w");
  try {
    await fd.truncate(60 * 1024 * 1024);
    for (const [position, marker] of [
      [256 * 1024 - 5, "ML-KEM-768"],
      [512 * 1024 - 7, "prefix-ML-DSA-65"],
      [768 * 1024 - 10, "OpenSSL 3.6.5"],
      [1024 * 1024, "private-content-96e748b1"],
    ]) {
      await fd.write(Buffer.from(marker), 0, marker.length, position);
    }
  } finally {
    await fd.close();
  }
  const name = "private-large-950ad76b.elf";
  execFileSync("objcopy", [
    "--add-section", `.rodata.scan=${slab}`,
    "--set-section-flags", ".rodata.scan=alloc,readonly,contents",
    join(fixtures, "ntt/decoy"), join(fixtures, name),
  ]);
  return name;
}

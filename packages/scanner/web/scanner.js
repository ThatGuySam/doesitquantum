import { droppedRoots, listPicked, readDropped } from "./local-inputs.js";

const files = document.querySelector("#file-input");
const folder = document.querySelector("#folder-input");
const dropZone = document.querySelector("#drop-zone");
const status = document.querySelector("#status");
const cancel = document.querySelector("#cancel");
const results = document.querySelector("#results");
const findings = document.querySelector("#findings");
const output = document.querySelector("#report");

let assets;
let active;

function setStatus(state, text) {
  status.dataset.state = state;
  status.textContent = text;
}

async function loadAsset(name, read) {
  const response = await fetch(new URL(name, import.meta.url), {
    credentials: "omit",
    redirect: "error",
  });
  if (!response.ok) throw new Error(`Could not load ${name}.`);
  return read(response);
}

async function loadScanner() {
  const [module, workerSource] = await Promise.all([
    loadAsset("./diq_scanner.wasm", async response => WebAssembly.compile(await response.arrayBuffer())),
    loadAsset("./scan-worker.js", response => response.text()),
  ]);
  // The Worker is made from the loaded bytes and inherits the page's CSP.
  // Restarting it after cancellation needs neither fetch nor a fresh page.
  const policy = document.createElement("meta");
  policy.httpEquiv = "Content-Security-Policy";
  policy.content = "connect-src 'none'";
  document.head.append(policy);
  const workerURL = URL.createObjectURL(new Blob([workerSource], { type: "text/javascript" }));
  assets = { module, workerURL };
  files.disabled = false;
  folder.disabled = false;
  setStatus("ready", "Ready to scan.");
}

function stop() {
  if (!active) return;
  active.controller.abort();
  active.worker?.terminate();
  active = undefined;
  cancel.disabled = true;
}

function addFinding(message) {
  const item = document.createElement("li");
  item.textContent = message.replace(/[\u0000-\u001f\u007f-\u009f\u061c\u200e\u200f\u2028-\u202e\u2066-\u2069]/gu,
    char => `\\u{${char.codePointAt(0).toString(16)}}`);
  findings.append(item);
}

function render(message) {
  const { report } = message;
  const maxVisible = 100;
  for (const file of report.files) {
    for (const wording of [
      ...file.findings.map(finding => finding.wording),
      ...file.partial,
      ...(file.conclusion ? [file.conclusion] : []),
    ]) {
      if (findings.childElementCount >= maxVisible) break;
      addFinding(wording);
    }
  }
  output.textContent = JSON.stringify(report, null, 2);
  results.hidden = false;
  results.dataset.wasmMemoryBytes = message.wasmMemoryBytes;
  results.dataset.largestRead = message.largestRead;
  setStatus("complete", `Scan complete. ${report.files.length} report records.`);
}

async function scan(collect) {
  if (!assets) return;
  stop();
  const run = { controller: new AbortController() };
  active = run;
  cancel.disabled = false;
  results.hidden = true;
  findings.replaceChildren();
  output.textContent = "";
  setStatus("collecting", "Reading the selected paths…");
  try {
    const entries = await collect(run.controller.signal);
    if (active !== run) return;
    if (!entries.length) {
      stop();
      setStatus("ready", "Choose files or a folder to scan.");
      return;
    }
    run.worker = new Worker(assets.workerURL, { name: "diq-scanner" });
    run.worker.onmessage = ({ data }) => {
      if (active !== run) return;
      if (data.type === "started") {
        setStatus("reading", "Scanning local file bytes…");
      } else if (data.type === "progress") {
        setStatus("reading", `Scanned ${data.files} file records…`);
      } else {
        stop();
        if (data.type === "result") render(data);
        else setStatus("error", data.message);
      }
    };
    run.worker.onerror = () => {
      if (active !== run) return;
      stop();
      setStatus("error", "The local scanner stopped before completing the scan.");
    };
    setStatus("scanning", "Starting local scan…");
    run.worker.postMessage({ module: assets.module, entries });
  } catch (error) {
    if (active !== run) return;
    stop();
    setStatus("error", error.message || "Could not read the selected paths.");
  }
}

for (const picker of [files, folder]) {
  picker.addEventListener("change", () => {
    const selected = picker.files;
    void scan(() => listPicked(selected));
    picker.value = "";
  });
}

for (const name of ["dragenter", "dragover", "dragleave", "drop"]) {
  document.addEventListener(name, event => {
    // Prevent the browser from navigating to a dropped file.
    if (!event.dataTransfer?.types.includes("Files")) return;
    event.preventDefault();
    if (name === "dragover") event.dataTransfer.dropEffect = assets ? "copy" : "none";
    if (name === "dragenter") dropZone.dataset.over = "";
    if (name === "dragleave" || name === "drop") delete dropZone.dataset.over;
    if (name === "drop" && assets) {
      const roots = droppedRoots(event.dataTransfer);
      void scan(signal => readDropped(roots, signal));
    }
  });
}

cancel.addEventListener("click", () => {
  stop();
  setStatus("cancelled", "Scan cancelled.");
});

loadScanner().catch(() => setStatus("error", "Could not load the local scanner."));

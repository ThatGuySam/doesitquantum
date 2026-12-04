const MAX_RECORDS = 16_384;
const MAX_REPORT_BYTES = 16 * 1024 * 1024;
const MAX_READ_BYTES = 256 * 1024;
const MAX_PATH_BYTES = 4096;
const encoder = new TextEncoder();
const decoder = new TextDecoder("utf-8", { fatal: true });

self.onmessage = async ({ data: { module, entries } }) => {
  try {
    let file;
    let pathBytes;
    let path;
    const byPath = new Map(entries.filter(entry => entry.file).map(entry => [entry.path, entry.file]));
    let largestRead = 0;
    const reader = new FileReaderSync();
    const instance = await WebAssembly.instantiate(module, {
      scanner_host: {
        read_at(offset, dest, length) {
          try {
            if (!file || length > MAX_READ_BYTES || offset + length > file.size) return 0;
            largestRead = Math.max(length, largestRead);
            const data = reader.readAsArrayBuffer(file.slice(offset, offset + length));
            if (data.byteLength !== length) return 0;
            memory(dest, length).set(new Uint8Array(data));
            return 1;
          } catch {
            return 0;
          }
        },
        bundle_executable_exists(ptr, len) {
          const name = decoder.decode(memory(ptr, len));
          return Number(byPath.has(`${path}/Contents/MacOS/${name}`));
        },
        read_path(dest, length) {
          if (pathBytes.length !== length) return 0;
          memory(dest, length).set(pathBytes);
          return 1;
        },
      },
    });
    const api = instance.exports;
    const memory = (ptr, len) => new Uint8Array(api.memory.buffer, ptr, len);
    const readOutput = () => {
      const length = api.scanner_output_len();
      return { value: JSON.parse(decoder.decode(memory(api.scanner_output_ptr(), length))), length };
    };
    if (!api.scanner_init()) throw new Error("Could not initialize the scanner rules.");
    const { value: report } = readOutput();
    self.postMessage({ type: "started" });
    let records = 0;
    let reportBytes = 0;
    for (const entry of entries) {
      const isBundle = entry.directory && /.+\.app$/i.test(entry.path.split("/").at(-1));
      if (entry.directory && !isBundle && !entry.empty) continue;
      if (records >= MAX_RECORDS || reportBytes >= MAX_REPORT_BYTES) {
        report.files.push(skipped(entry.path, "remaining scan paths", "scan report limit reached"));
        break;
      }
      if (entry.skip) {
        report.files.push(skipped(entry.path, entry.skip.region, entry.skip.detail));
        records += 2;
        continue;
      }
      if (entry.directory && !isBundle) {
        report.files.push(emptyDirectory(entry.path));
        records += 2;
        continue;
      }
      ({ path, file } = entry);
      pathBytes = encoder.encode(path);
      if (pathBytes.length > MAX_PATH_BYTES) {
        report.files.push(skipped("Long input path", "input path", "path byte limit reached"));
        records += 2;
        continue;
      }
      if (isBundle) file = byPath.get(`${path}/Contents/Info.plist`);
      const ok = isBundle
        ? api.scanner_bundle(BigInt(file?.size ?? -1), pathBytes.length)
        : api.scanner_file(BigInt(file.size), pathBytes.length);
      if (!ok) {
        throw new Error("Could not read a scanner report.");
      }
      const { value: output, length } = readOutput();
      if (reportBytes + length > MAX_REPORT_BYTES) {
        report.files.push(skipped(path, "remaining scan paths", "scan report byte limit reached"));
        break;
      }
      reportBytes += length;
      records += 1 + output.findings.length + output.coverage.length + output.metadata.length;
      report.files.push(output);
      if (entry.empty) {
        report.files.push(emptyDirectory(path));
        records += 2;
      }
      file = undefined;
      self.postMessage({ type: "progress", files: report.files.length });
    }
    self.postMessage({ type: "result", report, largestRead, wasmMemoryBytes: api.memory.buffer.byteLength });
  } catch (error) {
    self.postMessage({ type: "error", message: error instanceof Error ? error.message : "Scan failed." });
  }
};

function skipped(path, region, detail) {
  return {
    path, format: null, findings: [], metadata: [],
    coverage: [{ component: path, architecture: null, region, offset: null, length: null, state: "skipped", detail }],
    conclusion: "No post-quantum evidence found in the files inspected. Support is unknown.",
    partial: [`Scan incomplete. ${path} (${region}) could not be inspected. Support is unknown.`],
  };
}

function emptyDirectory(path) {
  const output = skipped(path, "directory entries", "no accessible entries");
  output.format = "directory";
  output.coverage[0].state = "absent";
  output.partial = [];
  return output;
}

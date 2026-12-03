import { test, expect } from "bun:test"
import { spawnSync } from "node:child_process"
import { mkdtempSync, readFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

const linuxTest = test.skipIf(process.platform !== "linux")
const cli = join(import.meta.dir, "../src/cli.ts")
const fixture = join(import.meta.dir, "fixtures/app")

function traceBun(args: string[]) {
  const dir = mkdtempSync(join(tmpdir(), "doesitquantum-offline-"))
  try {
    const log = join(dir, "network.log")
    const run = spawnSync(
      process.env.STRACE ?? "strace",
      // A socketpair used for local subprocess I/O does not open a network endpoint.
      ["-f", "-qq", "-e", "trace=socket,connect", "-e", "signal=none", "-o", log, process.execPath, ...args],
      { cwd: fixture, encoding: "utf8", timeout: 15_000 },
    )
    if (run.error) throw run.error
    const trace = readFileSync(log, "utf8")
    return { status: run.status, stderr: run.stderr, trace: trace.trim() }
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

const offlineCommands = [
  { args: [], status: 0 },
  { args: ["help"], status: 0 },
  { args: ["--help"], status: 0 },
  { args: ["scan", ".", "--json"], status: 0 },
  { args: ["local", "--json"], status: 0 },
  { args: ["show", "openssl"], status: 0 },
  { args: ["list"], status: 0 },
  { args: ["list", "fully", "--json"], status: 0 },
  { args: ["validate"], status: 0 },
  { args: ["invalid-command"], status: 2 },
  { args: ["host"], status: 2 },
  { args: ["ssh"], status: 2 },
  { args: ["host", "https://example.invalid/"], status: 2 },
  { args: ["ssh", "localhost:65536"], status: 2 },
]

for (const { args, status } of offlineCommands) {
  linuxTest(`CLI opens no sockets for ${args.join(" ") || "no arguments"}`, () => {
    const result = traceBun([cli, ...args])
    expect(result.status, result.stderr).toBe(status)
    expect(result.trace).toBe("")
  }, 20_000)
}

linuxTest("the socket trace detects a loopback listener", () => {
  const result = traceBun([
    "--eval",
    'Bun.listen({ hostname: "127.0.0.1", port: 0, socket: { data() {} } }).stop(true)',
  ])
  expect(result.status, result.stderr).toBe(0)
  expect(result.trace).toMatch(/socket\(AF_INET/)
})

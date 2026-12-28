import { test, expect } from "bun:test"
import { spawnSync } from "node:child_process"
import { mkdtempSync, readFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

const tracer = Bun.which(process.env.STRACE ?? "strace")
const requireTrace = process.env.REQUIRE_SOCKET_TRACE === "1" || process.env.STRACE !== undefined
if (process.platform === "linux" && requireTrace && tracer === null) {
  throw new Error("The Linux socket test requires strace. Install it or set STRACE to its executable.")
}
const linuxTest = test.skipIf(process.platform !== "linux" || tracer === null)
const cli = join(import.meta.dir, "../src/cli.ts")
const fixture = join(import.meta.dir, "fixtures/app")

function unexpectedSocketCalls(trace: string, allowLocalNameService: boolean): string[] {
  return trace.split("\n").filter((line) => {
    // Ignore tracer messages such as a process detaching. Syscall starts are logged with their arguments.
    if (!/\b(?:socket|connect)\(/.test(line)) return false
    if (allowLocalNameService) {
      // glibc can consult the local name-service cache when a tool looks up its user.
      if (/\bsocket\(AF_UNIX,/.test(line)) return false
      if (/\bconnect\(.*sa_family=AF_UNIX, sun_path="\/(?:var\/)?run\/nscd\/socket"/.test(line)) {
        return false
      }
    }
    return true
  })
}

function traceBun(args: string[]) {
  const dir = mkdtempSync(join(tmpdir(), "doesitquantum-offline-"))
  try {
    const log = join(dir, "network.log")
    const run = spawnSync(
      tracer ?? "strace",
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
  { args: ["observe", "../observation.jsonl", "--json"], status: 0 },
  { args: ["show", "tool/openssl"], status: 0 },
  { args: ["show", "openssl"], status: 2 },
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
  linuxTest(`CLI opens no network sockets for ${args.join(" ") || "no arguments"}`, () => {
    const result = traceBun([cli, ...args])
    expect(result.status, result.stderr).toBe(status)
    expect(unexpectedSocketCalls(result.trace, args[0] === "local")).toEqual([])
  }, 20_000)
}

linuxTest("the socket trace detects a loopback listener", () => {
  const result = traceBun([
    "--eval",
    'Bun.listen({ hostname: "127.0.0.1", port: 0, socket: { data() {} } }).stop(true)',
  ])
  expect(result.status, result.stderr).toBe(0)
  expect(unexpectedSocketCalls(result.trace, true).join("\n")).toMatch(/socket\(AF_INET/)
})

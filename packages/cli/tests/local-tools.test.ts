import { expect, test } from "bun:test"
import { mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

const cli = join(import.meta.dir, "../src/cli.ts")

function run(path: string, ...args: string[]) {
  const result = Bun.spawnSync({
    cmd: [process.execPath, "--no-env-file", "--no-install", cli, ...args],
    env: { PATH: path, GOTOOLCHAIN: "auto" },
    stdout: "pipe", stderr: "pipe",
  })
  return { code: result.exitCode, out: result.stdout.toString(), err: result.stderr.toString() }
}

test.skipIf(process.platform === "win32")("local checks use successful tool versions and scope the host-key guidance", () => {
  const dir = mkdtempSync(join(tmpdir(), "diq-tool-fixture-"))
  try {
    const command = (name: string, script: string) =>
      writeFileSync(join(dir, name), "#!/bin/sh\n" + script + "\n", { mode: 0o700 })
    command("ssh", "echo OpenSSH_10.6p1 >&2")
    command("openssl", "echo OpenSSL 3.5.3")
    command("go", 'test "$GOTOOLCHAIN" = local && echo go version go1.27.5')
    command("node", "echo 22.0 && exit 1")
    const ok = run(dir, "local")
    expect(ok.code).toBe(0)
    expect(ok.out).toContain("openssh-client 10.6")
    expect(ok.out).toContain("compatible server signing key")
    expect(ok.out).toContain("go 1.27.5")
    expect(ok.out).toContain("openssl 3.5.3")
    expect(ok.out).not.toContain("nodejs")
    command("ssh", "echo OpenSSH_10.6p1 >&2 && exit 1")
    const failed = run(dir, "local")
    expect(failed.code).toBe(0)
    expect(failed.out).not.toContain("openssh-client")
    expect(failed.out).not.toContain("server signing key")
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}, 30000)

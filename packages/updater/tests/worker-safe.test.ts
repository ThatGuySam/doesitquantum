import { expect, test } from "bun:test"
import { join } from "node:path"

const absent = /^(?:node:|bun:|bun$|fs(?:\/|$)|child_process(?:\/|$))/
const core = new URL("../src/core/", import.meta.url).pathname

test("every updater core module bundles for a browser without runtime-specific imports or globals", async () => {
  const entrypoints = [...new Bun.Glob("**/*.ts").scanSync(core)].map((path) => join(core, path))
  expect(entrypoints).toContain(join(core, "index.ts"))
  const transpiler = new Bun.Transpiler({ loader: "ts" })
  for (const file of entrypoints) {
    const code = await Bun.file(file).text()
    expect(transpiler.scanImports(code).filter(({ path }) => absent.test(path))).toEqual([])
    expect(code).not.toMatch(/\b(?:process|Buffer|Bun)\b/)
  }
  const bundle = await Bun.build({
    entrypoints, target: "browser", naming: "[dir]/[name].js",
    plugins: [{
      name: "reject runtime-specific imports",
      setup(build) {
        build.onResolve({ filter: absent }, ({ path }) => {
          throw new Error(`Runtime-specific import: ${path}`)
        })
      },
    }],
  })
  expect(bundle.success).toBe(true)
})

// The Workers runtime throws on redirect: "error". This stand-in does the same for every core fetch path.
function workerdFetch(respond: (url: URL, init?: RequestInit) => Response, seen: { url: string; redirect?: string }[] = []) {
  return async (input: string | URL | Request, init?: RequestInit) => {
    if (init?.redirect === "error") throw new TypeError('Invalid redirect value, must be one of "follow" or "manual"')
    if (init?.redirect !== "manual") throw new Error(`core fetch must set redirect: "manual" (${String(input)})`)
    seen.push({ url: String(input), redirect: init.redirect })
    return respond(new URL(String(input)), init)
  }
}

test("no core module asks for a redirect mode the Workers runtime rejects", async () => {
  for (const path of new Bun.Glob("**/*.ts").scanSync(core)) {
    expect([path, /redirect\s*:\s*["'](?:error|follow)["']/.test(await Bun.file(join(core, path)).text())]).toEqual([path, false])
  }
})

test("every fetching core path runs against the Workers redirect rules and refuses redirects", async () => {
  const { HttpClient } = await import("../src/core/http")
  const { dockerClient } = await import("../src/core/sources/docker")
  const { dohResolver } = await import("../src/core/dns-over-https")
  const { importObservations } = await import("../src/core/commands/observe-import")
  const { emptyTlsState } = await import("../src/core/tls-state")
  const deps = (respond: (url: URL) => Response, seen?: { url: string }[]) =>
    ({ fetch: workerdFetch(respond, seen), now: () => 0, wait: async () => {} })

  const ok = await new HttpClient(deps(() => new Response("{}"))).get("https://registry.npmjs.org/x", (text) => text)
  expect("value" in ok && ok.value).toBe("{}")
  const moved = await new HttpClient(deps(() => new Response(null, { status: 301, headers: { Location: "https://evil.example/" } })))
    .get("https://registry.npmjs.org/x", (text) => text)
  expect("error" in moved && moved.error.status).toBe(301)

  const seen: { url: string }[] = []
  const blob = "https://registry-1.docker.io/v2/library/x/blobs/sha256:00"
  const docker = dockerClient(deps((url) => url.hostname === "registry-1.docker.io"
    ? new Response(null, { status: 307, headers: { Location: "https://production.cloudflare.docker.com/blob" } })
    : new Response("layer"), seen))
  const followed = await docker.bytes(blob, {}, 100)
  expect("value" in followed).toBe(true)
  expect(seen.map(({ url }) => new URL(url).hostname)).toEqual(["registry-1.docker.io", "production.cloudflare.docker.com"])
  const twice = dockerClient(deps((url) => new Response(null, { status: 302,
    headers: { Location: url.hostname === "registry-1.docker.io" ? "https://production.cloudflare.docker.com/a" : "https://evil.example/" } })))
  const refused = await twice.bytes(blob, {}, 100)
  expect("error" in refused && refused.error.status).toBe(302)
  const offList = dockerClient(deps(() => new Response(null, { status: 307, headers: { Location: "https://evil.example/" } })))
  await expect(offList.bytes(blob, {}, 100).then((result) => "error" in result ? result.error.message : "ok"))
    .resolves.toContain("Unrecognized Docker blob redirect")

  const signal = new AbortController().signal
  expect(await dohResolver(workerdFetch(() => Response.json({ Status: 0, Answer: [{ type: 1, data: "8.8.8.8" }] })))("a.example.com", signal))
    .toBe("8.8.8.8")
  await expect(dohResolver(workerdFetch(() => new Response(null, { status: 302 })))("a.example.com", signal)).rejects.toThrow()

  const source = "https://does-it-quantum-tls-observer.example.workers.dev/v1/observations"
  const input = { catalog: [], config: { targets: [], opt_out: [] }, state: emptyTlsState(), history: new Map(), source, date: "2026-12-10" }
  const empty = await importObservations(input, { fetch: workerdFetch(() => Response.json({ observations: [], cursor: 0, more: false,
    generation: "0123456789abcdef0123456789abcdef" })), now: () => 0 })
  expect(empty.changes.map(({ op }) => op)).toEqual(["write-file"])
  await expect(importObservations(input, { fetch: workerdFetch(() => new Response(null, { status: 307 })), now: () => 0 }))
    .rejects.toThrow("HTTP 307")
})

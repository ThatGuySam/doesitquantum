import { expect, test } from "bun:test"
import { discoverApps, discoverStoreApps, type RunResult } from "../src/core"
import { applyChange } from "../src/core/patch"
import apple from "./fixtures/apple-charts.json"
import stores from "./fixtures/desktop-mobile-charts.json"

const date = "2026-12-10"
const replay = { now: () => Date.parse(date), wait: async () => {} }

function listing(result: RunResult, registry: string) {
  const change = result.changes.find((change) => change.op === "add-entry" && change.entry.registry === registry)
  if (change?.op !== "add-entry") throw new Error(`Missing ${registry}`)
  const { entry } = change
  expect(entry.key_exchange.status).toBe("unknown")
  expect(entry.signatures.status).toBe("unknown")
  expect(entry.summary).toMatch(/key exchange and signature/i)
  const rendered = applyChange(undefined, change)
  if (rendered.state !== "changed") throw new Error("Expected rendered entry")
  expect(rendered.text.split("\n---\n")[1]?.trimStart().startsWith(entry.summary)).toBe(true)
  return entry
}

test("describes the platform-specific Apple lookup without transferring a mobile version to Mac", async () => {
  const result = await discoverApps({ catalog: [], date, options: { store: "mas" } }, {
    ...replay, fetch: async (request) => String(request) === apple.mac.final_url ? Response.json(apple.mac.body)
      : Response.json({ results: Object.values(apple.lookups).map(({ body }) => body) }),
  })
  const mac = listing(result, "mac-app-store/462054704")
  expect(mac.summary).toContain("macOS 15.0")
  expect(mac.summary).toContain("16.115.3")
  const shared = listing(result, "mac-app-store/310633997")
  expect(shared.summary).toContain("iOS")
  expect(shared.summary).not.toContain("26.48.74")
  expect(shared.latest_known_version).toBeNull()
})

test("distinguishes a matched Windows product with no version from an omitted product", async () => {
  const result = await discoverStoreApps({ catalog: [], date, options: { store: "winget", count: 4 } }, {
    ...replay, fetch: async (request) => String(request) === stores.windows.url ? new Response(stores.windows.body)
      : Response.json({ Products: [{ ProductId: "9PLM9XGG6VKS" }, stores.catalog.body.Products[3]] }),
  })
  const found = listing(result, "microsoft-store/9PLM9XGG6VKS")
  expect(found.latest_known_version).toBeNull()
  expect(found.latest_known_version_source).toContain("displaycatalog.mp.microsoft.com")
  expect(found.latest_known_version_checked).toBe(date)
  const missing = listing(result, "microsoft-store/9P6K58THS811")
  expect(missing.latest_known_version_source).toBeNull()
  expect(missing.latest_known_version_checked).toBeNull()
  const grouped = listing(result, "microsoft-store/9NCBCSZSJRSB")
  expect(grouped.summary).toContain("Windows")
  expect(grouped.summary).toContain(grouped.latest_known_version!)
})

test("identifies a Play package without assigning a release or deriving a transport", async () => {
  const result = await discoverStoreApps({ catalog: [], date, options: { store: "play", count: 3 } }, {
    ...replay, fetch: async () => new Response(stores.play.body),
  })
  const app = listing(result, "play/com.openai.chatgpt")
  expect(app.summary).toContain("com.openai.chatgpt")
  expect(app.latest_known_version_checked).toBeNull()
})

test("uses the Apple listing ID when minimum OS metadata cannot be quoted as a version", async () => {
  const app = apple.lookups["6753807741"].body
  const result = await discoverApps({ catalog: [], date, options: { store: "ios", count: 1 } }, {
    ...replay, fetch: async (request) => String(request) === apple.ios.final_url ? Response.json(apple.ios.body)
      : Response.json({ results: [{ ...app, minimumOsVersion: "18.0\n\n## Fixture" }] }),
  })
  const entry = listing(result, "app-store/6753807741")
  expect(entry.summary).toContain("6753807741")
  expect(entry.summary).not.toContain("Fixture")
})

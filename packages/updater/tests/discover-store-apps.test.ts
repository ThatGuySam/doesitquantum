import { expect, test } from "bun:test"
import { discoverStoreApps, encodeChanges } from "../src/core"
import fixtures from "./fixtures/desktop-mobile-charts.json"

const date = "2026-12-10"
const replay = {
  now: () => Date.parse(date),
  wait: async () => {},
  fetch: async (request: string | URL | Request) => {
    const url = new URL(String(request))
    if (url.href === fixtures.play.url) return new Response(fixtures.play.body)
    if (url.href === fixtures.windows.url) return new Response(fixtures.windows.body)
    expect(url.origin + url.pathname).toBe("https://displaycatalog.mp.microsoft.com/v7.0/products")
    const ids = url.searchParams.get("bigIds")?.split(",")
    return Response.json({ Products: fixtures.catalog.body.Products.filter(({ ProductId }) => ids?.includes(ProductId)) })
  },
}

test("replays the ranked US Play chart without inventing versions", async () => {
  const input = { catalog: [], date, options: { store: "play" as const, count: 3 } }
  const result = await discoverStoreApps(input, replay)
  expect(result.errors).toEqual([])
  const entries = result.changes.filter((change) => change.op === "add-entry")
  expect(entries).toHaveLength(3)
  expect(entries.find(({ key }) => key === "android-apps/com.openai.chatgpt")?.entry).toMatchObject({
    latest_known_version: null, registry: "play/com.openai.chatgpt",
    distributions: [{ platform: "android", store: "play", id: "com.openai.chatgpt" }],
  })
  expect(encodeChanges((await discoverStoreApps(input, replay)).changes)).toBe(encodeChanges(result.changes))
})

test("joins a ranked Microsoft Store build to the reviewed desktop group and keeps catalog identity", async () => {
  const input = { catalog: [], date, options: { store: "winget" as const, count: 4 } }
  const initial = await discoverStoreApps(input, replay)
  expect(initial.errors).toEqual([])
  const spotify = initial.changes.find((change) => change.op === "add-entry" && change.key === "desktop-apps/spotify")
  const chatgpt = initial.changes.find((change) => change.op === "add-entry" && change.key === "desktop-apps/chatgpt")
  expect(chatgpt).toMatchObject({ entry: { latest_known_version: "26.1201.5006.0" } })
  if (spotify?.op !== "add-entry") throw new Error("Missing Spotify")
  const mac = spotify.entry.distributions?.find(({ platform }) => platform === "macos")
  if (!mac) throw new Error("Missing reviewed Mac distribution")
  const catalog = [{ ...spotify, text: "", entry: { ...spotify.entry, distributions: [mac], registry: `${mac.store}/${mac.id}` } }]
  const second = await discoverStoreApps({ ...input, catalog }, replay)
  expect(second.changes.find(({ key }) => key === spotify.key)).toMatchObject({ op: "set", fields: {
    distributions: [mac, { platform: "windows", store: "microsoft-store", id: "9NCBCSZSJRSB" }], registry: `${mac.store}/${mac.id}`,
  } })
  expect(second.changes.find((change) => change.op === "write-file")?.content).toContain(spotify.key)
})

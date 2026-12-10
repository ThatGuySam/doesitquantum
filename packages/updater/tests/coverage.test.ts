import { expect, test } from "bun:test"
import { entryFile, entryKey, parseEntryFields } from "../../../scripts/entry-text"
import type { Entry } from "../../../scripts/schema"
import { catalogCoverage } from "../src/core/commands/coverage"
import type { CatalogInput } from "../src/core/types"

const base = parseEntryFields(await Bun.file(new URL("./fixtures/catalog/npm/axios.md", import.meta.url)).text()).entry

function item(fields: Partial<Entry>): CatalogInput {
  const entry = { ...base, ...fields }
  return { entry, path: entryFile(entry), key: entryKey(entry), text: "" }
}

test("reports each command and counts each catalog entry once", () => {
  const catalog = [
    item({ id: "axios", ecosystem: "npm", registry: "npm/axios" }),
    item({ id: "curl", ecosystem: "tool", registry: undefined,
      latest_known_version_source: "https://api.github.com/repos/curl/curl/releases/latest" }),
    item({ id: "openssl", ecosystem: "tool", registry: undefined,
      latest_known_version_source: "https://openssl-library.org/source/" }),
    item({ id: "com.fireapps.marquis.yapexperience", ecosystem: "ios-apps", registry: "app-store/6753807741", distributions: [{ platform: "ios", store: "app-store", id: "6753807741", url: "https://apps.apple.com/app/id6753807741" }] }),
    item({ id: "crypto/tls", ecosystem: "go", registry: "go/crypto/tls" }),
    item({ id: "unsupported", ecosystem: "tool", registry: undefined }),
  ]
  const result = catalogCoverage(catalog)
  expect(result.counts).toEqual({ entries: catalog.length, automated: 4, agent: 2 })
  expect(result.commands).toEqual({ "update versions": 2, "update dependencies": 3, "discover apps": 1 })
  expect(result.ecosystems.tool).toEqual({ entries: 3, automated: 2, agent: 1 })
  expect(result.entries).toEqual([
    { key: "go/crypto/tls", commands: ["agent"] },
    { key: "ios-apps/com.fireapps.marquis.yapexperience", commands: ["discover apps"] },
    { key: "npm/axios", commands: ["update versions", "update dependencies"] },
    { key: "tool/curl", commands: ["update versions", "update dependencies"] },
    { key: "tool/openssl", commands: ["update dependencies"] },
    { key: "tool/unsupported", commands: ["agent"] },
  ])
  expect(Object.values(result.ecosystems).reduce((total, { entries }) => total + entries, 0)).toBe(catalog.length)
  expect(catalogCoverage(catalog.toReversed())).toEqual(result)
})

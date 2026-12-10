import { expect, test } from "bun:test"
import { entryFile, parseEntryFields, renderEntry } from "../scripts/entry-text"

test("entry parsing and rendering bundle without runtime-specific imports", async () => {
  const result = await Bun.build({
    entrypoints: [new URL("../scripts/entry-text.ts", import.meta.url).pathname],
    target: "browser",
    plugins: [{
      name: "reject runtime-specific imports",
      setup(build) {
        build.onResolve({ filter: /^(?:node:|bun:|bun$|fs(?:\/|$)|child_process(?:\/|$))/ }, ({ path }) => {
          throw new Error(`Runtime-specific import: ${path}`)
        })
      },
    }],
  })
  expect(result.success).toBe(true)
})

test("renders an entry that round-trips through the pure parser", async () => {
  const text = await Bun.file(new URL("../catalog/npm/axios.md", import.meta.url)).text()
  const { entry } = parseEntryFields(text)
  expect(entryFile(entry)).toBe("catalog/npm/axios.md")
  expect(parseEntryFields(renderEntry(entry))).toEqual({ entry, warnings: [] })
})

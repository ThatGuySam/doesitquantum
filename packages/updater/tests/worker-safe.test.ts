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

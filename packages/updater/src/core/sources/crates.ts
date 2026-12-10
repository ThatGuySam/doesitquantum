import { compareVersions } from "../version"
import { matchPackage, record, release, type Release, type ReleaseSource } from "./release"

export function sparseCrateUrl(name: string): string {
  const key = name.toLowerCase()
  const prefix = key.length >= 4 ? `${key.slice(0, 2)}/${key.slice(2, 4)}` : key.length === 3 ? `3/${key[0]}` : key.length
  return `https://index.crates.io/${prefix}/${encodeURIComponent(key)}`
}

export const cratesLatest: ReleaseSource = (client, name) => client.get(
  sparseCrateUrl(name),
  (body): Release => {
    let latest: string | undefined
    let prerelease: string | null = null
    for (const line of body.trim().split("\n")) {
      const row = record(JSON.parse(line))
      matchPackage("crates", name, row.name)
      if (typeof row.yanked !== "boolean") throw new Error("Missing yank status in sparse index")
      if (row.yanked) continue
      const candidate = release(row.vers)
      if (candidate.skipped) {
        prerelease = candidate.version
        continue
      }
      if (!latest || (compareVersions(candidate.version, latest) ?? 0) > 0) latest = candidate.version
    }
    if (latest) return { version: latest }
    return prerelease ? { version: prerelease, skipped: "prerelease" } : { version: null, skipped: "yanked" }
  },
  "text/plain, application/json",
)

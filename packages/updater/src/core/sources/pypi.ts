import { isRecord } from "../../../../../scripts/schema"
import { matchPackage, record, release, type ReleaseSource } from "./release"

export const pypiLatest: ReleaseSource = (client, name) => client.get(
  `https://pypi.org/pypi/${encodeURIComponent(name)}/json`,
  (body) => {
    const data = record(JSON.parse(body))
    const info = record(data.info)
    matchPackage("pypi", name, info.name)
    const candidate = release(info.version)
    if (candidate.skipped) return candidate
    if (!Array.isArray(data.urls)) throw new Error("Project metadata is missing its release files")
    if (!data.urls.some((file) => isRecord(file) && file.yanked === false)) {
      return { version: candidate.version, skipped: "yanked" }
    }
    return candidate
  },
)

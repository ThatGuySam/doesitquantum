import { matchPackage, record, release, type ReleaseSource } from "./release"

export const rubygemsLatest: ReleaseSource = (client, name) => client.get(
  `https://rubygems.org/api/v1/gems/${encodeURIComponent(name)}.json`,
  (body) => {
    const row = record(JSON.parse(body))
    matchPackage("rubygems", name, row.name)
    return release(row.version)
  },
)

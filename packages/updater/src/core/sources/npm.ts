import { matchPackage, record, release, type ReleaseSource } from "./release"

export const npmLatest: ReleaseSource = (client, name) => client.get(
  `https://registry.npmjs.org/${encodeURIComponent(name)}/latest`,
  (body) => {
    const row = record(JSON.parse(body))
    matchPackage("npm", name, row.name)
    return release(row.version)
  },
)

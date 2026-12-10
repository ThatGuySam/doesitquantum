import { isCatalogId } from "../../../../../scripts/identity"
import { record, release, type ReleaseSource } from "./release"

function goEscape(part: string) {
  return part.replace(/[A-Z]/g, (letter) => `!${letter.toLowerCase()}`)
}

export function goModuleUrl(name: string) {
  if (!isCatalogId(name, "go") || !/^[a-z0-9.-]+\.[a-z0-9-]+\//i.test(name)) {
    throw new Error(`Invalid Go module path: ${name}`)
  }
  return `https://proxy.golang.org/${name.split("/").map(goEscape).join("/")}`
}

export const goLatest: ReleaseSource = (client, name) => client.get(
  `${goModuleUrl(name)}/@latest`,
  (body) => release(record(JSON.parse(body)).Version),
)

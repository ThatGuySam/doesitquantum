import { entryFile } from "../../../../../scripts/entry-text"
import type { DirectDependency } from "../../../../../scripts/product"
import { calendarDate, type Capability, type Entry } from "../../../../../scripts/schema"
import { dockerClient, imageName, inspectImage, officialImages, RESERVED_IMAGES, type ImageInspection } from "../sources/docker"
import { compareText, type AddEntryChange, type Evidence, type RunDeps, type RunInput, type RunResult } from "../types"

const ECOSYSTEM = "docker-images"
const HELLO_WORLD_DIGEST = "sha256:d1a8d0a4eeb63aff09f5f34d4d80505e0ba81905f36158cc3970d8e07179e59e"
const HELLO_WORLD_RECIPE: Evidence = {
  url: "https://raw.githubusercontent.com/docker-library/hello-world/3981a44a531e7c844d844e12cbbda232d10d5dfb/amd64/Dockerfile",
  retrieved_at: "2026-12-10T02:33:01.897Z",
}

export function proposeImage(name: string, image: ImageInspection, date: string): AddEntryChange {
  const local = name === "hello-world" && image.digest === HELLO_WORLD_DIGEST
  const capability: Capability = {
    status: local ? "not-applicable" : "unknown", since_version: null, algorithm: null, note: "", sources: [],
  }
  const summary = local ? "The scratch image runs a local hello-world program." :
    "Post-quantum TLS for the default Linux/amd64 image has not been verified."
  const dependencies: DirectDependency[] = image.packageEvidence ? [...image.installed ?? []].map(([target, constraint]) => ({
    target, constraint, basis: "bundled-observed", usage: "runtime", source: image.packageEvidence!.url,
  })) : []
  const entry: Entry = {
    schema_version: 3, id: name, ecosystem: ECOSYSTEM, name: `${name} (Docker image)`, kind: "software",
    parent: null, vendor: null, aliases: [], registry: `docker-hub/library/${name}`, upstream_url: `https://hub.docker.com/_/${name}`,
    description: null, description_source: null,
    latest_known_version: image.digest ? `latest@${image.digest}` : null,
    latest_known_version_source: image.manifest.url, latest_known_version_checked: date,
    key_exchange: capability, signatures: capability, last_verified: date, status_changed: date, summary,
    confidence: local ? "secondary" : "unverified", uses_public_key_crypto: local ? "no" : "indirect",
    applicability: local ? { value: "not-applicable", reason_code: "no-network-no-public-key", reason: summary } :
      { value: "applicable", reason_code: "unreviewed", reason: "The default image's workload and TLS settings need review." },
    ...(image.installed ? { dependencies } : {}),
  }
  const body = local ? `${summary} [Pinned Dockerfile](${HELLO_WORLD_RECIPE.url}).` :
    [summary, image.inspectionNote].filter(Boolean).join("\n\n")
  return { op: "add-entry", key: `${ECOSYSTEM}/${name}`, path: entryFile(entry), entry, body, method: "docker-official-images",
    evidence: local ? [...image.evidence, HELLO_WORLD_RECIPE] : image.evidence,
    changelog: { type: "added", summary: "Add the Docker Official Image with its default Linux/amd64 scope." } }
}

export async function discoverImages(input: RunInput<{ image?: string }>, deps: RunDeps): Promise<RunResult> {
  const { date, limit = 20, cursor, catalog } = input
  const name = input.options?.image
  const offset = cursor === undefined ? 0 : Number(cursor)
  if (!calendarDate(date) || !Number.isSafeInteger(offset) || offset < 0 ||
    !Number.isSafeInteger(limit) || limit < 1 || limit > 100 || (name !== undefined && !imageName.test(name))) {
    throw new Error("Expected a Docker Official Image name, valid date, numeric cursor and limit 1–100")
  }
  const client = dockerClient(deps)
  const result: RunResult = { changes: [], skipped: [], errors: [], cursor: null, sources_succeeded: 0 }
  let names: string[]
  if (name) names = [name]
  else {
    const page = Math.floor(offset / 100) + 1
    const roster = await officialImages(client, page)
    if ("error" in roster) {
      result.errors.push(roster.error)
      return result
    }
    result.sources_succeeded++
    const start = offset % 100
    names = roster.value.names.slice(start, start + limit)
    // A page can shrink between sweeps. Its successor is still reachable past the old offset.
    if (start + names.length < roster.value.names.length) result.cursor = String(offset + names.length)
    else if (roster.value.more) result.cursor = String(page * 100)
  }
  const existing = new Set(catalog.flatMap(({ entry, key }) => [
    key, entry.registry, ...(entry.aliases ?? []), ...(entry.versions ?? []).map(({ registry }) => registry),
  ]))
  for (const name of names) {
    const key = `${ECOSYSTEM}/${name}`
    if (RESERVED_IMAGES.has(name)) {
      result.skipped.push({ key, reason: "reserved empty base image with no manifest to pull" })
      continue
    }
    if (existing.has(key) || existing.has(`docker-hub/library/${name}`)) {
      result.skipped.push({ key, reason: "already cataloged" })
      continue
    }
    const response = await inspectImage(client, name)
    if ("error" in response) result.errors.push(response.error)
    else {
      if ("skipped" in response.value) result.skipped.push({ key, reason: response.value.skipped })
      else {
        result.changes.push(proposeImage(name, response.value, date))
        existing.add(key)
      }
      result.sources_succeeded++
    }
  }
  result.changes.sort((a, b) => compareText(a.path, b.path))
  return result
}

import { expect, test } from "bun:test"
import { discoverImages } from "../src/core"
import { proposeImage } from "../src/core/commands/discover-images"
import { sha256 } from "../src/core/http"
import packages from "./fixtures/docker-packages.json"

const date = "2026-12-10"
const encoder = new TextEncoder()
const digest = async (body: Uint8Array<ArrayBuffer>) => `sha256:${await sha256(body)}`

function archive(files: Record<string, string>): Uint8Array<ArrayBuffer> {
  const bytes = new Uint8Array((Object.keys(files).length * 2 + 2) * 512)
  let offset = 0
  for (const [path, contents] of Object.entries(files)) {
    const data = encoder.encode(contents)
    bytes.set(encoder.encode(path), offset)
    bytes.set(encoder.encode(data.length.toString(8).padStart(11, "0")), offset + 124)
    bytes[offset + 156] = 48
    bytes.set(data, offset + 512)
    offset += 1024
  }
  return bytes
}

for (const [distro, files] of Object.entries(packages)) {
  test(`discovers a content-addressed ${distro} image and its installed TLS package`, async () => {
    const layer = Uint8Array.from(Bun.gzipSync(archive(files)))
    const config = encoder.encode(JSON.stringify({ os: "linux", architecture: "amd64" }))
    const layerHash = await digest(layer)
    const configHash = await digest(config)
    const manifest = encoder.encode(JSON.stringify({
      config: { digest: configHash, size: config.length, mediaType: "application/vnd.oci.image.config.v1+json" },
      layers: [{ digest: layerHash, size: layer.length, mediaType: "application/vnd.oci.image.layer.v1.tar+gzip" }],
    }))
    const manifestHash = await digest(manifest)
    const base = `https://registry-1.docker.io/v2/library/${distro}`
    const receipts: Record<string, BodyInit> = {
      [`${base}/manifests/latest`]: JSON.stringify({ manifests: [
        { digest: manifestHash, size: manifest.length, mediaType: "application/vnd.oci.image.manifest.v1+json",
          platform: { os: "linux", architecture: "amd64" } },
        { digest: manifestHash, size: manifest.length, mediaType: "application/vnd.oci.image.manifest.v1+json",
          platform: { os: "linux", architecture: "arm64" } },
        { digest: manifestHash, size: manifest.length, mediaType: "application/vnd.oci.image.manifest.v1+json",
          platform: { os: "unknown", architecture: "unknown" } },
      ] }),
      [`${base}/manifests/${manifestHash}`]: manifest,
      [`${base}/blobs/${configHash}`]: config,
      [`${base}/blobs/${layerHash}`]: layer,
    }
    const result = await discoverImages({ catalog: [], date, options: { image: distro } }, {
      now: () => Date.parse(date), wait: async () => {},
      fetch: async (url, init) => {
        if (String(url).startsWith("https://auth.docker.io/token?")) return Response.json({ token: "fixture-pull-token" })
        expect(new Headers(init?.headers).get("authorization")).toBe("Bearer fixture-pull-token")
        const body = receipts[String(url)]
        if (!body) throw new Error("Missing registry receipt")
        return new Response(body)
      },
    })
    expect(result.errors).toEqual([])
    const change = result.changes[0]
    expect(change).toMatchObject({ op: "add-entry", key: `docker-images/${distro}`, entry: {
      registry: `docker-hub/library/${distro}`, latest_known_version: `latest@${manifestHash}`,
      key_exchange: { status: "unknown" },
      dependencies: [
        { target: "tool/openssl", constraint: distro === "alpine" ? "3.5.10-r0" : "3.5.10-1~deb13u1", basis: "bundled-observed" },
        { target: `os/${distro}`, constraint: distro === "alpine" ? "3.25.0" : "13", basis: "bundled-observed" },
      ],
    } })
  })
}

test("restricts the reviewed scratch exception to the exact hello-world manifest", () => {
  const manifest = { url: "https://registry-1.docker.io/v2/library/hello-world/manifests/latest", retrieved_at: `${date}T00:00:00Z` }
  const image = { digest: "sha256:d1a8d0a4eeb63aff09f5f34d4d80505e0ba81905f36158cc3970d8e07179e59e", manifest, evidence: [manifest] }
  expect(proposeImage("hello-world", image, date).entry.applicability?.value).toBe("not-applicable")
  expect(proposeImage("hello-world", { ...image, digest: `sha256:${"0".repeat(64)}` }, date).entry.applicability?.value).toBe("applicable")
})

test("skips the reserved scratch image without asking the registry for a manifest", async () => {
  const roster = "https://hub.docker.com/v2/namespaces/library/repositories?page_size=100&page=1&ordering=-pull_count"
  const requests: string[] = []
  const deps = {
    now: () => Date.parse(date), wait: async () => {},
    fetch: async (url: string | URL | Request) => {
      requests.push(String(url))
      if (String(url) !== roster) return new Response(null, { status: 404 })
      return Response.json({ next: null, results: [{ name: "scratch", namespace: "library" }] })
    },
  }
  const listed = await discoverImages({ catalog: [], date }, deps)
  expect(listed).toEqual({ changes: [], errors: [], cursor: null, sources_succeeded: 1,
    skipped: [{ key: "docker-images/scratch", reason: "reserved empty base image with no manifest to pull" }] })
  expect(requests).toEqual([roster])
  const named = await discoverImages({ catalog: [], date, options: { image: "scratch" } }, deps)
  expect(named.errors).toEqual([])
  expect(named.skipped.map(({ key }) => key)).toEqual(["docker-images/scratch"])
  expect(requests).toEqual([roster])
})

const linuxManifest = (architecture: string) => ({
  digest: "sha256:" + "a".repeat(64), size: 420, mediaType: "application/vnd.oci.image.manifest.v1+json",
  platform: { os: "linux", architecture },
})

async function discoverIndex(manifests: unknown[]) {
  const requests: string[] = []
  const result = await discoverImages({ catalog: [], date, options: { image: "clefos" } }, {
    now: () => Date.parse(date), wait: async () => {},
    fetch: async (url) => {
      requests.push(String(url))
      if (String(url).startsWith("https://auth.docker.io/")) return Response.json({ token: "fixture" })
      return Response.json({ manifests })
    },
  })
  expect(requests).toHaveLength(2)
  expect(result.changes).toEqual([])
  return result
}

test("reports a non-amd64 index as an explicit skip without reading image layers", async () => {
  const result = await discoverIndex([linuxManifest("s390x")])
  expect(result.errors).toEqual([])
  expect(result.skipped).toEqual([{ key: "docker-images/clefos", reason: "no Linux/amd64 image in the latest platform index" }])
})

test("does not treat ambiguous or incomplete image indexes as unsupported platforms", async () => {
  const amd = linuxManifest("amd64")
  for (const manifests of [
    [], [amd, amd], [{}], [linuxManifest("unknown")], [{ ...linuxManifest("s390x"), digest: "broken" }],
    [amd, {}], [{ ...amd, mediaType: "application/octet-stream" }],
    [{ ...amd, platform: { ...amd.platform, variant: false } }], [{ ...amd, platform: { ...amd.platform, variant: "v3" } }],
  ]) {
    const result = await discoverIndex(manifests)
    expect(result.errors).toHaveLength(1)
    expect(result.skipped).toEqual([])
  }
})

test("skips a retired Docker catalog alias without pulling its manifest", async () => {
  const manifest = { url: "https://registry-1.docker.io/v2/library/new-name/manifests/latest", retrieved_at: `${date}T00:00:00Z` }
  const current = proposeImage("new-name", { manifest, evidence: [manifest], digest: linuxManifest("amd64").digest }, date)
  current.entry.aliases = ["docker-images/old-name"]
  let requests = 0
  const result = await discoverImages({ catalog: [{ ...current, text: "" }], date, options: { image: "old-name" } }, {
    wait: async () => {}, fetch: async () => { requests++; return new Response(null, { status: 404 }) },
  })
  expect(requests).toBe(0)
  expect(result.skipped).toEqual([{ key: "docker-images/old-name", reason: "already cataloged" }])
})

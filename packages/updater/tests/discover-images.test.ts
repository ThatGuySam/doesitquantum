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
  expect(proposeImage("hello-world", image, date).entry.applicability.value).toBe("not-applicable")
  expect(proposeImage("hello-world", { ...image, digest: `sha256:${"0".repeat(64)}` }, date).entry.applicability.value).toBe("applicable")
})

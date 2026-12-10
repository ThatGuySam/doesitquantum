import { isRecord } from "../../../../../scripts/schema"
import { HttpClient, type SourceResult } from "../http"
import type { Evidence, RunDeps } from "../types"
import { installedCrypto, layerMetadata, type LayerMetadata } from "./docker-layers"

const HUB = "https://hub.docker.com/v2/namespaces/library/repositories"
const REGISTRY = "https://registry-1.docker.io/v2"
const ACCEPT = [
  "application/vnd.oci.image.index.v1+json", "application/vnd.oci.image.manifest.v1+json",
  "application/vnd.docker.distribution.manifest.list.v2+json", "application/vnd.docker.distribution.manifest.v2+json",
].join(", ")
const compressedLimit = 8 * 1024 * 1024
const digestPattern = /^sha256:[a-f0-9]{64}$/

export const imageName = /^[a-z0-9]+(?:[._-][a-z0-9]+)*$/

export function officialImages(client: HttpClient, page: number) {
  return client.get(`${HUB}?page_size=100&page=${page}&ordering=-pull_count`, (text) => {
    const body: unknown = JSON.parse(text)
    if (!isRecord(body) || !Array.isArray(body.results)) throw new Error("Expected Docker Hub Official Images listing")
    return { more: typeof body.next === "string", names: body.results.map((row: unknown) => {
      if (!isRecord(row) || typeof row.name !== "string" || !imageName.test(row.name) || row.namespace !== "library") {
        throw new Error("Expected a Docker Official Image name")
      }
      return row.name
    }) }
  })
}

function jsonObject(text: string): Record<string, unknown> {
  const value: unknown = JSON.parse(text)
  if (!isRecord(value)) throw new Error("Expected a JSON object")
  return value
}

function descriptor(value: unknown) {
  if (!isRecord(value) || typeof value.digest !== "string" || !digestPattern.test(value.digest) ||
    typeof value.size !== "number" || !Number.isSafeInteger(value.size) || value.size < 0 || typeof value.mediaType !== "string") {
    throw new Error("Invalid Docker image descriptor")
  }
  return { digest: value.digest, size: value.size, mediaType: value.mediaType }
}

export interface ImageInspection {
  digest: string
  manifest: Evidence
  packageEvidence?: Evidence
  installed?: Map<string, string>
  inspectionNote?: string
  evidence: Evidence[]
}

function verifyDigest(result: { evidence: Evidence }, expected: string) {
  if (`sha256:${result.evidence.sha256}` !== expected) throw new Error("Docker response digest does not match its descriptor")
}

export function dockerClient(deps: RunDeps): HttpClient {
  return new HttpClient({ ...deps, fetch: async (request, init) => {
    const url = new URL(String(request))
    if (url.origin !== "https://registry-1.docker.io" || !url.pathname.includes("/blobs/")) return deps.fetch(request, init)
    const response = await deps.fetch(request, { ...init, redirect: "manual" })
    if (response.status !== 307 && response.status !== 302) return response
    await response.body?.cancel()
    let location: URL
    try {
      location = new URL(response.headers.get("location") ?? "")
    } catch {
      throw new Error("Unrecognized Docker blob redirect")
    }
    if (location.protocol !== "https:" || location.username || location.password || location.port ||
      !["production.cloudflare.docker.com", "docker-images-prod.6aa30f8b08e16409b46e0173d6de2f56.r2.cloudflarestorage.com",
        "production.cloudfront.docker.com"].includes(location.hostname)) throw new Error("Unrecognized Docker blob redirect")
    // One allowlisted hop only. A further redirect is returned as a non-ok response and refused.
    return deps.fetch(location, { signal: init?.signal, redirect: "manual" })
  } })
}

export async function inspectImage(client: HttpClient, name: string): Promise<SourceResult<ImageInspection>> {
  if (!imageName.test(name)) throw new Error("Expected an Official Image repository name")
  const base = `${REGISTRY}/library/${name}`
  const url = `${base}/manifests/latest`
  try {
    const token = await client.get(`https://auth.docker.io/token?service=registry.docker.io&scope=repository:library/${name}:pull`,
      (text) => {
        const { token } = jsonObject(text)
        if (typeof token !== "string" || !token) throw new Error("Docker Registry did not issue a pull token")
        return token
      })
    if ("error" in token) return token
    const headers = { Authorization: `Bearer ${token.value}` }
    const top = await client.get(url, jsonObject, ACCEPT, headers)
    if ("error" in top) return top
    let manifest = top
    let digest = `sha256:${top.evidence.sha256}`
    if (Array.isArray(top.value.manifests)) {
      const candidates = top.value.manifests.filter((item: unknown) => isRecord(item) && isRecord(item.platform) &&
        item.platform.os === "linux" && item.platform.architecture === "amd64" && !item.platform.variant)
      if (candidates.length !== 1) throw new Error("Expected exactly one Linux/amd64 manifest")
      digest = descriptor(candidates[0]).digest
      const platform = await client.get(`${base}/manifests/${digest}`, jsonObject, ACCEPT, headers)
      if ("error" in platform) return platform
      verifyDigest(platform, digest)
      manifest = platform
    }
    const config = descriptor(manifest.value.config)
    const image = await client.get(`${base}/blobs/${config.digest}`, jsonObject, "application/json", headers)
    if ("error" in image) return image
    verifyDigest(image, config.digest)
    if (image.value.os !== "linux" || image.value.architecture !== "amd64" || !Array.isArray(manifest.value.layers)) {
      throw new Error("Expected a Linux/amd64 image config and its layers")
    }
    const evidence = [...new Set([top.evidence, manifest.evidence, image.evidence])]
    const value: ImageInspection = { digest, manifest: manifest.evidence, evidence }
    const layers = manifest.value.layers.map(descriptor)
    if (layers.reduce((sum, layer) => sum + layer.size, 0) > compressedLimit) {
      value.inspectionNote = "The image exceeds the bounded layer inspection budget."
    } else {
      const metadata: LayerMetadata = new Map()
      try {
        for (const layer of layers) {
          if (!/\.(?:tar|tar\+gzip|tar\.gzip)$/.test(layer.mediaType)) throw new Error("Unsupported image layer media type")
          const blob = await client.bytes(`${base}/blobs/${layer.digest}`, headers, compressedLimit)
          if ("error" in blob) throw new Error(blob.error.message)
          verifyDigest(blob, layer.digest)
          if (blob.value.length !== layer.size) throw new Error("Docker layer size does not match its descriptor")
          for (const [path, content] of await layerMetadata(blob.value, layer.mediaType.endsWith("gzip"))) metadata.set(path, content)
          evidence.push(blob.evidence)
        }
        value.installed = installedCrypto(metadata)
        value.packageEvidence = manifest.evidence
      } catch (error) {
        value.inspectionNote = error instanceof Error ? error.message : String(error)
      }
    }
    return { value, evidence: manifest.evidence }
  } catch (error) {
    return { error: { host: "registry-1.docker.io", url, status: null, message: error instanceof Error ? error.message : String(error) } }
  }
}

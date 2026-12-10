const DPKG = "var/lib/dpkg/status"
const APK = "lib/apk/db/installed"
const SYSTEM_PATHS = [DPKG, APK, "usr/lib/os-release", "etc/os-release"]
const TAR_BLOCK = 512
const MAX_EXPANDED = 24 * 1024 * 1024
const MAX_METADATA_FILE = 2 * 1024 * 1024
const decoder = new TextDecoder()

// null denotes a path hidden by an OCI whiteout.
export type LayerMetadata = Map<string, string | null>

export async function layerMetadata(layer: Uint8Array<ArrayBuffer>, gzipped: boolean): Promise<LayerMetadata> {
  const source = new Blob([layer]).stream()
  const reader = (gzipped ? source.pipeThrough(new DecompressionStream("gzip")) : source).getReader()
  const bytes = new Uint8Array(MAX_EXPANDED)
  let length = 0
  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      if (length + value.length > MAX_EXPANDED) throw new Error("Image layer exceeds the expanded inspection limit")
      bytes.set(value, length)
      length += value.length
    }
  } finally {
    await reader.cancel().catch(() => {})
    reader.releaseLock()
  }
  const metadata: LayerMetadata = new Map()
  const hidden = new Set<string>()
  const field = (start: number, width: number) => decoder.decode(bytes.subarray(start, start + width)).split("\0")[0] ?? ""
  let nextName: string | undefined
  for (let offset = 0; offset + TAR_BLOCK <= length;) {
    if (bytes.subarray(offset, offset + TAR_BLOCK).every((byte) => byte === 0)) {
      for (const path of hidden) if (!metadata.has(path)) metadata.set(path, null)
      return metadata
    }
    const name = field(offset, 100)
    const prefix = field(offset + 345, 155)
    const path = (nextName ?? (prefix ? `${prefix}/${name}` : name)).replace(/^(?:\.\/|\/)+/, "")
    nextName = undefined
    const sizeField = field(offset + 124, 12).trim()
    const size = /^[0-7]+$/.test(sizeField) ? Number.parseInt(sizeField, 8) : NaN
    const start = offset + TAR_BLOCK
    if (!Number.isSafeInteger(size) || start + size > length) throw new Error("Invalid image tar entry size")
    const type = bytes[offset + 156]
    offset = start + Math.ceil(size / TAR_BLOCK) * TAR_BLOCK
    if (type === 76 || type === 120) {
      if (size > MAX_METADATA_FILE) throw new Error("Tar path metadata exceeds the inspection limit")
      const text = field(start, size)
      nextName = type === 76 ? text : /^\d+ path=(.+)$/m.exec(text)?.[1]
      continue
    }
    const slash = path.lastIndexOf("/") + 1
    const directory = path.slice(0, slash)
    const file = path.slice(slash)
    if (file.startsWith(".wh.")) {
      const deleted = directory + file.slice(4)
      for (const target of SYSTEM_PATHS) {
        if (file === ".wh..wh..opq" ? target.startsWith(directory) :
          target === deleted || target.startsWith(deleted + "/")) hidden.add(target)
      }
    }
    if (!SYSTEM_PATHS.includes(path)) continue
    if (size > MAX_METADATA_FILE) throw new Error("Image package metadata exceeds the inspection limit")
    metadata.set(path, type === 0 || type === 48 ? field(start, size) : null)
  }
  throw new Error("Incomplete image tar layer")
}

export function installedCrypto(metadata: LayerMetadata) {
  const packages = new Map<string, string>()
  for (const stanza of (metadata.get(DPKG) ?? "").split(/\r?\n\r?\n/)) {
    const name = /^Package: (\S+)$/m.exec(stanza)?.[1]
    const version = /^Version: (\S+)$/m.exec(stanza)?.[1]
    if (name && version && /^Status: install ok installed$/m.test(stanza)) packages.set(name, version)
  }
  for (const stanza of (metadata.get(APK) ?? "").split(/\r?\n\r?\n/)) {
    const name = /^P:(\S+)$/m.exec(stanza)?.[1]
    const version = /^V:(\S+)$/m.exec(stanza)?.[1]
    if (name && version) packages.set(name, version)
  }
  const edges = new Map<string, string>()
  for (const [name, version] of packages) {
    const target = /^(?:libssl(?:\d[\w.-]*)?|openssl)$/.test(name) ? "tool/openssl" :
      /^libgnutls(?:\d[\w.-]*)?$/.test(name) ? "tool/gnutls" :
      /^(?:libressl|libtls[\d.]*)$/.test(name) ? "tool/libressl" : null
    if (target && !edges.has(target)) edges.set(target, version)
  }
  const os = metadata.get("etc/os-release") ?? metadata.get("usr/lib/os-release") ?? ""
  const distro = /^ID="?([a-z][a-z0-9-]*)"?$/m.exec(os)?.[1]
  const version = /^VERSION_ID="?([a-z0-9][a-z0-9._-]*)"?$/m.exec(os)?.[1]
  if (distro && version) edges.set(`os/${distro}`, version)
  return edges
}

export const SLUG = /^[a-z0-9][a-z0-9._@-]*$/
const GO_SEGMENT = /^[a-zA-Z0-9][a-zA-Z0-9._-]*$/
const NPM_SCOPE = /^@[a-z0-9][a-z0-9._-]*$/
const NPM_NAME = /^[a-z0-9][a-z0-9._-]*$/

export function matchesSegment(segment: string, pattern: RegExp): boolean {
  return pattern.test(segment) && !segment.endsWith(".") && !/\s/.test(segment)
}

export function isCatalogId(id: unknown, ecosystem: unknown): id is string {
  if (typeof id !== "string") return false
  const segments = id.split("/")
  if (typeof ecosystem === "string" && isAppEcosystem(ecosystem) && segments.length !== 1) return false
  const [scope, name] = segments
  if (ecosystem === "npm" && scope?.startsWith("@")) {
    return segments.length === 2 && name !== undefined &&
      matchesSegment(scope, NPM_SCOPE) && matchesSegment(name, NPM_NAME)
  }
  return segments.every((segment) => matchesSegment(segment, ecosystem === "go" ? GO_SEGMENT : SLUG))
}

export function isAppEcosystem(ecosystem: string): boolean {
  return ["ios-apps", "android-apps", "desktop-apps"].includes(ecosystem)
}

export function normalizeProductName(name: string): string {
  return name.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
}

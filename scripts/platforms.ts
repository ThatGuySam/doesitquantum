import { httpsUrl, isRecord, nonEmpty, type Status } from "./schema"
import { matchesSegment } from "./identity"

const PLATFORMS = ["windows", "macos", "linux", "ios", "ipados", "android"] as const
type AppPlatform = typeof PLATFORMS[number]
export type Platform = AppPlatform | `variant:${string}`
const STORE_PLATFORMS = {
  "mac-app-store": ["macos"], "microsoft-store": ["windows"], winget: ["windows"],
  "app-store": ["ios", "ipados"], play: ["android"], "homebrew-cask": ["macos"], flathub: ["linux"],
  snap: ["linux"], direct: PLATFORMS,
} as const satisfies Record<string, readonly AppPlatform[]>
export type Store = keyof typeof STORE_PLATFORMS

export interface Distribution {
  platform: AppPlatform
  store: Store
  id: string
  url: string
}
const PLATFORM_STATUS = ["not-pq", "unknown", "needs-info", "pq-opt-in", "pq-default"] as const satisfies readonly Status[]
type PlatformStatus = typeof PLATFORM_STATUS[number]

export function worstPlatformStatus(statuses: readonly Status[]): PlatformStatus | undefined {
  return PLATFORM_STATUS.find((status) => statuses.includes(status))
}
export interface PlatformEvidence {
  platform: Platform
  status: PlatformStatus
  note: string
  source_refs: string[]
}

export function distributionCoordinate({ store, id }: Pick<Distribution, "store" | "id">): string {
  return `${store}/${id}`
}

export function isStoreCoordinate(value: unknown): value is string {
  if (typeof value !== "string") return false
  const [store, id, ...rest] = value.split("/")
  return !!store && Object.hasOwn(STORE_PLATFORMS, store) && !!id && !rest.length &&
    matchesSegment(id, /^[a-z0-9][a-z0-9._+-]*$/i)
}

export function isDistribution(value: unknown): value is Distribution {
  return isRecord(value) && isStoreCoordinate(`${value.store}/${value.id}`) &&
    typeof value.id === "string" && typeof value.store === "string" &&
    (STORE_PLATFORMS[value.store as Store] as readonly unknown[]).includes(value.platform) && httpsUrl(value.url)
}

function isPlatform(value: unknown): value is Platform {
  return typeof value === "string" && ((PLATFORMS as readonly string[]).includes(value) || /^variant:[a-z0-9][a-z0-9._-]*$/.test(value))
}

export function checkSourcePlatforms(source: Record<string, unknown>, label: string, problems: string[]): void {
  if (source.platforms !== undefined && (!Array.isArray(source.platforms) || !source.platforms.length ||
    !source.platforms.every(isPlatform) || new Set(source.platforms).size !== source.platforms.length)) {
    problems.push(`${label}.platforms: expected unique platform names`)
  }
}

export function checkPlatformEvidence(entry: Record<string, unknown>, problems: string[], prefix = ""): void {
  const capabilities = ["key_exchange", "signatures"].flatMap((field) => {
    const capability = entry[field]
    return isRecord(capability) ? [{ field, capability }] : []
  })
  const sources = [...capabilities.flatMap(({ capability }) => Array.isArray(capability.sources) ? capability.sources : []),
    ...(Array.isArray(entry.scope_sources) ? entry.scope_sources : [])].filter(isRecord)
  const byId = new Map(sources.filter(({ id }) => nonEmpty(id)).map((source) => [source.id, source]))
  for (const { field, capability } of capabilities) {
    const list = capability.platform_evidence
    if (list === undefined) continue
    const label = `${prefix}${field}.platform_evidence`
    const seen = new Set<Platform>()
    const statuses: PlatformStatus[] = []
    if (!Array.isArray(list) || !list.length) {
      problems.push(`${label}: expected at least one platform finding`)
      continue
    }
    for (const [i, finding] of list.entries()) {
      if (!isRecord(finding) || !isPlatform(finding.platform) || seen.has(finding.platform) ||
        !PLATFORM_STATUS.some((status) => status === finding.status) || !nonEmpty(finding.note)) {
        problems.push(`${label}[${i}]: expected a unique platform, supported status and note`)
        continue
      }
      const { platform, source_refs } = finding
      seen.add(platform)
      const status = finding.status as PlatformStatus
      if (!Array.isArray(source_refs) || new Set(source_refs).size !== source_refs.length ||
        (status !== "unknown" && !source_refs.length) || !source_refs.every((id) => {
          const source = byId.get(id)
          return !!source && (!Array.isArray(source.platforms) || source.platforms.includes(platform))
        })) problems.push(`${label}[${i}].source_refs: expected evidence IDs covering ${platform}`)
      if (!platform.startsWith("variant:") || entry.ecosystem !== "docker-images") statuses.push(status)
    }
    const worst = worstPlatformStatus(statuses)
    if (worst && capability.status !== worst) problems.push(`${prefix}${field}.status: expected worst platform status ${worst}`)
  }
}

import { isRecord, nonEmpty } from "../../../../../scripts/schema"
import type { HttpClient, SourceResult } from "../http"
import { normalizeName, type PackageEcosystem } from "../map"
import { isStableVersion } from "../version"
import type { Metadata } from "./metadata"

export type Release =
  | ({ version: string; skipped?: undefined } & Metadata)
  | { version: string | null; skipped: "prerelease" | "yanked" | "no stable release" }

export type ReleaseSource = (client: HttpClient, name: string, withDependencies?: boolean) => Promise<SourceResult<Release>>

export function record(value: unknown): Record<string, unknown> {
  if (!isRecord(value)) throw new Error("Expected a registry metadata object")
  return value
}

export function release(version: unknown, metadata: Metadata = {}): Release {
  if (!nonEmpty(version)) throw new Error("Missing version in registry metadata")
  if (!isStableVersion(version)) return { version, skipped: "prerelease" }
  return { version, ...metadata }
}

export function matchPackage(ecosystem: PackageEcosystem, name: string, found: unknown) {
  if (typeof found !== "string" || normalizeName(ecosystem, name) !== normalizeName(ecosystem, found)) {
    throw new Error(`Metadata is for a different ${ecosystem} package than ${name}`)
  }
}

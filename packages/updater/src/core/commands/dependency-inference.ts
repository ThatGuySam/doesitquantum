import { assessCapability } from "../../../../cli/src/evidence"
import { dependencyIndex } from "../../../../../scripts/dependencies"
import { CAPABILITIES, entryKey } from "../../../../../scripts/entry-text"
import { DEPENDENCY_INFERENCE_METHOD, DEPENDENCY_INFERENCE_SIGNAL, latestFlags, type FlagRecord } from "../../../../../scripts/flags"
import type { Platform } from "../../../../../scripts/platforms"
import { dependencyPhase, type DirectDependency } from "../../../../../scripts/product"
import { calendarDate, canonical, isCapability, isDependencyInference, isRecord, sameValue, type Capability, type DependencyInference, type Entry, type Source } from "../../../../../scripts/schema"
import { compareText, type CatalogInput, type Change, type Evidence, type FlagChange, type RunResult } from "../types"
import {
  ANDROID_PLATFORM_TLS, conscryptVendorEvidence, hasPlatformTlsStatus, isVendorTlsStatement, platformTlsReceipt,
  type VendorTlsEvidence,
} from "../platform-tls"

type Feature = FlagRecord["capability"]
type Scope = NonNullable<Entry["scopes"]>[number]
type Operation = {
  name: string
  plane: Scope["plane"]
  role: Scope["roles"][number]
  platform?: Platform
  endpoint?: { host: string; port: number }
}

/** A reviewed binding to the ordinary default of one capability. Release strings
 * are exact catalog releases. A protocol binding follows the documented baseline
 * regardless of package version labels, such as the wireguard-tools release. */
export interface DependencyReceipt {
  key: string
  capability: Feature
  target: string
  edge: Pick<DirectDependency, "target" | "source" | "constraint">
  selection: "main-runtime-network" | "selected-default" | "mandatory-runtime" | "eligible-default" | "platform-tls"
  consumerVersion: string | null
  supplierBinding: { kind: "protocol"; revision: string } | { kind: "release"; version: string }
  scope: string
  consumerScope?: string
  supplierScope?: string
  operation: Operation
  classicalDefault: string
  selectionEvidence: Evidence & { value: string }
  defaultEvidence: Evidence
}

export interface AcceptedDependencyObservation {
  key: string
  capability: Feature
  version: string | null
  operation: Operation
}

interface Input {
  catalog: CatalogInput[]
  date: string
  flags: Iterable<FlagRecord>
  receipts: readonly DependencyReceipt[]
  observations: readonly AcceptedDependencyObservation[]
  vendorTlsEvidence?: readonly VendorTlsEvidence[]
  excluded?: ReadonlySet<string>
  digest: (canonicalText: string) => string
}

type Snapshot = DependencyInference & {
  prior: Capability
  written: Capability
  digest: string
  generation: number
}

function readSnapshot(flag: FlagRecord): Snapshot {
  const value: unknown = JSON.parse(flag.observed)
  if (!isRecord(value) || !isDependencyInference(value) || !isCapability(value.prior) || !isCapability(value.written) ||
    !["unknown", "needs-info"].includes(value.prior.status) || value.prior.inference ||
    value.written.status !== "not-pq" ||
    typeof value.digest !== "string" || !/^[a-f0-9]{64}$/.test(value.digest) ||
    typeof value.generation !== "number" || !Number.isSafeInteger(value.generation) || value.generation < 1) {
    throw new Error(`Invalid dependency inference flag ${flag.id}`)
  }
  const { prior, written, digest, generation, ...inference } = value
  if (!sameValue(inference, written.inference)) throw new Error(`Mismatched dependency inference flag ${flag.id}`)
  return { ...inference, prior, written, digest, generation }
}

function sameOperation(scope: Scope, { name, plane, role }: Operation) {
  return scope.operation === name && scope.plane === plane && scope.roles.includes(role)
}

function observationMatches(observation: AcceptedDependencyObservation, receipt: DependencyReceipt) {
  if (observation.key !== receipt.key || observation.capability !== receipt.capability ||
    observation.version !== receipt.consumerVersion) return false
  if (receipt.selection !== "platform-tls") return sameValue(observation.operation, receipt.operation)
  const { name, plane, role, platform } = observation.operation
  const operation = receipt.operation
  return name === operation.name && plane === operation.plane && role === operation.role &&
    (!platform || platform === operation.platform)
}

function appliesToPlatform(source: Source, platform: Platform | undefined) {
  return !platform || !source.platforms?.length || source.platforms.includes(platform)
}

function directEvidence(entry: Entry, prior: Capability, receipt: DependencyReceipt) {
  const { capability, operation } = receipt
  const currentRelease = (entry.versions ?? []).filter(({ version }) => version === receipt.consumerVersion)
  const evidenceSubjects = [entry, ...currentRelease]
  const statusSource = (source: Source) => appliesToPlatform(source, operation.platform) &&
    (receipt.selection !== "platform-tls" || hasPlatformTlsStatus(source))
  if (prior.sources.some(statusSource) ||
    prior.platform_evidence?.some(({ platform }) => !operation.platform || operation.platform === platform)) return true
  return evidenceSubjects.some((subject) => {
    if (subject !== entry && (subject[capability].sources.some(statusSource) ||
      subject[capability].platform_evidence?.some(({ platform }) => !operation.platform || operation.platform === platform))) return true
    const claims = (subject.scopes ?? []).filter((scope) => sameOperation(scope, operation)).flatMap(({ claims }) => claims)
    if (claims.some((claim) => claim.capability === capability && claim.role === operation.role && "status" in claim &&
      claim.status !== "unknown" && (claim.basis === "primary" || claim.basis === "observed") &&
      (!claim.endpoint || !operation.endpoint || claim.endpoint === operation.endpoint.host))) return true
    const relevant = capability === "key_exchange" ? /post.quantum|quantum.safe|ml.kem|key exchange|key agreement|ecdh|key establishment|kem\b/i :
      /post.quantum|quantum.safe|ml.dsa|slh.dsa|signature|signing|ecdsa/i
    return (subject.statements ?? []).some((statement) =>
      appliesToPlatform(statement, operation.platform) && (receipt.selection === "platform-tls"
        ? isVendorTlsStatement(statement, entry)
        : relevant.test(statement.quote) && statement.kind !== "roadmap"))
  })
}

function eligibleConsumer(entry: Entry, receipt: DependencyReceipt) {
  if (entry.schema_version !== 3 || entry.uses_public_key_crypto === "no" || entry.applicability?.value !== "applicable" ||
    entry.applicability.phase === "build" || (entry.latest_known_version ?? null) !== receipt.consumerVersion) return false
  if (receipt.selection !== "platform-tls" && receipt.operation.platform &&
    !entry.distributions?.some(({ platform }) => platform === receipt.operation.platform)) return false
  if (entry.headline_scope !== receipt.consumerScope) return false
  if (receipt.consumerScope) {
    const scope = entry.scopes?.find(({ id }) => id === receipt.consumerScope)
    if (!scope || !sameOperation(scope, receipt.operation)) return false
    const requirements = scope.requirements.filter(({ capability, role }) =>
      capability === receipt.capability && role === receipt.operation.role)
    if (requirements.some((requirement) => requirement.selection === "selected" &&
      (!("target" in requirement) || requirement.target !== receipt.target) &&
      (requirement.evaluation.status === "met" || requirement.evaluation.status === "setup"))) return false
  }
  return true
}

function eligibleSupplier(supplier: Entry, receipt: DependencyReceipt) {
  const { capability, operation, supplierBinding } = receipt
  const supplied = supplier[capability]
  if (supplier.applicability?.value === "not-applicable" || supplier.uses_public_key_crypto === "no" ||
    supplied.inference || supplied.status !== "not-pq") return false
  if (supplierBinding.kind === "release" && supplier.latest_known_version !== supplierBinding.version) return false
  if (supplierBinding.kind === "protocol" && !supplierBinding.revision) return false
  if (supplier.headline_scope !== receipt.supplierScope) return false
  if (receipt.supplierScope) {
    const scope = supplier.scopes?.find(({ id }) => id === receipt.supplierScope)
    if (!scope || !sameOperation(scope, operation) || !scope.claims.some((claim) => claim.role === operation.role &&
      claim.capability === capability && "status" in claim && claim.status === "not-pq" &&
      (claim.basis === "primary" || claim.basis === "observed"))) return false
  }
  const source = supplied.sources.find(({ url }) => url === receipt.defaultEvidence.url)
  if (!source) return false
  if (supplierBinding.kind === "release") {
    const tokens = new Set([source.url, source.quote ?? "", source.title].join(" ").match(/[\w.-]+/g))
    if (!tokens.has(supplierBinding.version) && !tokens.has(`v${supplierBinding.version}`) &&
      supplied.since_version !== supplierBinding.version) return false
  }
  return assessCapability(supplier, supplied).status === "not-pq"
}

function proposalFor(item: CatalogInput, capability: Feature, prior: Capability, candidates: readonly DependencyReceipt[],
  input: Input, routes: ReadonlyMap<string, Entry>, vendorEvidence: VendorTlsEvidence | undefined) {
  const { entry, key } = item
  if (!(prior.status === "unknown" || prior.status === "needs-info")) return
  const platformTls = capability === "key_exchange" && !candidates.length ? platformTlsReceipt(entry, routes, prior.sources) : undefined
  const bindings = platformTls ? [platformTls.receipt] : candidates
  const qualified = bindings.flatMap((receipt) => {
    if (receipt.target === ANDROID_PLATFORM_TLS && vendorEvidence) return []
    if (!eligibleConsumer(entry, receipt) || directEvidence(entry, prior, receipt) ||
      input.observations.some((observation) => observationMatches(observation, receipt))) return []
    const supplier = routes.get(receipt.edge.target)
    if (!supplier || supplier === entry || entry.parent === supplier.id || entryKey(supplier) !== receipt.target ||
      input.excluded?.has(`${key}|${receipt.target}`) || !eligibleSupplier(supplier, receipt)) return []
    if (supplier.registry !== receipt.edge.target && supplier.versions?.some(({ registry, version }) =>
      registry === receipt.edge.target && version !== supplier.latest_known_version)) return []
    const edge = platformTls ? platformTls.edge : entry.dependencies?.find((edge) => {
      const phase = dependencyPhase(edge)
      return !edge.relationship && (phase === "runtime" || phase === "both") && edge.basis !== undefined &&
        (receipt.selection === "main-runtime-network" || (edge.basis !== "inferred" && edge.usage !== "possible")) &&
        sameValue({ target: edge.target, source: edge.source, constraint: edge.constraint }, receipt.edge)
    })
    if (!edge && !platformTls) return []
    return [{ receipt, supplier, edge }]
  }).sort((a, b) => compareText(a.receipt.target, b.receipt.target))
  const chosen = qualified.find(({ receipt }) => receipt.selection === "mandatory-runtime") ?? qualified[0]
  if (!chosen || candidates.some(({ operation }) => !sameValue(operation, chosen.receipt.operation))) return
  const alternateDefaults = candidates.filter(({ selection }) => selection !== "mandatory-runtime")
  if (chosen.receipt.selection === "eligible-default" && alternateDefaults.length === 1) return
  if (chosen.receipt.selection !== "mandatory-runtime" && alternateDefaults.length > 1 &&
    !alternateDefaults.every((receipt) => qualified.some((match) => match.receipt === receipt))) return
  const { receipt, supplier, edge } = chosen
  const summary = `Inferred from ${supplier.name}. ${receipt.classicalDefault} Applies to ${receipt.scope}. Vendor evidence will replace this.`
  const inference: DependencyInference = { basis: "inferred-from-dependency", confidence: "inferred", replaceable: true,
    target: receipt.target, supplier: supplier.name, scope: receipt.scope,
    binding: receipt.supplierBinding.kind === "protocol" ? receipt.supplierBinding.revision : receipt.supplierBinding.version }
  const selectionSource: Source = { url: receipt.selectionEvidence.url, title: "Default runtime path",
    accessed: receipt.selectionEvidence.retrieved_at.slice(0, 10), published: null, quote: receipt.selectionEvidence.value }
  const { id: _supplierSourceId, platforms: _supplierPlatforms, ...defaultSource } =
    supplier[capability].sources.find(({ url }) => url === receipt.defaultEvidence.url)!
  const sources = [...prior.sources, ...(platformTls ? [] : [selectionSource]),
    { ...defaultSource, accessed: receipt.defaultEvidence.retrieved_at.slice(0, 10) }]
    .filter((source, index, all) => all.findIndex(({ url }) => url === source.url) === index)
  const written: Capability = { ...prior, status: "not-pq", note: summary, sources, inference }
  const evidence = [receipt.selectionEvidence, receipt.defaultEvidence]
  const digest = input.digest(JSON.stringify(canonical({ receipt, edge, supplier: supplier[capability],
    supplierScope: supplier.scopes?.find(({ id }) => id === receipt.supplierScope),
    consumerScope: entry.scopes?.find(({ id }) => id === receipt.consumerScope) })))
  return { inference, written, evidence, digest }
}

export function inferDependencyDefaults(input: Input): RunResult {
  if (!calendarDate(input.date)) throw new Error("Expected a run date in YYYY-MM-DD format")
  const changes: Change[] = []
  const routes = dependencyIndex(input.catalog.map(({ entry }) => entry), { unambiguous: true })
  const pair = ({ key, capability }: { key: string; capability: Feature }) => `${key}|${capability}`
  const receipts = Map.groupBy(input.receipts, pair)
  const inferenceFlags = [...latestFlags(input.flags).values()].filter(({ kind, signal }) =>
    kind === "classification-changed" && signal === DEPENDENCY_INFERENCE_SIGNAL)
  const flags = Map.groupBy(inferenceFlags, pair)
  for (const item of input.catalog.toSorted((a, b) => compareText(a.key, b.key))) {
    const { entry, key, path } = item
    const vendorEvidence = conscryptVendorEvidence(entry, input.vendorTlsEvidence ?? [])
    for (const capability of CAPABILITIES) {
      const group = pair({ key, capability })
      const history = flags.get(group) ?? []
      const open = history.filter(({ state }) => state === "open")
      if (open.length > 1) throw new Error(`Multiple open dependency inference flags for ${group}`)
      const flag = open[0]
      const snapshot = flag ? readSnapshot(flag) : undefined
      const current = entry[capability]
      const owned = snapshot !== undefined && sameValue(current, snapshot.written)
      const prior = owned ? snapshot.prior : current
      const candidate = flag && !owned ? undefined :
        proposalFor(item, capability, prior, receipts.get(group) ?? [], input, routes, vendorEvidence)
      if (snapshot && owned && candidate && candidate.digest === snapshot.digest && sameValue(candidate.written, current)) continue
      const method = DEPENDENCY_INFERENCE_METHOD
      const withdrawnBy = owned && snapshot.target === ANDROID_PLATFORM_TLS ? vendorEvidence : undefined
      const restoreSummary = withdrawnBy
        ? `Restored the previous assessment. ${withdrawnBy.summary}`
        : "Restore the previous assessment after dependency inference expires."
      const resolutionEvidence = withdrawnBy ? [{ url: withdrawnBy.url, retrieved_at: withdrawnBy.retrieved_at }] : flag?.evidence
      if (flag) {
        const reason = !owned ? "Independent capability edit superseded the inference." :
          withdrawnBy?.summary ??
          (candidate ? "The qualifying dependency or its evidence changed." : "The reviewed runtime path no longer qualifies for inference.")
        changes.push({ op: "flag", key, path, capability, state: "resolved", id: flag.id, reason, method,
          evidence: resolutionEvidence ?? flag.evidence })
      }
      if (candidate) {
        const observed: Snapshot = { ...candidate.inference, prior, written: candidate.written, digest: candidate.digest,
          generation: Math.max(0, ...history.map((record) => readSnapshot(record).generation)) + 1 }
        changes.push({ op: "flag", key, path, capability, method, evidence: candidate.evidence,
          flag: { kind: "classification-changed", severity: "info", signal: DEPENDENCY_INFERENCE_SIGNAL,
            entry_status: "not-pq", summary: candidate.written.note, observed: JSON.stringify(canonical(observed)) } } satisfies FlagChange)
      }
      const { inference: _stale, ...independent } = current
      const next = candidate?.written ?? (owned ? prior : flag ? independent : current)
      const evidence = candidate?.evidence ?? resolutionEvidence
      if (sameValue(next, current) || !evidence) continue
      const statusChanged = current.status !== next.status
      changes.push({ op: "set", key, path, method, evidence,
        expect: { [capability]: current, dependencies: entry.dependencies ?? null, latest_known_version: entry.latest_known_version ?? null },
        fields: { [capability]: next, ...(statusChanged ? { status_changed: input.date } : {}) },
        changelog: statusChanged ? { type: "status", capability, from: current.status, to: next.status,
          summary: candidate?.written.note ?? restoreSummary } : null })
    }
  }
  return { changes, skipped: [], errors: [], cursor: null, sources_succeeded: 0 }
}

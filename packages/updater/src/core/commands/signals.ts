import { isRecord } from "../../../../../scripts/schema"
import { HttpClient, sha256 } from "../http"
import { DAY_MS } from "../observations"
import { normalizeQuoteText } from "../quote"
import { keywordHit, scalarSignal, signalArticles, tableValue } from "../signal-extract"
import { signalKey, validSetupRequirements, validStatusMap, type Signal, type SignalTarget } from "../signal-registry"
import { compareText, type Evidence, type FlagChange, type RevokeChange, type RunDeps, type RunResult, type RunInput } from "../types"

interface Sample {
  value_hash: string
  value: string
  receipt: Evidence
}
interface SignalCheck {
  checked: string
  entries: Record<string, Sample>
}
export type SignalState = Record<string, SignalCheck>

export function parseSignalState(text: string): SignalState {
  const state: unknown = JSON.parse(text)
  if (!isRecord(state) || !Object.values(state).every((check) => isRecord(check) &&
    typeof check.checked === "string" && Number.isFinite(Date.parse(check.checked)) && isRecord(check.entries) &&
    Object.values(check.entries).every((sample) => isRecord(sample) && typeof sample.value === "string" &&
      typeof sample.value_hash === "string" && /^[a-f0-9]{64}$/.test(sample.value_hash) &&
      isRecord(sample.receipt) && typeof sample.receipt.url === "string" &&
      typeof sample.receipt.retrieved_at === "string" && Number.isFinite(Date.parse(sample.receipt.retrieved_at))))) {
    throw new Error("Invalid signal poll state")
  }
  return state as SignalState
}

type SignalInput = Pick<RunInput, "catalog" | "limit"> & { registry: Signal[]; state: SignalState; id?: string }

function targetContains(target: SignalTarget, text: string): boolean {
  return typeof target === "string" || !target.contains || text.includes(normalizeQuoteText(target.contains))
}

function declaredSetupRevokes(catalog: SignalInput["catalog"], retrieved_at: string): RevokeChange[] {
  return catalog.flatMap(({ entry, key, path }) => (["key_exchange", "signatures"] as const).flatMap((capability) => {
    const { status, requires, sources } = entry[capability]
    if (status !== "pq-default" || requires === undefined) return []
    if (!validSetupRequirements(capability, requires)) throw new Error(`Invalid setup requirements for ${key} ${capability}`)
    if (!requires.length) return []
    const observed = [...requires].sort().join(", ")
    const url = sources[0]?.url ?? `https://github.com/ThatGuySam/doesitquantum/blob/main/${path.split("/").map(encodeURIComponent).join("/")}`
    return [{
      op: "revoke", rule: "requires-declared", key, path, capability, method: "signals:requires-declared",
      evidence: [{ url, retrieved_at }],
      flag: { kind: "setup-required", severity: "revoke-candidate", signal: `requires-declared:${key}`,
        observed, entry_status: status, summary: `Catalog declares required setup (${observed}).` },
    }]
  }))
}

export async function updateSignals(input: SignalInput, deps: RunDeps): Promise<RunResult & { state: SignalState }> {
  if (input.id && !input.registry.some(({ id }) => id === input.id)) throw new Error(`Unknown signal ${input.id}`)
  const now = deps.now ?? Date.now
  const started = now()
  const state: SignalState = Object.fromEntries(Object.entries(input.state))
  const result: RunResult & { state: SignalState } = {
    changes: declaredSetupRevokes(input.catalog, new Date(started).toISOString()),
    skipped: [], errors: [], cursor: null, sources_succeeded: 0, state,
  }
  const catalog = new Map(input.catalog.map((entry) => [entry.key, entry]))
  const client = new HttpClient(deps)
  const due = input.registry.filter(({ id, cadence_days }) => {
    if (input.id && input.id !== id) return false
    const checked = Object.hasOwn(state, id) ? state[id]?.checked : undefined
    return !checked || started - Date.parse(checked) >= cadence_days * DAY_MS
  }).toSorted((a, b) => compareText(state[a.id]?.checked ?? "", state[b.id]?.checked ?? "") || compareText(a.id, b.id))
  for (const signal of due.slice(0, input.limit)) {
    const { id, capability, extract, kind, url } = signal
    const method = `signals:${id}`
    const isFeed = extract.type === "feed-keywords"
    const isTable = extract.type === "table-row"
    if (signal.status_map !== undefined && !validStatusMap(capability, signal.status_map)) {
      throw new Error(`Invalid status mapping for ${id}`)
    }
    const response = await client.get(url, (body, { status }) => ({
      status, body, articles: isFeed ? signalArticles(body, kind) : [],
      scalar: !isFeed && !isTable ? scalarSignal(body, status, signal) : undefined,
    }), isFeed ? "application/atom+xml, application/rss+xml, application/json" :
      isTable || kind === "html" ? "text/html" : kind === "markdown" ? "text/markdown" : "application/json",
    undefined, undefined, { json: signal.body, observeStatus: kind === "status-code" })
    if ("error" in response) {
      result.errors.push(response.error)
      continue
    }
    result.sources_succeeded++
    const prior = state[id]?.entries ?? {}
    const entries: Record<string, Sample> = {}
    state[id] = { checked: response.evidence.retrieved_at, entries }
    for (const target of signal.entries) {
      const key = signalKey(target)
      const item = catalog.get(key)
      if (!item) {
        result.skipped.push({ key, reason: `Signal ${id} has no matching catalog entry` })
        continue
      }
      const entry_status = item.entry[capability].status
      const change = { op: "flag", method, key, path: item.path, capability } as const
      const evidence = { ...response.evidence, http_status: response.value.status }
      if (isFeed) {
        const verified = Date.parse(item.entry.last_verified) + DAY_MS - 1
        const seen = new Set<string>()
        for (const article of response.value.articles) {
          if (seen.has(article.url) || article.date <= verified || article.date > started ||
            !targetContains(target, article.text) || !keywordHit(article.text, signal.keywords)) continue
          seen.add(article.url)
          result.changes.push({ ...change, evidence: [{ ...evidence, url: article.url, sha256: undefined }, evidence],
            flag: { signal: id, entry_status, kind: "release-mentions-pq", severity: "info",
              observed: article.url, summary: article.title || "A release or announcement mentions post-quantum cryptography." } })
        }
        continue
      }
      const value = isTable && typeof target !== "string" && target.row
        ? tableValue(response.value.body, target.row, Number(extract.expr)) : response.value.scalar
      if (value === undefined) {
        result.skipped.push({ key, reason: `Signal ${id} did not match one readable row` })
        continue
      }
      const value_hash = await sha256(new TextEncoder().encode(value))
      const receipt: Evidence = { ...evidence, value, ...(isTable ? { matches: 1 } : {}) }
      const old = prior[key]
      const same = old?.value_hash === value_hash && old.receipt.url === evidence.url
      entries[key] = { value, value_hash, receipt: same ? old.receipt : receipt }
      const mapped = signal.status_map && Object.hasOwn(signal.status_map, value) ? signal.status_map[value] : undefined
      if (isTable && mapped && entry_status === "pq-default" && receipt.http_status === 200) {
        const separated = same && old.receipt.http_status === 200 &&
          Date.parse(receipt.retrieved_at) - Date.parse(old.receipt.retrieved_at) >= DAY_MS
        const reviewOnly = typeof target !== "string" && target.review_only
        const flag: Extract<FlagChange, { flag: unknown }> = { ...change, evidence: [receipt],
          flag: { signal: id, entry_status, kind: "vendor-table-contradicts", severity: "review",
            observed: value, summary: `${signal.title ?? id} reports ${value}.` } }
        result.changes.push(separated && !reviewOnly
          ? { ...flag, op: "revoke", rule: "first-party-table", evidence: [old.receipt, receipt],
            flag: { ...flag.flag, severity: "revoke-candidate" } }
          : flag)
        continue
      }
      const published = kind === "status-code" && old?.value === "404" && value === "200"
      const changed = old && !same && kind !== "status-code"
      if (!published && !changed && !(isTable && value === "Transparent" && entry_status === "pq-opt-in")) continue
      result.changes.push({ ...change, evidence: [receipt], flag: { signal: id, entry_status,
        kind: "upgrade-candidate", severity: published || isTable || kind === "graphql" ? "review" : "info",
        observed: value, summary: published ? `${signal.title ?? id} is now published (HTTP 200).` :
          `${signal.title ?? id} reports ${value.slice(0, 200)}.` } })
    }
  }
  return result
}

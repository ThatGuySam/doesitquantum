import type { Evidence, RunDeps, SourceError } from "./types"

const USER_AGENT = "DoesItQuantum-updater/1.0 (+https://doesitquantum.com)"
const TIMEOUT_MS = 15_000
const MAX_INLINE_RETRY_MS = 30_000
const MAX_BODY_BYTES = 4_000_000
const GAPS: Record<string, number> = {
  "registry.npmjs.org": 100, "index.crates.io": 100, "crates.io": 1000,
  "pypi.org": 250, "rubygems.org": 150, "proxy.golang.org": 100,
  "packages.ecosyste.ms": 1000, "github.com": 1000, "api.github.com": 1000,
  "formulae.brew.sh": 250, "itunes.apple.com": 5000, "rss.marketingtools.apple.com": 5000,
}

export type SourceResult<T> =
  | { value: T; evidence: Evidence; relatedEvidence?: Evidence[] }
  | { error: SourceError }

const appleHost = (host: string) => host === "itunes.apple.com" || host === "rss.marketingtools.apple.com"

type HostState = { tail: Promise<unknown>; nextAt: number; failures: number }
type ResponseInfo = { status: number; contentType: string }
type RequestOptions = { json?: Record<string, unknown>; observeStatus?: boolean; extendFinalTimeout?: boolean }
type BodyReader<T> = (body: string, response: ResponseInfo) => T
type ByteReader<T> = (body: Uint8Array<ArrayBuffer>, response: ResponseInfo) => T

function retryDelay(raw: string | null, now: number): number {
  if (raw === null) return 0
  const delay = /^\d+$/.test(raw.trim()) ? Number(raw) * 1000 : Date.parse(raw) - now
  return Number.isNaN(delay) ? 0 : Math.max(0, delay)
}

export async function sha256(body: Uint8Array<ArrayBuffer>): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", body)
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("")
}

class BodyLimitError extends Error {}

async function readBytes(response: Response, limit: number): Promise<Uint8Array<ArrayBuffer>> {
  if (!response.body) throw new Error("Response has no body")
  const reader = response.body.getReader()
  try {
    const chunks: Uint8Array[] = []
    let length = 0
    for (;;) {
      const { value, done } = await reader.read()
      if (done) break
      length += value.byteLength
      if (length > limit) {
        await reader.cancel().catch(() => {})
        throw new BodyLimitError(`Response exceeds ${limit} bytes`)
      }
      chunks.push(value)
    }
    const bytes = new Uint8Array(length)
    let position = 0
    for (const chunk of chunks) {
      bytes.set(chunk, position)
      position += chunk.byteLength
    }
    return bytes
  } finally {
    reader.releaseLock()
  }
}

export class HttpClient {
  private readonly hosts = new Map<string, HostState>()
  private readonly waiting: (() => void)[] = []
  private active = 0
  private readonly now: () => number
  private readonly wait: (ms: number) => Promise<void>
  private readonly deadline: number

  constructor(private readonly deps: RunDeps, budgetMs?: number) {
    this.now = deps.now ?? Date.now
    this.deadline = budgetMs === undefined ? Infinity : this.now() + budgetMs
    this.wait = deps.wait ?? ((ms) => new Promise((resolve) => setTimeout(resolve, ms)))
  }

  get<T>(input: string, read: BodyReader<T>, accept = "application/json", headers?: Record<string, string>,
    limit = MAX_BODY_BYTES, options: RequestOptions = {}): Promise<SourceResult<T>> {
    return this.queue(input, (bytes, response) => read(new TextDecoder("utf-8", { fatal: true }).decode(bytes), response),
      accept, headers, limit, options)
  }

  bytes(input: string, headers: Record<string, string>, limit: number): Promise<SourceResult<Uint8Array<ArrayBuffer>>> {
    return this.queue(input, (bytes) => bytes, "application/octet-stream", headers, limit, {})
  }

  private queue<T>(input: string, read: ByteReader<T>, accept: string, headers: Record<string, string> | undefined,
    limit: number, options: RequestOptions): Promise<SourceResult<T>> {
    const url = new URL(input)
    if (url.protocol !== "https:" || url.username || url.password || url.port) {
      throw new Error("Source requests require a plain HTTPS URL")
    }
    const host = appleHost(url.hostname) ? "app-store" : url.hostname
    const state = this.hosts.get(host) ?? { tail: Promise.resolve(), nextAt: 0, failures: 0 }
    const result = state.tail.then(() => this.request(url, state, read, accept, headers, limit, options))
    state.tail = result.catch(() => {})
    this.hosts.set(host, state)
    return result
  }

  private async fetchBody(url: URL, accept: string, state: HostState, headers: Record<string, string> | undefined,
    limit: number, options: RequestOptions, timeoutMs: number) {
    if (this.active >= 4) await new Promise<void>((resolve) => this.waiting.push(resolve))
    else this.active++
    try {
      state.nextAt = this.now() + (GAPS[url.hostname] ?? 250)
      const response = await this.deps.fetch(url, {
        headers: { Accept: accept, "User-Agent": USER_AGENT,
          ...(options.json ? { "Content-Type": "application/json" } : {}), ...headers },
        ...(options.json ? { method: "POST", body: JSON.stringify(options.json) } : {}),
        // Workers reject the "error" redirect mode. With "manual", a 3xx is not ok and fails like any other refusal.
        redirect: "manual", signal: AbortSignal.timeout(timeoutMs),
      })
      const observe = options.observeStatus && (response.status === 200 || response.status === 404)
      const body = observe ? new Uint8Array(0) : response.ok ? await readBytes(response, limit) : undefined
      if (observe || !response.ok) await response.body?.cancel().catch(() => {})
      return { status: response.status, retryAfter: response.headers.get("Retry-After"),
        contentType: response.headers.get("Content-Type") ?? "", body }
    } finally {
      if (appleHost(url.hostname)) state.nextAt = this.now() + 5000
      const next = this.waiting.shift()
      if (next) next()
      else this.active--
    }
  }

  private async request<T>(url: URL, state: HostState, read: ByteReader<T>, accept: string,
    headers: Record<string, string> | undefined, limit: number, options: RequestOptions): Promise<SourceResult<T>> {
    const host = url.hostname
    const failure = (status: number | null, message: string) => ({ error: { host, url: url.href, status, message } })
    if (state.failures >= 5) return failure(null, "Host circuit open after five consecutive failures")
    if (state.nextAt - this.now() > MAX_INLINE_RETRY_MS) return failure(null, "Host deferred by Retry-After")

    let status: number | null = null
    let message = "Request failed"
    let timeouts = 0
    const timeout = this.deps.timeoutMs ?? TIMEOUT_MS
    for (let attempt = 0; attempt < 3; attempt++) {
      if (state.nextAt >= this.deadline) return failure(status, "Host wait would exceed the request budget")
      const gap = state.nextAt - this.now()
      if (gap > 0) await this.wait(gap)
      const remaining = this.deadline === Infinity ? Infinity : this.deadline - this.now()
      if (remaining <= 0) return failure(status, "Request budget exhausted")
      status = null
      let body: Awaited<ReturnType<HttpClient["fetchBody"]>>["body"]
      let contentType = ""
      try {
        const attemptMs = options.extendFinalTimeout && timeouts === 2 ? timeout * 2 : timeout
        const response = await this.fetchBody(url, accept, state, headers, limit, options, Math.min(attemptMs, remaining))
        status = response.status
        body = response.body
        contentType = response.contentType
        if (!body) {
          message = `HTTP ${status}`
          if (status === 429 || status === 503 || (status === 403 && appleHost(host))) {
            const delay = retryDelay(response.retryAfter, this.now())
            state.nextAt = Math.max(state.nextAt, this.now() + (delay || (appleHost(host) ? 5000 : 500) * 2 ** attempt))
            if (delay > MAX_INLINE_RETRY_MS) {
              message += " (host deferred by Retry-After)"
              break
            }
          } else if (status < 500) break
        }
      } catch (error) {
        message = error instanceof Error ? error.message : String(error)
        if (error instanceof Error && error.name === "TimeoutError") timeouts++
        if (error instanceof BodyLimitError) {
          state.failures = 0
          return { error: { ...failure(200, message).error, kind: "body-limit" } }
        }
      }
      if (!body) continue
      try {
        const retrieved_at = new Date(this.now()).toISOString()
        const value = read(body, { status: status ?? 200, contentType })
        state.failures = 0
        return { value, evidence: { url: url.href, retrieved_at, ...(!options.observeStatus ? { sha256: await sha256(body) } : {}) } }
      } catch (error) {
        message = error instanceof Error ? error.message : String(error)
        break
      }
    }
    if (status === null || status === 429 || status >= 500) state.failures++
    else state.failures = 0
    return failure(status, message)
  }
}

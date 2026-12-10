import { isRecord } from "../../../../scripts/schema"
import { isPublicProbeAddress } from "./probe-address"
import type { ResolveAddress } from "./worker-tls"

export const DOH_ENDPOINT = "https://cloudflare-dns.com/dns-query"
const MAX_DNS_BYTES = 16_384

type Fetcher = (input: string | URL | Request, init?: RequestInit) => Promise<Response>

async function query(fetcher: Fetcher, host: string, type: 1 | 28, signal: AbortSignal): Promise<string[]> {
  const url = new URL(DOH_ENDPOINT)
  url.search = new URLSearchParams({ name: host, type: String(type) }).toString()
  // Workers reject the "error" redirect mode. "manual" plus the status check refuses redirects everywhere.
  const response = await fetcher(url, { redirect: "manual", signal, headers: { Accept: "application/dns-json" } })
  if (response.status !== 200) throw new Error(`DNS-over-HTTPS returned HTTP ${response.status}`)
  const text = await response.text()
  if (text.length > MAX_DNS_BYTES) throw new Error("DNS-over-HTTPS response is too large")
  const reply: unknown = JSON.parse(text)
  if (!isRecord(reply) || reply.Status !== 0 || (reply.Answer !== undefined && !Array.isArray(reply.Answer))) {
    throw new Error("Unusable DNS-over-HTTPS response")
  }
  const answers: unknown[] = Array.isArray(reply.Answer) ? reply.Answer : []
  return answers.flatMap((answer) => isRecord(answer) && answer.type === type && typeof answer.data === "string"
    ? [answer.data] : [])
}

export const DNS_FAILURE = "Worker public DNS resolution failed"
export const NON_PUBLIC_ADDRESS = "Reviewed host resolved to a non-public address"

/**
 * Resolves A and AAAA records over HTTPS and refuses the host if any answer is non-public, so a
 * hostname cannot mix a public record with a private one. The first IPv4 answer is used for every
 * profile in the run, which keeps the three hellos on one address.
 */
export function dohResolver(fetcher: Fetcher): ResolveAddress {
  const resolved = new Map<string, Promise<string>>()
  return (host, signal) => {
    let pending = resolved.get(host)
    if (!pending) {
      pending = Promise.all([query(fetcher, host, 1, signal), query(fetcher, host, 28, signal)])
        .catch(() => { throw new Error(DNS_FAILURE) })
        .then(([v4, v6]) => {
          const all = [...v4, ...v6]
          if (!all.length) throw new Error(DNS_FAILURE)
          if (!all.every(isPublicProbeAddress)) throw new Error(NON_PUBLIC_ADDRESS)
          return all[0]!
        })
      resolved.set(host, pending)
    }
    return pending
  }
}

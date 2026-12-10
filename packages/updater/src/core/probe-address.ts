import { probeHostname } from "./observations"

export const PROBE_PORT = 443

function ipv4(address: string): number[] | null {
  const parts = address.split(".")
  if (parts.length !== 4 || !parts.every((part) => /^(?:0|[1-9][0-9]{0,2})$/.test(part))) return null
  const octets = parts.map(Number)
  return octets.every((octet) => octet <= 255) ? octets : null
}

function ipv6(address: string): number[] | null {
  if (!/^[0-9a-f:.]+$/i.test(address) || address.split("::").length > 2) return null
  const [head = "", tail] = address.split("::")
  const words = (text: string) => {
    if (!text) return []
    const parts = text.split(":")
    const last = parts.at(-1)!
    const embedded = last.includes(".") ? ipv4(last) : null
    if (last.includes(".") && !embedded) return null
    const hex = embedded ? parts.slice(0, -1) : parts
    if (!hex.every((part) => /^[0-9a-f]{1,4}$/i.test(part))) return null
    const values = hex.map((part) => Number.parseInt(part, 16))
    return embedded ? [...values, embedded[0]! << 8 | embedded[1]!, embedded[2]! << 8 | embedded[3]!] : values
  }
  const left = words(head)
  const right = tail === undefined ? [] : words(tail)
  if (!left || !right) return null
  if (tail === undefined) return left.length === 8 ? left : null
  const missing = 8 - left.length - right.length
  return missing >= 1 ? [...left, ...Array<number>(missing).fill(0), ...right] : null
}

// Reserved, private and special-purpose IPv4 blocks (IANA special-purpose registry), plus multicast and class E.
const IPV4_REFUSED: [number, number, number, number, number][] = [
  [0, 0, 0, 0, 8], [10, 0, 0, 0, 8], [100, 64, 0, 0, 10], [127, 0, 0, 0, 8], [169, 254, 0, 0, 16],
  [172, 16, 0, 0, 12], [192, 0, 0, 0, 24], [192, 0, 2, 0, 24], [192, 31, 196, 0, 24], [192, 52, 193, 0, 24],
  [192, 88, 99, 0, 24], [192, 168, 0, 0, 16], [192, 175, 48, 0, 24], [198, 18, 0, 0, 15],
  [198, 51, 100, 0, 24], [203, 0, 113, 0, 24], [224, 0, 0, 0, 4], [240, 0, 0, 0, 4],
]

function inBlock(octets: number[], [a, b, c, d, bits]: [number, number, number, number, number]) {
  const value = ((octets[0]! << 24) | (octets[1]! << 16) | (octets[2]! << 8) | octets[3]!) >>> 0
  const base = ((a << 24) | (b << 16) | (c << 8) | d) >>> 0
  const mask = bits === 0 ? 0 : (0xffffffff << (32 - bits)) >>> 0
  return ((value & mask) >>> 0) === base
}

// Global unicast IPv6 only (2000::/3), minus blocks that embed IPv4 or are not reachable public hosts.
const IPV6_REFUSED: [number[], number][] = [
  [[0x2001, 0x0000], 32], // Teredo
  [[0x2001, 0x0002, 0x0000], 48], // benchmarking
  [[0x2001, 0x0010], 28], // ORCHID
  [[0x2001, 0x0020], 28], // ORCHIDv2
  [[0x2001, 0x0db8], 32], // documentation
  [[0x2002], 16], // 6to4
  [[0x3fff, 0x0000], 20], // documentation (RFC 9637)
]

function inPrefix(words: number[], [prefix, bits]: [number[], number]) {
  for (let index = 0; index * 16 < bits; index++) {
    const take = Math.min(16, bits - index * 16)
    const mask = (0xffff << (16 - take)) & 0xffff
    if ((words[index]! & mask) !== ((prefix[index] ?? 0) & mask)) return false
  }
  return true
}

export function isPublicProbeAddress(address: unknown): address is string {
  if (typeof address !== "string" || address.length > 45) return false
  const v4 = ipv4(address)
  if (v4) return !IPV4_REFUSED.some((block) => inBlock(v4, block))
  const v6 = ipv6(address)
  if (!v6) return false
  return (v6[0]! & 0xe000) === 0x2000 && !IPV6_REFUSED.some((block) => inPrefix(v6, block))
}

export function vetProbeTarget(host: unknown, port: unknown, reviewed: ReadonlySet<string>): asserts host is string {
  if (!probeHostname(host) || !reviewed.has(host)) throw new Error("TLS observation target is not a reviewed hostname")
  if (port !== PROBE_PORT) throw new Error("TLS observation connects only to port 443")
}

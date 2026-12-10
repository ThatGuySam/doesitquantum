/** TLS 1.3 hybrid groups from RFC 10024, by IANA code point. */
export const TLS_GROUPS: Readonly<Record<number, string>> = {
  0x001d: "X25519",
  0x0017: "P-256",
  0x11ec: "X25519MLKEM768",
  0x11eb: "SecP256r1MLKEM768",
  0x11ed: "SecP384r1MLKEM1024",
}

/** Offered in this order, most widely deployed first. Object key order would sort them. */
export const TLS_PROFILES = {
  "pq-only": [0x11ec, 0x11eb, 0x11ed],
  "classical-only": [0x001d, 0x0017],
  preference: [0x11ec, 0x001d, 0x0017],
} as const
export type TlsProfile = keyof typeof TLS_PROFILES

export function isHybridGroup(group: number): boolean {
  return group === 0x11ec || group === 0x11eb || group === 0x11ed
}

const HELLO_RETRY_RANDOM = "cf21ad74e59a6111be1d8c021e65b891c2a211167abb8c5e079e09e2c8a8339c"

const ALERTS: Record<number, string> = {
  40: "handshake_failure",
  47: "illegal_parameter",
  70: "protocol_version",
  80: "internal_error",
  109: "missing_extension",
  112: "unrecognized_name",
}

function u16(value: number): number[] {
  return [(value >> 8) & 0xff, value & 0xff]
}

function extension(type: number, body: number[]): number[] {
  return [...u16(type), ...u16(body.length), ...body]
}

/**
 * A ClientHello that sends no key share. A server can answer with a HelloRetryRequest naming one
 * of the offered groups.
 * No keys are generated and the handshake is never completed.
 */
export function buildClientHello(host: string, offered: readonly number[] = TLS_PROFILES["pq-only"]): Uint8Array {
  const name = [...new TextEncoder().encode(host.replace(/\.$/, ""))]
  const serverName = host.includes(":") || /^\d+(?:\.\d+){3}$/.test(host)
    ? []
    : extension(0, [...u16(name.length + 3), 0, ...u16(name.length), ...name])
  const groups = offered.flatMap(u16)
  const signatureSchemes = [0x0403, 0x0503, 0x0603, 0x0804, 0x0805, 0x0806, 0x0807, 0x0401, 0x0501]
  const schemes = signatureSchemes.flatMap(u16)
  const extensions = [
    ...serverName,
    ...extension(43, [2, 0x03, 0x04]),
    ...extension(10, [...u16(groups.length), ...groups]),
    ...extension(13, [...u16(schemes.length), ...schemes]),
    ...extension(51, [0, 0]),
  ]
  const random = [...crypto.getRandomValues(new Uint8Array(32))]
  const sessionId = [...crypto.getRandomValues(new Uint8Array(32))]
  const body = [
    0x03,
    0x03,
    ...random,
    sessionId.length,
    ...sessionId,
    ...u16(6),
    0x13,
    0x01,
    0x13,
    0x02,
    0x13,
    0x03,
    1,
    0,
    ...u16(extensions.length),
    ...extensions,
  ]
  const handshake = [1, 0, ...u16(body.length), ...body]
  return Uint8Array.from([0x16, 0x03, 0x01, ...u16(handshake.length), ...handshake])
}

export type TlsFlight =
  | { kind: "hrr" | "server-hello"; group: number | null; version: string }
  | { kind: "alert"; alert: string }
  | { kind: "invalid"; detail: string }

const invalid: TlsFlight = { kind: "invalid", detail: "invalid ServerHello" }
const MAX_TLS_RECORD = 16_384
export const MAX_SERVER_FLIGHT = MAX_TLS_RECORD + 1024
export const CLOSE_NOTIFY = Uint8Array.of(0x15, 3, 3, 0, 2, 1, 0)

const tlsVersion = (code: number) => ["SSL 3.0", "1.0", "1.1", "1.2", "1.3"][code - 0x0300] ?? `0x${code.toString(16)}`

function parseServerHello(hello: Uint8Array): TlsFlight {
  if (hello[0] !== 2 || hello.length < 42) return invalid
  const view = new DataView(hello.buffer, hello.byteOffset, hello.byteLength)
  const legacyVersion = view.getUint16(4)
  const sessionLength = view.getUint8(38)
  let at = 42 + sessionLength
  if (sessionLength > 32 || at > hello.length || legacyVersion < 0x0300 || legacyVersion > 0x0303) return invalid
  const retry = Array.from(hello.subarray(6, 38), (byte) => byte.toString(16).padStart(2, "0")).join("") === HELLO_RETRY_RANDOM
  if (at === hello.length) return retry ? invalid : { kind: "server-hello", group: null, version: tlsVersion(legacyVersion) }
  if (at + 2 > hello.length || at + 2 + view.getUint16(at) !== hello.length) return invalid
  at += 2
  let group: number | null = null
  let version: number | undefined
  while (at < hello.length) {
    if (at + 4 > hello.length) return invalid
    const type = view.getUint16(at)
    const length = view.getUint16(at + 2)
    at += 4
    if (at + length > hello.length) return invalid
    if (type === 43) {
      if (length !== 2 || version !== undefined) return invalid
      version = view.getUint16(at)
    }
    if (type === 51) {
      if (group !== null || (retry ? length !== 2 : length <= 4 || view.getUint16(at + 2) !== length - 4)) return invalid
      group = view.getUint16(at)
    }
    at += length
  }
  if ((retry || group !== null) && (version !== 0x0304 || group === null)) return invalid
  return { kind: retry ? "hrr" : "server-hello", group, version: tlsVersion(version ?? legacyVersion) }
}

/** Parse a complete alert or the first ServerHello, including one split across TLS records. */
export function readTlsFlight(bytes: Uint8Array): TlsFlight | null {
  const hello = new Uint8Array(Math.min(bytes.length, MAX_SERVER_FLIGHT))
  let length = 0
  for (let at = 0; at + 5 <= bytes.length;) {
    const type = bytes[at]
    const size = ((bytes[at + 3] ?? 0) << 8) | (bytes[at + 4] ?? 0)
    if (size === 0 || size > MAX_TLS_RECORD || at + 5 + size > MAX_SERVER_FLIGHT) return invalid
    const end = at + 5 + size
    if (end > bytes.length) return null
    const record = bytes.subarray(at + 5, end)
    at = end
    if (type === 0x15 && !length && size === 2) {
      const code = record[1] ?? 255
      return { kind: "alert", alert: ALERTS[code] ?? `alert-${code}` }
    }
    if (type !== 0x16) return invalid
    hello.set(record, length)
    length += size
    if (hello[0] !== 2) return invalid
    if (length < 4) continue
    const expected = 4 + (hello[1]! << 16) + (hello[2]! << 8) + hello[3]!
    if (expected > MAX_SERVER_FLIGHT) return invalid
    if (length >= expected) return parseServerHello(hello.subarray(0, expected))
  }
  return null
}

export interface TlsSocket {
  readable: { getReader(): Pick<ReadableStreamDefaultReader<Uint8Array>, "read" | "releaseLock"> }
  writable: WritableStream<Uint8Array>
  remoteAddress: string | null
  close: () => void
}

export type TlsConnect = (host: string, port: number, signal: AbortSignal) => Promise<TlsSocket>
export type TlsExchange = {
  answer: TlsFlight | { kind: "timeout" | "refused" | "closed"; detail: string }
  sent: boolean
  remoteAddress: string | null
}

export async function exchangeHello(connect: TlsConnect, host: string, port: number,
  profile: TlsProfile, timeoutMs = 8000): Promise<TlsExchange> {
  const deadline = AbortSignal.timeout(timeoutMs)
  let socket: TlsSocket | undefined
  let sent = false
  const abort = () => socket?.close()
  deadline.addEventListener("abort", abort, { once: true })
  try {
    socket = await connect(host, port, deadline)
    deadline.throwIfAborted()
    const writer = socket.writable.getWriter()
    const reader = socket.readable.getReader()
    try {
      sent = true
      await writer.write(buildClientHello(host, TLS_PROFILES[profile]))
      const bytes = new Uint8Array(MAX_SERVER_FLIGHT)
      let size = 0
      while (size < bytes.length) {
        const { done, value } = await reader.read()
        if (done) break
        const part = value.subarray(0, bytes.length - size)
        bytes.set(part, size)
        size += part.length
        const answer = readTlsFlight(bytes.subarray(0, size))
        if (!answer) continue
        if (answer.kind === "hrr" || answer.kind === "server-hello") {
          if ((answer.kind === "hrr" || answer.version !== "1.3")) await writer.write(CLOSE_NOTIFY).catch(() => {})
          if (answer.group !== null && !TLS_PROFILES[profile].some((group) => group === answer.group)) {
            return { answer: invalid, sent, remoteAddress: socket.remoteAddress }
          }
        }
        return { answer, sent, remoteAddress: socket.remoteAddress }
      }
      deadline.throwIfAborted()
      return { answer: { kind: "closed", detail: "connection closed with no answer" }, sent, remoteAddress: socket.remoteAddress }
    } finally {
      reader.releaseLock()
      writer.releaseLock()
    }
  } catch (error) {
    const kind = deadline.aborted ? "timeout" : sent ? "closed" : "refused"
    const detail = deadline.aborted ? "timed out" : error instanceof Error ? error.message : String(error)
    return { answer: { kind, detail }, sent, remoteAddress: socket?.remoteAddress ?? null }
  } finally {
    deadline.removeEventListener("abort", abort)
    socket?.close()
  }
}

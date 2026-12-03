import { connect, isIP } from "node:net"

/** TLS 1.3 hybrid groups from RFC 10024, by IANA code point. */
const HYBRID_GROUPS: Record<number, string> = {
  0x11ec: "X25519MLKEM768",
  0x11eb: "SecP256r1MLKEM768",
  0x11ed: "SecP384r1MLKEM1024",
}

export type TlsProbeOutcome =
  | { result: "hybrid"; group: string }
  | { result: "no-hybrid"; detail: string }
  | { result: "error"; detail: string }

/** Offered in this order, most widely deployed first. Object key order would sort them. */
const OFFER_ORDER = [0x11ec, 0x11eb, 0x11ed]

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
 * A ClientHello that offers only the hybrid groups and sends no key share. A server that supports
 * one can answer with a HelloRetryRequest naming it. Many other conditions can cause a refusal.
 * No keys are generated and the handshake is never completed.
 */
export function buildClientHello(host: string): Uint8Array {
  const name = [...new TextEncoder().encode(host.replace(/\.$/, ""))]
  const serverName = isIP(host)
    ? []
    : extension(0, [...u16(name.length + 3), 0, ...u16(name.length), ...name])
  const groups = OFFER_ORDER.flatMap(u16)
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

/** Reads the first TLS record of the server's answer. Returns null until enough bytes arrive. */
export function readServerAnswer(data: Uint8Array): TlsProbeOutcome | null {
  if (data.length < 5) return null
  const type = data[0]
  const length = ((data[3] ?? 0) << 8) | (data[4] ?? 0)
  if (data.length < 5 + length) return null
  const record = data.subarray(5, 5 + length)
  if (type === 0x15) {
    const code = record[1]
    const alert = code === undefined ? "malformed alert" : ALERTS[code] ?? `alert ${code}`
    return { result: "error", detail: `server sent ${alert}; hybrid support is inconclusive` }
  }
  if (type !== 0x16 || record[0] !== 2 || record.length < 42) {
    return { result: "error", detail: "unexpected answer from server" }
  }
  const view = new DataView(record.buffer, record.byteOffset, record.byteLength)
  const helloEnd = 4 + (view.getUint8(1) << 16) + view.getUint16(2)
  // ServerHello: type(1) length(3) version(2) random(32) session_id cipher(2) compression(1) ext.
  const sessionLength = view.getUint8(38)
  let at = 42 + sessionLength
  const invalid: TlsProbeOutcome = { result: "error", detail: "invalid or fragmented ServerHello" }
  if (sessionLength > 32 || helloEnd > record.length || at > helloEnd) return invalid
  const legacyVersion = view.getUint16(4)
  if (legacyVersion < 0x0300 || legacyVersion > 0x0303) return invalid
  if (at === helloEnd) {
    return { result: "no-hybrid", detail: "server answered with TLS 1.2 or older" }
  }
  if (at + 2 > helloEnd || at + 2 + view.getUint16(at) !== helloEnd) return invalid
  at += 2
  const retry = Buffer.from(record.subarray(6, 38)).toString("hex") === HELLO_RETRY_RANDOM
  let selected: number | undefined
  let version: number | undefined
  while (at < helloEnd) {
    if (at + 4 > helloEnd) return invalid
    const extType = view.getUint16(at)
    const extLength = view.getUint16(at + 2)
    at += 4
    if (at + extLength > helloEnd) return invalid
    if (extType === 43) {
      if (extLength !== 2 || version !== undefined) return invalid
      version = view.getUint16(at)
    }
    if (extType === 51 && retry) {
      if (extLength !== 2 || selected !== undefined) return invalid
      selected = view.getUint16(at)
    }
    at += extLength
  }
  if (!retry && version === undefined) {
    return { result: "no-hybrid", detail: "server answered with TLS 1.2 or older" }
  }
  const group = selected === undefined ? undefined : HYBRID_GROUPS[selected]
  if (version === 0x0304 && group !== undefined) return { result: "hybrid", group }
  return { result: "error", detail: "server did not request one of the offered TLS 1.3 groups" }
}

export function probeTls(host: string, port = 443, timeoutMs = 8000): Promise<TlsProbeOutcome> {
  return new Promise((resolve) => {
    const socket = connect({ host, port })
    let received = new Uint8Array(0)
    let settled = false
    const finish = (outcome: TlsProbeOutcome): void => {
      if (settled) return
      settled = true
      clearTimeout(deadline)
      socket.destroy()
      resolve(outcome)
    }
    const deadline = setTimeout(() => finish({ result: "error", detail: "timed out" }), timeoutMs)
    socket.on("connect", () => socket.write(buildClientHello(host)))
    socket.on("data", (chunk: Uint8Array) => {
      const joined = new Uint8Array(received.length + chunk.length)
      joined.set(received)
      joined.set(chunk, received.length)
      received = joined
      const outcome = readServerAnswer(received)
      if (outcome !== null) finish(outcome)
    })
    socket.on("error", (error: Error) => finish({ result: "error", detail: error.message }))
    socket.on("close", () =>
      finish({ result: "error", detail: "connection closed with no answer" }),
    )
  })
}

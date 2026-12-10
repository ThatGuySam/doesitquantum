import { lookup } from "node:dns/promises"
import { connect } from "node:net"
import { Duplex } from "node:stream"
import { exchangeHello, isHybridGroup, readTlsFlight, TLS_GROUPS, type TlsConnect, type TlsFlight } from "./tls-hello"

export { buildClientHello } from "./tls-hello"

export type TlsProbeOutcome =
  | { result: "hybrid"; group: string }
  | { result: "no-hybrid"; detail: string }
  | { result: "error"; detail: string }

function legacyResult(answer: TlsFlight | { kind: "timeout" | "refused" | "closed"; detail: string }): TlsProbeOutcome {
  if (answer.kind === "alert") {
    const alert = answer.alert.startsWith("alert-") ? answer.alert.replace("-", " ") : answer.alert
    return { result: "error", detail: `server sent ${alert}; hybrid support is inconclusive` }
  }
  if ("detail" in answer) return { result: "error", detail: answer.detail }
  if (answer.kind === "hrr" && answer.group !== null && isHybridGroup(answer.group)) {
    return { result: "hybrid", group: TLS_GROUPS[answer.group]! }
  }
  if (answer.kind === "server-hello" && answer.version !== "1.3") {
    return { result: "no-hybrid", detail: "server answered with TLS 1.2 or older" }
  }
  return { result: "error", detail: "server did not request one of the offered TLS 1.3 groups" }
}

export function readServerAnswer(data: Uint8Array): TlsProbeOutcome | null {
  const answer = readTlsFlight(data)
  return answer ? legacyResult(answer) : null
}

export const connectTlsSocket: TlsConnect = (host, port, signal) => new Promise((resolve, reject) => {
  const socket = connect({ host, port, signal })
  const streams = Duplex.toWeb(socket)
  socket.once("error", reject)
  socket.once("connect", () => resolve({
    readable: streams.readable,
    writable: streams.writable,
    remoteAddress: socket.remoteAddress ?? null,
    close: () => socket.destroy(),
  }))
})

function publicAddress(address: string, family: number) {
  if (family === 6) return /^[23][a-f0-9]{3}:/i.test(address) && !/^(?:2001:(?:db8:|0*:)|2002:)/i.test(address)
  const [a, b, c] = address.split(".").map(Number)
  return a !== undefined && a > 0 && a < 224 && a !== 10 && a !== 127 && b !== undefined &&
    !(a === 100 && b >= 64 && b <= 127) && !(a === 169 && b === 254) &&
    !(a === 172 && b >= 16 && b <= 31) && !(a === 192 && (b === 168 || (b === 0 && (c === 0 || c === 2)))) &&
    !(a === 198 && (b === 18 || b === 19 || (b === 51 && c === 100))) && !(a === 203 && b === 0 && c === 113)
}

export const connectPublicTlsSocket: TlsConnect = async (host, port, signal) => {
  const { address, family } = await lookup(host)
  signal.throwIfAborted()
  if (!publicAddress(address, family)) throw new Error("TLS observation needs a public address")
  return connectTlsSocket(address, port, signal)
}

export async function probeTls(host: string, port = 443, timeoutMs = 8000): Promise<TlsProbeOutcome> {
  const { answer } = await exchangeHello(connectTlsSocket, host, port, "pq-only", timeoutMs)
  return legacyResult(answer)
}

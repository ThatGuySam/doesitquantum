import type { TlsConnect } from "../../../cli/src/tls-hello"
import { probeHostname } from "./observations"

interface WorkerSocket {
  readable: ReadableStream<Uint8Array>
  writable: WritableStream<Uint8Array>
  opened: Promise<{ remoteAddress?: string }>
  closed: Promise<void>
  close: () => Promise<void>
}

type Connect = (address: { hostname: string; port: number }, options: { secureTransport: "off" }) => WorkerSocket

export function workerTlsConnect(connect: Connect): TlsConnect {
  return async (hostname, port, signal) => {
    signal.throwIfAborted()
    if (!probeHostname(hostname) || !Number.isInteger(port) || port < 1 || port > 65535) {
      throw new Error("Worker probe requires a reviewed DNS hostname and TCP port")
    }
    const socket = connect({ hostname, port }, { secureTransport: "off" })
    void socket.closed.catch(() => {})
    const close = () => { void socket.close().catch(() => {}) }
    let abort: () => void = close
    const cancelled = new Promise<never>((_, reject) => {
      abort = () => {
        close()
        reject(signal.reason)
      }
      signal.addEventListener("abort", abort, { once: true })
      if (signal.aborted) abort()
    })
    try {
      const { remoteAddress } = await Promise.race([socket.opened, cancelled])
      return { readable: socket.readable, writable: socket.writable, remoteAddress: remoteAddress ?? null, close }
    } catch (error) {
      if (!signal.aborted) close()
      throw error
    } finally {
      signal.removeEventListener("abort", abort)
    }
  }
}

import type { TlsConnect } from "../../../cli/src/tls-hello"
import { isPublicProbeAddress, vetProbeTarget } from "./probe-address"

interface WorkerSocket {
  readable: ReadableStream<Uint8Array>
  writable: WritableStream<Uint8Array>
  opened: Promise<{ remoteAddress?: string }>
  closed: Promise<void>
  close: () => Promise<void>
}

export type WorkerConnect = (address: { hostname: string; port: number }, options: { secureTransport: "off" }) => WorkerSocket
export type ResolveAddress = (host: string, signal: AbortSignal) => Promise<string>

// Resolve and vet before connecting, then connect to the vetted address so a second lookup cannot change it.
export function workerTlsConnect(connect: WorkerConnect, resolve: ResolveAddress, reviewed: ReadonlySet<string>): TlsConnect {
  return async (hostname, port, signal) => {
    signal.throwIfAborted()
    vetProbeTarget(hostname, port, reviewed)
    const address = await resolve(hostname, signal)
    signal.throwIfAborted()
    if (!isPublicProbeAddress(address)) throw new Error("TLS observation needs a public address")
    const socket = connect({ hostname: address, port }, { secureTransport: "off" })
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
      await Promise.race([socket.opened, cancelled])
      return { readable: socket.readable, writable: socket.writable, remoteAddress: address, close }
    } catch (error) {
      if (!signal.aborted) close()
      throw error
    } finally {
      signal.removeEventListener("abort", abort)
    }
  }
}

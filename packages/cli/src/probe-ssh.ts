import { connect } from "node:net"

const PQ_KEX = new Set([
  "mlkem768x25519-sha256",
  "mlkem768nistp256-sha256",
  "mlkem1024nistp384-sha384",
  "sntrup761x25519-sha512",
  "sntrup761x25519-sha512@openssh.com",
])
const PQ_HOST_KEYS = new Set([
  "ssh-mldsa44-ed25519",
  "ssh-mldsa44-ed25519-cert-v01@openssh.com",
  "ssh-mldsa44-ed25519@openssh.com",
])

export type SshProbeOutcome =
  | {
      result: "ok"
      banner: string
      kex: string[]
      hostKeys: string[]
      pqKex: string[]
      pqHostKeys: string[]
    }
  | { result: "error"; detail: string }

/** Parses the server's unencrypted KEXINIT packet: the algorithm lists it offers. */
export function readKexInit(packet: Uint8Array): { kex: string[]; hostKeys: string[] } | null {
  // packet_length(4) padding_length(1) type(1)=20 cookie(16) then name-lists.
  if (packet.length < 22 || packet[5] !== 20) return null
  const view = new DataView(packet.buffer, packet.byteOffset, packet.byteLength)
  const decoder = new TextDecoder()
  let at = 22
  const lists: string[][] = []
  for (let index = 0; index < 2; index += 1) {
    if (at + 4 > packet.length) return null
    const length = view.getUint32(at)
    at += 4
    if (at + length > packet.length) return null
    lists.push(decoder.decode(packet.subarray(at, at + length)).split(","))
    at += length
  }
  return { kex: lists[0] ?? [], hostKeys: lists[1] ?? [] }
}

/**
 * Reads what an SSH server offers without logging in: its banner and KEXINIT are sent in the clear
 * before any authentication. Nothing is negotiated and no credentials are used.
 */
export function probeSsh(host: string, port = 22, timeoutMs = 8000): Promise<SshProbeOutcome> {
  return new Promise((resolve) => {
    const socket = connect({ host, port })
    let received = new Uint8Array(0)
    let banner: string | null = null
    let identificationBytes = 0
    let settled = false
    const finish = (outcome: SshProbeOutcome): void => {
      if (settled) return
      settled = true
      clearTimeout(deadline)
      socket.destroy()
      resolve(outcome)
    }
    const deadline = setTimeout(() => finish({ result: "error", detail: "timed out" }), timeoutMs)
    socket.on("data", (chunk: Uint8Array) => {
      const joined = new Uint8Array(received.length + chunk.length)
      joined.set(received)
      joined.set(chunk, received.length)
      received = joined
      while (banner === null) {
        const newline = received.indexOf(0x0a)
        if (identificationBytes + (newline === -1 ? received.length : newline + 1) > 8192) {
          return finish({ result: "error", detail: "SSH identification exceeded 8192 bytes" })
        }
        if (newline === -1) return
        const line = new TextDecoder().decode(received.subarray(0, newline)).trimEnd()
        identificationBytes += newline + 1
        received = received.subarray(newline + 1)
        if (line.startsWith("SSH-")) {
          banner = line
          socket.write("SSH-2.0-doesitquantum_probe\r\n")
        }
      }
      if (received.length < 4) return
      const length = new DataView(received.buffer, received.byteOffset).getUint32(0)
      if (length > 100_000) return finish({ result: "error", detail: "unexpected SSH packet" })
      if (received.length < 4 + length) return
      const lists = readKexInit(received.subarray(0, 4 + length))
      if (lists === null) return finish({ result: "error", detail: "could not read KEXINIT" })
      finish({
        result: "ok",
        banner,
        ...lists,
        pqKex: lists.kex.filter((name) => PQ_KEX.has(name)),
        pqHostKeys: lists.hostKeys.filter((name) => PQ_HOST_KEYS.has(name)),
      })
    })
    socket.on("error", (error: Error) => finish({ result: "error", detail: error.message }))
    socket.on("close", () =>
      finish({ result: "error", detail: "connection closed with no answer" }),
    )
  })
}

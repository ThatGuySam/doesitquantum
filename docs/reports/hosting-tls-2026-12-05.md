# Hosting HTTPS checks on December 5, 2026

DigitalOcean Spaces CDN, DigitalOcean App Platform, and Render Web Services used hybrid key exchange on the three public endpoints tested. All three handshakes used an ECDSA signature. These observations cover the client connection to the named hostname.

| Product | Tested hostname | TLS group | Handshake signature |
| --- | --- | --- | --- |
| DigitalOcean Spaces CDN | `art-aesthetic-computer.sfo3.cdn.digitaloceanspaces.com` | `X25519MLKEM768` | `ecdsa_secp256r1_sha256` |
| DigitalOcean App Platform | `mars-ticket-to-pr-console-6ms2v.ondigitalocean.app` | `X25519MLKEM768` | `ecdsa_secp256r1_sha256` |
| Render Web Services | `firstdeploy-demo.onrender.com` | `X25519MLKEM768` | `ecdsa_secp256r1_sha256` |

OpenSSL 3.6.5 negotiated TLS 1.3 and verified the hostname on every connection. The same group negotiated with a hybrid-only offer and with `X25519` available as a fallback. Use a hostname from the table to reproduce the second check.

```sh
openssl s_client -connect "$host:443" -servername "$host" \
  -verify_hostname "$host" -verify_return_error -brief -tls1_3 \
  -groups X25519MLKEM768:X25519 </dev/null
```

- DigitalOcean reports post-quantum cipher support on the Spaces CDN. The tested bucket belongs to Aesthetic Computer. [DigitalOcean announcement](https://www.digitalocean.com/blog/post-quantum-cryptography-at-digitalocean) · [Aesthetic Computer deployment report](https://tangled.org/aesthetic.computer/core/blob/1a1c5ac28d51acfd86e9bcdcfbacdf28891919c0/oven/REPORT.md)
- DigitalOcean and Render publish the tested app endpoints as demos. [DigitalOcean demo](https://www.digitalocean.com/community/tutorials/ai-coding-agent-tickets-to-reviewed-pull-requests) · [Render demo](https://render.com/tutorials/firstdeploy/what-is-render)
- Railway documents ECDSA certificates for its public edge. Railway and Scaleway key exchange remains unconfirmed at the service level. [Railway public networking](https://docs.railway.com/networking/public-networking/specs-and-limits) · [Scaleway Edge Services](https://www.scaleway.com/en/edge-services/)

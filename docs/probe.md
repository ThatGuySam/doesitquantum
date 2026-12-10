# Does It Quantum TLS observations

We send three TLS ClientHellos to reviewed public service endpoints. The offers contain hybrid groups, classical groups, or both. We record the group the endpoint requests in its first reply. An early reply describes that endpoint, client offer and network location at the recorded time. The probe stops before authentication and sends no application requests, credentials or payloads.

Each hostname has one UTC slot per day. We space the three offers by at least two seconds and assign a separate hourly slot to each endpoint in a provider group. Endpoints with confirmed hybrid preference are eligible once a week. The public [target list](../packages/updater/observe-targets.json) includes the opt-outs, which cover the listed domain and all its subdomains. The catalog also enrolls specific service endpoints through its `check` records.

Before each connection we resolve the hostname and refuse private, loopback, link-local, shared (CGNAT), documentation, benchmarking, multicast, reserved, unspecified, IPv4-mapped, 6to4 and Teredo addresses. We connect only to port 443 and only to hostnames on the reviewed list or in a catalog entry's `check` records, never to an IP literal. The Cloudflare Worker resolves names over DNS-over-HTTPS and dials the vetted address directly.

To ask that a host be removed, add it to `opt_out` by pull request or open an issue in this repository with the hostname. Observations may open evidence-review flags. A product status requires evidence that covers that product's configuration and operations.

# Does It Quantum TLS observations

We send three TLS ClientHellos to reviewed public service endpoints. The offers contain hybrid groups, classical groups, or both. We record the group the endpoint requests in its first reply. An early reply describes that endpoint, client offer and network location at the recorded time. The probe stops before authentication and sends no application requests, credentials or payloads.

Each hostname has one UTC slot per day. We space the three offers by at least two seconds and assign a separate hourly slot to each endpoint in a provider group. Endpoints with confirmed hybrid preference are eligible once a week. The public [target list](../packages/updater/observe-targets.json) includes the opt-outs, which cover the listed domain and all its subdomains. The catalog also enrolls specific service endpoints through its `check` records.

To ask that a host be removed, add it to `opt_out` by pull request or open an issue in this repository with the hostname. Observations may open evidence-review flags. A product status requires evidence that covers that product's configuration and operations.

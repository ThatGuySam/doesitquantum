# Does It Quantum

Find out which software, packages, operating systems, and cloud services use
post-quantum cryptography. Each entry lists the evidence for key exchange and
signatures separately. [Browse the site](https://doesitquantum.com).

## How to read the statuses

| Status | Meaning |
| --- | --- |
| Post-quantum by default | The documented default uses post-quantum cryptography for this capability. |
| Available with setup | A setting, policy, or explicit API call enables it. |
| Not post-quantum | A source supports a definite negative for the stated scope. |
| Not applicable | The capability is outside the scope of the product. |
| Unknown | There is too little evidence to assign a status. |

A version is the earliest covered release when known. The verification date
tells you when the entry was last reviewed. Open the entry to see the exact
scope, source, and confidence.

## Contribute

Edit the linked Markdown entry on GitHub and open a pull request once
contributions are open. For a new entry, start with the
[contribution guide](CONTRIBUTING.md). Until pull requests open, send
corrections by [replying to this post](https://x.com/thatguysam/status/2128391040675758183).

## Catalog

<!-- BEGIN GENERATED CATALOG -->

### Apps

- **iMessage** · Key exchange: Post-quantum by default since iOS 17.4 · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/messaging/imessage.md) · [Site](https://doesitquantum.com/messaging/imessage/)
- **Signal** · Key exchange: Post-quantum by default · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/messaging/signal.md) · [Site](https://doesitquantum.com/messaging/signal/)

### Cloud services

- **Akamai delivery** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/akamai.md) · [Site](https://doesitquantum.com/cloud/akamai/)
- **AWS** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/aws.md) · [Site](https://doesitquantum.com/cloud/aws/)
- **Cloudflare** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/cloudflare.md) · [Site](https://doesitquantum.com/cloud/cloudflare/)
- **DigitalOcean managed load-balancer TLS** · Key exchange: Unknown · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/digitalocean.md) · [Site](https://doesitquantum.com/cloud/digitalocean/)
- **Fastly CDN TLS 1.3** · Key exchange: Post-quantum by default since rollout began 2025-04 · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/fastly.md) · [Site](https://doesitquantum.com/cloud/fastly/)
- **Fly.io Fly Proxy TLS** · Key exchange: Unknown · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/fly.md) · [Site](https://doesitquantum.com/cloud/fly/)
- **GitHub** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/github.md) · [Site](https://doesitquantum.com/cloud/github/)
- **Google Cloud** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/gcp.md) · [Site](https://doesitquantum.com/cloud/gcp/)
- **Let’s Encrypt production public certificate issuance** · Key exchange: Not applicable · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/letsencrypt.md) · [Site](https://doesitquantum.com/cloud/letsencrypt/)
- **Microsoft Azure** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/azure.md) · [Site](https://doesitquantum.com/cloud/azure/)
- **Netlify-managed HTTPS** · Key exchange: Unknown · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/netlify.md) · [Site](https://doesitquantum.com/cloud/netlify/)
- **npm public registry TLS and registry package signatures** · Key exchange: Not post-quantum · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/npm.md) · [Site](https://doesitquantum.com/cloud/npm/)
- **Stripe public API TLS** · Key exchange: Not post-quantum · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/stripe.md) · [Site](https://doesitquantum.com/cloud/stripe/)
- **Vercel CDN** · Key exchange: Post-quantum by default since 2025-11-07 · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/vercel.md) · [Site](https://doesitquantum.com/cloud/vercel/)

#### Akamai delivery

- **Akamai client to edge** · Key exchange: Post-quantum by default since PQC Client to Edge · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/akamai/akamai-edge.md) · [Site](https://doesitquantum.com/cloud/akamai-edge/)
- **Akamai edge to origin** · Key exchange: Available with setup since Post Quantum Cryptography to Origin · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/akamai/akamai-origin.md) · [Site](https://doesitquantum.com/cloud/akamai-origin/)

#### AWS

- **ACM public certificate issuance** · Key exchange: Not applicable · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-acm.md) · [Site](https://doesitquantum.com/cloud/aws-acm/)
- **Application Load Balancer &#40;CLI, IaC or existing listener&#41;** · Key exchange: Available with setup since ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09 · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-alb-api.md) · [Site](https://doesitquantum.com/cloud/aws-alb-api/)
- **Application Load Balancer &#40;new console listener&#41;** · Key exchange: Post-quantum by default since ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09 · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-alb-console.md) · [Site](https://doesitquantum.com/cloud/aws-alb-console/)
- **Application Load Balancer CNSA 2.0 interop listener** · Key exchange: Available with setup since 2026-11-20 · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-alb-cnsa2.md) · [Site](https://doesitquantum.com/cloud/aws-alb-cnsa2/)
- **Aurora MySQL client TLS** · Key exchange: Post-quantum by default since 8.4.8 · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-aurora-mysql.md) · [Site](https://doesitquantum.com/cloud/aws-aurora-mysql/)
- **Aurora PostgreSQL client TLS** · Key exchange: Available with setup since 18 · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-aurora-pg.md) · [Site](https://doesitquantum.com/cloud/aws-aurora-pg/)
- **AWS CLI v2 on Linux** · Key exchange: Post-quantum by default since 2.34.54 · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-cli.md) · [Site](https://doesitquantum.com/cloud/aws-cli/)
- **AWS Private CA certificate issuance** · Key exchange: Not applicable · Signatures: Available with setup since 2025-11-10 · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-private-ca.md) · [Site](https://doesitquantum.com/cloud/aws-private-ca/)
- **AWS SDK for Go, Java, Node.js and Boto3** · Key exchange: Post-quantum by default since Go 1.24 · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-sdk.md) · [Site](https://doesitquantum.com/cloud/aws-sdk/)
- **CloudFront to custom HTTPS origin** · Key exchange: Not post-quantum · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-origin.md) · [Site](https://doesitquantum.com/cloud/aws-origin/)
- **CloudFront viewer TLS** · Key exchange: Post-quantum by default since 2025-09-05 · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-cloudfront.md) · [Site](https://doesitquantum.com/cloud/aws-cloudfront/)
- **Direct Connect data link** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-direct-connect.md) · [Site](https://doesitquantum.com/cloud/aws-direct-connect/)
- **EC2 Linux SSH and EC2-managed key pairs** · Key exchange: Unknown · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-ssh.md) · [Site](https://doesitquantum.com/cloud/aws-ssh/)
- **Internal service-to-service encryption** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-internal.md) · [Site](https://doesitquantum.com/cloud/aws-internal/)
- **KMS application signing** · Key exchange: Not applicable · Signatures: Available with setup since 2025-06-13 · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-kms-sign.md) · [Site](https://doesitquantum.com/cloud/aws-kms-sign/)
- **KMS key encapsulation** · Key exchange: Available with setup since 2026-10-26 · Signatures: Not applicable · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-kms-kem.md) · [Site](https://doesitquantum.com/cloud/aws-kms-kem/)
- **Network Load Balancer &#40;CLI, IaC or existing listener&#41;** · Key exchange: Available with setup since ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09 · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-nlb-api.md) · [Site](https://doesitquantum.com/cloud/aws-nlb-api/)
- **Network Load Balancer &#40;new console listener&#41;** · Key exchange: Post-quantum by default since ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09 · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-nlb-console.md) · [Site](https://doesitquantum.com/cloud/aws-nlb-console/)
- **RDS for MySQL client TLS** · Key exchange: Post-quantum by default since 8.4.11 · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-rds-mysql.md) · [Site](https://doesitquantum.com/cloud/aws-rds-mysql/)
- **RDS for PostgreSQL client TLS** · Key exchange: Available with setup since 18 · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-rds-pg.md) · [Site](https://doesitquantum.com/cloud/aws-rds-pg/)
- **RDS Proxy client TLS** · Key exchange: Not post-quantum · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-rds-proxy.md) · [Site](https://doesitquantum.com/cloud/aws-rds-proxy/)
- **S3 regional, S3 Tables and S3 Express One Zone** · Key exchange: Post-quantum by default since 2025-11-19 · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-s3.md) · [Site](https://doesitquantum.com/cloud/aws-s3/)
- **Service API TLS &#40;KMS, ACM and Secrets Manager&#41;** · Key exchange: Post-quantum by default since 2025-04-07 · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-api.md) · [Site](https://doesitquantum.com/cloud/aws-api/)
- **Site-to-Site VPN &#40;IKEv2&#41;** · Key exchange: Available with setup since 2026-11-19 · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/aws/aws-vpn.md) · [Site](https://doesitquantum.com/cloud/aws-vpn/)

#### Cloudflare

- **Access for Infrastructure SSH proxy** · Key exchange: Post-quantum by default · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/cloudflare/cloudflare-ssh.md) · [Site](https://doesitquantum.com/cloud/cloudflare-ssh/)
- **Cloudflare API TLS** · Key exchange: Post-quantum by default · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/cloudflare/cloudflare-api.md) · [Site](https://doesitquantum.com/cloud/cloudflare-api/)
- **Cloudflare Go SDK default HTTP transport** · Key exchange: Post-quantum by default since Go 1.24 · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/cloudflare/cloudflare-sdk-go.md) · [Site](https://doesitquantum.com/cloud/cloudflare-sdk-go/)
- **Cloudflare One Client &#40;WARP&#41; MASQUE tunnel** · Key exchange: Post-quantum by default since MASQUE · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/cloudflare/cloudflare-warp.md) · [Site](https://doesitquantum.com/cloud/cloudflare-warp/)
- **Cloudflare to HTTPS origin** · Key exchange: Post-quantum by default since Automatic key exchange &#40;2026-09-08 announcement&#41; · Signatures: Available with setup since 2026-06-17 · Verified 2026-12-03 · [Entry](catalog/cloud/cloudflare/cloudflare-origin.md) · [Site](https://doesitquantum.com/cloud/cloudflare-origin/)
- **cloudflared QUIC tunnel** · Key exchange: Post-quantum by default since quic · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/cloudflare/cloudflare-tunnel.md) · [Site](https://doesitquantum.com/cloud/cloudflare-tunnel/)
- **Hyperdrive to customer database** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/cloudflare/cloudflare-db.md) · [Site](https://doesitquantum.com/cloud/cloudflare-db/)
- **Internal service-to-service TLS** · Key exchange: Unknown · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/cloudflare/cloudflare-internal.md) · [Site](https://doesitquantum.com/cloud/cloudflare-internal/)
- **IPsec private connectivity &#40;IKEv2&#41;** · Key exchange: Available with setup · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/cloudflare/cloudflare-ipsec.md) · [Site](https://doesitquantum.com/cloud/cloudflare-ipsec/)
- **Keyless SSL customer-held keys** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/cloudflare/cloudflare-keyless.md) · [Site](https://doesitquantum.com/cloud/cloudflare-keyless/)
- **Proxied Layer 7 Load Balancing** · Key exchange: Post-quantum by default · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/cloudflare/cloudflare-lb.md) · [Site](https://doesitquantum.com/cloud/cloudflare-lb/)
- **Proxied website and Pages viewer TLS** · Key exchange: Post-quantum by default · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/cloudflare/cloudflare-edge.md) · [Site](https://doesitquantum.com/cloud/cloudflare-edge/)
- **Public edge certificates** · Key exchange: Not applicable · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/cloudflare/cloudflare-cert.md) · [Site](https://doesitquantum.com/cloud/cloudflare-cert/)
- **R2 account S3-compatible endpoint** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/cloudflare/cloudflare-r2-api.md) · [Site](https://doesitquantum.com/cloud/cloudflare-r2-api/)
- **R2 and KV internal key management** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/cloudflare/cloudflare-managed-keys.md) · [Site](https://doesitquantum.com/cloud/cloudflare-managed-keys/)
- **R2 public bucket viewer TLS** · Key exchange: Post-quantum by default · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/cloudflare/cloudflare-r2.md) · [Site](https://doesitquantum.com/cloud/cloudflare-r2/)
- **Worker to D1 binding** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/cloudflare/cloudflare-d1.md) · [Site](https://doesitquantum.com/cloud/cloudflare-d1/)
- **Workers Web Crypto key encapsulation** · Key exchange: Available with setup since 2026-10-01 &#40;webcrypto&#95;modern&#95;algorithms&#41; · Signatures: Not applicable · Verified 2026-12-03 · [Entry](catalog/cloud/cloudflare/cloudflare-workers-kem.md) · [Site](https://doesitquantum.com/cloud/cloudflare-workers-kem/)
- **Workers Web Crypto signing** · Key exchange: Not applicable · Signatures: Available with setup since 2026-10-01 &#40;webcrypto&#95;modern&#95;algorithms&#41; · Verified 2026-12-03 · [Entry](catalog/cloud/cloudflare/cloudflare-workers-sign.md) · [Site](https://doesitquantum.com/cloud/cloudflare-workers-sign/)
- **Wrangler and TypeScript SDK on Node.js** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/cloudflare/cloudflare-sdk.md) · [Site](https://doesitquantum.com/cloud/cloudflare-sdk/)

#### GitHub

- **GitHub Actions OIDC ID token** · Key exchange: Not applicable · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/github/github-oidc.md) · [Site](https://doesitquantum.com/cloud/github-oidc/)
- **GitHub Git over HTTPS and REST API** · Key exchange: Not post-quantum · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/github/github-https.md) · [Site](https://doesitquantum.com/cloud/github-https/)
- **GitHub Pages managed HTTPS** · Key exchange: Unknown · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/github/github-pages.md) · [Site](https://doesitquantum.com/cloud/github-pages/)
- **GitHub SSH transport and host keys** · Key exchange: Post-quantum by default since 2026-10-14 · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/github/github-ssh.md) · [Site](https://doesitquantum.com/cloud/github-ssh/)

#### Google Cloud

- **Application and supported proxy Network Load Balancer frontends** · Key exchange: Post-quantum by default since 2026-10 · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/gcp/gcp-lb.md) · [Site](https://doesitquantum.com/cloud/gcp-lb/)
- **Certificate Authority Service CA signing keys** · Key exchange: Not applicable · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/gcp/gcp-cas.md) · [Site](https://doesitquantum.com/cloud/gcp-cas/)
- **Cloud CDN viewer TLS** · Key exchange: Post-quantum by default since 2026-10 · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/gcp/gcp-cdn.md) · [Site](https://doesitquantum.com/cloud/gcp-cdn/)
- **Cloud Interconnect MACsec link keys** · Key exchange: Not applicable · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/gcp/gcp-interconnect.md) · [Site](https://doesitquantum.com/cloud/gcp-interconnect/)
- **Cloud KMS application signing** · Key exchange: Not applicable · Signatures: Available with setup since GA 2026-07-16 · Verified 2026-12-03 · [Entry](catalog/cloud/gcp/gcp-kms-sign.md) · [Site](https://doesitquantum.com/cloud/gcp-kms-sign/)
- **Cloud KMS key encapsulation** · Key exchange: Available with setup since 2025-09-23 &#40;preview&#41; · Signatures: Not applicable · Verified 2026-12-03 · [Entry](catalog/cloud/gcp/gcp-kms-kem.md) · [Site](https://doesitquantum.com/cloud/gcp-kms-kem/)
- **Cloud SQL for PostgreSQL client TLS** · Key exchange: Unknown · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/gcp/gcp-db.md) · [Site](https://doesitquantum.com/cloud/gcp-db/)
- **Cloud Storage public API TLS** · Key exchange: Post-quantum by default · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/gcp/gcp-storage.md) · [Site](https://doesitquantum.com/cloud/gcp-storage/)
- **Cloud VPN IKE groups** · Key exchange: Not post-quantum · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/gcp/gcp-vpn.md) · [Site](https://doesitquantum.com/cloud/gcp-vpn/)
- **Compute Engine VM SSH** · Key exchange: Post-quantum by default since guest OpenSSH 10.0 · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/gcp/gcp-ssh.md) · [Site](https://doesitquantum.com/cloud/gcp-ssh/)
- **gcloud CLI transport** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/gcp/gcp-cli.md) · [Site](https://doesitquantum.com/cloud/gcp-cli/)
- **Google Cloud API TLS on supported Google Front Ends** · Key exchange: Post-quantum by default · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/gcp/gcp-api.md) · [Site](https://doesitquantum.com/cloud/gcp-api/)
- **Google Cloud Rust client libraries** · Key exchange: Post-quantum by default since standard releases from 2026-01-28 · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/gcp/gcp-sdk.md) · [Site](https://doesitquantum.com/cloud/gcp-sdk/)
- **Internal service-to-service ALTS** · Key exchange: Post-quantum by default · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/gcp/gcp-alts.md) · [Site](https://doesitquantum.com/cloud/gcp-alts/)
- **Load balancer to backend TLS** · Key exchange: Not post-quantum · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/gcp/gcp-origin.md) · [Site](https://doesitquantum.com/cloud/gcp-origin/)

#### Microsoft Azure

- **App Service and Functions inbound TLS &#40;rollout&#41;** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/azure/azure-app-service.md) · [Site](https://doesitquantum.com/cloud/azure-app-service/)
- **Application Gateway v2 TLS** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/azure/azure-app-gateway.md) · [Site](https://doesitquantum.com/cloud/azure-app-gateway/)
- **Azure CLI transport** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/azure/azure-cli.md) · [Site](https://doesitquantum.com/cloud/azure-cli/)
- **Azure SQL Database client TLS** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/azure/azure-db.md) · [Site](https://doesitquantum.com/cloud/azure-db/)
- **Blob Storage endpoint TLS** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/azure/azure-blob.md) · [Site](https://doesitquantum.com/cloud/azure-blob/)
- **Datacenter-to-datacenter traffic** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/azure/azure-internal.md) · [Site](https://doesitquantum.com/cloud/azure-internal/)
- **ExpressRoute Direct physical link** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/azure/azure-expressroute.md) · [Site](https://doesitquantum.com/cloud/azure-expressroute/)
- **Front Door client TLS** · Key exchange: Post-quantum by default since Standard &#40;public announcement 2026-11-06&#41; · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/azure/azure-front-door.md) · [Site](https://doesitquantum.com/cloud/azure-front-door/)
- **Front Door to Azure service origin** · Key exchange: Not post-quantum · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/azure/azure-front-door-origin.md) · [Site](https://doesitquantum.com/cloud/azure-front-door-origin/)
- **Key Vault and Managed HSM asymmetric signing** · Key exchange: Not applicable · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/azure/azure-key-vault-sign.md) · [Site](https://doesitquantum.com/cloud/azure-key-vault-sign/)
- **Key Vault and Managed HSM key wrapping** · Key exchange: Not post-quantum · Signatures: Not applicable · Verified 2026-12-03 · [Entry](catalog/cloud/azure/azure-key-vault-kem.md) · [Site](https://doesitquantum.com/cloud/azure-key-vault-kem/)
- **Key Vault certificate creation** · Key exchange: Not applicable · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/azure/azure-cert.md) · [Site](https://doesitquantum.com/cloud/azure-cert/)
- **Linux VM SSH and Azure-provisioned keys** · Key exchange: Unknown · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/cloud/azure/azure-ssh.md) · [Site](https://doesitquantum.com/cloud/azure-ssh/)
- **Resource Manager public API TLS** · Key exchange: Unknown · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/azure/azure-api.md) · [Site](https://doesitquantum.com/cloud/azure-api/)
- **VPN Gateway site-to-site custom IKE/IPsec policy** · Key exchange: Not post-quantum · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/azure/azure-vpn.md) · [Site](https://doesitquantum.com/cloud/azure-vpn/)
- **Windows Schannel-based SDK clients** · Key exchange: Available with setup since Windows 11 / Server 2025 &#40;GA announced 2026-07-14&#41; · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/cloud/azure/azure-sdk.md) · [Site](https://doesitquantum.com/cloud/azure-sdk/)

### Operating systems

- **iOS and iPadOS** · Key exchange: Post-quantum by default since 26 · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/os/ios.md) · [Site](https://doesitquantum.com/os/ios/)
- **macOS** · Key exchange: Post-quantum by default since 26 · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/os/macos.md) · [Site](https://doesitquantum.com/os/macos/)

### Protocols

- **SSH** · Key exchange: Available with setup · Signatures: Available with setup · Verified 2026-12-03 · [Entry](catalog/protocol/ssh.md) · [Site](https://doesitquantum.com/protocol/ssh/)
- **TLS 1.2** · Key exchange: Not post-quantum · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/protocol/tls-1.2.md) · [Site](https://doesitquantum.com/protocol/tls-1.2/)
- **TLS 1.3** · Key exchange: Available with setup · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/protocol/tls-1.3.md) · [Site](https://doesitquantum.com/protocol/tls-1.3/)
- **WireGuard** · Key exchange: Not post-quantum · Signatures: Not applicable · Verified 2026-12-03 · [Entry](catalog/vpn/wireguard.md) · [Site](https://doesitquantum.com/vpn/wireguard/)

### Runtimes

- **Go** · Key exchange: Post-quantum by default since 1.24 · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/runtime/go.md) · [Site](https://doesitquantum.com/runtime/go/)
- **Java &#40;OpenJDK&#41;** · Key exchange: Post-quantum by default since 27 · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/runtime/java.md) · [Site](https://doesitquantum.com/runtime/java/)
- **Node.js** · Key exchange: Post-quantum by default since 22.20.0 · Signatures: Unknown · Verified 2026-12-03 · [Entry](catalog/runtime/nodejs.md) · [Site](https://doesitquantum.com/runtime/nodejs/)

### Servers

- **Caddy** · Key exchange: Post-quantum by default since 2.10.0 · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/server/caddy.md) · [Site](https://doesitquantum.com/server/caddy/)
- **nginx** · Key exchange: Post-quantum by default · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/server/nginx.md) · [Site](https://doesitquantum.com/server/nginx/)
- **Traefik** · Key exchange: Post-quantum by default since 3.4.2 · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/server/traefik.md) · [Site](https://doesitquantum.com/server/traefik/)

### Software

- **age** · Key exchange: Post-quantum by default since 1.4.0 · Signatures: Not applicable · Verified 2026-12-03 · [Entry](catalog/tool/age.md) · [Site](https://doesitquantum.com/tool/age/)
- **Google Chrome** · Key exchange: Post-quantum by default since 131 · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/tool/chrome.md) · [Site](https://doesitquantum.com/tool/chrome/)
- **Mozilla Firefox** · Key exchange: Post-quantum by default since 132 · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/tool/firefox.md) · [Site](https://doesitquantum.com/tool/firefox/)
- **Mullvad VPN** · Key exchange: Post-quantum by default since 2025.2 · Signatures: Not applicable · Verified 2026-12-03 · [Entry](catalog/vpn/mullvad.md) · [Site](https://doesitquantum.com/vpn/mullvad/)
- **OpenSSH** · Key exchange: Post-quantum by default since 9.0 · Signatures: Available with setup since 10.6 · Verified 2026-12-03 · [Entry](catalog/tool/openssh.md) · [Site](https://doesitquantum.com/tool/openssh/)
- **OpenSSL** · Key exchange: Post-quantum by default since 3.5.0 · Signatures: Available with setup since 3.5.0 · Verified 2026-12-03 · [Entry](catalog/tool/openssl.md) · [Site](https://doesitquantum.com/tool/openssl/)
- **Safari** · Key exchange: Post-quantum by default since 26 · Signatures: Not post-quantum · Verified 2026-12-03 · [Entry](catalog/tool/safari.md) · [Site](https://doesitquantum.com/tool/safari/)
- **Tailscale** · Key exchange: Not post-quantum · Signatures: Not applicable · Verified 2026-12-03 · [Entry](catalog/vpn/tailscale.md) · [Site](https://doesitquantum.com/vpn/tailscale/)

<!-- END GENERATED CATALOG -->

## Licence

[ask Sam]

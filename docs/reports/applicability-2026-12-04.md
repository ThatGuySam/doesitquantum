# Applicability review on 2026-12-04

The starting catalog at `06e69e4` had 962 entries. Both capabilities were marked not applicable on 438 of them. The new catalog has 931 entries and 246 remain not applicable. The brief's 532 is not the count in this checkout. The original key-exchange column alone had 509 N/A results, including signing-only products.

Registry metadata was fetched for the five package ecosystems. Of 432 previously inapplicable registry entries, 432 have a saved dependency list, including empty lists where the registry or manifest lists no applicable dependency declarations for review. Non-registry products were checked against their published architecture or documentation. Registry version metadata does not always prove runtime use or the selected version.

184 entries now take their answer from dependencies. Their own client and server cells remain N/A. All 184 currently need more information about runtime use, the selected version, or that version's status. Direct networking products are applicable even when the operation uses plain sockets or symmetric protection.

## Counts by ecosystem

| Ecosystem | Entries before | Entries after | N/A before | N/A after | Dependency-only after | Sourced descriptions | Known versions |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| cloud | 95 | 95 | 3 | 0 | 0 | 95 | 4 |
| crates | 141 | 141 | 102 | 30 | 70 | 141 | 141 |
| crypto | 34 | 34 | 0 | 0 | 0 | 34 | 10 |
| go | 136 | 135 | 69 | 30 | 39 | 135 | 135 |
| messaging | 7 | 7 | 0 | 0 | 0 | 7 | 1 |
| npm | 141 | 141 | 99 | 72 | 27 | 141 | 141 |
| os | 45 | 16 | 0 | 0 | 0 | 16 | 14 |
| pypi | 133 | 133 | 80 | 51 | 29 | 133 | 133 |
| rubygems | 141 | 141 | 82 | 63 | 19 | 141 | 141 |
| runtime | 11 | 11 | 1 | 0 | 0 | 11 | 11 |
| server | 16 | 16 | 1 | 0 | 0 | 16 | 15 |
| tool | 49 | 48 | 1 | 0 | 0 | 48 | 29 |
| vpn | 12 | 12 | 0 | 0 | 0 | 12 | 6 |
| web | 1 | 1 | 0 | 0 | 0 | 1 | 0 |
| **Total** | **962** | **931** | **438** | **246** | **184** | **931** | **781** |

## Counts by reason

The previous schema had no reason codes. The before column assigns a comparable provisional bucket to the older N/A rows based on their documented roles.

| Reason | Before | After |
| --- | ---: | ---: |
| `no-network-no-public-key` | 419 | 235 |
| `types-or-data-only` | 12 | 7 |
| `build-time-only` | 4 | 3 |
| `platform-binary-of-parent` | 1 | 1 |
| `symmetric-or-hash-only` | 2 | 0 |
| Applicable or unresolved without a reason code | 524 | 0 |
| `direct` | — | 329 |
| `dependency` | — | 201 |
| `unreviewed` | — | 155 |

## Reason samples

Each reason shows up to 20 entries. Dependency-only samples come first in the two applicable dependency buckets.

### no-network-no-public-key

- The documented operation does not open network connections or use public keys. [crates/anyhow](../../catalog/crates/anyhow.md)
- The documented operation does not open network connections or use public keys. [crates/base64](../../catalog/crates/base64.md)
- The documented operation does not open network connections or use public keys. [crates/clap_lex](../../catalog/crates/clap_lex.md)
- The documented operation does not open network connections or use public keys. [crates/equivalent](../../catalog/crates/equivalent.md)
- The documented operation does not open network connections or use public keys. [crates/futures-sink](../../catalog/crates/futures-sink.md)
- The documented operation does not open network connections or use public keys. [crates/futures-task](../../catalog/crates/futures-task.md)
- The documented operation does not open network connections or use public keys. [crates/heck](../../catalog/crates/heck.md)
- The documented operation does not open network connections or use public keys. [crates/percent-encoding](../../catalog/crates/percent-encoding.md)
- The documented operation does not open network connections or use public keys. [crates/pin-project-lite](../../catalog/crates/pin-project-lite.md)
- The documented operation does not open network connections or use public keys. [crates/proc-macro2](../../catalog/crates/proc-macro2.md)
- The documented operation does not open network connections or use public keys. [crates/quote](../../catalog/crates/quote.md)
- The documented operation does not open network connections or use public keys. [crates/rand_core](../../catalog/crates/rand_core.md)
- The documented operation does not open network connections or use public keys. [crates/scopeguard](../../catalog/crates/scopeguard.md)
- The documented operation does not open network connections or use public keys. [crates/serde_derive](../../catalog/crates/serde_derive.md)
- The documented operation does not open network connections or use public keys. [crates/shlex](../../catalog/crates/shlex.md)
- The documented operation does not open network connections or use public keys. [crates/strsim](../../catalog/crates/strsim.md)
- The documented operation does not open network connections or use public keys. [crates/syn](../../catalog/crates/syn.md)
- The documented operation does not open network connections or use public keys. [crates/thiserror](../../catalog/crates/thiserror.md)
- The documented operation does not open network connections or use public keys. [crates/thiserror-impl](../../catalog/crates/thiserror-impl.md)
- The documented operation does not open network connections or use public keys. [crates/unicode-ident](../../catalog/crates/unicode-ident.md)

### types-or-data-only

- This product supplies types, interfaces or data for other software to use. [crates/futures-io](../../catalog/crates/futures-io.md)
- This product supplies types, interfaces or data for other software to use. [npm/@types/estree](../../catalog/npm/@types/estree.md)
- This product supplies types, interfaces or data for other software to use. [npm/@types/node](../../catalog/npm/@types/node.md)
- This product supplies types, interfaces or data for other software to use. [npm/color-name](../../catalog/npm/color-name.md)
- This product supplies types, interfaces or data for other software to use. [npm/mime-db](../../catalog/npm/mime-db.md)
- This product supplies types, interfaces or data for other software to use. [pypi/certifi](../../catalog/pypi/certifi.md)
- This product supplies types, interfaces or data for other software to use. [rubygems/aws-partitions](../../catalog/rubygems/aws-partitions.md)

### build-time-only

- This tool helps compile or package software during a build. [crates/autocfg](../../catalog/crates/autocfg.md)
- This tool helps compile or package software during a build. [crates/version_check](../../catalog/crates/version_check.md)
- This tool helps compile or package software during a build. [rubygems/rake](../../catalog/rubygems/rake.md)

### platform-binary-of-parent

- This package ships the esbuild executable for one operating system and processor. [npm/@esbuild/linux-x64](../../catalog/npm/@esbuild/linux-x64.md)

### symmetric-or-hash-only

No current entries.

### direct

- The product has documented network or public-key operations. [cloud/cloudflare-ssh](../../catalog/cloud/cloudflare/cloudflare-ssh.md)
- The product has documented network or public-key operations. [cloud/aws-acm](../../catalog/cloud/aws/aws-acm.md)
- The product has documented network or public-key operations. [cloud/akamai-edge](../../catalog/cloud/akamai/akamai-edge.md)
- The product has documented network or public-key operations. [cloud/akamai](../../catalog/cloud/akamai.md)
- The product has documented network or public-key operations. [cloud/akamai-origin](../../catalog/cloud/akamai/akamai-origin.md)
- The product has documented network or public-key operations. [cloud/azure-app-service](../../catalog/cloud/azure/azure-app-service.md)
- The product has documented network or public-key operations. [cloud/gcp-lb](../../catalog/cloud/gcp/gcp-lb.md)
- The product has documented network or public-key operations. [cloud/azure-app-gateway](../../catalog/cloud/azure/azure-app-gateway.md)
- The product has documented network or public-key operations. [cloud/aws-alb-api](../../catalog/cloud/aws/aws-alb-api.md)
- The product has documented network or public-key operations. [cloud/aws-alb-console](../../catalog/cloud/aws/aws-alb-console.md)
- The product has documented network or public-key operations. [cloud/aws-alb-cnsa2](../../catalog/cloud/aws/aws-alb-cnsa2.md)
- The product has documented network or public-key operations. [cloud/aws-aurora-mysql](../../catalog/cloud/aws/aws-aurora-mysql.md)
- The product has documented network or public-key operations. [cloud/aws-aurora-pg](../../catalog/cloud/aws/aws-aurora-pg.md)
- The product has documented network or public-key operations. [cloud/aws](../../catalog/cloud/aws.md)
- The product has documented network or public-key operations. [cloud/aws-private-ca](../../catalog/cloud/aws/aws-private-ca.md)
- The product has documented network or public-key operations. [cloud/azure-db](../../catalog/cloud/azure/azure-db.md)
- The product has documented network or public-key operations. [cloud/azure-blob](../../catalog/cloud/azure/azure-blob.md)
- The product has documented network or public-key operations. [cloud/gcp-cas](../../catalog/cloud/gcp/gcp-cas.md)
- The product has documented network or public-key operations. [cloud/gcp-cdn](../../catalog/cloud/gcp/gcp-cdn.md)
- The service carries network traffic between private networks and Google Cloud. [cloud/gcp-interconnect](../../catalog/cloud/gcp/gcp-interconnect.md)

### dependency

- A documented dependency provides network or public-key operations. Check [crates/backtrace](https://crates.io/crates/backtrace) at `^0.3.58`. [crates/tokio](../../catalog/crates/tokio.md)
- A documented dependency provides network or public-key operations. Check [go/github.com/awnumar/memcall](https://pkg.go.dev/github.com/awnumar/memcall) at `v0.4.0`. [go/github.com/awnumar/memguard](../../catalog/go/github.com/awnumar/memguard.md)
- A documented dependency provides network or public-key operations. Check [go/github.com/gabriel-vasile/mimetype](https://pkg.go.dev/github.com/gabriel-vasile/mimetype) at `v1.4.16`. [go/github.com/go-playground/validator/v10](../../catalog/go/github.com/go-playground/validator/v10.md)
- A documented dependency provides network or public-key operations. Check [go/golang.org/x/mod](https://pkg.go.dev/golang.org/x/mod) at `v0.4.2`. [go/github.com/golang/mock](../../catalog/go/github.com/golang/mock.md)
- A documented dependency provides network or public-key operations. Check [go/github.com/go-task/slim-sprig](https://pkg.go.dev/github.com/go-task/slim-sprig) at `v0.0.0-20210107165309-348f09dbbbc0`. [go/github.com/onsi/ginkgo](../../catalog/go/github.com/onsi/ginkgo.md)
- A documented dependency provides network or public-key operations. Check [go/github.com/gkampitakis/go-snaps](https://pkg.go.dev/github.com/gkampitakis/go-snaps) at `v0.5.15`. [go/github.com/onsi/ginkgo/v2](../../catalog/go/github.com/onsi/ginkgo/v2.md)
- A documented dependency provides network or public-key operations. Check [go/go.yaml.in/yaml/v3](https://pkg.go.dev/go.yaml.in/yaml/v3) at `v3.0.5`. [go/github.com/onsi/gomega](../../catalog/go/github.com/onsi/gomega.md)
- A documented dependency provides network or public-key operations. Check [go/github.com/andybalholm/cascadia](https://pkg.go.dev/github.com/andybalholm/cascadia) at `v1.3.5`. [go/github.com/puerkitobio/goquery](../../catalog/go/github.com/puerkitobio/goquery.md)
- A documented dependency provides network or public-key operations. Check [go/github.com/go-openapi/spec](https://pkg.go.dev/github.com/go-openapi/spec) at `v0.20.4`. [go/github.com/swaggo/swag](../../catalog/go/github.com/swaggo/swag.md)
- A documented dependency provides network or public-key operations. Check [go/golang.org/x/crypto](https://doesitquantum.com/go/golang.org/x/crypto/) at `v0.22.0`. [go/github.com/youmark/pkcs8](../../catalog/go/github.com/youmark/pkcs8.md)
- A documented dependency provides network or public-key operations. Check [go/golang.org/x/mod](https://pkg.go.dev/golang.org/x/mod) at `v0.43.0`. [go/golang.org/x/exp](../../catalog/go/golang.org/x/exp.md)
- A documented dependency provides network or public-key operations. Check [go/golang.org/x/text](https://doesitquantum.com/go/golang.org/x/text/) at `v0.44.0`. [go/golang.org/x/image](../../catalog/go/golang.org/x/image.md)
- A documented dependency provides network or public-key operations. Check [go/golang.org/x/tools](https://doesitquantum.com/go/golang.org/x/tools/) at `v0.52.0`. [go/golang.org/x/text](../../catalog/go/golang.org/x/text.md)
- A documented dependency provides network or public-key operations. Check [go/github.com/yuin/goldmark](https://pkg.go.dev/github.com/yuin/goldmark) at `v1.4.13`. [go/golang.org/x/tools](../../catalog/go/golang.org/x/tools.md)
- A documented dependency provides network or public-key operations. Check [go/cloud.google.com/go/aiplatform](https://pkg.go.dev/cloud.google.com/go/aiplatform) at `v1.127.1`. [go/google.golang.org/genproto](../../catalog/go/google.golang.org/genproto.md)
- A documented dependency provides network or public-key operations. Check [go/k8s.io/apimachinery](https://doesitquantum.com/go/k8s.io/apimachinery/) at `v0.37.3`. [go/k8s.io/api](../../catalog/go/k8s.io/api.md)
- A documented dependency provides network or public-key operations. Check [go/github.com/fxamacker/cbor/v2](https://pkg.go.dev/github.com/fxamacker/cbor/v2) at `v2.9.1`. [go/k8s.io/apimachinery](../../catalog/go/k8s.io/apimachinery.md)
- A documented dependency provides network or public-key operations. Check [pypi/anyio](https://doesitquantum.com/pypi/anyio/) at `>=4.1.0`. [pypi/fastapi](../../catalog/pypi/fastapi.md)
- A documented dependency provides network or public-key operations. Check [pypi/grpcio](https://doesitquantum.com/pypi/grpcio/) at `<2.0.0,>=1.59.0`. [pypi/googleapis-common-protos](../../catalog/pypi/googleapis-common-protos.md)
- A documented dependency provides network or public-key operations. Check [pypi/googleapis-common-protos](https://doesitquantum.com/pypi/googleapis-common-protos/) at `>=1.5.5`. [pypi/grpcio-status](../../catalog/pypi/grpcio-status.md)

### unreviewed

- The available metadata leaves runtime network or public-key use unresolved. Check [crates/log](https://doesitquantum.com/crates/log/) at `^0.4.17`. [crates/aho-corasick](../../catalog/crates/aho-corasick.md)
- The available metadata leaves runtime network or public-key use unresolved. Check [crates/arbitrary](https://crates.io/crates/arbitrary) at `^1.0`. [crates/bitflags](../../catalog/crates/bitflags.md)
- The available metadata leaves runtime network or public-key use unresolved. Check [crates/hybrid-array](https://crates.io/crates/hybrid-array) at `^0.4`. [crates/block-buffer](../../catalog/crates/block-buffer.md)
- The available metadata leaves runtime network or public-key use unresolved. Check [crates/portable-atomic](https://crates.io/crates/portable-atomic) at `^1.3`. [crates/bytes](../../catalog/crates/bytes.md)
- The available metadata leaves runtime network or public-key use unresolved. Check [crates/find-msvc-tools](https://crates.io/crates/find-msvc-tools) at `^0.1.17`. [crates/cc](../../catalog/crates/cc.md)
- The available metadata leaves runtime network or public-key use unresolved. Check [crates/rustc-std-workspace-core](https://crates.io/crates/rustc-std-workspace-core) at `^1.0.0`. [crates/cfg-if](../../catalog/crates/cfg-if.md)
- The available metadata leaves runtime network or public-key use unresolved. Check [crates/clap_builder](https://crates.io/crates/clap_builder) at `=4.6.10`. [crates/clap](../../catalog/crates/clap.md)
- The available metadata leaves runtime network or public-key use unresolved. Check [crates/libc](https://doesitquantum.com/crates/libc/) at `^0.2.155`. [crates/cpufeatures](../../catalog/crates/cpufeatures.md)
- The available metadata leaves runtime network or public-key use unresolved. Check [crates/loom](https://crates.io/crates/loom) at `^0.7.1`. [crates/crossbeam-utils](../../catalog/crates/crossbeam-utils.md)
- The available metadata leaves runtime network or public-key use unresolved. Check [crates/cpubits](https://crates.io/crates/cpubits) at `^0.1`. [crates/crypto-bigint](../../catalog/crates/crypto-bigint.md)
- The available metadata leaves runtime network or public-key use unresolved. Check [crates/getrandom](https://doesitquantum.com/crates/getrandom/) at `^0.4`. [crates/crypto-common](../../catalog/crates/crypto-common.md)
- The available metadata leaves runtime network or public-key use unresolved. Check [crates/blobby](https://crates.io/crates/blobby) at `^0.4`. [crates/digest](../../catalog/crates/digest.md)
- The available metadata leaves runtime network or public-key use unresolved. Check [crates/serde](https://doesitquantum.com/crates/serde/) at `^1.0.95`. [crates/either](../../catalog/crates/either.md)
- The available metadata leaves runtime network or public-key use unresolved. Check [crates/libc](https://doesitquantum.com/crates/libc/) at `^0.2`. [crates/errno](../../catalog/crates/errno.md)
- The available metadata leaves runtime network or public-key use unresolved. Check [crates/getrandom](https://doesitquantum.com/crates/getrandom/) at `^0.4`. [crates/fastrand](../../catalog/crates/fastrand.md)
- The available metadata leaves runtime network or public-key use unresolved. Check [crates/futures-core](https://doesitquantum.com/crates/futures-core/) at `^0.3.34`. [crates/futures-channel](../../catalog/crates/futures-channel.md)
- The available metadata leaves runtime network or public-key use unresolved. Check [crates/portable-atomic](https://crates.io/crates/portable-atomic) at `^1.3`. [crates/futures-core](../../catalog/crates/futures-core.md)
- The available metadata leaves runtime network or public-key use unresolved. Check [crates/futures](https://crates.io/crates/futures) at `^0.1.25`. [crates/futures-util](../../catalog/crates/futures-util.md)
- The available metadata leaves runtime network or public-key use unresolved. Check [crates/arbitrary](https://crates.io/crates/arbitrary) at `^1`. [crates/generic-array](../../catalog/crates/generic-array.md)
- The available metadata leaves runtime network or public-key use unresolved. Check [crates/cfg-if](https://doesitquantum.com/crates/cfg-if/) at `^1`. [crates/getrandom](../../catalog/crates/getrandom.md)

## Ecosystem review samples

Each ecosystem shows up to 20 formerly inapplicable entries. Entries with a changed outcome appear first.

### cloud

- not-pq · `direct` · [cloud/gcp-interconnect](../../catalog/cloud/gcp/gcp-interconnect.md)
- not-pq · `direct` · [cloud/aws-direct-connect](../../catalog/cloud/aws/aws-direct-connect.md)
- not-pq · `direct` · [cloud/azure-expressroute](../../catalog/cloud/azure/azure-expressroute.md)

### crates

- needs-info · `unreviewed` · [crates/aho-corasick](../../catalog/crates/aho-corasick.md)
- needs-info · `unreviewed` · [crates/bitflags](../../catalog/crates/bitflags.md)
- needs-info · `unreviewed` · [crates/block-buffer](../../catalog/crates/block-buffer.md)
- needs-info · `unreviewed` · [crates/bytes](../../catalog/crates/bytes.md)
- needs-info · `unreviewed` · [crates/cc](../../catalog/crates/cc.md)
- needs-info · `unreviewed` · [crates/cfg-if](../../catalog/crates/cfg-if.md)
- needs-info · `unreviewed` · [crates/clap](../../catalog/crates/clap.md)
- needs-info · `unreviewed` · [crates/cpufeatures](../../catalog/crates/cpufeatures.md)
- needs-info · `unreviewed` · [crates/crossbeam-utils](../../catalog/crates/crossbeam-utils.md)
- needs-info · `unreviewed` · [crates/crypto-bigint](../../catalog/crates/crypto-bigint.md)
- needs-info · `unreviewed` · [crates/crypto-common](../../catalog/crates/crypto-common.md)
- needs-info · `unreviewed` · [crates/digest](../../catalog/crates/digest.md)
- needs-info · `unreviewed` · [crates/either](../../catalog/crates/either.md)
- needs-info · `unreviewed` · [crates/errno](../../catalog/crates/errno.md)
- needs-info · `unreviewed` · [crates/fastrand](../../catalog/crates/fastrand.md)
- needs-info · `unreviewed` · [crates/futures-channel](../../catalog/crates/futures-channel.md)
- needs-info · `unreviewed` · [crates/futures-core](../../catalog/crates/futures-core.md)
- needs-info · `unreviewed` · [crates/futures-util](../../catalog/crates/futures-util.md)
- needs-info · `unreviewed` · [crates/generic-array](../../catalog/crates/generic-array.md)
- needs-info · `unreviewed` · [crates/getrandom](../../catalog/crates/getrandom.md)

### go

- needs-info · `dependency` · [go/github.com/awnumar/memguard](../../catalog/go/github.com/awnumar/memguard.md)
- needs-info · `unreviewed` · [go/github.com/charmbracelet/bubbletea](../../catalog/go/github.com/charmbracelet/bubbletea.md)
- needs-info · `unreviewed` · [go/github.com/charmbracelet/lipgloss](../../catalog/go/github.com/charmbracelet/lipgloss.md)
- needs-info · `unreviewed` · [go/github.com/fatih/color](../../catalog/go/github.com/fatih/color.md)
- needs-info · `dependency` · [go/github.com/go-playground/validator/v10](../../catalog/go/github.com/go-playground/validator/v10.md)
- needs-info · `dependency` · [go/github.com/golang/mock](../../catalog/go/github.com/golang/mock.md)
- needs-info · `unreviewed` · [go/github.com/gorilla/handlers](../../catalog/go/github.com/gorilla/handlers.md)
- needs-info · `unreviewed` · [go/github.com/json-iterator/go](../../catalog/go/github.com/json-iterator/go.md)
- needs-info · `unreviewed` · [go/github.com/olekukonko/tablewriter](../../catalog/go/github.com/olekukonko/tablewriter.md)
- needs-info · `dependency` · [go/github.com/onsi/ginkgo](../../catalog/go/github.com/onsi/ginkgo.md)
- needs-info · `dependency` · [go/github.com/onsi/ginkgo/v2](../../catalog/go/github.com/onsi/ginkgo/v2.md)
- needs-info · `dependency` · [go/github.com/onsi/gomega](../../catalog/go/github.com/onsi/gomega.md)
- needs-info · `dependency` · [go/github.com/puerkitobio/goquery](../../catalog/go/github.com/puerkitobio/goquery.md)
- needs-info · `unreviewed` · [go/github.com/rs/zerolog](../../catalog/go/github.com/rs/zerolog.md)
- needs-info · `unreviewed` · [go/github.com/sirupsen/logrus](../../catalog/go/github.com/sirupsen/logrus.md)
- needs-info · `unreviewed` · [go/github.com/spf13/cast](../../catalog/go/github.com/spf13/cast.md)
- needs-info · `unreviewed` · [go/github.com/spf13/cobra](../../catalog/go/github.com/spf13/cobra.md)
- needs-info · `unreviewed` · [go/github.com/spf13/viper](../../catalog/go/github.com/spf13/viper.md)
- needs-info · `unreviewed` · [go/github.com/stretchr/testify](../../catalog/go/github.com/stretchr/testify.md)
- needs-info · `dependency` · [go/github.com/swaggo/swag](../../catalog/go/github.com/swaggo/swag.md)

### npm

- needs-info · `unreviewed` · [npm/@jridgewell/trace-mapping](../../catalog/npm/@jridgewell/trace-mapping.md)
- needs-info · `unreviewed` · [npm/ajv](../../catalog/npm/ajv.md)
- needs-info · `unreviewed` · [npm/casbin](../../catalog/npm/casbin.md)
- needs-info · `unreviewed` · [npm/cliui](../../catalog/npm/cliui.md)
- needs-info · `unreviewed` · [npm/esbuild](../../catalog/npm/esbuild.md)
- needs-info · `unreviewed` · [npm/find-up](../../catalog/npm/find-up.md)
- needs-info · `unreviewed` · [npm/fs-extra](../../catalog/npm/fs-extra.md)
- needs-info · `unreviewed` · [npm/glob](../../catalog/npm/glob.md)
- needs-info · `unreviewed` · [npm/glob-parent](../../catalog/npm/glob-parent.md)
- needs-info · `unreviewed` · [npm/hasown](../../catalog/npm/hasown.md)
- needs-info · `unreviewed` · [npm/iconv-lite](../../catalog/npm/iconv-lite.md)
- needs-info · `unreviewed` · [npm/is-fullwidth-code-point](../../catalog/npm/is-fullwidth-code-point.md)
- needs-info · `unreviewed` · [npm/locate-path](../../catalog/npm/locate-path.md)
- needs-info · `unreviewed` · [npm/minimatch](../../catalog/npm/minimatch.md)
- needs-info · `unreviewed` · [npm/p-limit](../../catalog/npm/p-limit.md)
- needs-info · `unreviewed` · [npm/p-locate](../../catalog/npm/p-locate.md)
- needs-info · `unreviewed` · [npm/pem-jwk](../../catalog/npm/pem-jwk.md)
- needs-info · `unreviewed` · [npm/pretty-format](../../catalog/npm/pretty-format.md)
- needs-info · `unreviewed` · [npm/readable-stream](../../catalog/npm/readable-stream.md)
- needs-info · `unreviewed` · [npm/resolve](../../catalog/npm/resolve.md)

### pypi

- needs-info · `unreviewed` · [pypi/anyio](../../catalog/pypi/anyio.md)
- needs-info · `dependency` · [pypi/fastapi](../../catalog/pypi/fastapi.md)
- needs-info · `dependency` · [pypi/googleapis-common-protos](../../catalog/pypi/googleapis-common-protos.md)
- needs-info · `dependency` · [pypi/grpcio-status](../../catalog/pypi/grpcio-status.md)
- needs-info · `unreviewed` · [pypi/hatchling](../../catalog/pypi/hatchling.md)
- needs-info · `unreviewed` · [pypi/idna](../../catalog/pypi/idna.md)
- needs-info · `unreviewed` · [pypi/importlib-metadata](../../catalog/pypi/importlib-metadata.md)
- needs-info · `unreviewed` · [pypi/jinja2](../../catalog/pypi/jinja2.md)
- needs-info · `unreviewed` · [pypi/jsonschema](../../catalog/pypi/jsonschema.md)
- needs-info · `unreviewed` · [pypi/lxml](../../catalog/pypi/lxml.md)
- needs-info · `dependency` · [pypi/markdown-it-py](../../catalog/pypi/markdown-it-py.md)
- needs-info · `dependency` · [pypi/pandas](../../catalog/pypi/pandas.md)
- needs-info · `unreviewed` · [pypi/pathspec](../../catalog/pypi/pathspec.md)
- needs-info · `unreviewed` · [pypi/pillow](../../catalog/pypi/pillow.md)
- needs-info · `unreviewed` · [pypi/pydantic](../../catalog/pypi/pydantic.md)
- needs-info · `dependency` · [pypi/pydantic-settings](../../catalog/pypi/pydantic-settings.md)
- needs-info · `unreviewed` · [pypi/pygments](../../catalog/pypi/pygments.md)
- needs-info · `unreviewed` · [pypi/pyparsing](../../catalog/pypi/pyparsing.md)
- needs-info · `unreviewed` · [pypi/pytest](../../catalog/pypi/pytest.md)
- needs-info · `dependency` · [pypi/rich](../../catalog/pypi/rich.md)

### rubygems

- needs-info · `unreviewed` · [rubygems/actionpack](../../catalog/rubygems/actionpack.md)
- needs-info · `unreviewed` · [rubygems/actionview](../../catalog/rubygems/actionview.md)
- needs-info · `unreviewed` · [rubygems/activejob](../../catalog/rubygems/activejob.md)
- needs-info · `unreviewed` · [rubygems/activemodel](../../catalog/rubygems/activemodel.md)
- needs-info · `unreviewed` · [rubygems/activesupport](../../catalog/rubygems/activesupport.md)
- needs-info · `dependency` · [rubygems/devise](../../catalog/rubygems/devise.md)
- needs-info · `dependency` · [rubygems/doorkeeper](../../catalog/rubygems/doorkeeper.md)
- needs-info · `unreviewed` · [rubygems/globalid](../../catalog/rubygems/globalid.md)
- needs-info · `unreviewed` · [rubygems/mime-types](../../catalog/rubygems/mime-types.md)
- needs-info · `unreviewed` · [rubygems/minitest](../../catalog/rubygems/minitest.md)
- needs-info · `unreviewed` · [rubygems/omniauth](../../catalog/rubygems/omniauth.md)
- needs-info · `unreviewed` · [rubygems/pry](../../catalog/rubygems/pry.md)
- needs-info · `unreviewed` · [rubygems/rack-protection](../../catalog/rubygems/rack-protection.md)
- needs-info · `unreviewed` · [rubygems/rails-dom-testing](../../catalog/rubygems/rails-dom-testing.md)
- needs-info · `unreviewed` · [rubygems/rubocop](../../catalog/rubygems/rubocop.md)
- needs-info · `unreviewed` · [rubygems/rubocop-ast](../../catalog/rubygems/rubocop-ast.md)
- needs-info · `unreviewed` · [rubygems/sprockets](../../catalog/rubygems/sprockets.md)
- needs-info · `unreviewed` · [rubygems/sprockets-rails](../../catalog/rubygems/sprockets-rails.md)
- needs-info · `unreviewed` · [rubygems/unicode-display_width](../../catalog/rubygems/unicode-display_width.md)
- not-applicable · `no-network-no-public-key` · [rubygems/addressable](../../catalog/rubygems/addressable.md)

### runtime

- not-pq · `direct` · [runtime/rust](../../catalog/runtime/rust.md)

### server

- not-pq · `direct` · [server/node-http](../../catalog/server/node-http.md)

### tool

- not-pq · `direct` · [tool/does-it-quantum-cli](../../catalog/tool/does-it-quantum-cli.md)

## Source limits

Release sources are the publishers' registries and vendor release pages. Versions are null when the catalog does not have a source for a release of that product. Many managed services do not publish a product version. A package's latest release and the release in which its status was first established can differ.

Go module requirements can include test or platform-specific code and are marked possible without runtime proof. Optional npm and Cargo dependencies and conditional Python extras are also marked possible. Cargo build and development requirements and standard test, lint and documentation extras were excluded. Unlisted dependencies remain visible with a registry link.

Outside the registries, the three cloud physical links, the Rust standard library, Node.js's HTTP module, and the catalog CLI became applicable because they carry or open network connections. Hyper and socket2 are also applicable based on their own network operations.

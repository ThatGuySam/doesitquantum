#!/usr/bin/env bash
set -euo pipefail

if [[ $# != 1 ]]; then
  echo 'Usage: bash scan-arch-openssl.sh <native-scanner-path>' >&2
  exit 2
fi

scanner=$(realpath -- "$1")
scratch=$(mktemp -d)
trap 'rm -rf -- "$scratch"' EXIT
cd -- "$scratch"
mkdir -m 700 gpg
keyring="$scratch/gpg/archlinux.gpg"
gpg --batch --homedir "$scratch/gpg" --output "$keyring" --dearmor /usr/share/pacman/keyrings/archlinux.gpg
base=https://archive.archlinux.org/packages/o/openssl

for release in 3.4.1-1 3.5.0-1; do
  package="openssl-$release-x86_64.pkg.tar.zst"
  case "$release" in
    3.4.1-1) expected=124c9e7f5c37ce39c7f2af9516d7ff8b6ad3c37b32f70f9e8ffbf427f15b8bdd ;;
    3.5.0-1) expected=e3bc343c95df210d03d96d1ba58d07b37babd69d2fe83eea9adf6ad6b4e5f1b6 ;;
  esac
  curl -q -fsSL --proto '=https' --proto-redir '=https' --max-time 40 "$base/$package" -o "$package"
  curl -q -fsSL --proto '=https' --proto-redir '=https' --max-time 20 "$base/$package.sig" -o "$package.sig"
  printf '%s  %s\n' "$expected" "$package" | sha256sum --check --status
  gpgv --homedir "$scratch/gpg" --keyring "$keyring" "$package.sig" "$package"
  sha256sum "$package" >&2
  for library in libssl.so.3 libcrypto.so.3; do
    artifact="$release-$library"
    bsdtar -xOf "$package" "usr/lib/$library" > "$artifact"
    test -s "$artifact"
    sha256sum "$artifact" >&2
    "$scanner" --json -- "$artifact"
  done
done

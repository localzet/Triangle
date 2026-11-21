#!/usr/bin/env bash

set -euo pipefail

target_input="${1:-.}"
mkdir -p "$target_input"
target_dir="$(cd "$target_input" && pwd)"

if [[ -n "$(find "$target_dir" -mindepth 1 -maxdepth 1 -print -quit)" ]]; then
    printf 'Target directory must be empty: %s\n' "$target_dir" >&2
    exit 1
fi

for command_name in curl git node npm; do
    if ! command -v "$command_name" >/dev/null 2>&1; then
        printf 'Required command is missing: %s\n' "$command_name" >&2
        exit 1
    fi
done

node -e '
const [major, minor, patch] = process.versions.node.split(".").map(Number)
const supported = (major === 22 && (minor > 22 || (minor === 22 && patch >= 3)))
  || (major === 24 && minor >= 15)
  || major >= 26

if (!supported) {
  console.error("Triangle requires Node.js ^22.22.3, ^24.15.0, or >=26.0.0.")
  process.exit(1)
}
'

release_json="$(curl -fsSL --retry 3 --connect-timeout 10 --max-time 30 \
    https://api.github.com/repos/localzet/Triangle/releases/latest)"
tag_version="$(printf '%s' "$release_json" | node -e '
let input = ""
process.stdin.setEncoding("utf8")
process.stdin.on("data", chunk => input += chunk)
process.stdin.on("end", () => {
  try {
    const tag = JSON.parse(input).tag_name
    if (typeof tag === "string") process.stdout.write(tag)
  } catch {
    process.exitCode = 1
  }
})
')"

if [[ ! "$tag_version" =~ ^v?[0-9]+\.[0-9]+\.[0-9]+([.-][0-9A-Za-z.-]+)?$ ]]; then
    printf 'GitHub returned an invalid Triangle release tag.\n' >&2
    exit 1
fi

temporary_dir="$(mktemp -d "${TMPDIR:-/tmp}/triangle-install.XXXXXX")"
trap 'rm -rf "$temporary_dir"' EXIT

git clone --quiet --depth 1 --single-branch --branch "$tag_version" \
    https://github.com/localzet/Triangle.git "$temporary_dir/source"
rm -rf "$temporary_dir/source/.git"
cp -a "$temporary_dir/source/." "$target_dir/"

cd "$target_dir"
npm exec --yes --package=pnpm@12.21.0 -- pnpm install --frozen-lockfile

printf 'Triangle %s installed in %s\n' "$tag_version" "$target_dir"

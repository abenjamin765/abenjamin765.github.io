#!/usr/bin/env bash
# Build this branch the way deploy.yml does and copy it into a checkout of the
# review site, dev.aaronbenjamin.design (repo: abenjamin765/portfolio, branch main).
#
#   scripts/build-dev.sh ../portfolio
#
# The review copy is hidden from search engines. Commit and push that checkout to publish it.
set -euo pipefail
target="${1:?usage: scripts/build-dev.sh <portfolio checkout>}"
[ "$(cat "$target/CNAME")" = "dev.aaronbenjamin.design" ] || { echo "$target is not the review site"; exit 1; }
cd "$(dirname "$0")/.."
site="$(mktemp -d)"

rsync -a \
  --exclude '/.git*' --exclude /stage --exclude node_modules \
  --exclude /.agents --exclude /.claude --exclude /.impeccable --exclude '*.md' --exclude /docs --exclude /scripts --exclude /posts --exclude /writing \
  ./ "$site/"
node scripts/stamp-dates.mjs "$site"
node scripts/build-writing.mjs "$site"
node scripts/bundle-css.mjs "$site"
node scripts/build-redirects.mjs "$site"

# Review copy only: keep every page out of search results
printf 'User-agent: *\nDisallow: /\n' > "$site/robots.txt"
printf 'dev.aaronbenjamin.design' > "$site/CNAME"
touch "$site/.nojekyll"
find "$site" -name '*.html' -print0 | while IFS= read -r -d '' f; do
  sed -i.bak -E '/<meta[^>]*name="robots"/! s#<head>#<head><meta name="robots" content="noindex,nofollow">#' "$f" && rm "$f.bak"
done

rsync -a --delete --exclude '/.git' --exclude /.gitignore --exclude /README.md "$site/" "$target/"
echo "Built into $target"

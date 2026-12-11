#!/bin/sh
# Gera o site e publica no GitHub Pages (ramo gh-pages).
set -e
cd "$(dirname "$0")"
NG_CLI_ANALYTICS=false npx ng build --base-href ./
tmp=$(mktemp -d)
cp -R dist/. "$tmp"
cd "$tmp"
git init -q -b gh-pages
git config user.name PauloRLTenorio
git config user.email PauloRLTenorio@users.noreply.github.com
git add -A
git commit -q -m "Publicação do site"
git push -qf https://github.com/PauloRLTenorio/estudo-sefaz-al.git gh-pages
rm -rf "$tmp"
echo "Publicado: https://paulorltenorio.github.io/estudo-sefaz-al/"

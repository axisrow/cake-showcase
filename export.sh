#!/bin/sh
set -eu
mkdir -p public
cp site/*.ttf site/*.webp site/*.txt site/app.js site/style.css site/index.html site/cakes.js public/
mkdir -p public/designs
cp site/designs/*.js site/designs/*.css site/designs/*.webp site/designs/index.html public/designs/
for page in site/designs/*/index.html; do
  dir="${page%/index.html}"
  dir="public/${dir#site/}"
  mkdir -p "$dir"
  cp "$page" "$dir/"
done

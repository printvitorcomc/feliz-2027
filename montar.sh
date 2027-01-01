#!/usr/bin/env bash
set -eu
# O site pronto já está em dist, sem instalação. Use este script apenas para editar.
# Rode no diretório do projeto, com as dependências de desenvolvimento instaladas.
ESBUILD=./node_modules/.bin/esbuild
if [ -n "${ESBUILD_PATH:-}" ]; then ESBUILD="$ESBUILD_PATH"; fi
if [ "${WASM:-0}" = "1" ]; then
  "${ZIG_BIN:-zig}" cc -target wasm32-freestanding -nostdlib -ffast-math -fno-builtin-memset -O3 \
    -Wl,--no-entry -Wl,--export=mesh -Wl,--export=mats -Wl,--export=view -Wl,--export=paint \
    -Wl,--export-memory src/papel.c -o dist/assets/papel.wasm
fi
if [ "${PAPEL:-0}" = "1" ]; then python3 src/acabamento.py; fi
"$ESBUILD" src/carta.js --loader:.wasm=binary --bundle --format=iife --target=safari15,chrome91 --minify --legal-comments=none --outfile=dist/carta.js
"$ESBUILD" src/luz.js --bundle --platform=node --outfile=src/.cena.cjs
node src/poster.cjs
node src/capa.cjs
node --check dist/carta.js
node src/verificar.cjs

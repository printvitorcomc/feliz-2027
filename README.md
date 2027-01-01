# O mundo que te desejo · 2027

Uma carta de Ano Novo que se transforma em uma pequena cidade de papel. Uma experiência interativa, pensada para mobile e compartilhamento por mensagem.

**[Abra a carta](https://vitorcomc.com.br/feliz2027/)** · Victor Alexandre

## O que há por dentro

- Envelope 3D, dobraduras e uma cidade que ganha vida do anoitecer ao amanhecer.
- Canvas, Three.js e WebAssembly (C), com trilha original e efeitos sonoros.
- Personalização opcional por links opacos e registros AES-256-GCM; sem login, banco de dados ou lista de destinatários.
- Reprodução, controle de som e alternativa com movimento reduzido.

## Rode localmente

```bash
python3 -m http.server 8080 --directory dist
```

Abra http://localhost:8080. O site pronto está em `dist/`, sem instalação.

Para editar a animação, use Node.js 22+ e Bash:

```bash
npm install
npm run build
npm test
```

## Estrutura

| Arquivo | Papel |
| --- | --- |
| `src/carta.js` | Interação, áudio e sequência |
| `src/cidade.js`, `src/luz.js` | Cenário, câmera e iluminação |
| `src/papel.c` | Renderização em WebAssembly |
| `src/privacidade.mjs` | Personalização criptografada |
| `dist/` | Site estático pronto para publicar |

Para recompilar o módulo C, use Zig 0.14.1 com `WASM=1 npm run build`. Para regenerar texturas, instale Pillow, NumPy e SciPy e execute `PAPEL=1 npm run build`.

## Personalização

Use apenas nomes de exibição, em um JSON local fora do projeto:

```bash
node src/preparar-lote.mjs https://seu-dominio.com/ ../lote-privado < ../nomes.json
```

Publique somente os arquivos criptografados de `publicar/cartas/` no diretório `cartas/` do site. Mantenha `PRIVADO.json` fora do Git e da hospedagem. Quem possui um link completo pode abrir e compartilhar a carta correspondente. Nenhum destinatário real ou link privado acompanha este repositório.

## Créditos

Arte, animação e áudio originais deste projeto. Three.js (MIT) e as fontes Cormorant Garamond e Mrs Saint Delafield (SIL OFL 1.1). Licenças de terceiros em `dist/licencas/`.

© 2027 Victor Alexandre.

# O mundo que te desejo · 2027

Uma carta de Ano Novo que se transforma em uma pequena cidade de papel. Uma experiência interativa, pensada para mobile e compartilhamento por mensagem.

**[Experimente a carta ao vivo ↗](https://vitorcomc.com.br/feliz2027/)** · Victor Alexandre

<p align="center">
  <img src="docs/preview/01-capa.jpg" width="23%" alt="Envelope com lacre dourado na capa do cartão">
  <img src="docs/preview/02-abertura.jpg" width="23%" alt="Envelope aberto revelando a carta de papel">
  <img src="docs/preview/03-amanhecer.jpg" width="23%" alt="Amanhecer dourado sobre a cidade em miniatura e os algarismos 2027">
  <img src="docs/preview/04-mensagem.jpg" width="23%" alt="Cidade pop-up e mensagem final assinada">
</p>

<p align="center"><sub>Capa · Abertura · Amanhecer · Mensagem</sub></p>

## O que há por dentro

- Envelope 3D, dobraduras e uma cidade que ganha vida do anoitecer ao amanhecer.
- Canvas, Three.js e WebAssembly (C), com trilha original e efeitos sonoros.
- Personalização por nome no fragmento do URL, além de suporte a links opacos cifrados (AES-256-GCM); sem login ou lista pública de destinatários.
- Reprodução, controle de som e alternativa com movimento reduzido.

## Rode localmente

```bash
python3 -m http.server 8080 --directory dist
```

Abra http://localhost:8080. O site pronto está em `dist/`, sem instalação.

Para editar a animação, use Node.js 22+ e Bash:

```bash
npm ci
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
| `docs/preview/` | Capturas da experiência real |

Para recompilar o módulo C, use Zig 0.14.1 com `WASM=1 npm run build`. Para regenerar texturas, instale Pillow, NumPy e SciPy e execute `PAPEL=1 npm run build`.

## Personalização

O formato legível é `https://seu-dominio.com/#nome-sobrenome-42`. A carta exibe o primeiro nome, com a acentuação fornecida. O fragmento é interpretado no navegador, sem enviar o nome ao servidor. Os dois dígitos são apenas um identificador; não são senha ou controle de acesso. Não é preciso cadastrar destinatários. Opcionalmente, o operador pode publicar um `aliases.json` com registros cifrados de vocativos personalizados, sem incluir a lista de destinatários no repositório. Como o link legível é previsível, esses registros não são um mecanismo de controle de acesso.

Para personalização cifrada opcional, use apenas nomes de exibição, em um JSON local fora do projeto:

```bash
node src/preparar-lote.mjs https://seu-dominio.com/ ../lote-privado < ../nomes.json
```

Publique somente os arquivos criptografados de `publicar/cartas/` no diretório `cartas/` do site. Mantenha `PRIVADO.json` fora do Git e da hospedagem. Quem possui um link completo pode abrir e compartilhar a carta correspondente. Nenhum destinatário real ou link privado acompanha este repositório.

## Créditos

Arte, animação e áudio originais deste projeto. Three.js (MIT) e as fontes Cormorant Garamond e Mrs Saint Delafield (SIL OFL 1.1). Licenças de terceiros em `dist/licencas/`.

© 2027 Victor Alexandre.

# v0.2.4 — Polimento visual

- Fundo: recorte transparente da imagem de pasta fornecida pelo autor, preservando contorno e dobra. Removidos elementos metálicos da lombada.
- Abas integradas à borda, página ativa em vermelho; formulário com ações de tinta e foco visível.
- Folhas com textura suavizada e camadas. Polaroid quadrada com moldura branca; carimbo sobreposto ao símbolo original com 55% de opacidade, no campo de identificação.
- Ícone de 256 × 256 com transparência e margem, usando o símbolo original. Manifesto aponta para o PNG local.
- Motor, armazenamento e regras não foram alterados. Fonte Lumios Typewriter Tape permanece como primeira opção, sem arquivo de fonte incluído; fallbacks existentes.
- Validação: `npm test` (165 testes), sintaxe JS e inspeção estática Chromium em 1280 × 840 e 420 × 780. A navegação com SDK real e build precisam de validação local: o ambiente bloqueia a navegação em localhost e não possui Vite instalado.

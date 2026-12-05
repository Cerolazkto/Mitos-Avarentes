# v0.2.9 — correção da capa e divisórias

A fotografia recortada da pasta foi substituída por uma capa CSS com textura de papelão existente. A altura das folhas usa uma linha de grid de tamanho limitado, com rolagens independentes; a lombada acompanha o vão real. As cinco etiquetas horizontais têm 43 px de altura e 7 px de intervalo em telas largas; em telas estreitas a barra horizontal tem rolagem própria. Não há margem progressiva por etiqueta.

Validação: `node --test` (167 testes); inspeção de HTML renderizado pela aplicação com armazenamento simulado e CSS real no Chromium em 1262×705, 1280×840, 900×540, 650×705 e 380×640. O teste de navegador não utiliza o SDK real. Build não executado com sucesso: Vite ausente no ambiente. Nenhuma regra de jogo modificada.

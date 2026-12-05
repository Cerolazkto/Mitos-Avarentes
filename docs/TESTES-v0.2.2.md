# v0.2.2 — refinamento do fichário

- 163 testes Node (161 anteriores e 2 novos), incluindo navegação e anatomia por frente, costas e perfil, alternância do lado anatômico, marcação de lesão e perda do membro. Os testes de perda visual passaram a verificar os polígonos de interação e as máscaras.
- Arte anatômica provisória: recortes das três vistas presentes na referência visual `Mitos Avarentes.webp` fornecida pelo usuário. Nenhuma silhueta anatômica foi desenhada programaticamente nesta versão. Remoção aproximada das marcações vermelhas, com resolução limitada pela imagem original. As áreas transparentes de interação e máscaras são aproximadas; continuam usando as 14 regiões mecânicas existentes. O perfil é alternável para acessar ambos os lados. Não há uma nova região mecânica para frente/costas.
- Símbolo fornecido pelo usuário: fundo preto removido por máscara de transparência; renderizado sob o carimbo a 55% de opacidade.
- Texturas de papel e papelão criadas localmente; todos os ativos visuais novos estão em `public/art/`. Sem dependência de URL externa para o mapa.
- Janela solicitada no manifesto: 1280 × 840. Retirado o clipe superior, adicionada lombada central; controles em estilo de formulário impresso e polaroid 1:1 com borda branca inferior maior.
- Fonte Lumios Typewriter Tape segue como primeira preferência de CSS, não incluída como arquivo de fonte. Fall back quando não instalada.
- Renderização estática da interface a partir de dados simulados inspecionada no Chromium. Teste completo de browser com navegação localhost foi bloqueado pelo ambiente. O build não pôde ser executado porque Vite não está instalado e a rede para instalar dependências está indisponível. SDK e testes manuais no Owlbear continuam pendentes.
- A consulta web encontrou modelos reutilizáveis, mas não foi possível baixar os arquivos: o ambiente bloqueou o acesso. O mapa da referência original substitui provisoriamente essa etapa.

## Testar no Owlbear

1. `npm.cmd install`, `npm.cmd test`, `npm.cmd run build`, `npm.cmd run preview -- --port 5173 --strictPort`.
2. Abra uma ficha e selecione Ocorrências. Clique no braço direito de costas, registre uma lesão e confira o destaque na frente e no perfil direito. Alterne o perfil para selecionar regiões esquerdas. Teste uma perda como mestre, verificando a máscara e a restrição de empunhadura.
3. Confira o símbolo sob Confidencial, a textura e o enquadramento quadrado da fotografia. Se necessário, remova e reinstale o manifesto para atualizar as dimensões.

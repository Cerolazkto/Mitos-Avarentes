# v0.2.0 — Base visual do dossiê

A versão parte da v0.1.4 e preserva o motor mecânico, a chave de armazenamento e o schema 1. Nova apresentação em pasta manila aberta, páginas com cabeçalhos datilografados, carimbo confidencial, registro e recursos à esquerda, documento ativo à direita. As cinco divisórias são Registro, Avaliação, Equipamentos, Ocorrências e Sobrenatural. A janela solicitada pelo manifesto é 1120 × 760; abaixo de 850 px as páginas ficam empilhadas, com divisórias horizontais e navegação para o documento ativo. Expansões continuam na tela de personagens, exclusivas do mestre. Itens espirituais continuam no catálogo do inventário, sem alterar seu acesso. O mapa corporal permanece em Ocorrências, com proteções por região.

Registro visual: foto por URL HTTPS (até 500 caracteres) e observações (até 500 caracteres), opcionais, persistem durante progressão. A URL pode carregar imagem de um terceiro; use link confiável. Não há upload de arquivos nesta versão, para preservar o limite de armazenamento. O código de barras é apenas decoração, não uma identificação biométrica. Os textos, símbolos originais e valores vêm da ficha, não da imagem conceitual. A interface ainda não reproduz literalmente todas as texturas, acessórios e detalhes do mockup.

## Validação executada
- 161 testes Node aprovados, incluindo 159 da versão anterior e 2 novos testes de interface simulada. Os módulos mecânicos e de persistência não foram modificados.
- Sintaxe JavaScript verificada.
- Build: Vite indisponível no ambiente. Chromium: tentativa de abrir página local de teste bloqueada pela política do ambiente (ERR_BLOCKED_BY_ADMINISTRATOR). Sem validação de renderização real ou SDK nesta entrega.

## Roteiro no Owlbear
1. Descompactar, abrir terminal na pasta mitos-av e executar npm.cmd install, npm.cmd test, npm.cmd run build e npm.cmd run preview -- --port 5173 --strictPort.
2. Adicionar http://localhost:5173/manifest.json como extensão (ou atualizar/reabrir a extensão local já instalada). Se o tamanho não atualizar, remover e adicionar novamente; não apagar dados da sala.
3. Abrir personagem antigo, navegar pelas cinco divisórias e conferir os recursos na esquerda. Rolar atributo/perícia, sofrer dano, abrir habilidades, equipar arma, adicionar item, editar condição, abrir mapa, desbloquear sigilo e testar sobrecarga. Conferir a gestão de expansões no mestre.
4. Registro: editar observações e foto por URL HTTPS, salvar, reabrir e conferir progressão. Foto e observações não são privadas do mestre.
5. Testar uma janela estreita; divisórias devem ficar horizontais. Conferir legibilidade, rolagem vertical e que todos os controles sejam acessíveis. Testar GM e jogador em mesa real.

Limitações anteriores de metadados compartilhados, autorização, sigilo e concorrência entre clientes continuam válidas.

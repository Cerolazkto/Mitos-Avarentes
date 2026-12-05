# v0.2.11 — Arquivo censurado e corrupção

- Divisórias superiores em camadas, cinco cores preservadas; documento ativo se destaca. O layout estreito conserva a navegação horizontal.
- Corrupção da seção de sigilos: margem corroída, fissuras ramificadas e cores por categoria. O efeito existe apenas para um sigilo conhecido aberto, sem interceptar controles. A animação respeita a preferência por movimento reduzido.
- Vítimas têm registros tarjados de efeitos e consequências de sigilos conhecidos. Conjuração e sobrecarga continuam disponíveis, conforme as regras anteriores; rolagens auxiliares permanecem restritas. Mestre mantém a visão completa.
- Catálogo de itens espirituais inclui registros anônimos censurados quando a patente não permite acesso. Busca consulta somente itens liberados, e aquisição mantém a validação original. Expansões desativadas não aparecem no catálogo.
- Tarjas não contêm descrições reais escondidas no HTML; porém o catálogo continua distribuído no cliente, não constituindo sigilo contra inspeção dos arquivos JavaScript.

## Validação

`node --test`: 171 testes aprovados. Sintaxe do JavaScript e integridade do ZIP verificadas. A tentativa de renderização no Chromium não produziu captura no ambiente; build e validação real no Owlbear pendentes.

## Teste manual

1. Abra a ficha, confira as cinco divisórias e alterne as páginas em janela larga e estreita.
2. Como Vítima, descubra um sigilo: confira as tarjas, a conjuração e a sobrecarga. Abra e feche o sigilo; repita para cada categoria permitida.
3. Como Sobrevivente, confira descrições dos sigilos e os registros de itens espirituais de Vingativo censurados; como Vingativo, confira itens liberados. Teste pesquisa e aquisição.
4. Verifique se a margem corroída não invade o texto, se as fissuras são visíveis e se a animação não prejudica cliques.

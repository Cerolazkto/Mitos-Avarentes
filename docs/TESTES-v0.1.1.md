# Validação manual — v0.1.1

1. Execute `npm.cmd install`, `npm.cmd test`, `npm.cmd run build` e `npm.cmd run preview -- --port 5173 --strictPort`. Resultado esperado dos testes Node: 133 aprovados.
2. Abra fichas existentes: atributos, condições, equipamentos, mapa corporal e armas permanecem iguais.
3. Abra uma Vítima, inclusive Herdeiro: não há botão Itens espirituais; catálogo de itens comuns não exibe nenhum espiritual.
4. Abra um Sobrevivente: clique em Itens espirituais. Apenas Goëtia, Terço Purificado e Guia Espiritual aparecem com descrição aberta. Buscar `terco` encontra Terço Purificado. Adicione Goëtia: ocupa um espaço utilitário; descrição fica recolhível na lista vertical.
5. Abra um Vingativo: os doze itens aparecem. Violão Transcendente ocupa dois espaços e traz a descrição do violão de aço eletroacústico de abeto escuro com as iniciais R.L.
6. Com só um espaço livre, adicionar o violão fica indisponível. O limite também vale para o mestre. Remova um item para liberar o segundo espaço.
7. Adicione e remova itens espirituais; não devem aparecer contadores de uso, rolagens, empunhadura ou poderes automáticos para eles. Itens comuns e armas continuam operantes.
8. Feche/reabra a ficha e a extensão; itens permanecem. Suba um Sobrevivente com item espiritual a Vingativo; o item permanece e novos itens ficam disponíveis.
9. Em uma sala real, teste com mestre e jogador dono da ficha. O filtro por patente é de interface e motor, não proteção criptográfica ou autorização de servidor. As descrições narrativas estão no código cliente; não há frases ou efeitos secretos de sigilos adicionados.

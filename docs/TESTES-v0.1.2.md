# Mitos Avarentes v0.1.2 — validação manual

1. Execute `npm.cmd install`, `npm.cmd test`, `npm.cmd run build` e `npm.cmd run preview -- --port 5173 --strictPort`. Recarregue a extensão na sala Owlbear.
2. Crie um Religioso: devem aparecer oito frases, sem nomes ou símbolos até escolher. Escolha uma, altere a escolha antes de salvar e confirme que só um sigilo foi concedido.
3. Crie um Possuído: quatro frases agressivas. Os demais traços não recebem escolha inicial; podem descobrir sigilos por frase. O mestre pode conceder qualquer sigilo.
4. Em uma Vítima jogadora, desbloqueie por frase completa (caixa, acentos e pontuação não importam). Verifique que apenas o nome, o símbolo e os nomes dos poderes aparecem. Conjuração e teste de sobrecarga são permitidos. Não há gasto automático de recurso.
5. Repita a frase e tente uma frase errada ou de outra categoria (Religioso/Possuído). Não deve duplicar nem conceder fora da categoria.
6. Suba a patente para Sobrevivente: conhecimento permanece; efeitos e rolagens tornam-se consultáveis. Repita em Vingativo.
7. No mestre, abra o catálogo: consulte os 12 sigilos, os 24 poderes e a frase correspondente; conceda um sigilo manualmente. Confira que a interface de jogador não exibe o catálogo do mestre.
8. Confira os 12 desenhos originais, sobretudo Dor, recortado da imagem corrigida. Confira Dor Absoluta (4d12, 3d8, 1d12+12), Cicatriz Infinda (dados crescentes), Inferno e a duração secreta de Tortura Absoluta (apenas mestre).
9. Confira as fichas anteriores, o inventário, condições, armas e proteções. A escolha inicial também fica disponível uma única vez para fichas antigas de Religioso/Possuído sem escolha registrada.

## Limitações
- As frases de escolha inicial e descrições são distribuídas no JavaScript estático. A comparação usa SHA-256 após normalização, mas não há sigilo real; quem inspeciona os arquivos pode correlacionar frases, hashes, nomes e efeitos. Não considerar filtro de interface uma autorização de servidor.
- Efeitos de sigilos (incluindo custos específicos, consequências, duração, modificadores de DT, testes opostos e dano) são resolvidos manualmente. Botões de rolagem são auxiliares; não alteram PV, PM, PE, PP nem condições. A DTE exibida é a base atual; modificadores de DT são sinalizados no resultado para decisão da mesa.
- A interpretação provisória é uma escolha inicial para Religioso e Possuído, e descoberta por frase sem escolha inicial para demais traços. As categorias limitam o aprendizado do Religioso/Possuído; concessão do mestre é uma exceção. Alterações de traço em progressão não apagam sigilos já conhecidos.
- Não há sobrecarga inventada para poderes sem essa informação. Falhas não descritas ficam em aberto.
- Testes automatizados simulam armazenamento/UI. Build não executado neste ambiente por falta da dependência Vite. Validação real no Owlbear pendente.

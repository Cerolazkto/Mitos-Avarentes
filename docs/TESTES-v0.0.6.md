# Validação v0.0.6 — Inventário

Execute `npm.cmd install`, `npm.cmd test`, `npm.cmd run build` e `npm.cmd run preview -- --port 5173 --strictPort`. Recarregue o Owlbear.

1. Abra uma ficha anterior: os dois inventários começam vazios e os atributos e status não mudam.
2. Abra o catálogo: nome, espaço, descrição (quando existente) e habilidade ficam visíveis sem abrir cada item. Pesquise por `medico` ou `iluminar`.
3. Adicione três itens a uma Vítima (quatro para Sobrevivente, cinco para Vingativo). Confira o contador, aviso de falta de espaço e botões de adição bloqueados. Repita com o mestre.
4. Remova um item: o espaço volta a ficar disponível.
5. Adicione um pacote de componentes; começa em 10/10. Use −, reponha com +; cada pacote ocupa um espaço até chegar a zero, quando desaparece.
6. Consuma uma granada ou Molotov; o item sai. Seus efeitos são resolvidos na mesa.
7. Cadastre quatro objetos narrativos com nomes e descrições. O quinto é bloqueado. Edite um objeto já existente com o inventário cheio. Remova um objeto e adicione outro.
8. Confirme que os inventários são independentes. Recarregue o Owlbear e confira nomes e quantidades; abra outro personagem e confira que não compartilha os itens.
9. Como mestre, suba a patente de um personagem: o inventário é mantido e a capacidade cresce. Valide que os jogadores continuam vendo suas fichas.
10. Consulte os poderes: texto padronizado, nomes e efeitos preservados, sem mudança nos bônus e nas rolagens.

Pendências: armas/munições, proteções, fabricação, condições, sigilos e itens espirituais, homebrews; uso único de granadas/Molotov é provisório. Não automatizamos efeitos de consumíveis. O catálogo é comum, não contém descrições de itens espirituais ou frases de sigilos.

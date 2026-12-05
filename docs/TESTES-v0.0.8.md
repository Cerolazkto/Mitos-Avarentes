# Validação manual — v0.0.8

Pare a v0.0.7 (`Ctrl+C`) e extraia a v0.0.8 em uma pasta nova. Execute `npm.cmd install`, `npm.cmd test`, `npm.cmd run build` e `npm.cmd run preview -- --port 5173 --strictPort`. Recarregue o Owlbear. Use uma sala de teste e personagens descartáveis. Não altere a versão estável até confirmar.

## Modificações
- Abra uma ficha antiga e confira status, perícias e inventário. Nenhuma arma antiga deve ter modificação inicial.
- Crie um personagem com Engenhosidade 4, Força 3, faca, 10 sucatas e 10 eletrônicos. Abra Modificar na faca, instale Fatal. Esperado: 7 sucatas, 9 eletrônicos; danos 3d4+FOR e 3d4; duração de 1 cena. Dano máximo do primeiro ataque: 15. Retire e confira fórmula original e ausência de reembolso.
- Instale Farpas (ENG 2, 5 sucatas), confira +1d4 em ambos os ataques e duração de 4 cenas. Tentar instalar outra simultaneamente deve falhar. Retirada manual; nenhuma contagem de cena.
- Letalidade usa 15 sucatas distribuídas entre dois pacotes; os pacotes totalmente gastos somem. Um custo insuficiente ou requisito não cumprido não desconta nada.
- Leveza/Automação acrescentam uma linha de ataque, repetindo a última fórmula. Mira a Laser aumenta acerto em 1, sem mudar a perícia.
- Fusão: ENG 4, duas temporárias diferentes. Incendiária + Tóxica custa 10 sucatas, 2 incendiários e 2 químicos, aplica +4d6 a cada dano; o mestre aplica Veneno. Não aceita duas iguais nem permanentes.
- Mecânico/Maleta reduzem requisito ENG em 1, sem acumular. Maligna exige ESP 4.
- Pente Estendido em pistola: capacidade 8 → 9 → 10 → 11, pagando cada aprimoramento (ENG 2/4/6, ou com redução aplicável). A reserva adicionada na arma usa o novo máximo. Se tiver mais de 8 carregadas, retirar deve avisar e não apagar a munição. Reduza primeiro e remova: retorna ao máximo 8.
- Reabra a ficha ou recarregue a sala: modificação e custos consumidos persistem. Duas armas iguais podem ter modificações distintas.

## Munições especiais
- FOR 3: adicione flechas (10), foguete (1) e combustível (15). Esperado: 3/3 reservas, nova adição bloqueada.
- Arco/besta: cada ataque consome 1 flecha. Lança-chamas: 15 → 10 → 5 → 0; não ataca se combustível < 5. Rolar dano não gasta munição.
- Recarga devolve pacote parcialmente usado e descarta vazio. Fichas antigas conservam suas quantidades, sem migração destrutiva.
- Confira as caixas e botões de munição; ajustes manuais continuam disponíveis.

## Fora do escopo
Condições, mapa corporal, proteção, sigilos e fabricação geral ficam para versões posteriores. Validação automatizada simula a interface e o motor, não substitui o teste real com SDK.

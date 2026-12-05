# v0.1.3 — Expansões e homebrews

## Teste no Owlbear

1. Execute `npm.cmd install`, `npm.cmd test`, `npm.cmd run build`, `npm.cmd run preview -- --port 5173 --strictPort`.
2. Abra a extensão como mestre. Na lista de fichas, abra Expansões e homebrews. Crie uma expansão de teste e adicione um item utilitário de Vítima.
3. Abra uma ficha, adicione o item pelo catálogo, retorne ao gerenciador e desative a expansão. Confira que o item permanece na ficha, ocupa espaço e pode ser usado; o catálogo não permite adquiri-lo novamente.
4. Reative a expansão, confira o catálogo e exporte o JSON. Importe o arquivo em outra sala (não na mesma, pois IDs duplicados são rejeitados).
5. Entre com outro navegador como jogador. Confira que não existe botão de administração, que os conteúdos ativos aparecem conforme a patente e que a desativação é sincronizada.
6. Crie uma arma com munição, uma proteção, uma profissão, um traço, uma modificação e uma condição. Confira as rolagens, os bônus, custos e descrições. Condições personalizadas e efeitos narrativos são resolvidos pela mesa.
7. Faça uma progressão com profissão, traço e equipamentos de expansão desativada. Confira que continuam disponíveis para o personagem existente.
8. Confira os sigilos originais e as patentes: nenhum novo tipo pode ser importado para esses catálogos.

## Implementação

- Pacotes JSON schema 1, isolados por sala. Apenas mestre gerencia pela interface e pelos handlers de armazenamento; isso não é autorização independente do cliente do Owlbear.
- Conteúdo original não é editável; identificadores e nomes duplicados por tipo são rejeitados. Formulários geram conteúdo de dados, sem JavaScript executável.
- Conteúdo publicado é imutável nesta versão. Pode-se acrescentar novos registros, exportar, importar ou desativar pacotes; não há exclusão física, para não invalidar referências de fichas antigas. Definições arquivadas permanecem na sala e acompanham o export do pacote. Transferir fichas para outra sala requer também importar os pacotes correspondentes.
- Novos conteúdos: itens utilitários e narrativos, armas, tipos de munição, modificações, equipamentos, profissões, traços, itens espirituais e condições de seis níveis. Munições usam as regras convencionais de pacote e consumo. Bônus de profissão, dano de armas, custos de equipamento, RD, espaços, bônus de perícia e campos de modificação usam o motor existente. Habilidades especiais e efeitos de condições personalizados são descrições, sem execução de código ou aplicação automática.
- Sigilos, atributos, perícias e patentes permanecem fixos.
- Limite de metadados em Owlbear: guarda preventiva de 15.000 bytes compartilhados com as fichas e os demais metadados da sala. Pacotes desativados continuam ocupando espaço. Não existe banco externo nesta versão.

## Validação executada

`npm test`: 151 aprovados, 0 falhas (144 anteriores + 7 novos, incluindo simulação da interface). Build tentado, sem Vite instalado neste ambiente. Sincronização com SDK real e funcionamento em navegador ainda precisam de teste manual.

# Revisão técnica v0.1.4

Base: ZIP v0.1.3 validado pelo usuário. Não foram adicionados conteúdos, modificados os 12 sigilos ou alterados os limites de construção.

## Resultados neste ambiente

- ZIP original íntegro; 151/151 testes originais aprovados antes da revisão.
- 159/159 testes após correções (8 novos), nenhum ignorado.
- `node --check` aprovado para arquivos JS de src, testes e configuração Vite.
- Build não executado com sucesso: Vite/SDK ausentes; instalação offline falhou (cache vazio), instalação normal falhou com EAI_AGAIN (resolução DNS do registro npm).

## Correções

- Sobrecarga de sigilos e recuperação espiritual: comparação com DT efetiva (DTE base + modificadores de DT aplicáveis). A DTE base e o limiar de Pânico não mudam por esse ajuste. Testes comuns continuam informativos, sem impor DT do mestre. Não há mudança de comportamento de críticos naturais.
- A escolha inicial de sigilo é verificada novamente após o cálculo assíncrono do hash. Cliques concorrentes no mesmo cliente são bloqueados até o handler terminar, evitando gravações locais concorrentes. Não é um bloqueio distribuído.

## Cobertura adicional

- Condições Medo, Exaustão e Humor combinadas com sobrecarga, PE e DTE.
- Escolha inicial concorrente, cliques de desbloqueio e conhecimento individual.
- Expansão arquivada após serialização JSON, equipamento, capacidade, perda de membro, empunhadura e sigilos.
- Armazenamento local e dois clientes simulados: notificações, gravação de fichas, expansão arquivada, remoção de ficha, bloqueio de alteração de expansão por jogador, limite de metadata sem gravação parcial.

## Limitações e pontos de decisão

- O SDK real, build, carregamento no Owlbear, DOM real e sincronização em rede não foram testados neste ambiente. A simulação usa um contrato simplificado do SDK.
- Edições simultâneas da mesma ficha por clientes distintos ainda podem sobrescrever mudanças, pois a gravação envia a ficha inteira; não existe controle de revisão/mesclagem distribuído.
- O limite preventivo de 15.000 bytes é compartilhado por fichas, expansões e demais metadados da sala. A segurança das frases, permissões e dados continua dependente da interface cliente, sem servidor próprio.
- A progressão atualmente reinicializa status, Pânico, quedas e estados terminais, preservando inventário, condições, lesões e sigilos. A regra de recuperação ao promover não foi explicitamente definida; não alterada nesta revisão.
- Efeitos narrativos e regras ambíguas permanecem sob arbitragem do mestre, como já definido.

## Validação manual

1. Executar npm.cmd install, npm.cmd test, npm.cmd run build, npm.cmd run preview -- --port 5173 --strictPort.
2. Abrir o Owlbear como GM e jogador. Abrir uma ficha antiga e verificar os recursos, inventários, expansões e sigilos existentes.
3. Sobrecarga em personagem com Medo 1: conferir que a DT efetiva é DTE + 1. Remover Medo e conferir que volta à DTE base.
4. Escolher sigilo inicial ou desbloquear por frase; conferir que clique duplo não duplica concessão. Reabrir ficha para conferir persistência.
5. Criar/ativar expansão no GM, adquirir um item no jogador, arquivar e confirmar que o item adquirido permanece, mas sai do catálogo. Recarregar a sala nos dois clientes.
6. Evitar editar simultaneamente a mesma ficha em dois clientes até existir uma estratégia de resolução de conflitos.

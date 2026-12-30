# Mitos Avarentes — v0.2.14

- A divisória Sobrenatural passa a se chamar **Avareza**, sem alterar o identificador interno, os sigilos, as patentes ou os dados salvos.
- Publicação via GitHub Actions/Pages: o manifesto de produção mantém o ícone PNG aprovado e resolve os endereços dentro do subdiretório do repositório.
- O ZIP de publicação não contém `reference-private/`. Os catálogos necessários ao funcionamento continuam no JavaScript. A censura da interface não constitui sigilo real contra inspeção do código; obtenha autorização do criador para publicar os conteúdos e artes.

## Banco de dados (Supabase, opcional)

Sem configuração, as fichas continuam nos metadados da sala (limite de 16 kB). Com o Supabase configurado, a extensão usa as tabelas `mitos_*`: cada sala do Owlbear vira uma campanha (`mitos_campaigns.room_id`), quem abre a extensão entra em `mitos_members` com o papel do Owlbear, as fichas ficam em `mitos_characters` e cada salvamento grava uma cópia em `mitos_revisions`. As expansões e homebrews ficam na coluna `expansions` de `mitos_campaigns` (copiadas da sala na primeira vez); sem essa coluna, continuam na sala. Não há login: os IDs do Owlbear viram os UUIDs de usuário.

1. Abra **SQL Editor**, cole `supabase/mitos-acesso.sql` e clique em **Run** (libera a chave pública e liga o tempo real; não apaga dados).
2. Em **Project Settings → API**, copie a **Project URL** e a chave pública (**anon** ou **publishable**). Nunca use a chave `service_role`/secret.
3. Local: copie `.env.example` para `.env.local` e preencha. GitHub Pages: em **Settings → Secrets and variables → Actions → Variables**, crie `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` e rode o workflow de novo.

Ao abrir a extensão numa sala, as fichas que ainda estão nos metadados da sala são copiadas para o banco (sem apagar a cópia da sala). Se o banco falhar, a extensão avisa e usa a sala. No plano gratuito, o Supabase pausa o projeto após 7 dias sem uso; reative pelo painel. A chave pública permite que qualquer pessoa com ela leia e grave fichas, como já acontecia com os metadados da sala: não guarde segredos nas fichas. `mitos_character_shares` ainda não é usada.

## Placar do campeonato (`/placar/`)

Página à parte, sem relação com a extensão: um placar de campeonato que qualquer pessoa acompanha ao vivo pelo link, sem conta. Usa o mesmo projeto do Supabase, na tabela própria `placar_docs`.

1. Abra `supabase/placar.sql`, troque a senha na linha indicada, cole no **SQL Editor** e clique em **Run**. Não salve a senha no repositório, que é público.
2. Abra `/placar/` no site publicado, toque em **Sou o organizador** no fim da página e entre com a senha. Só quem tem a senha marca os placares.

Para trocar a senha, rode o SQL de novo com outra. As artes em `public/placar/` são oficiais de Guilty Gear -Strive-, © ARC SYSTEM WORKS.

## Publicação

Crie um repositório vazio, envie o código-fonte para `main` e escolha **Settings → Pages → Build and deployment → Source → GitHub Actions**. O workflow `Testar e publicar Pages` instala dependências, executa os testes, compila e publica `dist`. Se a primeira execução ocorrer antes da configuração do Pages, execute o workflow novamente pela aba Actions. A extensão é instalada pela URL publicada acrescida de `/manifest.json`.

---

# Atualização v0.2.0 — Base visual do dossiê

- Pasta física navegável com cinco divisórias, registro e recursos fixos na página esquerda em janelas largas; adaptação para janelas estreitas.
- Foto opcional por URL HTTPS e observações persistentes. Nenhuma regra mecânica alterada.
- 161 testes Node aprovados; roteiro e limitações em `docs/TESTES-v0.2.0.md`.

# Atualização v0.1.4 — Revisão técnica

- Correção de DT efetiva nos testes de sobrecarga e recuperação espiritual; proteção contra cliques concorrentes durante operações assíncronas.
- 159 testes Node aprovados (151 anteriores + 8 novos); detalhes, limitações e roteiro no `docs/TESTES-v0.1.4.md`. Build e SDK real pendentes de validação.
- Nenhuma regra fundamental, conteúdo original ou identidade visual foi substituída.

# Atualização v0.1.3 — Expansões e homebrews

- Gerenciador exclusivo do mestre na lista de personagens: criar, acrescentar conteúdo por formulários, ativar/desativar, importar/exportar JSON.
- Conteúdo original, atributos, perícias, patentes e sigilos fixos. Desativar preserva conteúdo adquirido e remove novas aquisições do catálogo.
- Definições arquivadas permanecem na sala; registros publicados são imutáveis nesta versão. Efeitos especiais não estruturados são resolvidos na mesa.
- Sincronização pela metadata da sala; limite preventivo de 15 kB compartilhado. Confira `docs/TESTES-v0.1.3.md`.

# Atualização v0.1.2 — Sigilos

- 12 sigilos, 24 poderes, 12 frases, símbolos recortados das artes originais (Dor da imagem corrigida).
- Escolha inicial por frase para Religioso (8) e Possuído (4), revelando nome e símbolo só após escolha. Demais traços aprendem por frase durante a campanha; mestre concede manualmente. Fichas antigas podem escolher uma vez.
- Conhecimento por personagem, preservado na progressão. Vítima jogadora pode conjurar e sobrecarregar, mas não consulta descrições nem dados de efeito; Sobrevivente/Vingativo e mestre consultam efeitos.
- Conjuração gratuita, sem exigência de item espiritual. Sobrecarga: Espiritismo contra DTE. Custos e consequências particulares manuais.
- **Sigilo apenas visual:** frases elegíveis são necessárias no cliente para escolha inicial; o hash SHA-256 não protege o conteúdo do bundle. Sem backend privado.
- Veja `docs/TESTES-v0.1.2.md`. Histórico abaixo conserva o contexto das versões anteriores.

---

# Mitos Avarentes — v0.1.1

Protótipo funcional, sem identidade visual definitiva. Vanilla JS + Vite + SDK oficial Owlbear Rodeo.

## v0.1.1 — Itens espirituais

- Catálogo dedicado dentro do inventário utilitário, com busca por nome/descrição e descrição narrativa aberta. As descrições foram padronizadas editorialmente sem criar efeitos.
- 12 itens: três de Sobrevivente e nove de Vingativo. Vítima não vê o botão do catálogo; Sobrevivente vê três; Vingativo vê todos. A restrição é aplicada também ao adicionar por ID. Provisoriamente, a exceção inicial do Herdeiro não vale para itens espirituais, para preservar a descoberta por patente.
- Carga interpretada como espaço utilitário: um por item, exceto Violão Transcendente (dois), com a descrição corrigida fornecida pelo usuário. Compartilha capacidade com armas e itens comuns. Sem contadores de uso, bônus automáticos, empunhadura ou efeitos inventados; consultar o mestre. Machado do Herói e Capacete Carnífice não são tratados como arma/proteção mecânica sem regras específicas.
- As entradas existentes usam IDs de catálogo, persistem com a ficha e durante a progressão; nenhum campo novo obrigatório ou migração. Limite de espaço também se aplica ao mestre.
- Limitação de sigilo: catálogo de descrições narrativas é enviado no código cliente; filtro de patente na interface/motor não é segurança real. Não colocar frases, descrições secretas de sigilos ou efeitos ocultos no pacote público. Um serviço com autorização real será necessário caso essas informações devam ficar inacessíveis à inspeção.
- 133 testes Node aprovados (124 anteriores + 9 novos). Roteiro: `docs/TESTES-v0.1.1.md`. Validar build e execução no Owlbear real.

## v0.1.0 — Mapa corporal e equipamentos

- Mapa frontal SVG com 14 regiões (olhos, cabeça, torso e membros separados por lado), clicáveis; regiões perdidas desaparecem do desenho mas permanecem selecionáveis na lista. Ferimentos em vermelho; equipamentos em azul. Anotações curtas por região.
- Estados: intacta, lesionada, lesão permanente, incapacitada, perdida. O mestre confirma consequências permanentes e eventuais correções. Ferimento/Tiro 6 não amputa automaticamente; condições e estados anatômicos são independentes. Uma condição por tipo, com região opcional; vários tipos podem estar associados à mesma região. Não há PV por região.
- Perda/incapacitação de braço ou antebraço impede empunhadura no lado correspondente, incluindo armas de duas mãos. Arma incompatível é guardada sem perder munição, modificações ou espaço de inventário. Perda de perna propaga ao pé; penalidades de locomoção e efeitos específicos de perda ocular são decididos na mesa (Visão registrada separadamente).
- 17 equipamentos oficiais, com compra por atributos ou perícias durante montagem/progressão e seção própria. Guardar/equipar não reembolsa pontos; retirar durante montagem/progressão devolve o custo ao orçamento. Fichas anteriores podem adquirir equipamento na próxima progressão; não existe compra avulsa fora da montagem nesta versão.
- Provisório: equipamento não ocupa espaço utilitário; mochila, bolsa e calças acumulam espaços apenas no utilitário; RD por região usa maior valor aplicável (sem somar). Armadura de placas/medieval cobre torso, braços, antebraços e pernas, não cabeça/mãos/pés; armadura e colete compartilham posição, assim como capacetes e calçados. Outros acessórios podem coexistir. Equipamento em par mantém efeitos enquanto houver região correspondente utilizável. Herdeiro preserva a exceção de patente inicial. A extensão indica RD, não reduz automaticamente dano. Bônus de Hábil, Pontaria, Furtividade e dano desarmado aplicados nas rolagens sem aumentar a perícia investida; fuga, esquiva e efeitos circunstanciais ficam disponíveis na descrição para arbitragem da mesa.
- Se a capacidade utilitária diminuir, nenhum item é descartado: novas adições são bloqueadas enquanto não houver espaço. Progressão preserva mapa e equipamentos e exige inventário compatível com a capacidade final.
- 124 testes Node aprovados (109 anteriores + 15 novos). Testes de UI simulada, sem navegador/SDK real. Metadados da sala continuam compartilhados, portanto as restrições GM são da interface e do motor, não autorização de servidor. Sigilos e segredos ainda não foram publicados.
- Roteiro: `docs/TESTES-v0.1.0.md`.

## v0.0.9 — Condições e Iniciativa

- A escolha permanente do atributo de Iniciativa aparece ao lado da própria perícia na criação. Progressão conserva a escolha, sem permitir alterá-la.
- As 17 condições, com seis níveis, são registradas em uma seção compacta abaixo dos status. Catálogo e detalhes ficam recolhidos; editar permite escolher o nível em seis quadrados e confirmar. A ficha antiga não precisa de migração.
- Ferimento/Tiro: DT proporcional nos níveis 1–3, penalidade de −1/−2 ponto nos níveis 4/5 (a mesma perícia escolhida, sem apagar o investimento); nível 6 perde todos os pontos de uma perícia elegível, mediante confirmação do mestre. A perda continua mesmo após remoção da condição e progressão; não libera pontos na construção atual e impede reinvestir na perícia. Testes sem bônus ainda são possíveis, como perícias zeradas. O mestre escolhe as perícias afetadas nos níveis 4–6; permissões são de interface, não segurança de servidor.
- DTs conhecidas aparecem no resultado da rolagem, sem subtrair do dado ou determinar sucesso. Bônus e penalidades de DT aplicáveis acumulam; ataques com armas, desarmados e Tática direcionada identificam contexto de combate. Testes sociais contra NPCs, fuga de amarras e reações específicas permanecem contextuais, resolvidos pelo mestre. Dano e críticos continuam funcionando normalmente.
- Doença/Humor reduzem PV/PM máximos em 5 (1–3) ou 10 (4–6). Valores atuais acima do novo máximo são limitados; remover não cura automaticamente. DTE usa PM máximo já modificado, assim como o limiar de Pânico. A ficha não tem armazenamento secreto: doenças desconhecidas devem ser anotadas pelo mestre fora da ficha até revelação; não registrar dados secretos nos metadados compartilhados.
- Medo: +1 PP ao entrar nos níveis 4–6, não a cada edição dentro dessa faixa; limite de 4. Exaustão 4–6: DT +nível provisoriamente; redução de ações de movimento é manual. Visão 4 inclui os dois efeitos (DT e cegueira de um olho); nível 6 exige confirmação do mestre. O mestre pode corrigir/remover a condição Visão; eventual tratamento de cegueira permanente depende da mesa.
- Veneno, Sangramento, Queimadura e demais consequências de duração, restrições narrativas e sigilos ficam descritivas. Não há contador de rodadas, dano automático por teste ou sessão, compra automática nem imposição de controle narrativo. Aplicam-se efeitos específicos de cada condição, não uma regra de perda permanente genérica para todos os níveis 6. Catálogo permite uma ocorrência por tipo nesta versão; região será definida no mapa corporal da próxima atualização.
- 109 testes Node aprovados (93 anteriores + 16 novos). Ver `docs/TESTES-v0.0.9.md`. Validar a interface e o SDK na mesa real.

## v0.0.8 — Modificações e munições especiais

- No inventário utilitário, clique em **Modificar** ao lado da arma. O catálogo mostra os efeitos, os custos, os requisitos e os componentes disponíveis. Uma modificação por instância; Fusão combina duas temporárias distintas. Permanente: quatro cenas de combate; temporária: uma cena. A duração é informativa, sem contadores de cena.
- Instalar/aprimorar desconta componentes dos pacotes existentes e libera os espaços esgotados. Requisitos usam a perícia efetiva; Mecânico ou Maleta de Ferramentas reduzem Engenhosidade em 1, sem acumular. Espiritismo não recebe essa redução. Retirada manual não reembolsa componentes.
- Dano adicional vale para todos os ataques e é maximizado no crítico; Mira a Laser soma +1 ao acerto. Fatal acrescenta dois dados do tipo do dano original; Leveza e Automação repetem a última fórmula de dano. São interpretações provisórias. Manejo, Perigosa, Maligna, Impacto, Silenciador e Veneno [1] da Tóxica têm efeitos descritivos resolvidos pelo mestre; condições e sigilos ainda não estão integrados.
- Pente Estendido amplia +1, +2 ou +3 (não cumulativos). Os aprimoramentos são sucessivos, com os custos originais. Não instala antes de definir capacidade e não se remove enquanto houver munição acima do limite original. Reservas antigas não são apagadas. A reserva adicionada pela própria arma usa sua capacidade atual, inclusive o pente ampliado; fica associada à capacidade-base para preservar compatibilidade.
- Cada espaço compartilhado de munição comporta 10 flechas, 1 foguete ou 15 unidades de combustível. Arco/besta e lança-chamas têm capacidade inicial provisória de 10/15, respectivamente; flechas consomem 1 por ataque, combustível 5. Não há arma de foguetes no catálogo atual, mas a reserva está disponível. Fichas antigas conservam carregamentos e pacotes já existentes, inclusive capacidades diferentes; pacotes novos obedecem às quantidades fixas.
- Não há teste automático de fabricação, receita inventada, arma modificada sem fórmula, gerenciador de combate ou contagem de cenas. Requisitos ausentes no arquivo não foram inventados. Fusão está provisoriamente restrita a duas temporárias, pois consta na seção de temporárias. Duração de Maligna conserva a janela de 1d6 rodadas descrita no arquivo, com controle da mesa.
- 93 testes Node aprovados, com um teste anterior adaptado às novas capacidades especiais e 17 novos testes. A compilação não pôde ser executada por falta de Vite no ambiente; validar SDK e interface no Owlbear real. Ver `docs/TESTES-v0.0.8.md`.

## Windows / VS Code

Extraia o ZIP, abra esta pasta no VS Code e execute no terminal PowerShell:

```powershell
npm.cmd install
npm.cmd test
npm.cmd run build
npm.cmd run preview -- --port 5173 --strictPort
```

Abra `http://localhost:5173/` para testar localmente. O servidor de preview precisa estar rodando. No perfil Owlbear, adicione a extensão com `http://localhost:5173/manifest.json` e habilite em uma sala de teste. Se o Vite usar outra porta, substitua 5173. O modo local não usa os dados da sala.

Para produção: `npm.cmd run build`. O workflow incluído pode publicar `dist` no GitHub Pages quando o repositório for criado e Settings > Pages > Source estiver em GitHub Actions. O manifesto publicado fica na URL do Pages + `/manifest.json`. Não publique a pasta `reference-private/` (já ignorada pelo Git). O conteúdo pertence ao criador do sistema; combine com ele antes de tornar o repositório público.

## Escopo

- Criar, listar, abrir e excluir personagens; patente primeiro; ficha do jogador filtrada por proprietário e visão do mestre.
- Atributos e 27 perícias, pontos, limites e iniciativa fixa; seleção de profissão e traço, bônus de profissão, exceções de Professor, Jornalista e Figura Religiosa.
- PV, PM, PE, PP e DTE; rolagens locais de d12; quadrados de ajuste, dano e cura, estados automáticos. Salvamentos, descansos e rodadas são resolvidos na mesa.
- Catálogo de 26 profissões e 7 traços (61 habilidades), com consulta recolhida na criação e na ficha. Atalhos voluntários para seis profissões.
- Inventários utilitário e não utilitário em listas verticais, catálogo pesquisável de 21 itens comuns, componentes e consumíveis com contador, objetos narrativos editáveis. Armas, munições e modificações já implementadas; condições já implementadas; proteções, mapa corporal, sigilos e importador ainda são etapas futuras.
- Progressão pelo mestre para a próxima patente, preservando inventário e redistribuindo pontos. Provisoriamente, confirma a nova ficha com status cheios e permite trocar profissão/traço, preservando iniciativa. Permite pontos não gastos após confirmação.

## Limitações e decisões provisórias

- Sala: metadados compartilhados, limite total de 16 kB; app impede gravação acima de 15 kB. Adequado para protótipo, não para dados secretos ou catálogos grandes. Filtro de proprietário é de interface, não autorização de servidor. Edições concorrentes da mesma ficha podem sobrescrever umas às outras. Sem backend privado, sem tokens, sem sincronização de rolagens e sem sigilos nesta versão.
- Um dado selecionado de 12/1 sinaliza crítico/falha; sem efeitos extras automáticos.
- Morte/enlouquecimento abaixo de -10; entre 0 e -10, estado caído. Após salvamento decidido na mesa, a cura digitada parte de zero. O mestre pode marcar o estado definitivo após o prazo narrativo. Não existe contador de rodadas ou salvamento na interface.
- Descanso, ações extras, Intocável e demais habilidades ativas são resolvidos na mesa; PV/PM/PE/PP ajustáveis manualmente. O botão Dano mental dispara pânico automaticamente pelo limiar de metade do PM máximo; marque Dano de pânico para evitar novo PP. Ajuste direto nos quadrados não gera PP.
- Habilidades narrativas, custos de ações, duração e usos por cena ficam sob controle da mesa. Restrições de conteúdo, equipamentos comprados com pontos, integração de Herdeiro com inventário, homebrews e sigilos são próximos passos.
- Arquivos originais e a correção do Violão Transcendente estão em `reference-private/`, fora do build e ignorados pelo Git. Não force sua publicação.

## Testes

`npm.cmd test` executa testes puros do motor, sem precisar de conexão Owlbear. Teste também a inicialização, criação, recarga, sincronização mestre/jogador e rolagens na sala real. A instalação das dependências e o build precisam de acesso ao registro npm.

## Correção de inicialização (0.0.2)

Importação estática do SDK, pré-otimização no Vite, espera de até 25 segundos e confirmação de ID e função. Se o modo dev continuar falhando, pare o Vite e use `npm.cmd run build` seguido de `npm.cmd run preview -- --port 5173 --strictPort` para testar o bundle sem importações de desenvolvimento. Recarregue a sala antes de abrir a extensão. Não use modo local como substituto da identificação Owlbear dentro de um iframe.


## Histórico: v0.0.3 — Status, salvamentos e descanso (interface substituída na v0.0.4)

- Mantidos os atributos, perícias, criação, armazenamento e inicialização do SDK da v0.0.2. O esquema de fichas permanece 1; não há migração de dados.
- Painel de status informa o dano efetivo, os estados, o limiar de pânico, a DT atual e a próxima queda, as rodadas restantes e o resultado dos dados. O encerramento do combate reinicia as quedas após confirmação; não é permitido enquanto houver salvamento pendente.
- Gastar 1 PE concede uma ação extra em combate/perseguição. A ficha não controla o turno do Owlbear automaticamente. O mestre decide empates de PE.
- Intocável (Figura Religiosa): +1 PE máximo já existente; rola Espiritismo [SAB] contra a DTE própria; sucesso recupera provisoriamente 1 PE. A última orientação do criador menciona ação completa; o arquivo da profissão menciona ação padrão ou duas de movimento. O custo de ação é apenas informativo. Sem regra confirmada de sucesso automático em crítico, a comparação usa o resultado total e sinaliza o dado natural. O ajuste manual continua disponível.
- Kit médico: a DT exibida é 1 menor, de acordo com a descrição do item. O teste de salvamento é resolvido na mesa; os botões só aplicam a recuperação após confirmação de sucesso. O kit ainda não é um item de inventário.
- Descanso: 2d8 PV, 2d6 PM, PE e PP escolhidos pela mesa; aplica limites máximos. Por precaução, descanso e ações extras não são permitidos enquanto caído ou em estado definitivo. A redução de PP por Psicologia/Plenitude continua manual.
- Regras pendentes não foram automatizadas; ver `docs/PENDENCIAS.md`.
- 37 testes Node aprovados, incluindo os 21 anteriores e 16 novos. Verificação sintática de JS concluída. O build e o SDK real não foram testados no ambiente de geração: dependência ausente do cache npm. Execute no seu computador.
- Roteiro de validação na mesa: `docs/TESTES-v0.0.3.md`.

## v0.0.4 — Ficha enxuta

- Ajuda opcional apenas na criação/progressão, com preferência local persistente (Mostrar/Ocultar dicas).
- Quadrados de status com até 15 por linha; ajuste direto, dano e cura manuais; estados automáticos mantidos.
- Removidos da interface: assistentes de salvamento, rodadas, contador de quedas, descanso, dano de pânico rolado, ações extras e Intocável. Funções internas antigas preservadas para compatibilidade/testes; nenhuma roda automaticamente.
- Atributos, perícias, rolagens, dados existentes e inicialização SDK preservados. O esquema continua 1.
- 45 testes Node aprovados (37 anteriores + 6 mecânicos + 2 de interface simulada). O build e a sala real ainda devem ser validados no computador do usuário; as dependências não estavam no cache npm.
- Roteiro atual: `docs/TESTES-v0.0.4.md`.

## v0.0.5 — Profissões e traços

- Descrições provenientes dos arquivos originais, com separadores de edição removidos. Nenhum sigilo real ou frase de desbloqueio foi incluído. As descrições de profissões/traços integram o bundle; confirme autorização do criador antes de publicar.
- Painéis recolhidos por padrão; consulta opcional durante criação e jogo, independente das dicas. Justiceiro pode consultar os três traços indicados em sua habilidade.
- Artista, Criminoso, Desempregado e Estudante: atalhos de testes com perícia substituta. O jogador escolhe se a habilidade se aplica; não se altera o teste comum.
- Jornalista: atalhos para testar uma das cinco perícias no teto da patente. Ginasta: atalho de Hábil com +2, inclusive acima do teto de distribuição por se tratar de bônus temporário. Ambos se aplicam somente à rolagem escolhida, sem controlar cenas ou alterar a ficha. Restrições de duração, uso e alternância de perícia são responsabilidade da mesa.
- Preservados bônus de profissão, escolha de Jornalista e Professor e +1 PE de Figura Religiosa. Herdeiro: função de cálculo de acesso inicial preparada, ainda sem catálogo de itens ou buff de mochila. Demais efeitos futuros e narrativos são consultáveis, não automatizados.
- 54 testes Node aprovados (45 anteriores + 9 novos). SDK, regras anteriores e armazenamento sem mudanças; esquema 1 preservado. Build e sala real não testados neste ambiente por falta de dependências no cache.
- Roteiro: `docs/TESTES-v0.0.5.md`.

## v0.0.6 — Inventário e revisão editorial

- 21 itens comuns do arquivo oficial, todos de Vítima e com um espaço, conforme orientação recebida. Descrição e habilidade visíveis no catálogo; na ficha os detalhes ficam recolhidos. Busca por nome ou efeito.
- Lista utilitária com limite 3/4/5 por patente e lista narrativa com quatro espaços. Mestre e jogador não podem exceder os limites pela interface ou pelo motor. Objetos narrativos têm nome e descrição opcional.
- Componentes: 10 por pacote; granadas e Molotov tratados provisoriamente como consumíveis de um uso. O botão de consumo só altera a quantidade, não resolve efeitos. Kit Médico e outros itens sem número de usos confirmado não têm contador. Ao chegar a zero, o item sai do inventário.
- O inventário é opcional no esquema 1: fichas anteriores abrem vazias e itens são preservados ao subir patente. Dados guardam IDs do catálogo e quantidades, sem duplicar descrições. O limite de metadados da sala permanece.
- Revisão de gramática, capitalização, nomes e organização dos textos de 52 habilidades de profissão e 9 habilidades de traço; sem mudar o motor de poderes. Referências originais preservadas. Notações ambíguas mantidas. A interpretação de usos e regras não detalhadas permanece a cargo do mestre.
- 65 testes Node aprovados (54 anteriores + 11 novos), com renderização e armazenamento simulados. SDK e Vite indisponíveis no cache local: build e integração real ainda precisam ser validados no PC.
- Roteiro: `docs/TESTES-v0.0.6.md`.

## v0.0.7 — Armas e munições
- Catálogo separado de 30 armas convencionais com busca, filtro de categoria e patente. Armas ocupam os espaços utilitários já existentes; empunhar não altera a capacidade. Armas modificadas ficam para depois.
- Cada posição de ataque usa sua fórmula original; ataque e dano são controles separados. O dado natural 12 selecionado dá dano máximo da fórmula daquele ataque. A mesa resolve acerto, ordem, turno e condições. O botão Máx. permite registrar um crítico decidido na mesa; o próximo dano consome a indicação de crítico da última rolagem correspondente.
- Desarmado: dois ataques de FOR; Lutador soma +3; Soco Inglês em uso soma 1d4. A seleção de uso é manual e exige possuir o item. Não controla turno.
- Munição carregada e reservas separadas; um espaço de reserva por ponto de FOR. Ataque com arma municiada consome uma unidade, inclusive falhas; rolar dano não consome. Recarga troca pacote compatível (tipo e capacidade), devolve o anterior se parcial e descarta vazio. Quadrados e ajustes de quantidade são manuais, como na ficha original.
- Pistola 8, fuzis 20, escopeta 6 (exemplos confirmados). Revólver 6, Desert Eagle 8, tipos de munição associados às armas e empunhaduras são decisões provisórias. Capacidade não informada de outras armas é configurável (começam vazias). Armas com capacidade definida começam carregadas; essa convenção é ajustável manualmente. Flechas da besta agrupadas provisoriamente com Flechas. Zarabatana e arma de dardos ainda não têm consumo automático por falta de tipo/capacidade; gerencie na mesa. Foguetes podem ser cadastrados como reserva, sem arma associada ainda. As notações ×6 e ×5 foram interpretadas como ataques sucessivos, provisoriamente. APR, q e condições continuam sem automação.
- Herdeiro pode adquirir armas de uma patente superior enquanto a montagem inicial não for encerrada explicitamente no catálogo. Fichas antigas de Herdeiro começam com a montagem aberta; armas já adquiridas permanecem depois de encerrá-la. Bônus de mochila ainda pendente.
- O catálogo filtra a interface, não fornece segurança contra inspeção do código. Conteúdo sobrenatural secreto continua fora da publicação. Armas e munições persistem no inventário existente, sem migração. Se uma redistribuição reduzir FOR abaixo do número de reservas, a progressão é bloqueada até remover o excesso.
- Validação: 76 testes Node aprovados; compilação e teste real no Owlbear dependem do ambiente local. Ver `docs/TESTES-v0.0.7.md`.

### v0.2.2 — fichário e anatomia

Refinamento visual com textura local, lombada, novas etiquetas e mapa anatômico interativo recortado da referência do usuário (arte provisória). Ver [testes e limitações](docs/TESTES-v0.2.2.md).

### v0.2.10 — pasta e marcadores superiores

Capa de contorno assimétrico, folhas sobrepostas e cinco marcadores coloridos no topo. Sem mudanças mecânicas. Ver [validação](docs/TESTES-v0.2.10.md).

### v0.2.13 — sigilos censurados

Removido o efeito de corrupção do papel, inclusive animações e artes. Os sigilos desconhecidos exibem tarjas opacas no lugar de cadeados. Mantidas as regras de descoberta, leitura por patente, conjuração e sobrecarga, assim como o layout da pasta da v0.2.12.

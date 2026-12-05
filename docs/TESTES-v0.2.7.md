# v0.2.7 — correção do mapa de marcações livres

Base estável: v0.2.5 (166 testes aprovados antes das alterações). A v0.2.6 registrava dois listeners de clique e escrevia as marcas com assinatura incorreta do armazenamento, além de usar recortes incompletos. A correção mantém o handler único, a verificação de proprietário/mestre, o clone da ficha e `write(c)` com atualização da lista após persistir.

- Arte enviada pelo autor: recortes completos de frente, perfil e costas, com tinta transparente. A pasta permanece a da v0.2.5.
- X vermelho em coordenadas percentuais, independente de PV, condições e estados do corpo. Perfis direito/esquerdo possuem registros independentes. Clicar na marca remove; limpar todas exige confirmação; máximo de 100 marcas por ficha, respeitando também o limite de armazenamento da sala.
- Lista de todas as proteções adquiridas, equipadas ou guardadas, com controles existentes.
- A mecânica anterior de consequências corporais continua disponível em um painel recolhível na seção de condições, exclusivo do mestre; as antigas máscaras de membros perdidos permanecem como aproximações regionais, não são zonas de seleção de ferimentos.
- Testes de interface adaptados apenas aos fluxos alterados, incluindo manutenção de amputações, proteção regional, persistência das marcas e progressão. As demais mecânicas continuam cobertas pelos testes anteriores.

Validação local: `node --test` 167/167; `node --check` nos módulos JavaScript; ZIP verificado. Build não executável no ambiente por falta de Vite instalado; Chromium bloqueia a navegação de teste (`ERR_BLOCKED_BY_ADMINISTRATOR`). Validar cliques reais, geometria e salvamento com o SDK do Owlbear no ambiente do usuário.

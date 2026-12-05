# Roteiro de testes — v0.0.3

Use fichas descartáveis em uma sala de teste. Não use personagens da campanha para testar morte. A atualização mantém o esquema 1 e as chaves de persistência; faça backup dos arquivos locais do projeto antes de substituir. Não exclua fichas existentes para atualizar.

## Instalação (PowerShell)

1. Pare o servidor antigo com Ctrl+C.
2. Substitua os arquivos do projeto pelos da nova pasta `mitos-av`, preservando `.git` se houver. Não crie uma pasta `mitos-av` dentro da pasta atual.
3. Na pasta que contém `package.json`, execute:

```powershell
npm.cmd install
npm.cmd test
npm.cmd run build
npm.cmd run preview -- --port 5173 --strictPort
```

Esperado: 37 testes passando. Atualize o Owlbear com Ctrl+Shift+R. Use o manifesto `http://localhost:5173/manifest.json`. O cabeçalho deve mostrar v0.0.3. Teste preferencialmente na mesma origem/porta usada antes.

## Ficha A — Vítima, FOR 3, MEN 2

Escolha profissão Artista e qualquer traço; SAB 2 e MOV 1 completam os 8 pontos. Distribua perícias como desejar. PV 15, PM 20, PE 0, PP 0 e DTE 10.

- [ ] Atributos e perícias continuam com os mesmos limites e rolagens.
- [ ] Aplique 9 de dano mental: PM 11, PP 0.
- [ ] Aplique 10 de dano mental: PM 1, PP 1 (limiar é metade do máximo, não do atual).
- [ ] Recupere PM para 20, aplique o dano de pânico: 1d4, PP permanece 1. Ajuste PP para 4 e verifique 4d4 sem ganhar um quinto PP.
- [ ] Caso PM esteja caído, use salvamento aprovado por Psicologia: recuperação 1d8 a partir de zero. Use ajuste manual de PP para zerá-lo antes dos testes seguintes.

## Ficha B — Salvamentos

Crie uma ficha nova Vítima, FOR 3, MEN 2 (PV 15, PM 20).

- [ ] Aplique 18 de dano físico: PV -3, Morrendo, DT 10, duas rodadas.
- [ ] Avance uma rodada: resta uma. Aplique mais 1 de dano: PV -4, ainda uma rodada, sem contar nova queda.
- [ ] Clique Salvamento aprovado: PV 2 a 8, estado estável; não desconta os -4.
- [ ] Aplique dano mental igual aos PM atuais: Enlouquecendo, DT 13, duas rodadas.
- [ ] Salvamento aprovado: PM 1 a 8. Aplique dano físico igual aos PV atuais: DT 16. Com kit médico: exibe DT 15 e recupera 2 a 12 PV (respeitando PV máximo).
- [ ] Encerre o combate: contador 0, próxima DT 10. Não deve permitir encerrar durante um salvamento pendente.
- [ ] Em ficha descartável, deixe PV em -10: ainda Morrendo. Aplique mais 1: morte imediata. Salvamento e cura ficam indisponíveis.
- [ ] Em outra ficha descartável, deixe PV ou PM em 0 e avance duas rodadas sem salvamento: estado definitivo.

## Ficha C — Sobrevivente e descanso

- [ ] PE máximo 1 (sem Figura Religiosa). Gaste 1 PE: fica 0 e informa uma ação extra. Não permite gastar novamente.
- [ ] Receba dano físico e mental sem cair. Ajuste PP para 2. Faça descanso com PE/PP em zero: rola 2d8 e 2d6, PE e PP não mudam.
- [ ] Faça descanso informando PE 1 e PP 2: PE fica 1 e PP 0. PV/PM não ultrapassam o máximo.
- [ ] Se houver estado caído, o botão descanso fica indisponível até o salvamento.

## Ficha D — Figura Religiosa

Crie uma Vítima com SAB 3, MEN 0, profissão Figura Religiosa. PE máximo 1, DTE 9, Espiritismo +1 (se não distribuir mais pontos nessa perícia).

- [ ] Gaste PE: o botão Intocável fica disponível.
- [ ] Teste Intocável: deve mostrar dados, maior resultado, bônus e DTE. Sucesso (total >= 9) recupera 1 PE; falha mantém 0. Repita em fichas de teste até observar os dois resultados.
- [ ] Quando PE está cheio, não permite nova tentativa. Uma profissão diferente não tem o botão.

## Persistência

- [ ] Feche e reabra a extensão: valores e fichas permanecem.
- [ ] Recarregue a sala e confira os status.
- [ ] Se possível, teste com jogador e mestre em navegadores separados, verificando atualização dos status da mesma ficha. Evite alterações simultâneas da mesma ficha (limitação existente).

## Caso encontre um problema

Envie a versão do cabeçalho, o passo do roteiro, os valores antes/depois, o resultado exibido e, se houver, o erro do console. Não é necessário refazer toda a bateria se um caso falhar.

// Catálogo estático: ocultação na interface, não segurança criptográfica de conteúdo.
export const SIGILS = [
  {
    "id": "ansiedade",
    "nome": "Ansiedade",
    "categoria": "agressivos",
    "poderes": [
      {
        "id": "colapso-mental",
        "nome": "Colapso Mental",
        "acao": "Uma ação padrão ou duas ações de movimento",
        "efeito": "O usuário projeta o sigilo sobre um alvo, desencadeando uma sequência brutal de crises de ansiedade que tomam conta da mente da vítima. Durante 1d4 rodadas, o alvo sofre 3 efeitos de Pânico e recebe 2d8 de dano de Sanidade no início de cada rodada, enquanto luta para manter o controle sobre si mesmo.",
        "sobrecarga": {
          "teste": "Espiritismo contra a própria DTE",
          "sucesso": "A duração aumenta para 1d6 rodadas e o dano para 4d8 de Sanidade por rodada. O alvo pode começar a ouvir vozes, enxergar sombras se movendo ao redor e perder completamente a noção de segurança.",
          "falha": "O usuário fica em condição Medo [5] (Aterrorizado) e recebe 4d8 de dano de Sanidade durante 1d4 rodadas."
        },
        "rolagens": [
          [
            "Duração",
            "1d4"
          ],
          [
            "Dano mental por rodada",
            "2d8"
          ],
          [
            "Sobrecarga: duração",
            "1d6"
          ],
          [
            "Sobrecarga: dano mental por rodada",
            "4d8"
          ]
        ]
      },
      {
        "id": "area-de-pavor",
        "nome": "Área de Pavor",
        "acao": "Uma ação padrão ou duas ações de movimento",
        "efeito": "O sigilo se espalha pelo ambiente como uma onda invisível de paranoia e terror. Todos dentro de uma área média devem realizar um teste de Plenitude [MEN], DT 11. Quem falhar recebe Medo [2] (Assustado) e 1d12 de dano de Sanidade, sentindo um medo irracional consumir seus pensamentos. Quem passar recebe 1d6 de dano de Sanidade e ignora a condição.",
        "sobrecarga": {
          "teste": "Espiritismo contra a própria DTE",
          "sucesso": "A condição aumenta para Medo [4] (Em Pânico) e o dano para 2d12 de Sanidade.",
          "falha": "O usuário sofre o efeito do sigilo."
        },
        "rolagens": [
          [
            "Dano mental (falha)",
            "1d12"
          ],
          [
            "Dano mental (sucesso)",
            "1d6"
          ],
          [
            "Sobrecarga: dano mental",
            "2d12"
          ]
        ]
      }
    ],
    "hash": "5550342eb18aa56410d3624a2555179b2e33473686f4d658eee62c2ca1c8e7cb"
  },
  {
    "id": "desgosto",
    "nome": "Desgosto",
    "categoria": "luminosos",
    "poderes": [
      {
        "id": "bestialidade-desgarrada",
        "nome": "Bestialidade Desgarrada",
        "acao": "Uma ação padrão ou duas ações de movimento",
        "efeito": "O usuário desperta no alvo um surto psicológico bestial, fazendo-o acreditar ser uma criatura feroz e incontrolável. Durante 1d6 rodadas, a vítima entra em um estado de fúria animal, atacando a criatura ou pessoa mais próxima com todas as ações disponíveis, ignorando aliados, estratégia ou autopreservação. Quando o efeito termina, a mente do alvo colapsa sob o peso da insanidade e do desgosto pela própria existência. Consumido pela percepção monstruosa de si mesmo, ele passa a usar todas as ações disponíveis contra si próprio, como se tentasse destruir a fera que acredita ter se tornado.",
        "sobrecarga": null,
        "rolagens": [
          [
            "Duração",
            "1d6"
          ]
        ]
      },
      {
        "id": "apatia-mortal",
        "nome": "Apatia Mortal",
        "acao": "Uma ação padrão ou duas ações de movimento",
        "efeito": "O sigilo drena completamente a vontade de lutar do alvo, mergulhando-o em um vazio emocional sufocante. Seus reflexos ficam lentos, sua motivação desaparece e qualquer instinto de combate parece inútil e distante. Enquanto estiver sob este efeito, o alvo ignora suas capacidades ofensivas, perdendo sistematicamente seus pontos de perícia em Pontaria, Luta e Tática. Entretanto, a apatia cria uma barreira mental fria e anestesiante, concedendo 1d8 de Redução de Dano de Sanidade contra qualquer dano mental até o fim da cena.",
        "sobrecarga": {
          "teste": "Espiritismo contra a própria DTE",
          "sucesso": "A redução de dano mental aumenta para 1d12, porém o alvo perde completamente sua capacidade de reconhecer vínculos afetivos ou alianças, deixando de enxergar seus aliados como aliados até o fim da cena.",
          "falha": "A cada ataque que receber, o usuário recebe 1d12 de dano de Sanidade."
        },
        "rolagens": [
          [
            "RD mental",
            "1d8"
          ],
          [
            "Sobrecarga: RD ou dano mental na falha",
            "1d12"
          ]
        ]
      }
    ],
    "hash": "d8b902f593e19f58d9e6d52976812f5282dc7e91e205daf6f65ac29fede22f23"
  },
  {
    "id": "locomocao",
    "nome": "Locomoção",
    "categoria": "compreensivos",
    "poderes": [
      {
        "id": "buscar",
        "nome": "Buscar",
        "acao": "Uma ação padrão ou duas ações de movimento",
        "efeito": "Permite ao usuário se teletransportar a qualquer distância média.",
        "sobrecarga": {
          "teste": "Espiritismo contra a própria DTE",
          "sucesso": "Aumenta a distância de média para longa.",
          "falha": null
        },
        "rolagens": []
      },
      {
        "id": "pegar",
        "nome": "Pegar",
        "acao": "Uma ação padrão ou duas ações de movimento",
        "efeito": "Permite teletransportar um ser para qualquer lugar a uma distância média.",
        "sobrecarga": {
          "teste": "Espiritismo contra a própria DTE",
          "sucesso": "Aumenta a distância de média para longa.",
          "falha": null
        },
        "rolagens": []
      }
    ],
    "hash": "2a1ac4a42d4a84dbe71b5681c7125c2685c9e8d46e71f0f75adba2f6481606e5"
  },
  {
    "id": "entendimento",
    "nome": "Entendimento",
    "categoria": "compreensivos",
    "poderes": [
      {
        "id": "mudar-compreensao",
        "nome": "Mudar Compreensão",
        "acao": "Uma ação padrão ou duas ações de movimento",
        "efeito": "Permite adicionar o efeito de um item a outro item pelo resto da cena.",
        "sobrecarga": null,
        "rolagens": []
      },
      {
        "id": "saber-espiritual",
        "nome": "Saber Espiritual",
        "acao": null,
        "efeito": "Permite perguntar coisas sobre o local em que o usuário está a uma entidade que pertence a esse local específico. Cada pergunta tira 1d6 de Sanidade.",
        "sobrecarga": {
          "teste": "Espiritismo contra a própria DTE quando a pergunta não for sobre o local",
          "sucesso": "A entidade responde à pergunta, porém o usuário recebe 1d12 de dano de Vida e Sanidade.",
          "falha": "O usuário recebe apenas o dano, sem receber a resposta."
        },
        "rolagens": [
          [
            "Sanidade por pergunta",
            "1d6"
          ],
          [
            "Sobrecarga: Vida e Sanidade",
            "1d12"
          ]
        ]
      }
    ],
    "hash": "b85c9a788fc9445a7f4b83b27cfd4703698cceed9849cdfa49eb92bd601c94e6"
  },
  {
    "id": "materia",
    "nome": "Matéria",
    "categoria": "compreensivos",
    "poderes": [
      {
        "id": "transfigurar",
        "nome": "Transfigurar",
        "acao": "Uma ação padrão ou duas ações de movimento",
        "efeito": "Permite modificar os corpos de outros seres a uma distância média, escolhendo entre Ampliar e Reduzir.",
        "opcoes": [
          {
            "nome": "Ampliar",
            "efeito": "O alvo cura 2d8 de Vida e recebe +1 em uma perícia por 1d4 rodadas."
          },
          {
            "nome": "Reduzir",
            "efeito": "O alvo perde 2d8 de Vida e recebe −1 em uma perícia por 1d4 rodadas."
          }
        ],
        "sobrecarga": {
          "teste": "Espiritismo contra a própria DTE",
          "sucesso": "Aumenta em dois dados o efeito e o bônus de perícia em +1.",
          "falha": "O usuário sofre o efeito de Reduzir."
        },
        "rolagens": [
          [
            "Cura ou dano",
            "2d8"
          ],
          [
            "Duração",
            "1d4"
          ],
          [
            "Sobrecarga: cura ou dano",
            "4d8"
          ]
        ]
      },
      {
        "id": "modificar-ambiente",
        "nome": "Modificar Ambiente",
        "acao": "Uma ação padrão ou duas ações de movimento",
        "efeito": "Permite criar paredes ou modificar terrenos em alcance médio. Criar paredes concede Combate (+) [1] ao usuário; modificar terrenos concede Combate (−) [1] aos alvos.",
        "sobrecarga": {
          "teste": "Espiritismo contra a própria DTE",
          "sucesso": "Cria paredes de tamanho longo que concedem Combate (+) [2] ou modifica terrenos de tamanho longo que concedem Combate (−) [2].",
          "falha": null
        },
        "rolagens": []
      }
    ],
    "hash": "e50416459fb87d4a1dffc301c6743a28a7e2cbc550fb23b1da5944ea82548c45"
  },
  {
    "id": "espaco",
    "nome": "Espaço",
    "categoria": "compreensivos",
    "poderes": [
      {
        "id": "retroceder",
        "nome": "Retroceder",
        "acao": "Duas ações de movimento, após falhar em um teste",
        "efeito": "Permite refazer o teste que falhou com +1 na perícia utilizada. Se for um teste de ataque, o alvo realiza a reação com −1.",
        "sobrecarga": {
          "teste": "Espiritismo contra a própria DTE",
          "sucesso": "Permite refazer os dois últimos testes.",
          "falha": "O usuário recebe Atordoado [2] por duas rodadas e envelhece ou rejuvenesce 1d4 anos."
        },
        "rolagens": [
          [
            "Falha: mudança de idade (anos)",
            "1d4"
          ]
        ]
      },
      {
        "id": "inversao",
        "nome": "Inversão",
        "acao": "Uma ação padrão ou duas ações de movimento",
        "efeito": "Cria uma área média de inversão de sentidos durante 1d4 rodadas. O conjurador é o único não afetado. As perícias de Força passam a usar Sabedoria e vice-versa; as de Movimento passam a usar Mente e vice-versa.",
        "sobrecarga": {
          "teste": "Espiritismo contra a própria DTE",
          "sucesso": "Amplia o alcance da área de médio para longo e reduz todas as perícias dos afetados em 1.",
          "falha": null
        },
        "rolagens": [
          [
            "Duração",
            "1d4"
          ]
        ]
      }
    ],
    "hash": "7c195da1eaf8caa3c9e775de0c8d56483e5db65f79471d82989000f6d811d203"
  },
  {
    "id": "dor",
    "nome": "Dor",
    "categoria": "agressivos",
    "poderes": [
      {
        "id": "ferimento-infindo",
        "nome": "Ferimento Infindo",
        "acao": "Uma ação padrão ou duas ações de movimento",
        "efeito": "Causa uma dor excruciante no alvo, infligindo 3d8 de dano de qualquer tipo de dano físico. O alvo tem direito a um teste de Resistência, DT 11. Se falhar, recebe 1d4 níveis de Ferimento; se passar, não recebe a condição.",
        "sobrecarga": {
          "teste": "Espiritismo contra a própria DTE",
          "sucesso": "O dano dobra para 6d8. O alvo recebe instantaneamente Ferimento [4] e 1d4 níveis de Exaustão.",
          "falha": "O efeito retorna ao conjurador."
        },
        "rolagens": [
          [
            "Dano físico",
            "3d8"
          ],
          [
            "Ferimento",
            "1d4"
          ],
          [
            "Sobrecarga: dano físico",
            "6d8"
          ],
          [
            "Sobrecarga: Exaustão",
            "1d4"
          ]
        ]
      },
      {
        "id": "dor-absoluta",
        "nome": "Dor Absoluta",
        "acao": "Uma ação completa",
        "efeito": "Escolhe um alvo, ao redor do qual surge uma área média de dor absoluta. O alvo principal recebe 4d12 de dano e todos os seres dentro da área recebem 3d8 de dano. A habilidade reduz a Vida do conjurador em 1d12 + 12.",
        "sobrecarga": null,
        "rolagens": [
          [
            "Dano principal",
            "4d12"
          ],
          [
            "Dano da área",
            "3d8"
          ],
          [
            "Perda de Vida do conjurador",
            "1d12+12"
          ]
        ]
      }
    ],
    "hash": "c509007e80e9c153c7d5c9efb5002e4358937446cfe0621b6094f5285dcd20d3"
  },
  {
    "id": "luxuria",
    "nome": "Luxúria",
    "categoria": "luminosos",
    "poderes": [
      {
        "id": "amor-mutuo",
        "nome": "Amor Mútuo",
        "acao": "Uma ação padrão ou duas ações de movimento",
        "efeito": "Escolha um ser para obedecer às suas ordens durante 1d4 rodadas. O efeito envolve um teste de Plenitude do alvo contra o teste de Espiritismo do conjurador. Conforme a descrição original, se passar, o ser não poderá se ferir, mas cumprirá qualquer ordem dada da melhor forma que conseguir.",
        "sobrecarga": {
          "teste": "Espiritismo contra a própria DTE",
          "sucesso": "Permite encantar 1d4 seres durante 1d4 rodadas.",
          "falha": "O conjurador recebe a condição Judicial [3] em relação a 1d4 seres."
        },
        "rolagens": [
          [
            "Duração",
            "1d4"
          ],
          [
            "Sobrecarga: quantidade de seres",
            "1d4"
          ],
          [
            "Falha: quantidade de seres (Judicial)",
            "1d4"
          ]
        ]
      },
      {
        "id": "entidade-carnal",
        "nome": "Entidade Carnal",
        "acao": "Uma ação padrão ou duas ações de movimento",
        "efeito": "Invoca 1d4 entidades que morreram no local em que o conjurador está, durante 1d4 rodadas em combate ou uma cena fora de combate, para auxiliar seu caminho. O conjurador não comanda as entidades, e suas ações podem não fazer sentido, mas ainda assim elas o ajudarão.",
        "sobrecarga": {
          "teste": "Espiritismo contra a própria DTE",
          "sucesso": "Permite comunicar-se com as entidades, perdendo 1d4 de Sanidade a cada interação.",
          "falha": "As entidades passam a enxergar o conjurador como um mau agouro e dificultam seu caminho."
        },
        "rolagens": [
          [
            "Quantidade de entidades",
            "1d4"
          ],
          [
            "Duração em combate",
            "1d4"
          ],
          [
            "Sobrecarga: Sanidade por interação",
            "1d4"
          ]
        ]
      }
    ],
    "hash": "2ebc9c789dbb48b80fd431f5e35694b8188e8b86731c13f8117d4962f8b48605"
  },
  {
    "id": "tortura",
    "nome": "Tortura",
    "categoria": "agressivos",
    "poderes": [
      {
        "id": "cicatriz-infinda",
        "nome": "Cicatriz Infinda",
        "acao": "Uma ação padrão ou duas ações de movimento",
        "efeito": "Preenche o corpo do alvo com ferimentos que se agravam ao longo do tempo. Role 1d6 para definir a quantidade de rodadas. Na rodada n, o alvo recebe n d8 de dano (por exemplo, na primeira 1d8, na segunda 2d8, na terceira 3d8).",
        "sobrecarga": {
          "teste": "Espiritismo contra a própria DTE",
          "sucesso": "O dado de dano passa de d8 para d12, mantendo a progressão por rodada.",
          "falha": "O conjurador sofre o efeito do sigilo sobrecarregado."
        },
        "rolagens": [
          [
            "Duração",
            "1d6"
          ],
          [
            "Rodada 1: dano",
            "1d8"
          ],
          [
            "Rodada 2: dano",
            "2d8"
          ],
          [
            "Rodada 3: dano",
            "3d8"
          ],
          [
            "Rodada 4: dano",
            "4d8"
          ],
          [
            "Rodada 5: dano",
            "5d8"
          ],
          [
            "Rodada 6: dano",
            "6d8"
          ],
          [
            "Sobrecarga: rodada 1",
            "1d12"
          ],
          [
            "Sobrecarga: rodada 2",
            "2d12"
          ],
          [
            "Sobrecarga: rodada 3",
            "3d12"
          ],
          [
            "Sobrecarga: rodada 4",
            "4d12"
          ],
          [
            "Sobrecarga: rodada 5",
            "5d12"
          ],
          [
            "Sobrecarga: rodada 6",
            "6d12"
          ]
        ]
      },
      {
        "id": "tortura-absoluta",
        "nome": "Tortura Absoluta",
        "acao": "Uma ação padrão ou duas ações de movimento",
        "efeito": "Cria um encosto durante a cena. O mestre rola em segredo 1d4 para determinar a duração em rodadas. O encosto começa com o conjurador; sempre que seu portador acerta outro ser, é transferido para esse alvo. Ao terminar a duração, aplica-se 2d12+12 de dano ao último portador do encosto.",
        "sobrecarga": null,
        "rolagens": [
          [
            "Dano final",
            "2d12+12"
          ],
          [
            "Duração secreta (mestre)",
            "1d4",
            "gm"
          ]
        ]
      }
    ],
    "hash": "ccaf18a285a19e90a1026bd21ac4d6ffcad49693361296a3140aa9b8186b8018"
  },
  {
    "id": "expurgo",
    "nome": "Expurgo",
    "categoria": "agressivos",
    "poderes": [
      {
        "id": "chama-das-almas",
        "nome": "Chama das Almas",
        "acao": "Uma ação padrão ou duas ações de movimento",
        "efeito": "Incendeia um alvo com as chamas dos pecados cometidos pelas almas mortas no local, causando 3d8 de dano mental e Humor [3]. O alvo pode realizar um teste de Plenitude, DT 10, para ignorar a condição.",
        "sobrecarga": {
          "teste": "Espiritismo contra a própria DTE",
          "sucesso": "O dano mental aumenta para 3d12 e a condição para Humor [5].",
          "falha": "O conjurador recebe o efeito do sigilo sobrecarregado."
        },
        "rolagens": [
          [
            "Dano mental",
            "3d8"
          ],
          [
            "Sobrecarga: dano mental",
            "3d12"
          ]
        ]
      },
      {
        "id": "inferno",
        "nome": "Inferno",
        "acao": "Uma ação padrão ou duas ações de movimento",
        "efeito": "Conjura chamas azuis em uma área média durante 1d4 rodadas. Todos na área, exceto o conjurador, recebem dano físico e mental baseado na quantidade de rodadas que permanecerem dentro da área: 2d4 na primeira, 2d6 na segunda, 2d8 na terceira e 2d12 na quarta.",
        "sobrecarga": {
          "teste": "Espiritismo contra a própria DTE",
          "sucesso": "A área passa a ser longa e o dano aumenta para quatro dados, mantendo a progressão de faces por rodada (4d4, 4d6, 4d8 e 4d12).",
          "falha": "O conjurador fica automaticamente com 1 de Mental."
        },
        "rolagens": [
          [
            "Duração",
            "1d4"
          ],
          [
            "Rodada 1: dano físico/mental",
            "2d4"
          ],
          [
            "Rodada 2: dano físico/mental",
            "2d6"
          ],
          [
            "Rodada 3: dano físico/mental",
            "2d8"
          ],
          [
            "Rodada 4: dano físico/mental",
            "2d12"
          ],
          [
            "Sobrecarga: rodada 1",
            "4d4"
          ],
          [
            "Sobrecarga: rodada 2",
            "4d6"
          ],
          [
            "Sobrecarga: rodada 3",
            "4d8"
          ],
          [
            "Sobrecarga: rodada 4",
            "4d12"
          ]
        ]
      }
    ],
    "hash": "2a30c375fc047fe6eb9cda531c86d8e0e378a4e01b62b2829335ce7c18fd27bf"
  },
  {
    "id": "plenitude",
    "nome": "Plenitude",
    "categoria": "luminosos",
    "poderes": [
      {
        "id": "correntes-da-calmaria",
        "nome": "Correntes da Calmaria",
        "acao": "Uma ação padrão ou duas ações de movimento",
        "efeito": "Conjura um par de correntes que deixam um alvo completamente imobilizado. Role 1d4 e anuncie o valor à mesa. A cada rodada, o alvo deve rolar 1d4 e obter o valor anunciado tantas vezes quanto esse valor indica. Exemplo: se o valor inicial for 3, o alvo precisa obter 3 no d4 três vezes para se libertar.",
        "sobrecarga": null,
        "rolagens": [
          [
            "Valor das correntes",
            "1d4"
          ],
          [
            "Tentativa de libertação",
            "1d4"
          ]
        ]
      },
      {
        "id": "caminhos-da-calma",
        "nome": "Caminhos da Calma",
        "acao": "Uma ação padrão ou duas ações de movimento",
        "efeito": "Conjura uma névoa densa que acompanha o conjurador pelo resto da cena. Ele pode atravessar paredes, trancar ou destrancar portas e fica parcialmente intangível, recebendo 5 de RD até o fim da cena.",
        "sobrecarga": {
          "teste": "Espiritismo contra a própria DTE",
          "sucesso": "A névoa cobre uma área maior, o conjurador pode escolher um ser para ficar esfumaçado junto a si e a RD aumenta para 10.",
          "falha": "O conjurador recebe Medo [3]."
        },
        "rolagens": []
      }
    ],
    "hash": "e21a2d78f30a84ed162b5041001b5d6b8da0617e6de1c0ab0e817ccfb3d640dc"
  },
  {
    "id": "virtude",
    "nome": "Virtude",
    "categoria": "luminosos",
    "poderes": [
      {
        "id": "muralha",
        "nome": "Muralha",
        "acao": "Uma ação padrão ou duas ações de movimento",
        "efeito": "O corpo do conjurador recebe um campo de força esfumaçado que pode assumir praticamente qualquer forma, como uma armadura. Durante quatro rodadas, a proteção decresce: na primeira, nenhum dano o afeta; na segunda, recebe 12 de RD; na terceira, 8 de RD; na quarta, 6 de RD.",
        "sobrecarga": null,
        "rolagens": []
      },
      {
        "id": "virtus-summa",
        "nome": "Virtus Summa",
        "acao": "Uma ação completa",
        "efeito": "O conjurador fica completamente intocável durante 1d4 rodadas. Nesse período, nenhum dano ou condição pode afetá-lo, mas ele também não pode causar dano ou condições a nenhum ser.",
        "sobrecarga": null,
        "rolagens": [
          [
            "Duração",
            "1d4"
          ]
        ]
      }
    ],
    "hash": "5d6a49614325892f21e3f775540a2116b68d0a56886ed71df286826ad208b274"
  }
];
export const PHRASES = {
  "agressivos": [
    "A única coisa que permeia todos os ensinamentos e os castigos vindos deles.",
    "Feridas se curam, cicatrizes são eternas.",
    "O medo é a única coisa que difere um louco de um sábio.",
    "Pecados são como fogo, eles queimam sem se importar se foi você que os fez."
  ],
  "luminosos": [
    "A calma é uma prisão.",
    "A inferioridade do mundo é apenas mais um defeito.",
    "O desejo comanda a alma.",
    "O equilíbrio entre certo e errado ou o desequilíbrio dos mesmos."
  ],
  "compreensivos": [
    "Apenas saber não é necessário entender, mas para entender é obrigatório saber.",
    "O que permite alcançar qualquer saber, em qualquer lugar e qualquer coisa.",
    "Tudo ao redor tem um tempo, cada tempo diferente em um espaço, forma o universo.",
    "Tudo o que é real é material e tudo que é irreal pode vir a se tornar real, só depende do material."
  ]
};

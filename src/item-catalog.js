// Catálogo oficial de itens comuns. Sem conteúdo espiritual ou de patentes superiores.
// Espaço 1 e patente Vítima confirmados; consumíveis de uso único presumidos.
const item=(id,name,description,power,effect,uses=null)=>({id,name,description,power,effect,space:1,minRank:'vitima',uses});
export const ITEMS=[
 item('algema','Algema','Um par de algemas de metal resistentes e duradouras. Geralmente não te deixam na mão e prendem as mãos de quem te deixa na mão.','Subjugar','O alvo preso fica sem ações padrão até ser solto ou quebrar o item com Físico [FOR]. A DT inicial é 13 e diminui a cada rodada.'),
 item('binoculo','Binóculo','Binóculos táticos de lentes ajustáveis, perfeitos para enxergar à distância ou procurar adolescentes encrenqueiros.','Averiguar','Aumenta o alcance de Sentidos para enorme e permite rastrear seres em alcance longo[+] com Sentidos [MEN].'),
 item('brinquedo','Brinquedo','Pode ser desde uma boneca de pano até um relógio estiloso que atira discos.','Nostalgia','Manter seu brinquedo favorito por perto concede 1d6 de redução de dano mental e +1d6 PM em cenas de interlúdio.'),
 item('camera-video','Câmera de Vídeo','Uma filmadora de áudio suspeito e visão noturna. A marca de confiança Gonoob nunca decepciona.','Recordar','No início de cada cena, você pode ligar a câmera para gravar o ambiente e os acontecimentos. Ao final da cena, pode assistir à gravação para obter uma informação adicional sobre o local e o que havia nele.'),
 item('camera-foto','Câmera Fotográfica','Câmera de fotos instantâneas da marca Poliraid, cara até para fotógrafos profissionais.','Xis','Fotografar um ser com flash aplica Visão [2] por 1d4 rodadas.'),
 item('eletronicos','Componentes Eletrônicos','Fios, baterias, placas e circuitos eletrônicos. Tudo coisa de nerd.','Itens Fabricáveis','Pacote de 10 componentes para fabricação.',10),
 item('incendiarios','Componentes Incendiários','Álcool, gasolina, fósforo ou pó de magnésio. Os piromaníacos vão à loucura.','Itens Fabricáveis','Pacote de 10 componentes para fabricação.',10),
 item('quimicos','Componentes Químicos','Substâncias químicas variadas. Geralmente fazem você se sentir o Vauter Branco.','Itens Fabricáveis','Pacote de 10 componentes para fabricação.',10),
 item('sucata','Componentes de Sucata','Pequenas peças de metal encontradas no ferro-velho ou na casa de um engenheiro viciado em cafeína e com um chapéu irado.','Itens Fabricáveis','Pacote de 10 componentes para fabricação.',10),
 item('granada-fragmentacao','Granada de Fragmentação','Uma pequena e potente bomba militar de estilhaços, geralmente usada em situações críticas.','Explodir','Causa 4d6 de dano e aplica Ferimento [1].',1),
 item('granada-luz','Granada de Luz','Uma pequena bomba tecnológica que emite uma luz ofuscante, tal qual abrir o celular da mãe durante a noite.','Flash','Aplica Visão [4] por 1d4 rodadas.',1),
 item('granada-quimica','Granada Química','Uma pequena bomba com uma mistura de líquidos suspeitos que provavelmente diminuiria sua expectativa de vida.','Acidez','Causa 4d4 de dano e aplica Veneno [2] por 1d6 rodadas. Também pode ser usada para derreter metais leves.',1),
 item('instrumento','Instrumento Musical','Pode ser desde um violão de nylon para tocar Dejavun até uma gaita para tocar Asa Preta.','Harmonia Musical','Uma vez por cena, você pode usar o instrumento para performar. Todos os aliados presentes recebem 2d6 PM e reduzem todas as condições mentais em 1d4. Ao performar, o jogador pode colocar uma música que represente seu personagem cantando ou tocando.'),
 item('isqueiro','Isqueiro','Um pequeno acendedor da marca Tic, confiável quando falta luz ou é hora de acender as velas do bolo.','Iluminar','Aumenta o alcance de claridade no escuro em +1.'),
 item('kit-medico','Kit Médico','Uma mochila com itens de primeiros socorros, funcional em brigas de rua ou em um x1 contra deuses mesopotâmicos.','Sarar','Aumenta o dado de cura de Medicina [SAB] em um tipo, reduz 1d4 de condição física e reduz as DTs de Medicina em 1.'),
 item('lanterna','Lanterna','Ilumina o ambiente e ainda serve para contar histórias de terror em volta de uma fogueira.','Iluminar','Aumenta o alcance de claridade no escuro em +2.'),
 item('livro-religioso','Livro Religioso','Um livro antigo com textos sobre seres antigos que, por algum motivo, guiam muita gente à iluminação.','Pontos','No início de uma cena, você pode ler uma passagem e escolher entre recuperar 1d6 PM ou receber 1d6 de redução de dano mental.'),
 item('maleta','Maleta de Ferramentas','','Conserto','Permite usar a segunda habilidade da profissão Mecânico (Ferramenta Favorita). Se já for Mecânico, pode modificar itens como ação completa.'),
 item('molotov','Molotov','Uma garrafa de líquido incendiário, frágil apesar da marca.','Faísca','Ao arremessar, causa 3d6 de dano e deixa o alvo em chamas por 4 rodadas.',1),
 item('notebook','Notebook','Um notebook portátil para viagens, com a marca Inovel visível na tampa.','Hackear','Permite controlar portas mecânicas, câmeras de segurança e outros aparelhos eletrônicos com um teste de Tecnologia [SAB].'),
 item('soco-ingles','Soco Inglês','Uma soqueira de metal brilhante e intimidadora, vinda diretamente dos filmes de Hollywood.','Potência','Soma +1d4 ao dano de todos os ataques desarmados.')
];
export const ITEM_BY_ID=Object.fromEntries(ITEMS.map(i=>[i.id,i]));

import {isAvailable} from './expansion-state.js';
// Descrições narrativas e custos de espaço fornecidos pelo criador.
// Não contém frases de desbloqueio, sigilos ou efeitos secretos.
const item=(id,name,space,minRank,description)=>Object.freeze({id:'espiritual-'+id,name,space,minRank,description,kind:'spiritual',uses:null});
export const SPIRITUAL_ITEMS=[
 item('goetia','Goëtia',1,'sobrevivente','Um livro robusto e antigo, de couro preto com adornos em dourado e prata. Suas páginas são sujas e levemente carcomidas pelo tempo. Na capa, há sigilos gravados à mão, queimados no couro escuro.'),
 item('manto-traidor','Manto do Traidor',1,'vingativo','Um moletom rosa com leves manchas de sangue seco. Há sigilos sutis nas costuras de um dos braços da peça, que outrora provavelmente tenha sido arrancado. O moletom transmite uma estranha sensação de raiva e injustiça incompreensíveis.'),
 item('machado-heroi','Machado do Herói',1,'vingativo','A cabeça de um machado prateado, bem sujo e parcialmente tomado pela ferrugem. Em uma das laterais, há um entalhe com a inscrição “VI”. Parte da ferrugem parece formar sigilos que dão ao machado uma sensação misteriosamente encorajadora.'),
 item('cavaquinho-diplomata','Cavaquinho do Diplomata',1,'vingativo','Um cavaquinho de madeira clara, com as cordas já tomadas pelo tempo. O som que este instrumento outrora tenha feito poderia até ser capaz de dialogar com a realidade e permitir que o perigo se dissolvesse em situações diversas. Agora, o instrumento só espera alguém que saiba fazer uma nota Lá sem trastejar.'),
 item('violao-transcendente','Violão Transcendente',2,'vingativo','Um violão de aço eletroacústico de abeto escuro, com sigilos entalhados na madeira. O ressonador de braço prateado, já um pouco arranhado, permite que esse violão seja perfeito para tocar um bom blues ou uma boa sinfonia do inferno. Na cabeça do violão, são visíveis as iniciais “R.L”, entalhadas na madeira.'),
 item('terco-purificado','Terço Purificado',1,'sobrevivente','Um terço de madeira de bétula com uma cruz prateada na ponta. Ao longo do terço, é possível notar algumas contas de vidro tingidas de preto, em vez de madeira. Cada conta de madeira possui um sigilo encravado, trazendo um conforto leve e inexplicável.'),
 item('guia-espiritual','Guia Espiritual',1,'sobrevivente','Uma guia de umbanda em tons de verde e marrom. Na ponta, há uma pena também verde e um pequeno arco e flecha de metal, com a flecha substituída por um sigilo sutil. A guia transmite uma sensação de bravura e orgulho que, junto à sua beleza natural, pode ser uma boa chamada em situações de perigo.'),
 item('pena-caronte','Pena do Caronte',1,'vingativo','Uma pena escura com pontas vermelho-sangue. Ela transmite uma sensação de resiliência; provavelmente, a criatura que a soltou deve ser bastante apática. Pode ser uma escolha estilosa para peças de roupa, como chapéus ou outras coisas que jovens indies possam inventar.'),
 item('venda-vislumbre','Venda do Vislumbre',1,'vingativo','Uma bandana branca com símbolos que parecem se esfumaçar na escuridão. Precede aquilo de mais perigoso que está por vir, mas forçar-se a não ver pode ter consequências inimagináveis.'),
 item('capacete-carnifice','Capacete Carnífice',1,'vingativo','Um capacete de moto preto com textura de carbono. O visor vermelho-escuro, levemente trincado, faz com que ninguém possa se esconder de um olhar acelerado.'),
 item('peste','Peste',1,'vingativo','Um pequeno frasco de vidro com um líquido negro-esverdeado e viscoso. Talvez a Organização Global de Saúde não aprove que isso tenha contato com seres vivos.'),
 item('chave-efemera','Chave Efêmera',1,'vingativo','Uma chave de metal dourado, levemente avermelhada, cujos dentes mudam de padrão a todo momento. Na cabeça da chave, há símbolos que brilham em um verde-água vivo e misterioso.')
];
export const SPIRITUAL_BY_ID=Object.fromEntries(SPIRITUAL_ITEMS.map(i=>[i.id,i]));
// Restrição especial por patente real, sem exceção de montagem inicial do Herdeiro.
const rankOrder=['vitima','sobrevivente','vingativo'];
export function availableSpiritualItems(c){const rank=rankOrder.indexOf(c.rank);return SPIRITUAL_ITEMS.filter(i=>isAvailable(i.id)&&rankOrder.indexOf(i.minRank)<=rank);}

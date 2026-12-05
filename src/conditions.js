import {isAvailable} from './expansion-state.js';
import {PART_BY_ID} from './body.js';
// Regras específicas fornecidas pelo criador. Nenhum dano recorrente é automático.
import {maxima} from './rules.js';
export const CONDITIONS = {
 ferimento:{name:'Ferimento',skills:['Resistência','Físico','Luta'],lost:['Resistência','Luta']},
 tiro:{name:'Tiro',skills:['Hábil','Iniciativa','Pontaria','Pilotagem'],lost:['Hábil','Pontaria']},
 subjugar:{name:'Subjugar / Amarrado'}, exaustao:{name:'Exaustão'}, veneno:{name:'Veneno'}, doenca:{name:'Doença'}, visao:{name:'Visão'}, socialMais:{name:'Social (+)'}, socialMenos:{name:'Social (−)'}, medo:{name:'Medo'}, humor:{name:'Humor'}, combateMais:{name:'Combate (+)'}, combateMenos:{name:'Combate (−)'}, judicial:{name:'Judicial'}, mental:{name:'Mental'}, sangramento:{name:'Sangramento'}, queimadura:{name:'Queimadura'}
};
export const activeConditions=c=>Object.entries(c.conditions??{}).filter(([id,x])=>Object.hasOwn(CONDITIONS,id)&&Number.isInteger(x?.level)&&x.level>=1&&x.level<=6);
export const conditionLevel=(c,id)=>activeConditions(c).find(([k])=>k===id)?.[1].level??0;
export const lostSkill=(c,k)=>(c.lostSkills??[]).includes(k)||activeConditions(c).some(([id,x])=>x.level===6&&CONDITIONS[id].lost?.includes(k)&&x.skill===k);
export const skillPenalty=(c,k)=>activeConditions(c).reduce((n,[id,x])=>n+(CONDITIONS[id].skills&&x.skill===k&&x.level>=4&&x.level<=5?x.level-3:0),0);
export const effectiveSkill=(c,k,base)=>lostSkill(c,k)?0:Math.max(0,base-skillPenalty(c,k));
export function maximumPenalty(c,id){const n=conditionLevel(c,id);return n===0?0:n<=3?5:10;}
export function skillChoices(id,level){const d=CONDITIONS[id];return level===6?(d?.lost??[]):level>=4?(d?.skills??[]):[];}
export function conditionText(id,n){if(!n)return '';const dt=`+${n} na DT`;switch(id){
 case 'ferimento':return n<=3?`${dt} em testes de Força, contra-ataque e bloqueio.`:n<6?`−${n-3} ponto(s) na perícia escolhida: Resistência, Físico ou Luta.`:'Perda permanente de todos os pontos de Resistência ou Luta.';
 case 'tiro':return n<=3?`${dt} em testes de Movimento e esquiva.`:n<6?`−${n-3} ponto(s) na perícia escolhida: Hábil, Iniciativa, Pontaria ou Pilotagem.`:'Perda permanente de todos os pontos de Hábil ou Pontaria.';
 case 'subjugar':return `${dt} para se soltar.`;
 case 'exaustao':return `${dt} em testes de Sabedoria, Força e Movimento.${n>=4?' Ação de movimento reduzida (mesa).':''}`;
 case 'veneno':return n<=3?'2d4 de dano por 1d4 rodadas.':n<=5?'4d4 de dano por 1d6 rodadas.':'6d4 de dano por 1d8 rodadas ou 2 cenas.';
 case 'doenca':return `−${n<=3?5:10} PV máximo. Evolução e descoberta controladas pelo mestre.`;
 case 'visao':return n<=3?`${dt} em Sentidos e Engenhosidade.`:n===4?`${dt} em Sentidos e Engenhosidade; cegueira de um olho.`:n===5?'Cegueira de um olho.':'Cegueira dos dois olhos.';
 case 'socialMais':return `−${n} na DT de testes sociais com NPCs.`;
 case 'socialMenos':return `${dt} em testes sociais com NPCs.`;
 case 'medo':return n<=3?`${dt} em todos os testes.`:'+1 PP ao entrar nesta faixa.';
 case 'humor':return `−${n<=3?5:10} PM máximo.`;
 case 'combateMais':return `−${n} na DT de testes ofensivos e defensivos.`;
 case 'combateMenos':return `${dt} em testes ofensivos e defensivos.`;
 case 'judicial':return n<=3?`${dt} em testes sociais com NPCs.`:'Compras proibidas em lojas; conflitos com autoridades.';
 case 'mental':return n<=3?`${dt} em testes de Mente e Sabedoria.`:'Agressividade, psicose e perda de controle dos sigilos (mesa).';
 case 'sangramento':return n<=3?'2d4 de dano por 1d4 rodadas.':'4d4 de dano por 1d4 rodadas.';
 case 'queimadura':return n<=3?'1d6 de dano em todo teste físico.':'2d6 de dano em todo teste físico.';
 default:return CONDITIONS[id]?.levels?.[n-1]??'';
}}
// Contextos só são aplicados quando conhecidos. A DT do mestre nunca é alterada pela ficha.
export function dtModifiers(c,{attribute,skill,combat=false,counter=false,block=false,dodge=false,social=false,escape=false}={}){
 const result=[];for(const [id,{level:n}] of activeConditions(c)){let v=0;switch(id){
 case 'ferimento':if(n<=3&&(attribute==='for'||counter||block))v=n;break;
 case 'tiro':if(n<=3&&(attribute==='mov'||dodge))v=n;break;
 case 'subjugar':if(escape)v=n;break;
 case 'exaustao':if(['sab','for','mov'].includes(attribute))v=n;break;
 case 'visao':if(n<=4&&['Sentidos','Engenhosidade'].includes(skill))v=n;break;
 case 'socialMais':if(social)v=-n;break;
 case 'socialMenos':if(social)v=n;break;
 case 'medo':if(n<=3)v=n;break;
 case 'combateMais':if(combat||counter||block||dodge)v=-n;break;
 case 'combateMenos':if(combat||counter||block||dodge)v=n;break;
 case 'judicial':if(n<=3&&social)v=n;break;
 case 'mental':if(n<=3&&['men','sab'].includes(attribute))v=n;break;
 }if(v)result.push({name:CONDITIONS[id].name,value:v});}return result;
}
export function setCondition(c,id,level,skill='',{gm=false,confirmed=false,region}={}){
 if(!Object.hasOwn(CONDITIONS,id)||!Number.isInteger(level)||level<0||level>6)throw Error('Condição ou nível inválido.');
 if(region!==undefined&&region!==''&&!Object.hasOwn(PART_BY_ID,region))throw Error('Região corporal inválida.');
 const old=conditionLevel(c,id);if(level&&!old&&!isAvailable(id))throw Error('Condição indisponível.');const prior=c.conditions?.[id],choices=skillChoices(id,level);
 if(choices.length&&(!gm||!choices.includes(skill)))throw Error('O mestre deve escolher uma perícia válida.');
 if((level===6&&choices.length&&(old!==6||prior?.skill!==skill))&& !confirmed)throw Error('Confirme a perda permanente da perícia.');
 if(old===6&&prior?.skill&&CONDITIONS[id].lost?.includes(prior.skill)&&!gm)throw Error('Somente o mestre pode alterar esta condição permanente.');
 if(id==='visao'&&(old===6||level===6)&&!gm)throw Error('Somente o mestre pode registrar ou alterar cegueira total.');
 if(id==='visao'&&level===6&&old!==6&&!confirmed)throw Error('Confirme a cegueira total.');
 if(!level&&!old)return;
 c.conditions??={};
 if(level){c.conditions[id]={level,...(choices.length?{skill}:{}),...((region??prior?.region)?{region:region??prior.region}:{})};}else delete c.conditions[id];
 if(level===6&&choices.length){c.lostSkills??=[];if(!c.lostSkills.includes(skill))c.lostSkills.push(skill);}
 if(c.status){if(id==='medo'&&old<4&&level>=4)c.status.pp=Math.min(4,c.status.pp+1);const m=maxima(c);for(const k of ['hp','mp'])c.status[k]=Math.min(c.status[k],m[k]);}
}

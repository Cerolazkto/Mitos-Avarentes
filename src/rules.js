import * as E from './equipment.js';
import {effectiveSkill, lostSkill, maximumPenalty, dtModifiers} from './conditions.js';
export const RANKS = Object.freeze({
  vitima:{name:'Vítima',attributes:8,skills:10,max:3,hp:12,mp:18,pe:0,slots:3},
  sobrevivente:{name:'Sobrevivente',attributes:10,skills:18,max:4,hp:20,mp:26,pe:1,slots:4},
  vingativo:{name:'Vingativo',attributes:10,skills:20,max:5,hp:28,mp:34,pe:2,slots:5}
});
export const ATTRS={for:'Força',men:'Mente',sab:'Sabedoria',mov:'Movimento'};
export const SKILLS={Adestramento:'men',Artes:'men',Crime:'mov',Enganação:'men',Engenhosidade:'mov',Espiritismo:'sab',Estudos:'sab',Físico:'for',Furtividade:'mov',Hábil:'mov',Iniciativa:null,Intimidação:'men',Investigação:'sab',Lábia:'men',Luta:'for',Medicina:'sab',Plenitude:'men',Pontaria:'mov',Psicologia:'men',Pilotagem:'mov','Redes Sociais':'men',Resistência:'for',Sentidos:'men',Sobrevivência:'sab',Tecnologia:'sab',Tática:'sab',Veterinária:'sab'};
export const PROFESSIONS={Artista:'Artes',Criminoso:'Crime',Desempregado:'Redes Sociais',Diplomata:'Lábia',Estudante:'Estudos',Fazendeiro:'Físico','Figura Religiosa':'Espiritismo',Geólogo:'Estudos',Ginasta:'Hábil',Herdeiro:null,Influencer:'Redes Sociais',Investigador:'Investigação',Jornalista:['Lábia','Investigação','Estudos'],Justiceiro:'Tática',Lutador:'Luta',Mecânico:'Engenhosidade',Médico:'Medicina',Militar:'Resistência',Piloto:'Pilotagem',Policial:'Intimidação',Psicólogo:'Psicologia',Professor:'Estudos',Químico:'Estudos',Secretário:'Tecnologia','Técnico de TI':'Tecnologia',Veterinário:'Veterinária'};
// Conteúdo sobrenatural não é incluído neste catálogo provisório.
export const TRAITS=['Herói','Vilão','Vítima','Assassino','Delinquente','Religioso','Possuído'];
export const sum = obj => Object.values(obj).reduce((a,b)=>a+b,0);
export function blank(rank,owner,id){
  if(!Object.hasOwn(RANKS,rank))throw Error('Patente inválida.');
  return {schema:1,id,owner,rank,name:'',age:'',gender:'',profession:'',trait:'',journalistSkill:'',professorSkill:'',initiative:'',attributes:Object.fromEntries(Object.keys(ATTRS).map(k=>[k,0])),skills:Object.fromEntries(Object.keys(SKILLS).map(k=>[k,0])),status:null,falls:0,rounds:{hp:0,mp:0},terminal:{hp:false,mp:false}};
}
export function bonusSkill(c){const b=PROFESSIONS[c.profession];return Array.isArray(b)?(b.includes(c.journalistSkill)?c.journalistSkill:null):b;}
export function skillCap(c,k){return RANKS[c.rank].max+(c.profession==='Professor'&&c.professorSkill===k?1:0);}
export function skillValue(c,k){return effectiveSkill(c,k,Math.min(skillCap(c,k),c.skills[k]+(bonusSkill(c)===k?1:0)));}
export function maxima(c){let r=RANKS[c.rank],hp=r.hp+c.attributes.for-maximumPenalty(c,'doenca'),mp=r.mp+c.attributes.men-maximumPenalty(c,'humor');return {hp,mp,pe:r.pe+(c.profession==='Figura Religiosa'?1:0),pp:4,dte:Math.ceil(mp/2),util:r.slots+E.extraSpace(c),narr:4,ammo:c.attributes.for};}
export function validate(c){const e=[],r=RANKS[c.rank];if(!r)return ['Patente inválida.'];
  if(!c.name.trim())e.push('Informe o nome.');
  if(!Object.hasOwn(PROFESSIONS,c.profession))e.push('Escolha a profissão.');
  if(!TRAITS.includes(c.trait))e.push('Escolha o traço.');
  if(c.profession==='Jornalista'&&!bonusSkill(c))e.push('Escolha o bônus do Jornalista.');
  if(c.profession==='Professor'&&!Object.hasOwn(SKILLS,c.professorSkill))e.push('Escolha a perícia excepcional do Professor.');
  if(!['mov','sab'].includes(c.initiative))e.push('Escolha o atributo de Iniciativa.');
  for(const k of Object.keys(ATTRS))if(!Number.isInteger(c.attributes[k])||c.attributes[k]<0||c.attributes[k]>r.max)e.push('Atributo inválido: '+k);
  for(const k of Object.keys(SKILLS))if(!Number.isInteger(c.skills[k])||c.skills[k]<0||c.skills[k]+(bonusSkill(c)===k?1:0)>skillCap(c,k))e.push('Limite de perícia: '+k);
  e.push(...E.validateEquipment(c,r));
  if(sum(c.attributes)>E.budget(c,'attributes',r))e.push('Pontos de atributos excedidos.');
  if(sum(c.skills)>E.budget(c,'skills',r))e.push('Pontos de perícias excedidos.');
  return e;
}
export function adjust(c,type,k,delta){const r=RANKS[c.rank],o=c[type];if(!Object.hasOwn(o,k)||(type==='skills'&&delta>0&&lostSkill(c,k)))return false;const n=o[k]+delta;const cap=type==='attributes'?r.max:skillCap(c,k)-(bonusSkill(c)===k?1:0);if(n<0||(delta>0&&(n>cap||sum(o)+delta>E.budget(c,type,r))))return false;o[k]=n;return true;}
export function start(c){const e=validate(c);if(e.length)throw Error(e.join(' '));const m=maxima(c);return {...c,status:{hp:m.hp,mp:m.mp,pe:m.pe,pp:0}};}
export function rollDice(n,sides,rng=Math.random){return Array.from({length:n},()=>1+Math.floor(rng()*sides));}
export function rollTest(attribute,skill,rng=Math.random){if(!Number.isInteger(attribute)||attribute<0||!Number.isInteger(skill)||skill<0)throw Error('Teste inválido.');const dice=rollDice(attribute||2,12,rng),base=attribute===0?Math.min(...dice):Math.max(...dice);return {dice,base,bonus:skill,total:base+skill,critical:base===12?'success':base===1?'failure':null};}
export function testSkill(c,k,rng,context={}){if(!Object.hasOwn(SKILLS,k))throw Error('Perícia inválida.');const attr=SKILLS[k]||c.initiative;return {...rollTest(c.attributes[attr],skillValue(c,k)+(lostSkill(c,k)?0:E.testBonus(c,k,context)),rng),attribute:attr,dtModifiers:dtModifiers(c,{...context,attribute:attr,skill:k})};}
// Aplica os modificadores somente a testes cuja DT a própria ficha conhece.
// Testes comuns continuam informativos: o mestre define a DT.
export function resolveKnownDT(roll,baseDT){
  const modifier=(roll.dtModifiers??[]).reduce((n,m)=>n+m.value,0);
  const effectiveDT=baseDT+modifier;
  return {dt:baseDT,effectiveDT,modifier,passed:roll.total>=effectiveDT};
}
export const saveDT = c => c.falls?10+3*(c.falls-1):null;
export function state(c,key){return c.terminal[key]?'terminal':c.status[key]<=0?'down':'normal';}
export function damage(c,key,n,{panic=false}={}){
  if(!['hp','mp'].includes(key)||!Number.isSafeInteger(n)||n<1)throw Error('Dano inválido.');
  if(c.terminal[key])throw Error('Estado definitivo.');
  const old=c.status[key],oldPP=c.status.pp;
  c.status[key]-=n;
  if(key==='mp'&&!panic&&n>=maxima(c).dte)c.status.pp=Math.min(4,c.status.pp+1);
  const fell=old>0&&c.status[key]<=0;
  if(fell){c.falls++;c.rounds[key]=2;}
  if(c.status[key]<-10){c.terminal[key]=true;c.rounds[key]=0;}
  return {damage:n,previous:old,current:c.status[key],panicGained:c.status.pp-oldPP,fell,state:state(c,key)};
}
export function heal(c,key,n){if(!['hp','mp'].includes(key)||!Number.isInteger(n)||n<1)throw Error('Cura inválida.');if(state(c,key)!=='normal')throw Error('Use o salvamento para um personagem caído.');c.status[key]=Math.min(maxima(c)[key],c.status[key]+n);}
export function rescue(c,key,kit=false,rng=Math.random){if(!['hp','mp'].includes(key)||state(c,key)!=='down')throw Error('Não está elegível para salvamento.');const dice=key==='mp'?rollDice(1,8,rng):rollDice(2,kit?6:4,rng);c.status[key]=Math.min(maxima(c)[key],dice.reduce((a,b)=>a+b,0));c.rounds[key]=0;return dice;}
export function advanceRound(c){const events={};for(const key of ['hp','mp'])if(state(c,key)==='down'){c.rounds[key]=Math.max(0,c.rounds[key]-1);if(c.rounds[key]===0)c.terminal[key]=true;events[key]={remaining:c.rounds[key],state:state(c,key)};}return events;}
export function resetFalls(c){if(['hp','mp'].some(k=>state(c,k)==='down'))throw Error('Resolva os salvamentos antes de encerrar o combate.');c.falls=0;}
export function changeResource(c,key,delta){
  if(!['pe','pp'].includes(key)||!Number.isSafeInteger(delta))throw Error('Ajuste inválido.');
  const before=c.status[key];c.status[key]=Math.max(0,Math.min(maxima(c)[key],before+delta));return c.status[key]-before;
}
export function spendPE(c){
  if(['hp','mp'].some(k=>state(c,k)!=='normal'))throw Error('Personagem não está apto a agir.');
  if(c.status.pe<1)throw Error('Não há PE disponível.');
  changeResource(c,'pe',-1);return {spent:1,extraActions:1};
}
export function religiousRecovery(c,rng=Math.random){
  if(c.profession!=='Figura Religiosa')throw Error('Habilidade exclusiva de Figura Religiosa.');
  if(['hp','mp'].some(k=>state(c,k)!=='normal'))throw Error('Personagem não está apto a agir.');
  if(c.status.pe>=maxima(c).pe)throw Error('PE já está no máximo.');
  const roll=testSkill(c,'Espiritismo',rng),dt=maxima(c).dte;
  // Sem regra confirmada de críticos automáticos contra DT. O dado natural continua sinalizado.
  const resolved=resolveKnownDT(roll,dt);
  const {passed}=resolved;
  // Quantidade por uso não especificada: 1 PE provisório, ajustável pelo mestre.
  const recovered=passed?changeResource(c,'pe',1):0;
  return {roll,...resolved,recovered};
}
export function panicScene(c,rng=Math.random){if(!c.status.pp)return [];const dice=rollDice(c.status.pp,4,rng);damage(c,'mp',dice.reduce((a,b)=>a+b,0),{panic:true});return dice;}
export function rest(c,rng=Math.random){const results={};for(const [key,sides] of [['hp',8],['mp',6]])if(state(c,key)==='normal'){const dice=rollDice(2,sides,rng);heal(c,key,dice.reduce((a,b)=>a+b,0));results[key]=dice;}return results;}

// Descanso: as quantidades de PE e PP ainda são decididas na mesa.
export function resolveRest(c,{pe=0,pp=0}={},rng=Math.random){
  if(!Number.isSafeInteger(pe)||pe<0||!Number.isSafeInteger(pp)||pp<0)throw Error('Informe quantidades inteiras não negativas para PE e PP.');
  if(['hp','mp'].some(k=>state(c,k)!=='normal'))throw Error('Resolva o estado caído ou definitivo antes de descansar.');
  const before={...c.status};const dice=rest(c,rng);
  changeResource(c,'pe',pe);changeResource(c,'pp',-pp);
  return {dice,recovered:{hp:c.status.hp-before.hp,mp:c.status.mp-before.mp,pe:c.status.pe-before.pe,pp:before.pp-c.status.pp}};
}

// Controles da ficha: a mesa resolve as ações; a ficha registra os valores.
export function setSheetResource(c,key,value){
  if(!['hp','mp','pe','pp'].includes(key)||!Number.isSafeInteger(value))throw Error('Valor inválido.');
  if(key==='pe'||key==='pp')return changeResource(c,key,value-c.status[key]);
  if(state(c,key)==='terminal')throw Error('Estado definitivo.');
  c.status[key]=Math.min(maxima(c)[key],value);
  if(c.status[key]<-10){c.terminal[key]=true;c.rounds[key]=0;}
  else if(c.status[key]>0)c.rounds[key]=0;
  return c.status[key];
}
export function sheetHeal(c,key,amount){
  if(!['hp','mp'].includes(key)||!Number.isSafeInteger(amount)||amount<1)throw Error('Cura inválida.');
  if(state(c,key)==='terminal')throw Error('Estado definitivo.');
  // A mesa já determinou o valor da cura/salvamento; recuperação de caído parte de zero.
  return setSheetResource(c,key,Math.max(0,c.status[key])+amount);
}
export function markTerminal(c,key){
  if(!['hp','mp'].includes(key)||state(c,key)!=='down')throw Error('Personagem não está caído.');
  c.terminal[key]=true;c.rounds[key]=0;
}

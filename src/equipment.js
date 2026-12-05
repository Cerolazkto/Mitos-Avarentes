import {isAvailable} from './expansion-state.js';
import {PARTS,usable} from './body.js';
const arms=['ra','la','rf','lf'],legs=['rl','ll'],hands=['rh','lh'],feet=['rp','lp'],torso=['torso'],head=['head'];
const make=(id,name,attr,skill,parts,slot,effect,extra={})=>({id,name,attr,skill,parts,slot,effect,minRank:'sobrevivente',...extra});
export const EQUIPMENT=[
 make('placas','Armadura de Placas',2,6,[...torso,...arms,...legs],'armor','10 RD.',{rd:{all:10}}),
 make('medieval','Armadura Medieval',2,6,[...torso,...arms,...legs],'armor','12 RD.',{minRank:'vingativo',rd:{all:12}}),
 make('botas','Botas Reforçadas',null,1,feet,'feet','+2 em testes de fuga ou Hábil.',{test:{Hábil:2},escape:2}),
 make('colete-ref','Colete Reforçado',1,3,torso,'armor','4 RD contra dano físico e balístico.',{rd:{physical:4,ballistic:4}}),
 make('colete-bal','Colete Balístico',1,3,torso,'armor','5 RD contra dano balístico.',{rd:{ballistic:5}}),
 make('colete-tat','Colete Tático',1,3,torso,'armor','5 RD contra dano físico.',{rd:{physical:5}}),
 make('capacete-bal','Capacete Balístico',null,1,head,'head','2 RD contra dano balístico.',{rd:{ballistic:2}}),
 make('capacete-tat','Capacete Tático',null,1,head,'head','2 RD contra dano físico.',{rd:{physical:2}}),
 make('visor','Capacete com Visor',null,1,head,'head','+1 em testes de Pontaria.',{test:{Pontaria:1}}),
 make('calcas','Calças Táticas',1,3,legs,'pants','+1 em Furtividade e +1 espaço no inventário.',{test:{Furtividade:1},space:1}),
 make('cotoveleiras','Cotoveleiras',null,1,['rf','lf'],'elbows','Passa em frestas como ação de movimento; 5 RD de queda.',{rd:{fall:5}}),
 make('joelheiras','Joelheiras Reforçadas',null,1,legs,'knees','Passa em frestas como ação de movimento; 5 RD de queda.',{rd:{fall:5}}),
 make('antebraco','Protetor de Antebraço',null,1,['rf','lf'],'forearm','2 RD; não sofre ataques desprevenidos.',{rd:{all:2}}),
 make('luvas','Luvas Blindadas',null,1,hands,'hands','1 RD; +1d4 de dano desarmado.',{rd:{all:1},unarmed:1}),
 make('sapatos','Sapatos Adaptados',null,1,feet,'feet','Ignora terreno difícil; +2 em esquiva.',{dodge:2}),
 make('mochila','Mochila Tática',1,3,torso,'back','+5 espaços no inventário.',{space:5}),
 make('bolsa','Bolsa',null,1,torso,'bag','+2 espaços no inventário.',{space:2})
];
export const EQUIPMENT_BY_ID=Object.fromEntries(EQUIPMENT.map(d=>[d.id,d]));
const ranks=['vitima','sobrevivente','vingativo'];
export const availableEquipment=c=>EQUIPMENT.filter(d=>isAvailable(d.id)&&ranks.indexOf(d.minRank)<=Math.min(2,ranks.indexOf(c.rank)+(c.profession==='Herdeiro'&&!c.initialLoadoutClosed?1:0)));
export const owned=c=>c.equipment??[];
export const cost=(c,type)=>owned(c).reduce((n,e)=>n+(e.pay===type?(EQUIPMENT_BY_ID[e.id]?.[type==='attributes'?'attr':'skill']??0):0),0);
export function budget(c,type,rank){return rank[type]-cost(c,type);}
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
const conflict=(a,b)=>a.slot===b.slot;
export function validateEquipment(c,rank){const e=[],ids=new Set(),worn=[];for(const x of owned(c)){const d=EQUIPMENT_BY_ID[x.id];if(!d||ids.has(x.id)||!['attributes','skills'].includes(x.pay)||x.pay==='attributes'&&d.attr===null){e.push('Equipamento ou pagamento inválido.');continue;}ids.add(x.id);if(ranks.indexOf(d.minRank)>ranks.indexOf(c.rank)&&!(c.profession==='Herdeiro'&&ranks.indexOf(d.minRank)===ranks.indexOf(c.rank)+1))e.push('Equipamento indisponível para a patente.');if(x.worn!==false){if(worn.some(a=>conflict(a,d)))e.push('Equipamentos conflitantes.');worn.push(d);}}return e;}
export function buy(c,id,pay,rank){const d=availableEquipment(c).find(d=>d.id===id);if(!d||owned(c).some(e=>e.id===id))throw Error('Equipamento indisponível ou já adquirido.');const price=pay==='attributes'?d.attr:pay==='skills'?d.skill:null;if(price===null)throw Error('Forma de pagamento inválida.');if(sum(c[pay])+cost(c,pay)+price>rank[pay])throw Error('Pontos insuficientes. Redistribua antes de adquirir.');if(owned(c).some(e=>e.worn!==false&&conflict(EQUIPMENT_BY_ID[e.id],d)))throw Error('Já existe equipamento nessa posição.');(c.equipment??=[]).push({id,pay,worn:true});}
export function refund(c,id){const i=owned(c).findIndex(e=>e.id===id);if(i<0)throw Error('Equipamento não encontrado.');c.equipment.splice(i,1);}
export function wear(c,id,value){const e=owned(c).find(x=>x.id===id),d=EQUIPMENT_BY_ID[id];if(!e||!d)throw Error('Equipamento não encontrado.');if(value&&(!d.parts.some(p=>usable(c,p))||owned(c).some(x=>x!==e&&x.worn!==false&&conflict(EQUIPMENT_BY_ID[x.id],d))))throw Error('Posição ocupada ou indisponível.');e.worn=!!value;}
export const activeEquipment=c=>owned(c).filter(e=>e.worn!==false&&EQUIPMENT_BY_ID[e.id]?.parts.some(p=>usable(c,p))).map(e=>EQUIPMENT_BY_ID[e.id]);
export const extraSpace=c=>activeEquipment(c).reduce((n,d)=>n+(d.space??0),0);
export const testBonus=(c,k,context={})=>activeEquipment(c).reduce((n,d)=>n+Math.max(d.test?.[k]??0,context.escape?d.escape??0:0,context.dodge?d.dodge??0:0),0);
export const unarmedDice=c=>activeEquipment(c).reduce((n,d)=>n+(d.unarmed??0),0);
export function gearAt(c,part){const region=['eyeL','eyeR'].includes(part)?'head':part;if(!usable(c,part))return [];return activeEquipment(c).filter(d=>d.parts.includes(region));}
// RD local não acumulativa provisória: a maior redução aplicável, nunca deduzida automaticamente.
export function reduction(c,part,type){return Math.max(0,...gearAt(c,part).map(d=>Math.max(d.rd?.all??0,d.rd?.[type]??0)));}

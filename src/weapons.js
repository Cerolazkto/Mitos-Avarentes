import {isAvailable,isNameAvailable} from './expansion-state.js';
import {handAvailable} from './body.js';
import {unarmedDice} from './equipment.js';
import {RANKS, rollDice, testSkill, maxima} from './rules.js';
import * as M from './modifications.js';
export * from './modifications.js';
import {initialItemRank} from './power-rolls.js';
const ranks=Object.keys(RANKS);
const V='vitima', S='sobrevivente', G='vingativo';
export const SPECIAL_AMMO=Object.freeze({Flechas:10,Foguetes:1,Combustível:15});
export const fixedAmmoSize=type=>Object.hasOwn(SPECIAL_AMMO,type)?SPECIAL_AMMO[type]:null;
export const ammoStep=type=>type==='Combustível'?5:1;
export const AMMO_TYPES=['Longa','Média','Curta','Cartuchos','Flechas','Foguetes','Combustível'];
function weapon(id,name,category,minRank,space,hands,damage,ammo=null,note=''){
  return {id:`arma-${id}`,name,category,minRank,space,hands,damage,ammo,note,uses:null,kind:'weapon',skill:category==='Corpo a corpo'?'Luta':'Pontaria'};
}
const a=(type,capacity)=>({type,capacity});
export const WEAPONS=[
  weapon('faca','Faca','Corpo a corpo',V,1,1,['1d4+FOR','1d4']),
  weapon('punhal','Punhal','Corpo a corpo',V,1,1,['2d4+FOR','1d4']),
  weapon('garras','Garras','Corpo a corpo',S,1,1,['1d6+FOR','1d4']),
  weapon('foice','Foice de Mão','Corpo a corpo',V,1,1,['1d8+FOR','1d6']),
  weapon('tesoura','Tesoura de Jardinagem','Corpo a corpo',V,1,2,['1d6+FOR','1d6']),
  weapon('espada','Espada','Corpo a corpo',G,2,1,['1d8+FOR','2d6']),
  weapon('machado','Machado','Corpo a corpo',S,2,2,['1d8+FOR','1d6']),
  weapon('bastao','Bastão','Corpo a corpo',S,1,1,['1d6+FOR','1d6']),
  weapon('maca','Maça','Corpo a corpo',G,2,1,['2d8+FOR','1d6']),
  weapon('marreta','Marreta','Corpo a corpo',G,3,2,['1d12+FOR','1d8']),
  weapon('facao','Facão','Corpo a corpo',S,2,1,['1d8+FOR','1d6']),
  weapon('nunchaku','Nunchaku','Corpo a corpo',S,1,1,['1d6+FOR','1d6']),
  weapon('alabarda','Alabarda','Corpo a corpo',G,3,2,['2d12+FOR']),
  weapon('lanca','Lança','Corpo a corpo',S,1,2,['1d8+FOR','1d6']),
  weapon('pistola','Pistola','Armas de fogo',S,1,1,['1d6','1d4'],a('Curta',8)),
  weapon('revolver','Revólver','Armas de fogo',V,1,1,['1d4','1d4'],a('Curta',6)),
  weapon('desert','Desert Eagle','Armas de fogo',S,1,1,['1d8','1d8'],a('Curta',8)),
  weapon('garrincha','Garrincha','Armas de fogo',G,1,2,['1d12'],a('Longa',null),'APR — efeito pendente.'),
  weapon('fuzil-assalto','Fuzil de Assalto','Armas de fogo',S,2,2,['1d8','1d6','1d4'],a('Longa',20)),
  weapon('fuzil-caca','Fuzil de Caça','Armas de fogo',S,2,2,['1d8','2d6'],a('Longa',20)),
  weapon('fuzil-precisao','Fuzil de Precisão','Armas de fogo',G,3,2,['2d12'],a('Longa',20),'APR — efeito pendente.'),
  weapon('escopeta','Escopeta','Armas de fogo',S,2,2,['2d8','1d8'],a('Cartuchos',6)),
  weapon('metralhadora','Metralhadora','Armas de fogo',G,3,2,Array(6).fill('1d4'),a('Longa',null),'1d4 × 6 — seis ataques provisórios.'),
  weapon('submetralhadora','Submetralhadora','Armas de fogo',S,1,2,['1d6','1d6','1d4'],a('Média',null)),
  weapon('arco','Arco','Armas táticas',S,1,2,['1d6'],a('Flechas',10)),
  weapon('besta','Besta','Armas táticas',S,1,2,['1d8'],a('Flechas',10)),
  weapon('zarabatana','Zarabatana','Armas táticas',S,1,2,['1d4+4'],null,'Condições: resolução manual. Munição a confirmar.'),
  weapon('dardos','Arma de Dardos','Armas táticas',V,1,1,['1d4'],null,'Exaustão [4]. Munição a confirmar.'),
  weapon('bumerangue','Bumerangue','Armas táticas',S,1,1,['1d4'],null,'q — efeito pendente.'),
  weapon('lanca-chamas','Lança-chamas','Armas táticas',S,2,2,Array(5).fill('1d6'),a('Combustível',15),'1d6 × 5, alcance médio — cinco ataques provisórios.')
];
export const WEAPON_BY_ID=Object.fromEntries(WEAPONS.map(w=>[w.id,w]));
export function availableWeapons(c){const rank=c.profession==='Herdeiro'&&!c.initialLoadoutClosed?initialItemRank(c):c.rank;return WEAPONS.filter(w=>isAvailable(w.id)&&(!w.ammo||isNameAvailable('ammo',w.ammo.type))&&ranks.indexOf(w.minRank)<=ranks.indexOf(rank));}
export const weaponEntries=c=>(c.inventory?.utility??[]).filter(e=>Object.hasOwn(WEAPON_BY_ID,e.itemId));
export function getWeapon(c,id){const e=weaponEntries(c).find(e=>e.id===id);if(!e)throw Error('Arma não encontrada.');return [e,WEAPON_BY_ID[e.itemId]];}
// Para fichas antigas com capacidade especial configurada, preserva excedentes sem apagar munição.
export const baseAmmoCapacity=(e,w)=>w.ammo?(fixedAmmoSize(w.ammo.type)!==null?Math.max(w.ammo.capacity??0,e.capacity??0,e.loaded??0):e.capacity??w.ammo.capacity):null;
export const ammoCapacity=(e,w)=>{const base=baseAmmoCapacity(e,w);return base===null?null:base+M.capacityBonus(e);};
export const reserveCapacity=(e,w)=>fixedAmmoSize(w.ammo?.type)??ammoCapacity(e,w);
export const attackCount=(c,id)=>id==='unarmed'?2:M.modifiedDamage(...getWeapon(c,id)).length;
export function installModification(c,id,mod,parts=[]){const [e,w]=getWeapon(c,id);M.install(c,e,w,mod,parts);}
export function upgradeModification(c,id){M.improve(c,getWeapon(c,id)[0]);}
export function removeModification(c,id){M.remove(...getWeapon(c,id));}
export function equipWeapon(c,id,hand){const [e,w]=getWeapon(c,id);if(!['left','right','both','stored'].includes(hand))throw Error('Mão inválida.');if(hand==='stored'){delete e.hand;return;}if(w.hands===2)hand='both';else if(hand==='both')throw Error('Escolha uma mão.');if(!handAvailable(c,hand))throw Error('Empunhadura indisponível devido à condição corporal.');for(const other of weaponEntries(c)){if(other.id!==id&&other.hand&&(other.hand==='both'||hand==='both'||other.hand===hand))delete other.hand;}e.hand=hand;}
export const spareAmmo=c=>c.inventory?.ammo??[];
function ensureAmmo(c){c.inventory??={utility:[],narrative:[]};return c.inventory.ammo??=[];}
function int(v,min,max){return Number.isSafeInteger(v)&&v>=min&&v<=max;}
export function configureAmmo(c,id,capacity){const [e,w]=getWeapon(c,id);if(!w.ammo||w.ammo.capacity!==null||!int(capacity,1,200))throw Error('Capacidade inválida.');if((e.loaded??0)>capacity)throw Error('Reduza a munição carregada antes de alterar a capacidade.');e.capacity=capacity;e.loaded??=0;}
export function setLoaded(c,id,value){const [e,w]=getWeapon(c,id),cap=ammoCapacity(e,w);if(!int(value,0,cap??-1))throw Error('Quantidade de munição inválida ou capacidade não definida.');e.loaded=value;}
export function addAmmo(c,id,type,capacity,quantity=capacity){if(!isNameAvailable('ammo',type)||!AMMO_TYPES.includes(type)||!int(capacity,1,200)||!int(quantity,1,capacity)||(fixedAmmoSize(type)!==null&&capacity!==fixedAmmoSize(type)))throw Error('Pacote de munição inválido.');if(spareAmmo(c).length>=maxima(c).ammo)throw Error('O personagem está sem espaço no inventário de munição.');if(!id||[...spareAmmo(c),...(c.inventory?.utility??[]),...(c.inventory?.narrative??[])].some(e=>e.id===id))throw Error('Identificador inválido.');ensureAmmo(c).push({id,type,capacity,quantity});}
export function addAmmoForWeapon(c,id,packId){const [e,w]=getWeapon(c,id);if(!w.ammo)throw Error('Arma sem munição.');const cap=reserveCapacity(e,w);addAmmo(c,packId,w.ammo.type,cap);if(M.capacityBonus(e))spareAmmo(c).at(-1).baseCapacity=baseAmmoCapacity(e,w);}
export function removeAmmo(c,id){const list=spareAmmo(c),i=list.findIndex(e=>e.id===id);if(i<0)throw Error('Munição não encontrada.');list.splice(i,1);}
export function changeAmmo(c,id,delta){const p=spareAmmo(c).find(x=>x.id===id);if(!p||!Number.isSafeInteger(delta)||!int(p.quantity+delta,0,p.capacity))throw Error('Quantidade inválida.');p.quantity+=delta;if(p.quantity===0)removeAmmo(c,id);}
export function compatibleAmmo(c,id){const [e,w]=getWeapon(c,id),cap=ammoCapacity(e,w);const base=baseAmmoCapacity(e,w);return spareAmmo(c).filter(p=>w.ammo&&cap!==null&&p.type===w.ammo.type&&p.quantity<=cap&&(fixedAmmoSize(p.type)!==null||p.capacity===base||p.capacity===cap||p.baseCapacity===base));}
export function reloadWeapon(c,id,packId){const [e,w]=getWeapon(c,id),cap=ammoCapacity(e,w),p=compatibleAmmo(c,id).find(x=>x.id===packId);if(!p)throw Error('Munição incompatível.');if(e.loaded===cap)throw Error('Arma já carregada.');const previous=e.loaded??0;e.loaded=p.quantity;if(previous>0){p.quantity=previous;if(previous>p.capacity)p.capacity=previous;if(fixedAmmoSize(p.type)===null&&p.capacity!==baseAmmoCapacity(e,w))p.baseCapacity=baseAmmoCapacity(e,w);}else removeAmmo(c,p.id);return e.loaded;}
export function damageFormula(c,id,index){const pair=id==='unarmed'?null:getWeapon(c,id),w=pair?.[1];if(w&&pair[0].hand&&!handAvailable(c,pair[0].hand))throw Error('Empunhadura indisponível.');const list=w?M.modifiedDamage(...pair):['FOR','FOR'];if(!int(index,0,list.length-1))throw Error('Ataque inválido.');let f=list[index];if(!w){if(c.profession==='Lutador')f+='+3';if(c.useKnuckles&&(handAvailable(c,'left')||handAvailable(c,'right'))&&(c.inventory?.utility??[]).some(e=>e.itemId==='soco-ingles'))f+='+1d4';if(unarmedDice(c))f+='+'+unarmedDice(c)+'d4';}return f;}
export function rollDamage(c,id,index,critical=false,rng=Math.random){const formula=damageFormula(c,id,index);const dice=[];let flat=0;for(const part of formula.split('+')){if(part==='FOR'){flat+=c.attributes.for;continue;}if(/^\d+$/.test(part)){flat+=Number(part);continue;}const m=/^(\d+)d(\d+)$/.exec(part);if(!m)throw Error('Dano inválido.');const n=Number(m[1]),s=Number(m[2]);dice.push(...(critical?Array(n).fill(s):rollDice(n,s,rng)));}return {formula,dice,flat,total:flat+dice.reduce((a,b)=>a+b,0),critical};}
export function attack(c,id,index,rng=Math.random){damageFormula(c,id,index);if(id==='unarmed')return {...testSkill(c,'Luta',rng,{combat:true}),name:'Desarmado'};const [e,w]=getWeapon(c,id);if(!e.hand||!handAvailable(c,e.hand)||w.hands===2&&e.hand!=='both')throw Error('Empunhe a arma com mãos disponíveis antes de atacar.');if(w.ammo){if(ammoCapacity(e,w)===null)throw Error('Defina a capacidade de munição antes de atacar.');if(!((e.loaded??0)>=ammoStep(w.ammo.type)))throw Error('Sem munição carregada suficiente.');}const roll=testSkill(c,w.skill,rng,{combat:true});const bonus=M.attackBonus(e);if(w.ammo)e.loaded-=ammoStep(w.ammo.type);return {...roll,bonus:roll.bonus+bonus,total:roll.total+bonus,name:w.name};}

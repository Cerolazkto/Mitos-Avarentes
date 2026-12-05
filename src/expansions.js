import * as R from './rules.js';
import * as I from './item-catalog.js';
import * as W from './weapons.js';
import * as E from './equipment.js';
import * as C from './conditions.js';
import * as M from './modifications.js';
import * as P from './power-catalog.js';
import * as S from './spiritual-catalog.js';
import {PART_BY_ID} from './body.js';
import {setInactive,isAvailable,isNameAvailable} from './expansion-state.js';
export {isAvailable,isNameAvailable};
export const TYPES={utility:'Item utilitário',narrative:'Objeto narrativo',weapon:'Arma',ammo:'Munição',modification:'Modificação',equipment:'Equipamento',profession:'Profissão',trait:'Traço',spiritual:'Item espiritual',condition:'Condição'};
const ranks=Object.keys(R.RANKS), categories=['Corpo a corpo','Armas de fogo','Armas táticas'], slots=[...new Set(E.EQUIPMENT.map(d=>d.slot))];
export {categories,slots};
const base={utility:I.ITEMS.slice(),weapon:W.WEAPONS.slice(),spiritual:S.SPIRITUAL_ITEMS.slice(),equipment:E.EQUIPMENT.slice(),modification:M.MODIFICATIONS.slice(),profession:Object.keys(R.PROFESSIONS),trait:R.TRAITS.slice(),condition:Object.values(C.CONDITIONS).map(x=>x.name),ammo:W.AMMO_TYPES.slice()};
const norm=s=>s.normalize('NFD').replace(/\p{M}/gu,'').trim().toLowerCase();
const fail=s=>{throw Error(s);};
const str=(v,max,optional=false)=>{if(typeof v!=='string'||v.length>max||(!optional&&!v.trim()))fail('Texto inválido ou longo demais.');return v.trim();};
const integer=(v,min,max)=>{if(!Number.isInteger(v)||v<min||v>max)fail(`Número inválido (${min} a ${max}).`);return v;};
const one=(v,x)=>{if(!x.includes(v))fail('Opção inválida.');return v;};
const id=v=>{if(typeof v!=='string'||!/^hb-[a-z0-9-]{1,70}$/.test(v))fail('Identificador de expansão inválido.');return v;};
const formula=v=>{v=str(v,80).toUpperCase().replace(/D/g,'d').replace(/\s/g,'');if(v.split('+').length>6||!v.split('+').every(p=>p==='FOR'||/^\d{1,3}$/.test(p)||/^(?:[1-9]|[1-4][0-9]|50)d(?:4|6|8|10|12|20|100)$/.test(p)))fail('Fórmula de dano inválida.');return v;};
const rank=v=>one(v,ranks);
const power=v=>({name:str(v.name,100),description:str(v.description,1500)});
function normalizeEntry(x,ammoTypes){if(!x||typeof x!=='object'||!Object.hasOwn(TYPES,x.type))fail('Tipo de conteúdo não permitido.');const t=x.type, name=str(x.name,80), key=id(x.id);if(Object.getOwnPropertyNames(Object.prototype).some(k=>norm(k)===norm(name))||norm(name)==='prototype'||/^hb-/i.test(name))fail('Nome reservado.');const common={id:key,type:t,name};const desc=()=>str(x.description??'',1500,true);const space=()=>integer(x.space??1,1,10);switch(t){
 case 'utility':return {...common,minRank:rank(x.minRank),space:space(),uses:x.uses==null?null:integer(x.uses,1,200),description:desc(),power:str(x.power||'Efeito',100),effect:str(x.effect,1500)};
 case 'narrative':return {...common,description:str(x.description??'',500,true),minRank:rank(x.minRank)};
 case 'spiritual':return {...common,minRank:one(x.minRank,['sobrevivente','vingativo']),space:space(),description:desc(),kind:'spiritual',uses:null};
 case 'weapon':{const category=one(x.category,categories);if(!Array.isArray(x.damage)||!x.damage.length||x.damage.length>10)fail('Informe de 1 a 10 ataques.');return {...common,minRank:rank(x.minRank),space:space(),category,hands:integer(x.hands,1,2),damage:x.damage.map(formula),ammo:x.ammo==null?null:{type:one(x.ammo.type,ammoTypes),capacity:integer(x.ammo.capacity,1,200)},note:str(x.note??'',1500,true),uses:null,kind:'weapon',skill:category==='Corpo a corpo'?'Luta':'Pontaria'};}
 case 'ammo':return {...common,description:desc()};
 case 'profession':case 'trait':if(!Array.isArray(x.powers)||!x.powers.length||x.powers.length>8)fail('Informe de 1 a 8 habilidades.');return {...common,powers:x.powers.map(power),...(t==='profession'?{bonus:x.bonus==null?null:one(x.bonus,Object.keys(R.SKILLS))}:{})};
 case 'condition':if(!Array.isArray(x.levels)||x.levels.length!==6)fail('Informe os seis níveis.');return {...common,levels:x.levels.map(v=>str(v,500))};
 case 'equipment':{if(!Array.isArray(x.parts)||!x.parts.length)fail('Escolha regiões corporais.');const parts=[...new Set(x.parts.map(p=>one(p,Object.keys(PART_BY_ID).filter(k=>!['eyeL','eyeR'].includes(k)))))];const rd=Object.fromEntries(Object.entries(x.rd??{}).map(([k,v])=>[one(k,['all','physical','ballistic','fall']),integer(v,0,50)]));const test=Object.fromEntries(Object.entries(x.test??{}).map(([k,v])=>[one(k,Object.keys(R.SKILLS)),integer(v,0,5)]));return {...common,minRank:rank(x.minRank),attr:x.attr==null?null:integer(x.attr,1,10),skill:integer(x.skill,1,20),parts,slot:one(x.slot,slots),effect:str(x.effect,1500),rd,test,space:integer(x.space??0,0,10)};}
 case 'modification':{const cost=Object.fromEntries(Object.entries(x.cost??{}).map(([k,v])=>[one(k,Object.keys(M.COMPONENT_NAMES)),integer(v,0,100)]));return {...common,kind:one(x.kind,['temporary','permanent']),category:x.category==null?null:one(x.category,categories),cost,effect:str(x.effect,1500),eng:integer(x.eng??0,0,10),esp:integer(x.esp??0,0,10),...(x.damage?{damage:formula(x.damage)}:{}),hit:integer(x.hit??0,0,5),extraAttack:x.extraAttack===true};}
 }}
export function validatePacks(raw){if(!Array.isArray(raw)||raw.length>30)fail('Lista de expansões inválida.');const ids=new Set(),names=new Map(Object.entries(base).map(([k,v])=>[k,new Set(v.map(x=>norm(typeof x==='string'?x:x.name)))]));const ammoTypes=[...base.ammo,...raw.flatMap(p=>Array.isArray(p?.entries)?p.entries.filter(e=>e?.type==='ammo'&&typeof e.name==='string').map(e=>e.name.trim()):[])];return raw.map(p=>{if(!p||p.schema!==1||!Array.isArray(p.entries)||p.entries.length>60||typeof p.active!=='boolean')fail('Formato de expansão inválido.');const packId=id(p.id);if(ids.has(packId))fail('Expansão duplicada.');ids.add(packId);const name=str(p.name,80),entries=p.entries.map(x=>{const e=normalizeEntry(x,ammoTypes);if(ids.has(e.id))fail('Identificador duplicado.');ids.add(e.id);const ns=names.get(e.type)??new Set();if(ns.has(norm(e.name)))fail('Conteúdo já existe: '+e.name);ns.add(norm(e.name));names.set(e.type,ns);return e;});return {schema:1,id:packId,name,active:p.active,entries};});}
let packs=[], registered=[];
export const getPacks=()=>structuredClone(packs);
export const entries=t=>packs.flatMap(p=>p.active?p.entries.filter(e=>e.type===t):[]);
export function availableNames(type,existing){const list=type==='profession'?Object.keys(R.PROFESSIONS):R.TRAITS;return list.filter(n=>isNameAvailable(type,n)||n===existing);}
function attach(e,remove=false){const t=e.type;let arr,map,key=e.id;if(t==='utility'){arr=I.ITEMS;map=I.ITEM_BY_ID;}if(t==='weapon'){arr=W.WEAPONS;map=W.WEAPON_BY_ID;}if(t==='spiritual'){arr=S.SPIRITUAL_ITEMS;map=S.SPIRITUAL_BY_ID;}if(t==='equipment'){arr=E.EQUIPMENT;map=E.EQUIPMENT_BY_ID;}if(t==='modification'){arr=M.MODIFICATIONS;map=M.MOD_BY_ID;}if(t==='condition')map=C.CONDITIONS;if(t==='ammo'){arr=W.AMMO_TYPES;key=e.name;}if(t==='profession'){key=e.name;map=R.PROFESSIONS;}if(t==='trait'){key=e.name;arr=R.TRAITS;}if(remove){if(arr){const i=arr.findIndex(x=>typeof x==='string'?x===key:x.id===key);if(i>=0)arr.splice(i,1);}if(map)delete map[key];if(t==='profession')delete P.PROFESSION_POWERS[key];if(t==='trait')delete P.TRAIT_POWERS[key];return;}if(arr)arr.push(['ammo','trait'].includes(t)?key:e);if(map)map[key]=t==='profession'?e.bonus:e;if(t==='profession')P.PROFESSION_POWERS[key]=e.powers;if(t==='trait')P.TRAIT_POWERS[key]=e.powers;}
export function loadPacks(raw){const next=validatePacks(raw);for(const e of registered)attach(e,true);registered=next.flatMap(p=>p.entries);for(const e of registered)attach(e);packs=next;setInactive(next.flatMap(p=>p.active?[]:p.entries.map(e=>['profession','trait','ammo'].includes(e.type)?e.type+':'+e.name:e.id)));return getPacks();}
export function changePacks(raw,role,action,payload){if(role!=='GM')fail('Somente o mestre pode gerenciar expansões.');const next=validatePacks(raw);if(action==='create'){next.push({schema:1,id:payload.id,name:payload.name,active:true,entries:[]});}else if(action==='import'){next.push(payload);}else {const p=next.find(p=>p.id===payload.id);if(!p)fail('Expansão não encontrada.');if(action==='toggle')p.active=!p.active;else if(action==='append')p.entries.push(payload.entry);else fail('Ação inválida.');}return validatePacks(next);}
export function narrativeDefinition(id){return entries('narrative').find(e=>e.id===id);}

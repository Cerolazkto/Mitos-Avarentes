import {isAvailable} from './expansion-state.js';
import {RANKS, maxima} from './rules.js';
import {ITEMS,ITEM_BY_ID} from './item-catalog.js';
import {SPIRITUAL_ITEMS,SPIRITUAL_BY_ID,availableSpiritualItems} from './spiritual-catalog.js';
export {availableSpiritualItems};
export const spiritualCatalog=()=>SPIRITUAL_ITEMS.filter(i=>isAvailable(i.id));
import {WEAPON_BY_ID,availableWeapons} from './weapons.js';
export function inventory(c){return c.inventory??{utility:[],narrative:[]};}
function ensure(c){return c.inventory??=( {utility:[],narrative:[]} );}
export function itemDefinition(entry){return Object.hasOwn(ITEM_BY_ID,entry.itemId)?ITEM_BY_ID[entry.itemId]:Object.hasOwn(WEAPON_BY_ID,entry.itemId)?WEAPON_BY_ID[entry.itemId]:Object.hasOwn(SPIRITUAL_BY_ID,entry.itemId)?SPIRITUAL_BY_ID[entry.itemId]:null;}
export function usage(c){const inv=inventory(c),m=maxima(c);return {utility:inv.utility.reduce((n,e)=>n+(itemDefinition(e)?.space??e.space??1),0),narrative:inv.narrative.length,maxUtility:m.util,maxNarrative:m.narr};}
export function availableItems(c){const ranks=Object.keys(RANKS);return ITEMS.filter(i=>isAvailable(i.id)&&ranks.indexOf(i.minRank)<=ranks.indexOf(c.rank));}
function checkId(c,id){if(typeof id!=='string'||!id||[...inventory(c).utility,...inventory(c).narrative,...(inventory(c).ammo??[])].some(e=>e.id===id))throw Error('Identificador inválido.');}
export function addUtility(c,itemId,id){const i=[...availableItems(c),...availableWeapons(c),...availableSpiritualItems(c)].find(x=>x.id===itemId);if(!i)throw Error('Item indisponível para a patente.');const u=usage(c);if(u.utility+i.space>u.maxUtility)throw Error('O personagem está sem espaço no inventário utilitário.');checkId(c,id);ensure(c).utility.push({id,itemId,space:i.space,...(i.uses===null?{}:{quantity:i.uses}),...(i.ammo?{loaded:i.ammo.capacity??0}:{})});}
export function addNarrative(c,id,name,description=''){const u=usage(c);if(u.narrative>=u.maxNarrative)throw Error('O personagem está sem espaço no inventário não utilitário.');checkId(c,id);ensure(c).narrative.push({id,...narrativeFields(name,description)});}
function narrativeFields(name,description){name=String(name??'').trim();description=String(description??'').trim();if(!name||name.length>100||description.length>500)throw Error('Informe um nome (até 100 caracteres) e descrição de até 500 caracteres.');return {name,description};}
export function editNarrative(c,id,name,description){const e=inventory(c).narrative.find(x=>x.id===id);if(!e)throw Error('Item não encontrado.');Object.assign(e,narrativeFields(name,description));}
export function removeItem(c,type,id){if(!['utility','narrative'].includes(type))throw Error('Inventário inválido.');const list=inventory(c)[type],index=list.findIndex(e=>e.id===id);if(index<0)throw Error('Item não encontrado.');list.splice(index,1);}
export function changeQuantity(c,id,delta){const e=inventory(c).utility.find(x=>x.id===id),def=e&&itemDefinition(e);if(!def||def.uses===null||!Number.isInteger(delta)||!Number.isInteger(e.quantity))throw Error('Item sem contador de consumo.');const next=e.quantity+delta;if(next<0||next>def.uses)throw Error('Quantidade inválida.');if(next===0)removeItem(c,'utility',id);else e.quantity=next;return next;}

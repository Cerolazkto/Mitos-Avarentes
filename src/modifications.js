import {isAvailable} from './expansion-state.js';
// Regras de modificações do RPG. Sem controle de cenas ou fabricação real.
import {skillValue} from './rules.js';
const mod=(id,name,kind,category,cost,effect,eng=0,esp=0,extra={})=>({id,name,kind,category,cost,effect,eng,esp,...extra});
export const MODIFICATIONS=[
 mod('fatal','Fatal','temporary',null,{sucata:3,eletronicos:1},'+2 dados de dano do tipo original (interpretação provisória).'),
 mod('perigosa','Perigosa','temporary',null,{sucata:2},'Aplica uma condição física aleatória nos ataques. O mestre determina a condição.'),
 mod('maligna','Maligna','temporary',null,{sucata:3,eletronicos:3},'Permite usar os sigilos como ação livre durante 1d6 rodadas. Resolvido na mesa.',0,4),
 mod('incendiaria','Incendiária','temporary',null,{sucata:3,incendiarios:2},'+2d6 de dano de fogo.',0,0,{damage:'2d6'}),
 mod('toxica','Tóxica','temporary',null,{sucata:3,quimicos:2},'+2d6 de dano químico e Veneno [1]. A condição é aplicada pela mesa.',0,0,{damage:'2d6'}),
 mod('impacto','Impacto','temporary',null,{sucata:2},'Empurra o alvo uma ação de movimento; duas no crítico.'),
 mod('fusao','Fusão','temporary',null,{sucata:4},'Combina duas modificações temporárias distintas, pagando ambas mais 4 sucatas.',4),
 mod('farpas','Farpas','permanent','Corpo a corpo',{sucata:5},'+1d4 de dano.',2,0,{damage:'1d4'}),
 mod('afiacao','Afiação','permanent','Corpo a corpo',{sucata:10},'+2d4 de dano.',3,0,{damage:'2d4'}),
 mod('leveza','Leveza','permanent','Corpo a corpo',{sucata:5},'Um ataque extra, repetindo o último dano da arma (provisório).',3,0,{extraAttack:true}),
 mod('manejo','Manejo','permanent','Corpo a corpo',{sucata:5},'Permite arremessar a arma com Força. Resolução na mesa.',2),
 mod('letalidade','Letalidade','permanent','Corpo a corpo',{sucata:15},'+3d4 de dano.',4,0,{damage:'3d4'}),
 mod('pente','Pente Estendido','permanent','Armas de fogo',{sucata:5},'+1 de capacidade de munição; aprimorável até +3.',2),
 mod('automacao','Automação','permanent','Armas de fogo',{sucata:10},'Um ataque extra, repetindo o último dano da arma (provisório).',3,0,{extraAttack:true}),
 mod('projetil','Projétil Mortal','permanent','Armas de fogo',{sucata:15,eletronicos:5},'+3d4 de dano.',4,0,{damage:'3d4'}),
 mod('mira','Mira a Laser','permanent','Armas de fogo',{sucata:10,eletronicos:5},'+1 no acerto.',3,0,{hit:1}),
 mod('silenciador','Silenciador','permanent','Armas de fogo',{sucata:5},'Não alerta alvos próximos.',2)
];
export const MOD_BY_ID=Object.fromEntries(MODIFICATIONS.map(m=>[m.id,m]));
export const COMPONENT_NAMES={sucata:'Sucatas',eletronicos:'Eletrônicos',incendiarios:'Incendiários',quimicos:'Químicos'};
const owns=(o,k)=>Object.hasOwn(o,k);
const upgrade=[null,null,{cost:{eletronicos:10},eng:4},{cost:{eletronicos:10,sucata:5},eng:6}];
const utility=c=>c.inventory?.utility??[];
export function components(c){return Object.fromEntries(Object.keys(COMPONENT_NAMES).map(k=>[k,utility(c).filter(e=>e.itemId===k).reduce((n,e)=>n+(Number.isSafeInteger(e.quantity)&&e.quantity>0?e.quantity:0),0)]));}
export const engineeringDiscount=c=>c.profession==='Mecânico'||utility(c).some(e=>e.itemId==='maleta')?1:0;
export function allowedMods(w){return MODIFICATIONS.filter(m=>isAvailable(m.id)&&(!m.category||m.category===w.category));}
export const fusionOptions=w=>allowedMods(w).filter(m=>m.kind==='temporary'&&m.id!=='fusao');
export function activeMods(e){const m=e.modification;if(!m||!owns(MOD_BY_ID,m.id))return [];return m.id==='fusao'?(m.parts??[]).filter(id=>owns(MOD_BY_ID,id)&&id!=='fusao').map(id=>MOD_BY_ID[id]):[MOD_BY_ID[m.id]];}
export function capacityBonus(e){return e.modification?.id==='pente'?[1,2,3].includes(e.modification.level)?e.modification.level:1:0;}
export function modificationLabel(e){const m=e.modification;if(!m||!owns(MOD_BY_ID,m.id))return '';return m.id==='fusao'?'Fusão: '+activeMods(e).map(x=>x.name).join(' + '):MOD_BY_ID[m.id].name+(m.id==='pente'?` (+${capacityBonus(e)})`:'');}
export function duration(e){return MOD_BY_ID[e.modification?.id]?.kind==='permanent'?4:1;}
function mergeCosts(...costs){const total={};for(const cost of costs)for(const [k,n] of Object.entries(cost))total[k]=(total[k]??0)+n;return total;}
function check(c,offer){const reasons=[];if(skillValue(c,'Engenhosidade')<offer.eng)reasons.push(`Requer Engenhosidade ${offer.eng}.`);if(skillValue(c,'Espiritismo')<offer.esp)reasons.push(`Requer Espiritismo ${offer.esp}.`);const owned=components(c);for(const [k,n] of Object.entries(offer.cost))if(owned[k]<n)reasons.push(`${COMPONENT_NAMES[k]} insuficientes (${owned[k]}/${n}).`);return {...offer,ok:reasons.length===0,reasons};}
function offer(c,mods){return check(c,{cost:mergeCosts(...mods.map(m=>m.cost)),eng:Math.max(0,...mods.map(m=>m.eng-engineeringDiscount(c))),esp:Math.max(0,...mods.map(m=>m.esp))});}
export function quote(c,w,id,parts=[]){const m=allowedMods(w).find(m=>m.id===id);if(!m)throw Error('Modificação incompatível com a arma.');if(id==='fusao'){const opts=fusionOptions(w);if(parts.length!==2||new Set(parts).size!==2||parts.some(p=>!opts.some(x=>x.id===p)))throw Error('Escolha duas modificações temporárias diferentes.');return offer(c,[m,...parts.map(p=>MOD_BY_ID[p])]);}return offer(c,[m]);}
function spend(c,cost){const list=utility(c);for(const [k,n] of Object.entries(cost)){let remaining=n;for(const e of list.filter(e=>e.itemId===k&&Number.isSafeInteger(e.quantity)&&e.quantity>0)){const take=Math.min(e.quantity,remaining);e.quantity-=take;remaining-=take;if(!remaining)break;}}for(let i=list.length-1;i>=0;i--)if(owns(cost,list[i].itemId)&&list[i].quantity===0)list.splice(i,1);}
function verify(q){if(!q.ok)throw Error(q.reasons.join(' '));}
export function install(c,e,w,id,parts=[]){if(e.modification)throw Error('A arma já possui uma modificação.');const q=quote(c,w,id,parts);if(id==='pente'&&(e.capacity??w.ammo?.capacity)==null)throw Error('Defina a capacidade da arma antes de instalar Pente Estendido.');verify(q);spend(c,q.cost);e.modification={id,...(id==='pente'?{level:1}:id==='fusao'?{parts:[...parts]}:{})};}
export function upgradeQuote(c,e){if(e.modification?.id!=='pente'||capacityBonus(e)>=3)throw Error('Não há aprimoramento disponível.');const next=capacityBonus(e)+1,u=upgrade[next];return {...check(c,{cost:u.cost,eng:Math.max(0,u.eng-engineeringDiscount(c)),esp:0}),level:next};}
export function improve(c,e){const q=upgradeQuote(c,e);verify(q);spend(c,q.cost);e.modification.level=q.level;}
export function remove(e,w){if(!e.modification)throw Error('Nenhuma modificação instalada.');if(capacityBonus(e)&&(e.loaded??0)>(e.capacity??w.ammo?.capacity??0))throw Error('Ajuste a munição carregada ao limite original antes de retirar o Pente Estendido.');delete e.modification;}
export function modifiedDamage(e,w){const mods=activeMods(e),list=[...w.damage];if(mods.some(m=>m.extraAttack))list.push(list.at(-1));return list.map(f=>{if(mods.some(m=>m.id==='fatal'))f=f.replace(/(\d+)d(\d+)/,(_,n,s)=>`${Number(n)+2}d${s}`);return f+mods.filter(m=>m.damage).map(m=>'+'+m.damage).join('');});}
export function attackBonus(e){return activeMods(e).reduce((n,m)=>n+(m.hit??0),0);}

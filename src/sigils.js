import {SIGILS, PHRASES} from './sigil-catalog.js';
import {maxima,testSkill,rollDice,state,resolveKnownDT} from './rules.js';
export const CATEGORIES={luminosos:'Luminosos',compreensivos:'Compreensivos',agressivos:'Agressivos'};
export const catalog=Object.keys(CATEGORIES).flatMap(k=>SIGILS.filter(s=>s.categoria===k));
export const normalizePhrase=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
export async function hashPhrase(text){const digest=await globalThis.crypto.subtle.digest('SHA-256',new TextEncoder().encode(normalizePhrase(text)));return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');}
export function known(c){return [...new Set((Array.isArray(c.sigils)?c.sigils:[]).filter(id=>catalog.some(s=>s.id===id)))];}
export function eligible(c,s){return c.trait==='Religioso'?s.categoria!=='agressivos':c.trait==='Possuído'?s.categoria==='agressivos':true;}
export function initialPhrases(c){return c.trait==='Religioso'?[...PHRASES.luminosos,...PHRASES.compreensivos].sort():c.trait==='Possuído'?[...PHRASES.agressivos].sort():[];}
export function allPhrases(){return Object.values(PHRASES).flat().sort();}
export function lookup(id){const s=catalog.find(s=>s.id===id);if(!s)throw Error('Sigilo inválido.');return s;}
export async function fromPhrase(phrase){const normalized=normalizePhrase(phrase);if(!normalized||normalized.length>500)throw Error('Informe uma frase válida.');const h=await hashPhrase(normalized);const s=catalog.find(s=>s.hash===h);if(!s)throw Error('Nenhum sigilo respondeu à frase.');return s;}
export async function chooseInitial(c,phrase,{draft=false}={}){if(!draft&&c.initialSigil)throw Error('O sigilo inicial já foi escolhido.');if(!initialPhrases(c).includes(phrase))throw Error('Frase indisponível para este traço.');const s=await fromPhrase(phrase);if(!eligible(c,s)||!initialPhrases(c).includes(phrase))throw Error('Sigilo indisponível para este traço.');if(!draft&&c.initialSigil)throw Error('O sigilo inicial já foi escolhido.');const old=c.initialSigil;c.sigils=[...new Set([...known(c).filter(id=>!draft||id!==old),s.id])];c.initialSigil=s.id;return s;}
export function grant(c,id,{gm=false}={}){const s=lookup(id);if(!gm&&!eligible(c,s))throw Error('Sigilo indisponível para este traço.');if(known(c).includes(id))throw Error('Este personagem já conhece o sigilo.');c.sigils=[...known(c),id];return s;}
export async function unlock(c,phrase){return grant(c,(await fromPhrase(phrase)).id);}
export function canRead(c,gm=false){return gm||c.rank!=='vitima';}
export function getPower(c,id,powerId){if(!known(c).includes(id))throw Error('Sigilo não descoberto.');const s=lookup(id),p=s.poderes.find(p=>p.id===powerId);if(!p)throw Error('Poder inválido.');return {s,p};}
function canAct(c){if(!c.status||['hp','mp'].some(k=>state(c,k)!=='normal'))throw Error('Personagem não está apto a agir.');}
export function cast(c,id,powerId){canAct(c);return getPower(c,id,powerId);}
export function overload(c,id,powerId,rng=Math.random){const {p}=cast(c,id,powerId);if(!p.sobrecarga)throw Error('Sobrecarga não informada.');const roll=testSkill(c,'Espiritismo',rng),dt=maxima(c).dte;return {roll,...resolveKnownDT(roll,dt)};}
export function rollOption(c,id,powerId,index,{gm=false,rng=Math.random}={}){const {p}=cast(c,id,powerId);if(!canRead(c,gm))throw Error('Efeitos indisponíveis para esta patente.');const o=p.rolagens[index];if(!o||(o[2]==='gm'&&!gm))throw Error('Rolagem indisponível.');const match=/^(\d+)d(\d+)(?:\+(\d+))?$/.exec(o[1]);if(!match)throw Error('Fórmula inválida.');const dice=rollDice(Number(match[1]),Number(match[2]),rng),flat=Number(match[3]||0);return {label:o[0],formula:o[1],dice,flat,total:dice.reduce((a,b)=>a+b,flat)};}
export async function phraseFor(id){const s=lookup(id);for(const phrase of PHRASES[s.categoria])if(await hashPhrase(phrase)===s.hash)return phrase;throw Error('Frase não encontrada.');}

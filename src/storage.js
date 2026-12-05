import OBR from '@owlbear-rodeo/sdk';
import {waitForReady, identifyPlayer} from './sdk-ready.js';
import {changePacks} from './expansions.js';
const PREFIX='br.mitosavarentes/character/';
const EXPANSIONS='br.mitosavarentes/expansions';
const LOCAL='mitos-avarentes-v1';
const copy=x=>structuredClone(x);
function list(meta){return Object.entries(meta).filter(([k,v])=>k.startsWith(PREFIX)&&v?.schema===1&&v.id===k.slice(PREFIX.length)).map(([,v])=>copy(v));}
const packs=m=>copy(m[EXPANSIONS]??[]);
function guard(meta){if(new TextEncoder().encode(JSON.stringify(meta)).length>15000)throw Error('Limite de metadados da sala próximo de 16 kB. Exporte os dados e reduza o conteúdo antes de continuar.');}
export async function connect(onChange){
  const notify=m=>onChange(list(m),packs(m));
  if(window.top===window.self){
    const read=()=>JSON.parse(localStorage.getItem(LOCAL)||'{}');
    const save=m=>{localStorage.setItem(LOCAL,JSON.stringify(m));notify(m);};
    const write=(id,v)=>{const m=read();if(v===null)delete m[PREFIX+id];else m[PREFIX+id]=v;save(m);};
    window.addEventListener('storage',e=>{if(e.key===LOCAL)notify(read());});
    return {mode:'Local',id:'local',role:'GM',read:async()=>list(read()),write:async(id,v)=>write(id,v),readPacks:async()=>packs(read()),updatePacks:async(action,payload)=>{const m=read();m[EXPANSIONS]=changePacks(packs(m),'GM',action,payload);save(m);return packs(m);}};
  }
  await waitForReady(OBR);
  const {id,role}=await identifyPlayer(OBR);
  OBR.room.onMetadataChange(notify);
  return {mode:'Owlbear',id,role,read:async()=>list(await OBR.room.getMetadata()),readPacks:async()=>packs(await OBR.room.getMetadata()),updatePacks:async(action,payload)=>{const meta=await OBR.room.getMetadata(),next=changePacks(packs(meta),role,action,payload);guard({...meta,[EXPANSIONS]:next});await OBR.room.setMetadata({[EXPANSIONS]:next});return next;},write:async(id,v)=>{
    const key=PREFIX+id,meta=await OBR.room.getMetadata();
    if(v!==null)guard({...meta,[key]:v});
    await OBR.room.setMetadata({[key]:v});
  }};
}

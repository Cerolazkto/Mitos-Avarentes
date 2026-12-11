// Escolhe onde as fichas ficam: no Supabase (quando configurado) ou nos metadados da sala.
// As expansões continuam nos metadados da sala, que são pequenos.
import OBR from '@owlbear-rodeo/sdk';
import {createClient} from '@supabase/supabase-js';
import {connect as connectRoom} from './storage.js';
import {createRemoteCharacters,normalizeSupabaseUrl} from './remote-db.js';

const URL=normalizeSupabaseUrl(import.meta.env.VITE_SUPABASE_URL);
const KEY=String(import.meta.env.VITE_SUPABASE_ANON_KEY??'').trim();
export const supabaseConfigured=Boolean(URL&&KEY);

export async function connect(onChange){
  let remoteChars=null,remotePacks=null,roomPacks=[];
  const base=await connectRoom((roomChars,nextPacks)=>{roomPacks=nextPacks;onChange(remoteChars??roomChars,remotePacks??nextPacks);});
  if(base.mode!=='Owlbear'||!supabaseConfigured)return base;
  try{
    const client=createClient(URL,KEY,{auth:{persistSession:false,autoRefreshToken:false}});
    const remote=await createRemoteCharacters(client,{roomId:OBR.room.id,playerId:base.id,role:base.role},chars=>{remoteChars=chars;onChange(chars,remotePacks??roomPacks);});
    const imported=await remote.importMissing(await base.read());
    remoteChars=await remote.read();
    if(imported)console.info(`Mitos Avarentes: ${imported} ficha(s) da sala copiada(s) para o banco.`);
    let warning;
    // Expansões no banco precisam da coluna mitos_campaigns.expansions; sem ela, continuam na sala.
    try{await remote.importPacks(await base.readPacks());remotePacks=await remote.readPacks();}
    catch(err){console.warn(err.message);remotePacks=null;warning='Fichas no banco, mas as expansões continuam na sala ('+err.message+'). Rode o SQL de configuração para criar a coluna expansions.';}
    remote.subscribe(next=>{remotePacks=next;onChange(remoteChars,next);});
    const store={...base,mode:'Banco',warning,read:async()=>(remoteChars=await remote.read()),write:async(id,v)=>{await remote.write(id,v);remoteChars=await remote.read();}};
    if(remotePacks)Object.assign(store,{readPacks:async()=>(remotePacks=await remote.readPacks()),updatePacks:async(action,payload)=>(remotePacks=await remote.updatePacks(action,payload))});
    return store;
  }catch(err){
    console.error(err);
    return {...base,warning:'Banco de dados indisponível ('+err.message+'). Usando a sala do Owlbear por enquanto. Se o projeto Supabase estiver pausado, reative-o no painel.'};
  }
}

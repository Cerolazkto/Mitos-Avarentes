// Fichas guardadas no Supabase, nas tabelas mitos_* criadas no projeto.
// Cada sala do Owlbear vira uma campanha (mitos_campaigns.room_id); cada salvamento
// atualiza mitos_characters e grava uma cópia em mitos_revisions.
// Recebe um cliente supabase-js já criado, para poder ser testado com um cliente simulado.
export const TABLES={campaigns:'mitos_campaigns',members:'mitos_members',characters:'mitos_characters',revisions:'mitos_revisions'};
import {changePacks} from './expansions.js';
const copy=x=>structuredClone(x);
const UUID=/^[0-9a-f]{8}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{12}$/i;

// As colunas de usuário são uuid. O ID do Owlbear é usado direto quando já é um UUID;
// senão vira um UUID fixo calculado a partir dele (o mesmo ID gera sempre o mesmo UUID).
export async function toUuid(value){
  const s=String(value??'');
  if(UUID.test(s))return s.toLowerCase();
  const bytes=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('mitos-avarentes:'+s))).slice(0,16);
  bytes[6]=(bytes[6]&0x0f)|0x50;bytes[8]=(bytes[8]&0x3f)|0x80;
  const h=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
  return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`;
}
// Aceita a URL do projeto mesmo colada com /rest/v1, barra no final ou espaços:
// o supabase-js precisa só do endereço base (https://xxxx.supabase.co).
export function normalizeSupabaseUrl(value){
  const raw=String(value??'').trim();
  if(!raw)return '';
  try{return new URL(raw).origin;}catch{return raw.replace(/\/+$/,'');}
}
const fail=(what,error)=>{if(error)throw Error(what+': '+error.message);};

export async function createRemoteCharacters(client,{roomId,playerId,role},onChange=()=>{}){
  if(!client)throw Error('Cliente Supabase ausente.');
  if(typeof roomId!=='string'||!roomId)throw Error('Sala do Owlbear não identificada.');
  const me=await toUuid(playerId);
  let channel=null,timer=null;

  // Campanha da sala: procura pelo room_id ou cria na primeira abertura.
  let {data:found,error}=await client.from(TABLES.campaigns).select('id').eq('room_id',roomId).limit(1);
  fail('Não foi possível ler a campanha da sala',error);
  let campaignId=found?.[0]?.id;
  if(!campaignId){
    const res=await client.from(TABLES.campaigns).insert({room_id:roomId,name:'Sala '+roomId,owner_user_id:me}).select('id').single();
    fail('Não foi possível criar a campanha da sala',res.error);
    campaignId=res.data.id;
  }
  // Registra quem abriu a extensão nesta campanha (mestre ou jogador).
  // É só um registro: se falhar, as fichas continuam funcionando.
  try{
    const {data:member,error:e1}=await client.from(TABLES.members).select('user_id,role').eq('campaign_id',campaignId).eq('user_id',me).limit(1);
    fail('Não foi possível ler os membros',e1);
    if(!member?.length){const {error:e2}=await client.from(TABLES.members).insert({campaign_id:campaignId,user_id:me,role});fail('Não foi possível registrar o membro',e2);}
    else if(member[0].role!==role){const {error:e3}=await client.from(TABLES.members).update({role}).eq('campaign_id',campaignId).eq('user_id',me);fail('Não foi possível atualizar o membro',e3);}
  }catch(err){console.warn(err.message);}

  async function rows(){
    const {data,error}=await client.from(TABLES.characters).select('id,data,revision').eq('campaign_id',campaignId);
    fail('Não foi possível ler as fichas do banco',error);
    return data??[];
  }
  async function read(){
    return (await rows()).map(r=>r.data).filter(d=>d?.schema===1&&d.id).map(copy)
      .sort((a,b)=>String(a.name??'').localeCompare(String(b.name??''))||a.id.localeCompare(b.id));
  }
  async function write(id,value){
    const rowId=await toUuid(id);
    if(value===null){
      const {error:e1}=await client.from(TABLES.revisions).delete().eq('character_id',rowId);
      fail('Não foi possível apagar o histórico da ficha',e1);
      const {error:e2}=await client.from(TABLES.characters).delete().eq('id',rowId).eq('campaign_id',campaignId);
      fail('Não foi possível excluir a ficha no banco',e2);
      return;
    }
    const {data:old,error:e0}=await client.from(TABLES.characters).select('revision').eq('id',rowId).limit(1);
    fail('Não foi possível ler a ficha no banco',e0);
    const revision=(old?.[0]?.revision??0)+1;
    const row={id:rowId,campaign_id:campaignId,owner_user_id:await toUuid(value.owner??playerId),name:String(value.name||'Sem nome'),data:value,revision,updated_at:new Date().toISOString()};
    const {error:e1}=await client.from(TABLES.characters).upsert(row,{onConflict:'id'});
    fail('Não foi possível salvar a ficha no banco',e1);
    // O histórico não deve impedir o salvamento da ficha.
    const {error:e2}=await client.from(TABLES.revisions).insert({character_id:rowId,revision,changed_by:me,snapshot:value});
    if(e2)console.warn('Histórico da ficha não gravado:',e2.message);
  }
  // Copia fichas antigas da sala para o banco, sem sobrescrever as que já existem lá.
  async function importMissing(legacy){
    const existing=new Set((await read()).map(c=>c.id));
    let count=0;
    for(const c of legacy)if(c?.id&&!existing.has(c.id)){await write(c.id,c);count++;}
    return count;
  }
  // Expansões e homebrews: coluna expansions (jsonb) de mitos_campaigns.
  async function readPacks(){
    const {data,error}=await client.from(TABLES.campaigns).select('expansions').eq('id',campaignId).limit(1);
    fail('Não foi possível ler as expansões do banco',error);
    return copy(data?.[0]?.expansions??[]);
  }
  async function hasPacks(){
    const {data,error}=await client.from(TABLES.campaigns).select('expansions').eq('id',campaignId).limit(1);
    fail('Não foi possível ler as expansões do banco',error);
    return data?.[0]?.expansions!=null;
  }
  async function savePacks(next){
    const {error}=await client.from(TABLES.campaigns).update({expansions:next,updated_at:new Date().toISOString()}).eq('id',campaignId);
    fail('Não foi possível salvar as expansões no banco',error);
  }
  async function updatePacks(action,payload){
    const next=changePacks(await readPacks(),role,action,payload);
    await savePacks(next);
    return copy(next);
  }
  // Copia as expansões da sala na primeira vez, sem sobrescrever o que já está no banco.
  async function importPacks(legacy){
    if(await hasPacks()||!Array.isArray(legacy)||!legacy.length)return false;
    await savePacks(legacy);return true;
  }
  function subscribe(onPacks=()=>{}){
    if(!client.channel)return;
    channel=client.channel('mitos-'+campaignId)
      .on('postgres_changes',{event:'*',schema:'public',table:TABLES.characters,filter:'campaign_id=eq.'+campaignId},()=>{
        // Agrupa várias mudanças seguidas numa leitura só.
        clearTimeout(timer);
        timer=setTimeout(()=>read().then(onChange).catch(err=>console.error(err)),150);
      })
      .on('postgres_changes',{event:'UPDATE',schema:'public',table:TABLES.campaigns,filter:'id=eq.'+campaignId},()=>{
        readPacks().then(onPacks).catch(err=>console.error(err));
      })
      .subscribe();
  }
  function close(){clearTimeout(timer);if(channel)client.removeChannel?.(channel);channel=null;}
  return {campaignId,read,write,importMissing,readPacks,updatePacks,importPacks,subscribe,close};
}

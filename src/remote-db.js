// Fichas guardadas no Supabase, separadas por sala do Owlbear.
// Recebe um cliente supabase-js já criado, para poder ser testado com um cliente simulado.
export const TABLE='fichas';
const copy=x=>structuredClone(x);
const valid=(row)=>row?.data?.schema===1&&row.data.id===row.id;

export function createRemoteCharacters(client,roomId,onChange=()=>{}){
  if(!client)throw Error('Cliente Supabase ausente.');
  if(typeof roomId!=='string'||!roomId)throw Error('Sala do Owlbear não identificada.');
  let channel=null,timer=null;
  async function read(){
    const {data,error}=await client.from(TABLE).select('id,data').eq('room_id',roomId);
    if(error)throw Error('Não foi possível ler as fichas do banco: '+error.message);
    return (data??[]).filter(valid).map(r=>copy(r.data)).sort((a,b)=>String(a.name??'').localeCompare(String(b.name??''))||a.id.localeCompare(b.id));
  }
  async function write(id,value){
    if(value===null){
      const {error}=await client.from(TABLE).delete().eq('room_id',roomId).eq('id',id);
      if(error)throw Error('Não foi possível excluir a ficha no banco: '+error.message);
      return;
    }
    const {error}=await client.from(TABLE).upsert({room_id:roomId,id,data:value,updated_at:new Date().toISOString()},{onConflict:'room_id,id'});
    if(error)throw Error('Não foi possível salvar a ficha no banco: '+error.message);
  }
  // Copia fichas antigas da sala para o banco, sem sobrescrever as que já existem lá.
  async function importMissing(legacy){
    const existing=new Set((await read()).map(c=>c.id));
    let count=0;
    for(const c of legacy)if(c?.id&&!existing.has(c.id)){await write(c.id,c);count++;}
    return count;
  }
  function subscribe(){
    if(!client.channel)return;
    channel=client.channel('fichas-'+roomId)
      .on('postgres_changes',{event:'*',schema:'public',table:TABLE,filter:'room_id=eq.'+roomId},()=>{
        // Agrupa várias mudanças seguidas numa leitura só.
        clearTimeout(timer);
        timer=setTimeout(()=>read().then(onChange).catch(err=>console.error(err)),150);
      })
      .subscribe();
  }
  function close(){clearTimeout(timer);if(channel)client.removeChannel?.(channel);channel=null;}
  return {read,write,importMissing,subscribe,close};
}

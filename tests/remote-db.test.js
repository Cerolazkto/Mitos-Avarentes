import test from 'node:test';
import assert from 'node:assert/strict';
import {createRemoteCharacters,toUuid,TABLES} from '../src/remote-db.js';
import {blank,start} from '../src/rules.js';
// Banco em memória com o pedaço da API supabase-js usado pela extensão.
function fakeClient({failRevisions=false}={}){
  const db={};let seq=0;
  const table=n=>db[n]??=[];
  const client={db,from(name){
    let op='select',payload=null,filters=[],single=false;
    const q={
      select(){return q;},limit(){return q;},single(){single=true;return q;},
      eq(k,v){filters.push([k,v]);return q;},
      insert(row){op='insert';payload=row;return q;},
      update(row){op='update';payload=row;return q;},
      upsert(row){op='upsert';payload=row;return q;},
      delete(){op='delete';return q;},
      then(ok,fail){return Promise.resolve().then(()=>{
        const t=table(name),match=r=>filters.every(([k,v])=>r[k]===v);
        if(op==='insert'){
          if(name===TABLES.revisions&&failRevisions)return {error:{message:'sem permissão'}};
          const row={...structuredClone(payload)};if(!row.id&&name!==TABLES.members)row.id=name===TABLES.revisions?++seq:'camp-'+(++seq);
          t.push(row);return {data:single?row:[row],error:null};
        }
        if(op==='upsert'){const i=t.findIndex(r=>r.id===payload.id);if(i>=0)t[i]=structuredClone(payload);else t.push(structuredClone(payload));return {error:null};}
        if(op==='update'){t.filter(match).forEach(r=>Object.assign(r,payload));return {error:null};}
        if(op==='delete'){db[name]=t.filter(r=>!match(r));return {error:null};}
        return {data:structuredClone(t.filter(match)),error:null};
      }).then(ok,fail);}
    };return q;}};
  return client;
}
const char=(id,name,owner='p1')=>{const c=blank('vitima',owner,id);Object.assign(c,{name,profession:'Artista',trait:'Herói',initiative:'mov'});return start(c);};
const id1='11111111-1111-4111-8111-111111111111',id2='22222222-2222-4222-8222-222222222222',id3='33333333-3333-4333-8333-333333333333';
test('banco: cria campanha por sala, registra membro e separa fichas por sala',async()=>{
  const client=fakeClient();
  const a=await createRemoteCharacters(client,{roomId:'sala-a',playerId:'gm',role:'GM'});
  const b=await createRemoteCharacters(client,{roomId:'sala-b',playerId:'p1',role:'PLAYER'});
  const a2=await createRemoteCharacters(client,{roomId:'sala-a',playerId:'p1',role:'PLAYER'});
  assert.equal(a.campaignId,a2.campaignId);assert.notEqual(a.campaignId,b.campaignId);
  assert.equal(client.db[TABLES.campaigns].length,2);
  assert.deepEqual(client.db[TABLES.members].filter(m=>m.campaign_id===a.campaignId).map(m=>m.role).sort(),['GM','PLAYER']);
  await a.write(id1,char(id1,'Zé'));await a2.write(id2,char(id2,'Ana'));await b.write(id3,char(id3,'Outra'));
  assert.deepEqual((await a.read()).map(c=>c.name),['Ana','Zé']);
  assert.deepEqual((await b.read()).map(c=>c.id),[id3]);
  await a.write(id1,null);
  assert.deepEqual((await a.read()).map(c=>c.id),[id2]);
  assert.ok(!client.db[TABLES.revisions].some(r=>r.character_id===id1));
});
test('banco: cada salvamento soma uma revisão e guarda cópia no histórico',async()=>{
  const client=fakeClient();const a=await createRemoteCharacters(client,{roomId:'s',playerId:'gm',role:'GM'});
  const c=char(id1,'Zé');await a.write(id1,c);c.name='Zé 2';await a.write(id1,c);
  const row=client.db[TABLES.characters][0];
  assert.equal(row.revision,2);assert.equal(row.name,'Zé 2');assert.equal(row.owner_user_id,await toUuid('p1'));
  assert.deepEqual(client.db[TABLES.revisions].map(r=>[r.revision,r.snapshot.name]),[[1,'Zé'],[2,'Zé 2']]);
});
test('banco: falha no histórico não impede salvar a ficha',async()=>{
  const client=fakeClient({failRevisions:true});const a=await createRemoteCharacters(client,{roomId:'s',playerId:'gm',role:'GM'});
  const warn=console.warn;console.warn=()=>{};try{await a.write(id1,char(id1,'Zé'));}finally{console.warn=warn;}
  assert.equal((await a.read()).length,1);
});
test('banco: fichas grandes (acima de 16 kB) são aceitas',async()=>{
  const a=await createRemoteCharacters(fakeClient(),{roomId:'s',playerId:'gm',role:'GM'});const c=char(id1,'x');c.dossierNotes='x'.repeat(40000);
  await a.write(id1,c);assert.equal((await a.read())[0].dossierNotes.length,40000);
});
test('banco: importa fichas da sala sem sobrescrever as que já estão no banco',async()=>{
  const a=await createRemoteCharacters(fakeClient(),{roomId:'s',playerId:'gm',role:'GM'});
  await a.write(id1,char(id1,'Banco'));
  const n=await a.importMissing([char(id1,'Sala antiga'),char(id2,'Nova')]);
  assert.equal(n,1);assert.deepEqual((await a.read()).map(c=>c.name),['Banco','Nova']);
});
test('banco: IDs que não são UUID viram um UUID fixo',async()=>{
  const u=await toUuid('jogador-abc');assert.match(u,/^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  assert.equal(u,await toUuid('jogador-abc'));assert.equal(await toUuid(id1.toUpperCase()),id1);
});
test('banco: exige sala identificada',async()=>{await assert.rejects(createRemoteCharacters(fakeClient(),{roomId:'',playerId:'x',role:'GM'}),/Sala/);});
import {normalizeSupabaseUrl} from '../src/remote-db.js';
test('banco: URL do Supabase colada com caminho ou barra vira o endereço base',()=>{
  for(const u of ['https://abc.supabase.co','https://abc.supabase.co/',' https://abc.supabase.co/rest/v1/ ','https://abc.supabase.co/rest/v1'])assert.equal(normalizeSupabaseUrl(u),'https://abc.supabase.co');
  assert.equal(normalizeSupabaseUrl(''),'');
});
test('banco: falha ao registrar membro não impede usar as fichas',async()=>{
  const client=fakeClient();const from=client.from.bind(client);
  client.from=name=>{const q=from(name);if(name===TABLES.members){const ins=q.insert;q.insert=()=>({then:(ok)=>Promise.resolve({error:{message:'check'}}).then(ok)});}return q;};
  const warn=console.warn;console.warn=()=>{};let a;try{a=await createRemoteCharacters(client,{roomId:'s',playerId:'gm',role:'GM'});}finally{console.warn=warn;}
  await a.write(id1,char(id1,'Zé'));assert.equal((await a.read()).length,1);
});
test('banco: expansões ficam na campanha, só o mestre altera e a sala é importada uma vez',async()=>{
  const client=fakeClient();
  const gm=await createRemoteCharacters(client,{roomId:'s',playerId:'gm',role:'GM'});
  const player=await createRemoteCharacters(client,{roomId:'s',playerId:'p1',role:'PLAYER'});
  assert.deepEqual(await gm.readPacks(),[]);
  const legacy=[{schema:1,id:'hb-sala',name:'Da sala',active:true,entries:[]}];
  assert.equal(await gm.importPacks(legacy),true);
  assert.equal(await gm.importPacks([{schema:1,id:'hb-outra',name:'Outra',active:true,entries:[]}]),false);
  await gm.updatePacks('create',{id:'hb-nova',name:'Nova'});
  assert.deepEqual((await player.readPacks()).map(p=>p.id),['hb-sala','hb-nova']);
  await assert.rejects(player.updatePacks('toggle',{id:'hb-nova'}),/Somente/);
  const big={schema:1,id:'hb-grande',name:'Grande',active:true,entries:Array.from({length:40},(_,i)=>({id:'hb-n'+i,type:'narrative',name:'Objeto '+i,minRank:'vitima',description:'x'.repeat(490)}))};
  await gm.updatePacks('import',big);
  assert.equal((await gm.readPacks()).length,3);
});

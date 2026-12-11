import test from 'node:test';
import assert from 'node:assert/strict';
import {createRemoteCharacters} from '../src/remote-db.js';
import {blank,start} from '../src/rules.js';
// Cliente simulado com o pedaço da API supabase-js usado pela extensão.
function fakeClient(){
  const rows=new Map();const key=(r,i)=>r+'|'+i;
  const client={rows,from(){const filters={};const q={
    select(){return q;},
    eq(k,v){filters[k]=v;return q;},
    delete(){q.op='delete';return q;},
    then(ok,fail){try{
      if(q.op==='delete'){rows.delete(key(filters.room_id,filters.id));return Promise.resolve({error:null}).then(ok,fail);}
      const data=[...rows.values()].filter(r=>r.room_id===filters.room_id).map(r=>({id:r.id,data:structuredClone(r.data)}));
      return Promise.resolve({data,error:null}).then(ok,fail);
    }catch(e){return Promise.reject(e).then(ok,fail);}},
    async upsert(row){rows.set(key(row.room_id,row.id),structuredClone(row));return {error:null};}
  };return q;}};
  return client;
}
const char=(id,name)=>{const c=blank('vitima','p',id);Object.assign(c,{name,profession:'Artista',trait:'Herói',initiative:'mov'});return start(c);};
test('banco: salva, lê e exclui fichas separadas por sala',async()=>{
  const client=fakeClient();const a=createRemoteCharacters(client,'sala-a'),b=createRemoteCharacters(client,'sala-b');
  await a.write('1',char('1','Zé'));await a.write('2',char('2','Ana'));await b.write('3',char('3','Outra'));
  assert.deepEqual((await a.read()).map(c=>c.name),['Ana','Zé']);
  assert.deepEqual((await b.read()).map(c=>c.id),['3']);
  await a.write('1',null);
  assert.deepEqual((await a.read()).map(c=>c.id),['2']);
});
test('banco: fichas grandes (acima de 16 kB) são aceitas',async()=>{
  const client=fakeClient();const a=createRemoteCharacters(client,'s');const c=char('1','x');c.dossierNotes='x'.repeat(40000);
  await a.write('1',c);assert.equal((await a.read())[0].dossierNotes.length,40000);
});
test('banco: importa fichas da sala sem sobrescrever as que já estão no banco',async()=>{
  const client=fakeClient();const a=createRemoteCharacters(client,'s');
  const saved=char('1','Banco');await a.write('1',saved);
  const n=await a.importMissing([char('1','Sala antiga'),char('2','Nova')]);
  assert.equal(n,1);
  assert.deepEqual((await a.read()).map(c=>c.name),['Banco','Nova']);
});
test('banco: exige sala identificada',()=>{assert.throws(()=>createRemoteCharacters(fakeClient(),''),/Sala/);});

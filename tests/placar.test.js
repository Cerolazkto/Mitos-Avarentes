import test from 'node:test';
import assert from 'node:assert/strict';
import {criarQuadro} from '../placar/quadro.js';

// Banco simulado: leitura livre, gravação só com a senha certa.
function banco(){
  const linhas=new Map();let falta=false;
  return {linhas,semTabela(){falta=true;},
    from:()=>({select:async()=>falta?{error:{code:'PGRST205',message:'sem tabela'}}:{data:[...linhas.values()].map(x=>structuredClone(x))}}),
    rpc:async(nome,a)=>{
      if(nome==='placar_conferir')return{data:a.senha==='certa123'};
      if(a.senha!=='certa123')return{error:{code:'28P01',message:'senha incorreta'}};
      const k=a.colecao+'/'+a.doc;if(a.valor)linhas.set(k,{col:a.colecao,id:a.doc,data:a.valor});else linhas.delete(k);return{data:null};
    }};
}
const memoria=()=>{const m=new Map();return{getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};};

test('placar: visitante lê, mas só grava com a senha',async()=>{
  const b=banco(),q=criarQuadro(b,{guardar:memoria()});
  await assert.rejects(q.db.doc('camp/atual').set({id:'c1'}),{code:'invalid_argument'});
  assert.equal(b.linhas.size,0);
  assert.equal(await q.entrar('errada'),false);assert.equal(q.organizador(),false);
  assert.equal(await q.entrar('certa123'),true);assert.equal(q.organizador(),true);
  await q.db.doc('camp/atual').set({id:'c1'});assert.equal(b.linhas.size,1);
  await q.db.doc('camp/atual').delete();assert.equal(b.linhas.size,0);
});
test('placar: outra tela recebe o que o organizador marcou',async()=>{
  const b=banco(),org=criarQuadro(b,{guardar:memoria()}),amigo=criarQuadro(b,{guardar:memoria()});let visto;
  amigo.db.collection('matches').onSnapshot(s=>{visto=s.docs.map(d=>[d.id,d.data()]);});
  await amigo.ler();assert.deepEqual(visto,[]);
  await org.entrar('certa123');await org.db.doc('matches/c1-1').set({g:[{w:'a',u:{}}]});
  await amigo.ler();assert.deepEqual(visto,[['c1-1',{g:[{w:'a',u:{}}]}]]);
});
test('placar: avisa quando a tabela ainda não existe',async()=>{
  const b=banco();b.semTabela();const q=criarQuadro(b,{guardar:memoria()});let falhou=false;
  q.db.collection('camp').onSnapshot(()=>{},()=>{falhou=true;});await q.ler();assert.equal(falhou,true);
});
test('placar: a senha fica guardada no aparelho e some ao sair',async()=>{
  const b=banco(),g=memoria();await criarQuadro(b,{guardar:g}).entrar('certa123');
  const q=criarQuadro(b,{guardar:g});assert.equal(q.organizador(),true);q.sair();assert.equal(criarQuadro(b,{guardar:g}).organizador(),false);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {waitForReady, identifyPlayer} from '../src/sdk-ready.js';

test('SDK já pronto não depende de novo evento', async()=>{
 await waitForReady({isAvailable:true,isReady:true,onReady(){throw Error('não deve chamar');}});
});
test('aguarda o evento e remove inscrição',async()=>{
 let cb,removed=0;const obr={isAvailable:true,isReady:false,onReady(fn){cb=fn;return()=>removed++;}};
 const p=waitForReady(obr,100);cb();await p;assert.equal(removed,1);
});
test('evento síncrono também remove inscrição',async()=>{
 let removed=0;await waitForReady({isAvailable:true,isReady:false,onReady(fn){fn();return()=>removed++;}});assert.equal(removed,1);
});
test('SDK pronto durante inscrição sem evento',async()=>{
 const obr={isAvailable:true,isReady:false,onReady(){this.isReady=true;return()=>{};}};await waitForReady(obr,100);
});
test('timeout encerra a espera e remove inscrição',async()=>{
 let removed=0;await assert.rejects(waitForReady({isAvailable:true,isReady:false,onReady(){return()=>removed++;}},5),/não respondeu/);assert.equal(removed,1);
});
test('iframe indisponível não é tratado como mestre local',async()=>{
 await assert.rejects(waitForReady({isAvailable:false}),/indisponível/);
});
test('identificação aceita GM e PLAYER confirmados',async()=>{
 for(const role of ['GM','PLAYER'])assert.deepEqual(await identifyPlayer({player:{getId:async()=> 'abc',getRole:async()=>role}}),{id:'abc',role});
});
test('identidade desconhecida bloqueia inicialização',async()=>{
 await assert.rejects(identifyPlayer({player:{getId:async()=> 'abc',getRole:async()=> 'UNVERIFIED'}}),/não confirmada/);
});
test('identificação sem resposta tem timeout',async()=>{
 await assert.rejects(identifyPlayer({player:{getId:()=>new Promise(()=>{}),getRole:async()=> 'GM'}},5),/não respondeu/);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import * as R from '../src/rules.js';
function character(rank='vitima',profession='Artista',attrs={}){
  const c=R.blank(rank,'owner','test');
  Object.assign(c,{name:'Teste',profession,trait:'Herói',initiative:'mov'});
  Object.assign(c.attributes,attrs);
  return R.start(c);
}
const min=()=>0,max=()=>.999;
test('status inicia cheio para as três patentes; PP inicia zerado',()=>{
  for(const [rank,r] of Object.entries(R.RANKS)){
    const c=character(rank,'Artista',{for:2,men:3});
    assert.deepEqual(c.status,{hp:r.hp+2,mp:r.mp+3,pe:r.pe,pp:0});
    assert.equal(R.maxima(c).dte,Math.ceil((r.mp+3)/2));
  }
});
test('dano e cura reportam valores; cura não excede máximo',()=>{
  const c=character();assert.deepEqual(R.damage(c,'hp',5),{damage:5,previous:12,current:7,panicGained:0,fell:false,state:'normal'});
  R.heal(c,'hp',99);assert.equal(c.status.hp,12);
  for(const n of [0,-1,1.5,NaN,Infinity])assert.throws(()=>R.damage(c,'hp',n));
});
test('PM ímpar: limiar de pânico usa máximo, não PM atual',()=>{
  const c=character('vitima','Artista',{men:1});
  R.damage(c,'mp',9);assert.equal(c.status.pp,0);
  R.damage(c,'mp',9);assert.equal(c.status.pp,0);
  assert.equal(R.damage(c,'mp',10).panicGained,1);
});
test('pânico limita a quatro e não aumenta com dano do próprio pânico',()=>{
  const c=character();c.status.pp=3;
  assert.deepEqual(R.panicScene(c,max),[4,4,4]);assert.equal(c.status.mp,6);assert.equal(c.status.pp,3);
  R.damage(c,'mp',9);assert.equal(c.status.pp,4);assert.equal(R.damage(c,'mp',9).panicGained,0);
});
test('dano adicional enquanto caído não reinicia as rodadas nem conta nova queda',()=>{
  const c=character();R.damage(c,'hp',12);R.advanceRound(c);R.damage(c,'hp',3);
  assert.equal(c.falls,1);assert.equal(c.rounds.hp,1);assert.equal(c.status.hp,-3);
});
test('DT compartilhada aumenta após cada nova queda; reinício protegido',()=>{
  const c=character();R.damage(c,'hp',12);R.damage(c,'mp',18);
  assert.equal(R.saveDT(c),13);assert.throws(()=>R.resetFalls(c));
  R.rescue(c,'hp',false,min);R.rescue(c,'mp',false,min);R.damage(c,'hp',2);
  assert.equal(R.saveDT(c),16);R.rescue(c,'hp',false,min);R.resetFalls(c);assert.equal(R.saveDT(c),null);
  R.damage(c,'hp',2);assert.equal(R.saveDT(c),10);
});
test('salvamento a partir de zero: Medicina, kit e Psicologia',()=>{
  for(const [key,kit,expected] of [['hp',false,8],['hp',true,12],['mp',false,8]]){
    const c=character();R.damage(c,key,c.status[key]+10);assert.equal(R.state(c,key),'down');
    R.rescue(c,key,kit,max);assert.equal(c.status[key],expected);assert.equal(c.rounds[key],0);assert.equal(R.state(c,key),'normal');
  }
});
test('ambos os estados caídos têm duas rodadas; terminal não pode ser curado normalmente',()=>{
  const c=character();R.damage(c,'hp',12);R.damage(c,'mp',18);
  assert.deepEqual(R.advanceRound(c),{hp:{remaining:1,state:'down'},mp:{remaining:1,state:'down'}});
  assert.deepEqual(R.advanceRound(c),{hp:{remaining:0,state:'terminal'},mp:{remaining:0,state:'terminal'}});
  for(const key of ['hp','mp']){assert.throws(()=>R.rescue(c,key));assert.throws(()=>R.heal(c,key,1));}
});
test('abaixo de -10 é terminal imediato nos dois status',()=>{
  for(const key of ['hp','mp']){const c=character();R.damage(c,key,c.status[key]+11);assert.equal(R.state(c,key),'terminal');assert.equal(c.rounds[key],0);assert.throws(()=>R.rescue(c,key));}
});
test('PE concede exatamente uma ação extra e não pode ficar negativo',()=>{
  const c=character('sobrevivente');assert.deepEqual(R.spendPE(c),{spent:1,extraActions:1});assert.equal(c.status.pe,0);assert.throws(()=>R.spendPE(c));
  const down=character('sobrevivente');R.damage(down,'hp',20);assert.throws(()=>R.spendPE(down));assert.equal(down.status.pe,1);
});
test('Figura Religiosa: bônus de PE, recuperação em sucesso e falha sem mudança',()=>{
  const c=character('vitima','Figura Religiosa',{sab:1});assert.equal(c.status.pe,1);R.spendPE(c);
  const fail=R.religiousRecovery(c,min);assert.equal(fail.passed,false);assert.equal(c.status.pe,0);
  const success=R.religiousRecovery(c,max);assert.equal(success.dt,9);assert.equal(success.roll.total,13);assert.equal(success.passed,true);assert.equal(c.status.pe,1);
  assert.throws(()=>R.religiousRecovery(c));assert.throws(()=>R.religiousRecovery(character('sobrevivente')));
});
test('Figura Religiosa: dado natural 12 sinalizado sem superar automaticamente DTE alta',()=>{
  const c=character('vingativo','Figura Religiosa',{sab:1});R.spendPE(c);const r=R.religiousRecovery(c,max);assert.equal(r.roll.critical,'success');assert.equal(r.passed,false);assert.equal(c.status.pe,2);
});
test('descanso rola PV/PM e usa apenas PE/PP informados; limita aos máximos',()=>{
  const c=character('vingativo');c.status={hp:10,mp:10,pe:0,pp:3};
  const first=R.resolveRest(c,{},min);assert.deepEqual(first,{dice:{hp:[1,1],mp:[1,1]},recovered:{hp:2,mp:2,pe:0,pp:0}});
  const second=R.resolveRest(c,{pe:99,pp:99},max);assert.deepEqual(second.recovered,{hp:16,mp:12,pe:2,pp:3});
  assert.deepEqual(c.status,{hp:28,mp:24,pe:2,pp:0});
});
test('descanso rejeita entradas inválidas ou personagem caído, sem mutação',()=>{
  const c=character();const before=structuredClone(c);assert.throws(()=>R.resolveRest(c,{pe:-1}));assert.throws(()=>R.resolveRest(c,{pp:1.5}));assert.deepEqual(c,before);
  R.damage(c,'mp',18);const down=structuredClone(c);assert.throws(()=>R.resolveRest(c));assert.deepEqual(c,down);
});
test('ajustes manuais limitam PE e PP, sem afetar os demais recursos',()=>{
  const c=character('sobrevivente');assert.equal(R.changeResource(c,'pe',100),0);assert.equal(R.changeResource(c,'pe',-100),-1);
  assert.equal(R.changeResource(c,'pp',100),4);assert.equal(R.changeResource(c,'pp',-100),-4);assert.equal(c.status.hp,20);assert.throws(()=>R.changeResource(c,'hp',1));
});
test('ficha antiga schema 1 continua funcionando sem migração',()=>{
  const old=JSON.parse(JSON.stringify(character('sobrevivente')));assert.equal(old.schema,1);
  R.damage(old,'hp',2);R.spendPE(old);R.resolveRest(old,{pe:1},min);assert.equal(old.status.hp,20);assert.equal(old.status.pe,1);
});

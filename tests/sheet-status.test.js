import test from 'node:test';
import assert from 'node:assert/strict';
import * as R from '../src/rules.js';
function char(rank='vitima',profession='Artista'){
  const c=R.blank(rank,'owner','test');Object.assign(c,{name:'Teste',profession,trait:'Herói',initiative:'mov'});return R.start(c);
}
test('quadradinhos ajustam o total diretamente sem rolar dados ou criar pânico',()=>{
  const c=char();R.setSheetResource(c,'mp',1);assert.equal(c.status.mp,1);assert.equal(c.status.pp,0);
  R.setSheetResource(c,'mp',99);assert.equal(c.status.mp,18);
  R.setSheetResource(c,'hp',0);assert.equal(R.state(c,'hp'),'down');
  R.setSheetResource(c,'hp',3);assert.equal(R.state(c,'hp'),'normal');assert.equal(c.status.hp,3);
});
test('cura manual aprovada pela mesa recupera a partir de zero se caído',()=>{
  for(const k of ['hp','mp']){const c=char();R.damage(c,k,c.status[k]+10);R.sheetHeal(c,k,1);assert.equal(c.status[k],1);assert.equal(R.state(c,k),'normal');assert.equal(c.rounds[k],0);}
});
test('cura manual normal respeita máximo e rejeita valores inválidos',()=>{
  const c=char();R.damage(c,'hp',4);R.sheetHeal(c,'hp',2);assert.equal(c.status.hp,10);R.sheetHeal(c,'hp',99);assert.equal(c.status.hp,12);
  for(const n of [0,-1,1.5,NaN,Infinity])assert.throws(()=>R.sheetHeal(c,'hp',n));
});
test('estado definitivo automático abaixo de -10 e manual após decisão da mesa',()=>{
  for(const k of ['hp','mp']){const c=char();R.setSheetResource(c,k,-10);assert.equal(R.state(c,k),'down');R.setSheetResource(c,k,-11);assert.equal(R.state(c,k),'terminal');assert.throws(()=>R.sheetHeal(c,k,1));assert.throws(()=>R.setSheetResource(c,k,2));
    const d=char();assert.throws(()=>R.markTerminal(d,k));R.damage(d,k,d.status[k]);R.markTerminal(d,k);assert.equal(R.state(d,k),'terminal');assert.equal(d.rounds[k],0);}
});
test('PE e PP ajustáveis sem exigir ação ou descanso na ficha',()=>{
  const c=char('sobrevivente');R.setSheetResource(c,'pe',0);assert.equal(c.status.pe,0);R.setSheetResource(c,'pe',99);assert.equal(c.status.pe,1);
  R.setSheetResource(c,'pp',99);assert.equal(c.status.pp,4);R.setSheetResource(c,'pp',-5);assert.equal(c.status.pp,0);
});
test('dano mental explícito aplica pânico, dano de pânico não aplica',()=>{
  const c=char();R.damage(c,'mp',9);assert.equal(c.status.pp,1);R.damage(c,'mp',9,{panic:true});assert.equal(c.status.pp,1);assert.equal(c.status.mp,0);
});

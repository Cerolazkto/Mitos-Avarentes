import test from 'node:test';
import assert from 'node:assert/strict';
import * as R from '../src/rules.js';
import * as C from '../src/conditions.js';
import * as S from '../src/sigils.js';
import * as X from '../src/expansions.js';
import * as I from '../src/inventory.js';
import * as W from '../src/weapons.js';
import * as E from '../src/equipment.js';
import * as B from '../src/body.js';
const character=(trait='Herói',profession='Figura Religiosa')=>{
 const c=R.blank('sobrevivente','owner','audit');Object.assign(c,{name:'Auditoria',trait,profession,initiative:'mov'});c.attributes.sab=1;c.attributes.for=2;return R.start(c);
};
const max=()=>.999;
test('DT conhecida: medo aumenta a dificuldade de sobrecarga e recuperação espiritual',()=>{
 const c=character();S.grant(c,'dor');c.status.pe=0;C.setCondition(c,'medo',1);
 const a=S.overload(c,'dor','ferimento-infindo',max);assert.equal(a.roll.total,13);assert.equal(a.dt,13);assert.equal(a.effectiveDT,14);assert.equal(a.passed,false);
 const b=R.religiousRecovery(c,max);assert.equal(b.effectiveDT,14);assert.equal(b.recovered,0);assert.equal(c.status.pe,0);
 C.setCondition(c,'medo',0);assert.equal(S.overload(c,'dor','ferimento-infindo',max).passed,true);assert.equal(R.religiousRecovery(c,max).recovered,1);
});
test('DT conhecida: exaustão e medo acumulam sem alterar DTE, humor modifica DTE base',()=>{
 const c=character();S.grant(c,'dor');C.setCondition(c,'humor',1);C.setCondition(c,'exaustao',2);C.setCondition(c,'medo',1);
 const a=S.overload(c,'dor','ferimento-infindo',max);assert.equal(a.dt,11);assert.equal(a.modifier,3);assert.equal(a.effectiveDT,14);assert.equal(a.passed,false);assert.equal(R.maxima(c).dte,11);
});
test('escolha inicial simultânea no mesmo personagem não concede dois sigilos',async()=>{
 const c=character('Religioso');const phrases=await Promise.all(['plenitude','materia'].map(id=>S.phraseFor(id)));
 const results=await Promise.allSettled(phrases.map(p=>S.chooseInitial(c,p)));assert.equal(results.filter(x=>x.status==='fulfilled').length,1);assert.equal(S.known(c).length,1);
});
test('integração: expansão arquivada, JSON, perda de membro, arma e bônus de espaço',()=>{
 const pack={schema:1,id:'hb-audit',name:'Auditoria',active:true,entries:[{id:'hb-audit-weapon',type:'weapon',name:'Arma de teste',category:'Corpo a corpo',minRank:'vitima',hands:2,space:2,damage:['1d6'],ammo:null},{id:'hb-audit-gear',type:'equipment',name:'Bolsa de teste',minRank:'sobrevivente',attr:null,skill:1,parts:['ra'],slot:'bag',effect:'Espaço',space:2}]};
 try{X.loadPacks([pack]);const c=character();E.buy(c,'hb-audit-gear','skills',R.RANKS[c.rank]);I.addUtility(c,'hb-audit-weapon','w');W.equipWeapon(c,'w','both');S.grant(c,'dor');const archived=X.changePacks(X.getPacks(),'GM','toggle',{id:pack.id});X.loadPacks(JSON.parse(JSON.stringify(archived)));const saved=JSON.parse(JSON.stringify(c));assert.equal(R.maxima(saved).util,6);assert.equal(W.rollDamage(saved,'w',0,true).total,6);B.setPart(saved,'ra','lost','',{gm:true,confirmed:true});assert.equal(R.maxima(saved).util,4);assert.equal(W.getWeapon(saved,'w')[0].hand,undefined);assert.throws(()=>W.equipWeapon(saved,'w','both'));assert.equal(I.usage(saved).utility,2);assert.deepEqual(S.known(saved),['dor']);assert.throws(()=>I.addUtility(saved,'hb-audit-weapon','w2'));}finally{X.loadPacks([]);}
});

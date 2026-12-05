import test from 'node:test';
import assert from 'node:assert/strict';
import * as R from '../src/rules.js';
import {PROFESSION_POWERS,TRAIT_POWERS} from '../src/power-catalog.js';
import {powerRollOptions,rollPower,initialItemRank} from '../src/power-rolls.js';
function character(profession,rank='vitima'){const c=R.blank(rank,'owner','id');Object.assign(c,{name:'Teste',profession,trait:'Herói',initiative:'mov'});return c;}
test('catálogo cobre todas as profissões e traços, com 61 habilidades',()=>{
  assert.deepEqual(Object.keys(PROFESSION_POWERS),Object.keys(R.PROFESSIONS));assert.deepEqual(Object.keys(TRAIT_POWERS),R.TRAITS);
  assert.equal(Object.values(PROFESSION_POWERS).flat().length,52);assert.equal(Object.values(TRAIT_POWERS).flat().length,9);
  for(const p of [...Object.values(PROFESSION_POWERS).flat(),...Object.values(TRAIT_POWERS).flat()]){assert.ok(p.name);assert.ok(p.description);}
  assert.match(TRAIT_POWERS.Religioso[1].description,/1 sigilo inicial/);assert.match(PROFESSION_POWERS.Veterinário[1].description,/animal selvagem/i);
});
test('Artista substitui perícia e atributo sem alterar a ficha',()=>{const c=character('Artista');c.attributes.men=2;c.skills.Artes=2;c.skills.Lábia=0;const before=structuredClone(c);const r=rollPower(c,'sub-0',()=>.5);assert.equal(r.bonus,3);assert.equal(r.dice.length,2);assert.equal(r.attribute,'men');assert.deepEqual(c,before);assert.equal(rollPower(c,'sub-1',()=>.5).bonus,3);});
test('Criminoso usa Crime nos dois atalhos',()=>{const c=character('Criminoso');c.attributes.mov=3;c.skills.Crime=1;for(const o of powerRollOptions(c)){const r=rollPower(c,o.id,()=>0);assert.equal(r.bonus,2);assert.equal(r.dice.length,3);}});
test('Desempregado e Estudante usam atributo da perícia substituta',()=>{for(const [p,attr] of [['Desempregado','men'],['Estudante','sab']]){const c=character(p);c.attributes[attr]=2;const r=rollPower(c,'sub-0',()=>.4);assert.equal(r.attribute,attr);assert.equal(r.dice.length,2);assert.equal(r.bonus,1);}});
test('Jornalista oferece cinco perícias temporárias, sem gastar pontos',()=>{for(const rank of Object.keys(R.RANKS)){const c=character('Jornalista',rank);c.journalistSkill='Lábia';const before=structuredClone(c);assert.equal(powerRollOptions(c).length,5);for(const o of powerRollOptions(c))assert.equal(rollPower(c,o.id,()=>.5).bonus,R.RANKS[rank].max);assert.deepEqual(c,before);assert.equal(R.skillValue(c,'Lábia'),1);}});
test('Ginasta aplica +2 só na rolagem escolhida',()=>{const c=character('Ginasta');c.skills.Hábil=2;assert.equal(rollPower(c,'ginasta',()=>.5).bonus,5);assert.equal(R.skillValue(c,'Hábil'),3);});
test('atalhos exclusivos não podem ser usados por outra profissão',()=>{assert.throws(()=>rollPower(character('Médico'),'ginasta'));assert.throws(()=>rollPower(character('Artista'),'journalist-Artes'));});
test('Herdeiro tem acesso inicial a uma patente acima sem exceder Vingativo',()=>{assert.equal(initialItemRank(character('Herdeiro')),'sobrevivente');assert.equal(initialItemRank(character('Herdeiro','sobrevivente')),'vingativo');assert.equal(initialItemRank(character('Herdeiro','vingativo')),'vingativo');assert.equal(initialItemRank(character('Artista')),'vitima');});

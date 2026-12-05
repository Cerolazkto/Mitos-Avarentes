import {testBonus} from './equipment.js';
import {lostSkill, effectiveSkill, dtModifiers} from './conditions.js';
import {RANKS, SKILLS, skillValue, skillCap, bonusSkill, rollTest} from './rules.js';
// Atalhos voluntários: a mesa controla quando a habilidade está disponível.
const substitutions = {
  Artista: [['Lábia com Artes','Artes'],['Salvar de enlouquecendo com Artes','Artes']],
  Criminoso: [['Hábil com Crime','Crime'],['Furtividade com Crime','Crime']],
  Desempregado: [['Investigação com Redes Sociais','Redes Sociais']],
  Estudante: [['Investigação adicional com Estudos','Estudos']]
};
const journalist = ['Lábia','Investigação','Enganação','Artes','Estudos'];
export function powerRollOptions(c){
  const opts=(substitutions[c.profession]||[]).map(([label,skill],i)=>({id:`sub-${i}`,label,skill,mode:'normal'}));
  if(c.profession==='Jornalista')for(const skill of journalist)opts.push({id:`journalist-${skill}`,label:`${skill} no máximo`,skill,mode:'max'});
  if(c.profession==='Ginasta')opts.push({id:'ginasta',label:'Hábil +2',skill:'Hábil',mode:'plus2'});
  return opts;
}
export function rollPower(c,id,rng=Math.random){
  const option=powerRollOptions(c).find(o=>o.id===id);
  if(!option)throw Error('Habilidade indisponível.');
  const attribute=SKILLS[option.skill];
  const base=skillValue(c,option.skill);
  const raw=Math.min(skillCap(c,option.skill),c.skills[option.skill]+(bonusSkill(c)===option.skill?1:0));
  const effective=option.mode==='normal'?base:effectiveSkill(c,option.skill,option.mode==='max'?skillCap(c,option.skill):raw+2);
  return {...rollTest(c.attributes[attribute],effective+(lostSkill(c,option.skill)?0:testBonus(c,option.skill)),rng),attribute,label:option.label,dtModifiers:dtModifiers(c,{attribute,skill:option.skill})};
}
// Reservado para o catálogo de itens. Herdeiro só amplia acesso inicial.
export function initialItemRank(c){
  const ranks=Object.keys(RANKS),index=ranks.indexOf(c.rank);
  if(index<0)throw Error('Patente inválida.');
  return ranks[Math.min(ranks.length-1,index+(c.profession==='Herdeiro'?1:0))];
}

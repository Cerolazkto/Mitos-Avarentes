// Anatomia e estados físicos. Direita/esquerda são do personagem, visto de frente.
export const PARTS=[
 ['head','Cabeça','M130 10 C110 10 103 27 108 48 Q111 65 122 70 L122 79 L138 79 L138 70 Q149 65 152 48 C157 27 150 10 130 10Z'],
 ['eyeR','Olho direito','M115 38 Q120 33 125 38 Q120 43 115 38Z','head'],['eyeL','Olho esquerdo','M135 38 Q140 33 145 38 Q140 43 135 38Z','head'],
 ['torso','Torso','M99 86 L121 79 L139 79 L161 86 L151 166 L109 166Z'],
 ['ra','Braço direito','M99 86 Q84 83 77 101 L67 139 L88 145 L107 99Z'],['la','Braço esquerdo','M161 86 Q176 83 183 101 L193 139 L172 145 L153 99Z'],
 ['rf','Antebraço direito','M67 141 L88 147 L73 194 L55 188Z','ra'],['lf','Antebraço esquerdo','M193 141 L172 147 L187 194 L205 188Z','la'],
 ['rh','Mão direita','M55 190 L73 196 L67 216 L58 225 L49 217 L46 208Z','rf'],['lh','Mão esquerda','M205 190 L187 196 L193 216 L202 225 L211 217 L214 208Z','lf'],
 ['rl','Perna direita','M109 168 L129 168 L124 228 L111 301 L85 301 L94 226Z'],['ll','Perna esquerda','M151 168 L131 168 L136 228 L149 301 L175 301 L166 226Z'],
 ['rp','Pé direito','M85 303 L111 303 L110 322 L77 322 Q70 318 85 303Z','rl'],['lp','Pé esquerdo','M149 303 L175 303 Q190 318 183 322 L150 322Z','ll']
].map(([id,name,path,parent])=>({id,name,path,parent}));
export const PART_BY_ID=Object.fromEntries(PARTS.map(p=>[p.id,p]));
export const BODY_STATES={normal:'Intacta',injured:'Lesionada',permanent:'Lesão permanente',disabled:'Incapacitada',lost:'Perdida'};
export const ownState=(c,id)=>c.body?.[id]?.state??'normal';
export function partState(c,id){const p=PART_BY_ID[id];if(!p)return 'normal';const parent=p.parent&&partState(c,p.parent),own=ownState(c,id);return parent==='lost'||own==='lost'?'lost':parent==='disabled'||own==='disabled'?'disabled':own;}
export const usable=(c,id)=>!['lost','disabled'].includes(partState(c,id));
export const handAvailable=(c,hand)=>hand==='both'?usable(c,'rh')&&usable(c,'lh'):hand==='right'?usable(c,'rh'):hand==='left'?usable(c,'lh'):false;
export function reconcileHands(c){for(const e of c.inventory?.utility??[])if(e.hand&&!handAvailable(c,e.hand))delete e.hand;if(!handAvailable(c,'left')&&!handAvailable(c,'right'))delete c.useKnuckles;}
export function setPart(c,id,state,note='',{gm=false,confirmed=false}={}){
 if(!Object.hasOwn(PART_BY_ID,id)||!Object.hasOwn(BODY_STATES,state))throw Error('Região ou estado inválido.');
 if(id==='head'||id==='torso'){if(state==='lost'||state==='disabled')throw Error('Região vital: resolva na mesa.');}
 note=String(note??'').trim();if(note.length>180)throw Error('Anotação de até 180 caracteres.');
 const old=ownState(c,id),locked=x=>['permanent','disabled','lost'].includes(x);
 if((locked(old)||locked(state))&&(!gm||(old!==state&&!confirmed)))throw Error('Somente o mestre pode confirmar ou alterar uma consequência permanente.');
 c.body??={};if(state==='normal'&&!note)delete c.body[id];else c.body[id]={state,...(note?{note}:{})};reconcileHands(c);
}

import {createClient} from '@supabase/supabase-js';
import {normalizeSupabaseUrl} from '../src/remote-db.js';
import {criarQuadro} from './quadro.js';
const url=normalizeSupabaseUrl(import.meta.env.VITE_SUPABASE_URL),chave=String(import.meta.env.VITE_SUPABASE_ANON_KEY??'').trim();
let quadro=null;
if(url&&chave){
  quadro=criarQuadro(createClient(url,chave,{auth:{persistSession:false,autoRefreshToken:false}}));
  quadro.iniciar();
  addEventListener('visibilitychange',()=>{if(!document.hidden)quadro.ler().catch(()=>{});});
}
window.placarPronto(quadro);

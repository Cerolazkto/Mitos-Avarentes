import { defineConfig, loadEnv } from 'vite';
import { isSecretSupabaseKey } from './scripts/check-supabase-key.mjs';
export default defineConfig(({mode})=>{
  const env={...loadEnv(mode,process.cwd(),'VITE_'),...process.env};
  if(isSecretSupabaseKey(env.VITE_SUPABASE_ANON_KEY))throw new Error('VITE_SUPABASE_ANON_KEY contém uma chave SECRETA do Supabase. Use a chave publishable (sb_publishable_...) ou anon. Apague a chave secreta no painel do Supabase se ela já foi publicada.');
  const url=String(env.VITE_SUPABASE_URL??'').trim();
  if(url){let host='';try{host=new URL(url).hostname;}catch{}if(!host||/(^|\.)supabase\.com$/i.test(host))throw new Error('VITE_SUPABASE_URL deve ser a Project URL (https://SEU-PROJETO.supabase.co), não o link do painel. Veja em Project Settings → API (ou Data API).');}
  return {base:'./',build:{rollupOptions:{input:['index.html','placar/index.html']}},optimizeDeps:{include:['@owlbear-rodeo/sdk']},server:{cors:{origin:['https://www.owlbear.rodeo','https://owlbear.rodeo']}},preview:{cors:true}};
});

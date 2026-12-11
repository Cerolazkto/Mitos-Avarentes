import { defineConfig, loadEnv } from 'vite';
import { isSecretSupabaseKey } from './scripts/check-supabase-key.mjs';
export default defineConfig(({mode})=>{
  const env={...loadEnv(mode,process.cwd(),'VITE_'),...process.env};
  if(isSecretSupabaseKey(env.VITE_SUPABASE_ANON_KEY))throw new Error('VITE_SUPABASE_ANON_KEY contém uma chave SECRETA do Supabase. Use a chave publishable (sb_publishable_...) ou anon. Apague a chave secreta no painel do Supabase se ela já foi publicada.');
  return {base:'./',optimizeDeps:{include:['@owlbear-rodeo/sdk']},server:{cors:{origin:['https://www.owlbear.rodeo','https://owlbear.rodeo']}},preview:{cors:true}};
});

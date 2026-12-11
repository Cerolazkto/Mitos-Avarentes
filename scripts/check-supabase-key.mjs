// Impede que uma chave secreta do Supabase entre no JavaScript publicado.
export function isSecretSupabaseKey(key){
  const k=String(key??'').trim();
  if(!k)return false;
  if(k.startsWith('sb_secret_'))return true;
  const parts=k.split('.');
  if(parts.length===3){
    try{return JSON.parse(Buffer.from(parts[1].replace(/-/g,'+').replace(/_/g,'/'),'base64').toString('utf8')).role==='service_role';}catch{return false;}
  }
  return false;
}

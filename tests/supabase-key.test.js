import test from 'node:test';
import assert from 'node:assert/strict';
import {isSecretSupabaseKey} from '../scripts/check-supabase-key.mjs';
const jwt=role=>['e30',Buffer.from(JSON.stringify({role})).toString('base64url'),'x'].join('.');
test('chave do Supabase: bloqueia chaves secretas e aceita as públicas',()=>{
  assert.equal(isSecretSupabaseKey('sb_secret_abc'),true);
  assert.equal(isSecretSupabaseKey(jwt('service_role')),true);
  assert.equal(isSecretSupabaseKey('sb_publishable_abc'),false);
  assert.equal(isSecretSupabaseKey(jwt('anon')),false);
  assert.equal(isSecretSupabaseKey(''),false);
});

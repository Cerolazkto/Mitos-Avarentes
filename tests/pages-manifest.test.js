import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,readFileSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
test('manifesto Pages preserva o ícone PNG e resolve URLs no subdiretório',()=>{
 const dir=mkdtempSync(join(tmpdir(),'mitos-pages-'));
 try{
  mkdirSync(join(dir,'dist'));const manifest=JSON.parse(readFileSync(new URL('../public/manifest.json',import.meta.url),'utf8'));
  writeFileSync(join(dir,'dist','manifest.json'),JSON.stringify(manifest));
  const base='https://example.github.io/Mitos-Avarentes/';
  execFileSync(process.execPath,[fileURLToPath(new URL('../scripts/pages-manifest.mjs',import.meta.url)),base],{cwd:dir});
  const published=JSON.parse(readFileSync(join(dir,'dist','manifest.json'),'utf8'));
  assert.equal(published.icon,base+'icon.png');assert.equal(published.action.icon,published.icon);assert.equal(published.action.popover,base);assert.equal(published.version,manifest.version);assert.equal(published.action.width,manifest.action.width);
 }finally{rmSync(dir,{recursive:true,force:true});}
});

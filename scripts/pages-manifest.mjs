import {readFile,writeFile} from 'node:fs/promises';
const url=process.argv[2];if(!url)throw Error('Informe a URL base publicada.');
const base=new URL(url.replace(/\/$/,'')+'/');const p='dist/manifest.json';const m=JSON.parse(await readFile(p,'utf8'));
// Resolve manifest paths within the repository's Pages subdirectory.
const resolve=path=>new URL(path.replace(/^\/+/,''),base).href;
m.icon=resolve(m.icon);m.action.icon=resolve(m.action.icon);m.action.popover=resolve(m.action.popover);
await writeFile(p,JSON.stringify(m,null,2));

import { defineConfig } from 'vite';
export default defineConfig({base:'./',optimizeDeps:{include:['@owlbear-rodeo/sdk']},server:{cors:{origin:['https://www.owlbear.rodeo','https://owlbear.rodeo']}},preview:{cors:true}});

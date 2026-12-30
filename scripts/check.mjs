import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import YAML from 'yaml';
const p=YAML.parse(fs.readFileSync('src/data/project.yaml','utf8'));
assert.equal(p.areas.length,8);
const ids=new Set();
const phaseIds=new Set();
for(const a of p.areas){
 assert(Array.isArray(a.phases));
 for(const phase of a.phases){
  assert(phase.id&&phase.title&&phase.status&&!phaseIds.has(phase.id));phaseIds.add(phase.id);
  assert(Number.isInteger(phase.start)&&Number.isInteger(phase.end)&&phase.start>=1&&phase.end>=phase.start);
  if(phase.progress!==undefined)assert(typeof phase.progress==='number'&&phase.progress>=0&&phase.progress<=100);
 }
 assert(fs.existsSync('dist/lavori/'+a.id+'/index.html'));
 for(const d of a.decisions){
  assert(!ids.has(d.id),'Codice duplicato: '+d.id);ids.add(d.id);
  assert(d.title&&d.details&&d.open&&d.zones.length&&d.status);
  if(d.image)assert(fs.existsSync('dist/images/'+d.image));
 }
}
const repo=(process.env.GITHUB_REPOSITORY || 'dgiovannelli/Casale-terraferma-').split('/')[1];
const base='/'+repo+'/';
function list(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?list(path.join(dir,e.name)):[path.join(dir,e.name)]);}
const pages=list('dist').filter(p=>p.endsWith('.html'));
const allIds=new Map();
for(const file of pages){const html=fs.readFileSync(file,'utf8');allIds.set(file,new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])));}
let refs=0;
for(const file of pages){
 let html=fs.readFileSync(file,'utf8');assert(!/€|\bEUR\b|\b(preventiv[oi]|mutuo|rogito|codice fiscale)\b/i.test(html),'Contenuto non pubblico in '+file);
 for(const [,value] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)){
  if(!value.startsWith(base)&&!value.startsWith('#'))continue;
  const u=new URL(value,'https://test.invalid'+base+file.slice(5).replace(/index\.html$/,''));
  let pth='dist/'+decodeURIComponent(u.pathname.slice(base.length));
  if(pth.endsWith('/'))pth+='index.html';
  assert(fs.existsSync(pth),'Link mancante: '+value+' in '+file);
  if(u.hash && pth.endsWith('.html'))assert(allIds.get(pth)?.has(decodeURIComponent(u.hash.slice(1))),'Ancora mancante: '+value);
  refs++;
 }
}
console.log(pages.length+' pagine, '+ids.size+' schede, '+refs+' riferimenti interni verificati');

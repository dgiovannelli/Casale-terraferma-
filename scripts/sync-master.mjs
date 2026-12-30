// Run locally with a private JSON export of the four master tabs (row 5 headers).
// Never commit the export; only the generated public YAML is meant for GitHub.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import YAML from 'yaml';

const [input,revision,version] = process.argv.slice(2);
assert(input&&/^\d{4}-\d{2}-\d{2}$/.test(revision??''), 'Uso: node scripts/sync-master.mjs /percorso/privato.json AAAA-MM-GG [versione]');
const master=JSON.parse(fs.readFileSync(input,'utf8'));
const path='src/data/project.yaml';
const current=YAML.parse(fs.readFileSync(path,'utf8'));
const headers={
 Progetto:['ID macroarea','Titolo','Colore','Sintesi','Prerequisiti'],
 Scelte:['ID','Macroarea ID','Titolo','Zone (separate da ;)','Stato','Intento','Dettagli','Da definire','Materiale','Colore','Immagine sito','Pubblica','Link prodotto pubblico'],
 Gantt:['ID fase','Macroarea ID','Attività','Mese inizio','Durata mesi','Stato','Avanzamento %','Pubblica']
};
function rows(name){
 const list=master[name];assert(Array.isArray(list)&&JSON.stringify(list[0])===JSON.stringify(headers[name]),`Intestazioni non valide: ${name}`);
 return list.slice(1).filter(row=>row.some(v=>v!==''&&v!==null&&v!==undefined));
}
const nonempty=(...v)=>v.every(x=>typeof x==='string'&&x.trim());
const hex=x=>typeof x==='string'&&/^#[a-fA-F0-9]{6}$/.test(x);
const yes=x=>{assert(x==='Sì'||x==='No'||x===''||x===undefined,`Valore Pubblica non valido: ${x}`);return x==='Sì'};
const areas=rows('Progetto').map(([id,title,color,summary,prerequisites])=>{
 assert(nonempty(id,title,summary,prerequisites)&&hex(color),`Macroarea incompleta: ${id}`);
 return {id,title,color,summary,prerequisites,phases:[],decisions:[]};
});
assert.deepEqual(areas.map(a=>a.id).sort(),current.areas.map(a=>a.id).sort(),'Le macroaree esistenti devono restare identificabili');
const byId=new Map(areas.map(a=>[a.id,a]));
const decisionIds=new Set(),phaseIds=new Set();
for(const [id,areaId,title,zones,status,intent,details,open,material,swatch,image,publish,productLink] of rows('Scelte')){
 assert(nonempty(id)&&!decisionIds.has(id),`ID scheda mancante o duplicato: ${id}`);decisionIds.add(id);
 if(!yes(publish))continue;
 assert(byId.has(areaId)&&nonempty(title,zones,status,intent,details,open),`Scheda incompleta: ${id}`);
 assert(['Indirizzo condiviso','Da validare','Da decidere','Approvato','Superato'].includes(status),`Stato non valido: ${id}`);
 const d={id,title,zones:zones.split(';').map(s=>s.trim()).filter(Boolean),status,intent,details,open};assert(d.zones.length);
 if(material)d.material=material;
 if(swatch){assert(hex(swatch));d.swatch=swatch;}
 if(image){assert(/^[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp|svg)$/.test(image)&&fs.existsSync('public/images/'+image),`Immagine pubblica assente: ${id}`);d.image=image;}
 if(productLink){const link=new URL(productLink);assert(link.protocol==='https:',`Link prodotto non valido: ${id}`);d.links=[{label:material||'Scheda prodotto',url:link.href}];}
 byId.get(areaId).decisions.push(d);
}
for(const [id,areaId,title,start,duration,status,progress,publish] of rows('Gantt')){
 assert(nonempty(id)&&!phaseIds.has(id),`ID fase mancante o duplicato: ${id}`);phaseIds.add(id);
 if(!yes(publish))continue;
 assert(byId.has(areaId)&&nonempty(title,status)&&Number.isInteger(start)&&Number.isInteger(duration)&&start>=1&&duration>=1,`Fase non valida: ${id}`);
 assert(['Indicativo','Pianificato','In corso','Concluso','Sospeso'].includes(status),`Stato fase non valido: ${id}`);
 const phase={id,title,start,end:start+duration-1,status};
 if(progress!==''&&progress!==undefined&&progress!==null){assert(typeof progress==='number'&&progress>=0&&progress<=100,`Avanzamento non valido: ${id}`);phase.progress=progress;}
 byId.get(areaId).phases.push(phase);
}
// Documenti is deliberately not copied: only individually reviewed public derivatives
// are added to public/ and pages, never private Drive URLs or folder contents.
const output={version:version??current.version,revision,title:current.title,areas};
const yaml=YAML.stringify(output,{lineWidth:0});
assert(!/drive\.google\.com|docs\.google\.com|€|\bEUR\b|\b(preventiv[oi]|mutuo|rogito|codice fiscale)\b/i.test(yaml),'Possibile contenuto riservato: rivedere il master');
fs.writeFileSync(path,yaml);
console.log(`${areas.length} macroaree, ${areas.reduce((n,a)=>n+a.decisions.length,0)} schede pubbliche, ${areas.reduce((n,a)=>n+a.phases.length,0)} fasi pubbliche`);

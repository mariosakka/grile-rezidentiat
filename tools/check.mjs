// Verifică questions.js: node tools/check.mjs
import {readFileSync} from 'node:fs';
const ALL=new Function(readFileSync(new URL('../questions.js',import.meta.url),'utf8')+';return ALL')();
const FIELDS=['id','type','book','chapter','question','options','answer','explanation','page','sim'];
const SOURCE=/conform (textului|cărții|manualului|capitolului)|potrivit textului|(prezentat|descris|menționat)\S* în (text|carte|capitol|tabel|figur)/i;
const ids=new Set(),errors=[];
ALL.forEach((q,n)=>{
  const bad=m=>errors.push(`grila ${q.id??'fără id, poziția '+(n+1)}: ${m}`);
  try{
    if(!Number.isInteger(q.id)||ids.has(q.id))bad('id lipsă, invalid sau repetat');
    ids.add(q.id);
    const extra=Object.keys(q).filter(k=>!FIELDS.includes(k));
    if(extra.length)bad('câmpuri necunoscute: '+extra);
    if(!q.book?.trim()||!q.chapter?.trim()||!q.question?.trim())bad('carte, capitol sau enunț lipsă');
    if(q.options.map(o=>o.key).join('')!='ABCDE')bad('trebuie exact variantele A–E, în ordine');
    if(new Set(q.options.map(o=>o.text.trim().toLowerCase())).size!=5||q.options.some(o=>!o.text.trim()))bad('variante goale sau identice');
    const a=q.answer.join('');
    if(!/^A?B?C?D?E?$/.test(a))bad('answer: chei A–E, o singură dată, în ordine alfabetică');
    if(q.type=='single'?a.length!=1:q.type=='multi'?a.length<2||a.length>4:true)bad('type sau numărul de răspunsuri nu se potrivesc');
    if(q.sim!==undefined&&![1,2,3].includes(q.sim))bad('sim trebuie să fie 1, 2, 3 sau absent');
    if(!q.explanation?.trim()||!Number.isInteger(q.page))bad('explicație sau pagină lipsă');
    const text=[q.question,q.explanation,...q.options.map(o=>o.text)].join('\n');
    if(/[şţŞŢ\uFFFD]/.test(text))bad('folosește ș și ț cu virgulă');
    if(SOURCE.test(text))bad('pomenește sursa în enunț, variante sau explicație');
  }catch(e){bad('structură greșită: '+e.message)}
});
for(const n of [1,2,3]){ // tiparul simulărilor aleatorii vine de aici
  const s=ALL.filter(q=>q.sim==n),cs=s.filter(q=>q.type=='single').length;
  if(cs!=50||s.length!=200)errors.push(`simularea ${n}: ${cs} CS din ${s.length} grile, trebuie 50 din 200`);
}
if(!ALL.length)errors.push('nu există nicio grilă');
console.log(errors.length?errors.join('\n'):`OK: ${ALL.length} grile`);
process.exitCode=errors.length?1:0;

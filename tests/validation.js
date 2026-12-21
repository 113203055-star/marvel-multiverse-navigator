// 本機：node tests/validation.js。完整 JSON Schema 檢查請另用 Draft 2020-12 驗證器。
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const id=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const text=v=>typeof v==='string'&&v.trim().length>0;
const assertID=(v,label)=>assert.ok(typeof v==='string'&&id.test(v),'Invalid ID '+label+': '+v);
const allowedStatus = v=>v && (v.status==='verified'||(v.status==='disputed'&&text(v.note)));
function validate({universes,relationships}){
 assert.ok(Array.isArray(universes)&&Array.isArray(relationships),'Expected arrays');
 const uniq=(list,label)=>{const s=new Set();for(const r of list){assertID(r.id,label);assert.ok(!s.has(r.id),'Duplicate '+label+' '+r.id);s.add(r.id)}return s};
 const ids=uniq(universes,'universe ID');uniq(relationships,'relationship ID');
 function sources(r){
  assert.ok(Array.isArray(r.sources)&&r.sources.length>0,'Missing sources '+r.id);
  const ss=uniq(r.sources,'source ID');for(const s of r.sources){assert.ok(text(s.title)&&text(s.citation)&&['S','A','B'].includes(s.tier),'Invalid source '+s.id);if(s.url!==undefined)assert.ok(['https:','http:'].includes(new URL(s.url).protocol),'Unsafe URL')}
  return ss;
 }
 for(const u of universes){
  assert.ok(text(u.name_zh)&&text(u.name_en)&&text(u.summary)&&['comics','mcu','films','games'].includes(u.media),'Invalid universe '+u.id);
  assert.ok(allowedStatus(u.verification),'Nonpublic or unexplained disputed data '+u.id);const ss=sources(u);
  assert.ok(Array.isArray(u.designations),'Missing designations '+u.id);
  for(const d of [...u.designations,...(u.first_appearance?[u.first_appearance]:[])])assert.ok(Array.isArray(d.source_ids)&&d.source_ids.length&&d.source_ids.every(s=>ss.has(s)),'Invalid source references '+u.id);
 }
 const edges=new Set();
 for(const r of relationships){
  assert.ok(ids.has(r.source_universe_id)&&ids.has(r.target_universe_id)&&r.source_universe_id!==r.target_universe_id,'Invalid relation endpoints '+r.id);
  assert.ok(['character','event','branch','adaptation','other'].includes(r.type)&&['directed','undirected'].includes(r.direction)&&text(r.description)&&allowedStatus(r.verification),'Invalid relationship '+r.id);
  sources(r);
  const pair=[r.source_universe_id,r.target_universe_id];if(r.direction==='undirected')pair.sort();const k=[r.direction,r.type,...pair].join('|');assert.ok(!edges.has(k),'Duplicate relation edge '+r.id);edges.add(k);
 }
 return {universes:universes.length,relationships:relationships.length};
}
module.exports={validate};
if(require.main===module){
 const read=n=>JSON.parse(fs.readFileSync(path.join(__dirname,'../data',n+'.json'),'utf8'));
 const data={universes:read('universes'),relationships:read('relationships')};console.log('PASS',validate(data));
 assert.throws(()=>validate({...data,universes:[...data.universes,data.universes[0]]}),/Duplicate universe ID/);
 const bad={...data.relationships[0],target_universe_id:'missing-universe'};
 assert.throws(()=>validate({...data,relationships:[bad]}),/Invalid relation endpoints/);
 console.log('PASS negative tests: duplicate ID, invalid relationship');
}

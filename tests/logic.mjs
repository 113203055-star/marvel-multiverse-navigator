// Run from project root: node tests/logic.mjs
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {loadData,matching,related,detailURL,safeExternal} from '../js/data.js';
// Use the same loader as the site, mapping its data-file fetches to local bytes.
const originalFetch=globalThis.fetch;
globalThis.fetch=async url=>new Response(await readFile(url),{status:200,headers:{'Content-Type':'application/json'}});
const data=await loadData();
assert.equal(data.universes.length,23);assert.equal(data.relationships.length,25);
assert.deepEqual(matching(data.universes,'6160').map(u=>u.id),['comics-earth-6160']);
assert.deepEqual(new Set(matching(data.universes,'616').map(u=>u.id)),new Set(['comics-earth-616','mcu-main']));
assert.ok(matching(data.universes,'Ultimate').length>=2);
assert.equal(matching(data.universes,'Maker').length,2);
assert.ok(matching(data.universes,'蜘蛛人').length>=3);
assert.deepEqual(matching(data.universes,' MAKER '),matching(data.universes,'Maker'));
assert.equal(matching(data.universes,'','comics').length,16);
assert.equal(matching(data.universes,'maker','comics').length,2);
assert.equal(matching(data.universes,'maker','games').length,0);
assert.equal(matching(data.universes,'no-such-universe').length,0);
assert.equal(matching(data.universes,'','all').length,23);
assert.equal(data.byId.get('not-found'),undefined);
for (const [q,id] of [['295','comics-earth-295'],['928','comics-earth-928'],['1048','games-earth-1048'],['10005','films-earth-10005'],['838','mcu-earth-838']]) {
  assert.ok(matching(data.universes,q).some(u=>u.id===id),q);
}
assert.equal(matching(data.universes,'','games').length,1);
assert.equal(matching(data.universes,'','mcu').length,2);
assert.equal(matching(data.universes,'','films').length,4);
for (const u of data.universes) {
  assert.ok(related(data,u.id).length>0,u.id+' has no relation');
  assert.ok(related(data,u.id).every(r=>r.other && data.byId.has(r.other.id)),u.id);
}
assert.ok(related(data,'games-earth-1048').some(r=>r.other.id==='comics-earth-616'));
const links=related(data,'comics-earth-6160');
assert.equal(links.length,2);assert.ok(links.every(r=>data.byId.has(r.other.id)));
const maker=links.find(r=>r.relation.type==='character');assert.equal(maker.outgoing,false);assert.equal(maker.other.id,'comics-earth-1610');
assert.equal(related(data,'comics-earth-1610').find(r=>r.relation.type==='character').outgoing,true);
assert.equal(detailURL(maker.other),'universe.html?id=comics-earth-1610');
assert.equal(safeExternal('javascript:alert(1)'),null);assert.equal(safeExternal('https://example.com'),'https://example.com/');
const fixture={...data.universes[0],id:'test-only-fixture',name_zh:'測試資料',designations:[],verification:{status:'verified'}};
const pending={...fixture,id:'pending-test',verification:{status:'pending'}};
globalThis.fetch=async url=>new Response(JSON.stringify(String(url).endsWith('universes.json')?[...data.universes,fixture,pending]:[...data.relationships,{...data.relationships[0],id:'broken',target_universe_id:'unknown'}]));
const extended=await loadData();
assert.equal(extended.universes.length,24);assert.equal(extended.relationships.length,25);assert.ok(extended.byId.has(fixture.id));assert.equal(matching(extended.universes,'測試資料').length,1);assert.ok(!extended.byId.has('pending-test'));
globalThis.fetch=originalFetch;
console.log('PASS: load, exact designations, English/Chinese keywords, case/space, media AND search, no match, detail lookup, bidirectional relation, safe URL, append fixture, exclude pending and invalid relationship.');

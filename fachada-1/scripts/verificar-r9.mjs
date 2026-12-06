import assert from 'node:assert/strict';
import {inventorySlots,practiceResult,createPhotoGallery} from '../src/hud-apps.js';
import {newProgress,consumeItem} from '../src/game-ui.js';
const s=newProgress();s.items.push('Agua','Agua','Galletas');
assert.equal(inventorySlots(s.items).length,12);assert.equal(inventorySlots(s.items).find(i=>i.name==='Agua').count,2);
assert(consumeItem(s,'Agua'));assert.equal(inventorySlots(s.items).find(i=>i.name==='Agua').count,1);
assert.deepEqual(practiceResult([{correct:1},{correct:0}],[1,1]),{score:1,total:2,percent:50});
const g=createPhotoGallery(2);assert(!g.add('https://example.com'));assert(g.add('data:image/png;base64,AAAA'));g.add('data:image/png;base64,BBBB');g.add('data:image/png;base64,CCCC');assert.equal(g.list().length,2);assert.equal(g.list()[0].url,'data:image/png;base64,CCCC');g.remove(g.list()[0]);assert.equal(g.list().length,1);g.clear();assert.equal(g.list().length,0);
console.log('R9: inventario, examen y galería OK.');

import assert from 'node:assert/strict';
import {newProgress,restoreProgress,serializeProgress,progressStats,visitFloor,consumeItem} from '../src/game-ui.js';
import {createCampusSession,purchaseVirtual,openCampusAction,VIRTUAL_PRODUCTS} from '../src/interaction-core.js';
const p=newProgress();assert.equal(p.credits,12);assert(visitFloor(p,0));assert(!visitFloor(p,0));assert(!visitFloor(p,6));p.completed.add('network');p.completed.add('code');visitFloor(p,1);assert.equal(progressStats(p).level,2);assert.equal(progressStats(p).xp,100);
assert(purchaseVirtual(p,VIRTUAL_PRODUCTS.drink[0]));assert.equal(p.credits,10);assert(consumeItem(p,'Agua'));assert(!consumeItem(p,'Agua'));assert.deepEqual(restoreProgress(serializeProgress(p)),p);
const invalid=restoreProgress({credits:-50,items:['invalid'],theme:'evil',visited:[-1,0,0,6],completed:['fake','network']});assert.equal(invalid.credits,0);assert.deepEqual(invalid.items,[]);assert.equal(invalid.theme,'blue');assert.equal(invalid.visited.size,1);assert.equal(invalid.completed.size,1);
const s=createCampusSession();let args;const panel={open(...v){args=v;}};openCampusAction(panel,s,{kind:'activity',activity:'network',title:'Reto'});args[3](0);assert.equal(s.credits,15);assert.equal(progressStats(s).xp,40);openCampusAction(panel,s,{kind:'activity',activity:'network',title:'Reto'});args[3](0);assert.equal(s.credits,15);assert.equal(progressStats(s).xp,40);
console.log('Fase 4: créditos, mochila, progreso, niveles, guardado y recompensa única OK.');

import {HUD_REVISION,hudObjective} from '../src/game-ui.js';assert.equal(HUD_REVISION,'HUD-F4-R43');const hud=newProgress();assert.equal(hudObjective(hud,'Individual').total,6);assert.equal(hudObjective(hud,'Multijugador').total,6);hud.completed.add('network');assert.equal(hudObjective(hud,'Individual').done,1);assert.notEqual(hudObjective(hud,'Individual').title,'Reto de redes');console.log('R43: objetivos reales por modo y progreso conservado.');

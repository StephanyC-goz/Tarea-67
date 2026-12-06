import assert from 'node:assert/strict';
import {RACE_POINTS,OBBY_POINTS,advanceGate,raceProgress,upgradeCost,safeProgress,canLand} from '../src/arcade-rules.js';
assert.equal(OBBY_POINTS.length,9);
assert.equal(advanceGate(0,0,-20),1);assert.equal(advanceGate(1,0,-20),1);
assert.equal(advanceGate(1,20,-20),2);
assert.equal(raceProgress(6).lap,2);assert.equal(raceProgress(11).finished,true);
assert(canLand(OBBY_POINTS[0],0,0,3,1));assert(!canLand(OBBY_POINTS[0],9,0,3,1));
assert.equal(upgradeCost(0),8);assert.equal(safeProgress({coins:-5,upgrade:9}).coins,0);assert.equal(safeProgress({upgrade:9}).upgrade,5);
console.log('R10: reglas de plataformas, vueltas, progreso y mejoras OK.');

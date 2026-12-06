import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as THREE from 'three';
import { PYRAMID_DEFAULT_FLOORS, PYRAMID_MAX_FLOORS, PYRAMID_MIN_FLOORS, clampPyramidFloorCount } from '../src/floor-config.js';
import { buildPiramideSENATI } from '../src/piramide-senati.js';
import { DEFAULT_LEVEL_HEIGHT } from '../src/ev52-layout.js';

const read = path => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');

assert.equal(PYRAMID_MIN_FLOORS, 3);
assert.equal(PYRAMID_DEFAULT_FLOORS, 8);
assert.equal(PYRAMID_MAX_FLOORS, 8);
assert.equal(clampPyramidFloorCount(undefined), 8);
assert.equal(clampPyramidFloorCount('6'), 6);
assert.equal(clampPyramidFloorCount(99), 8);
assert.equal(clampPyramidFloorCount(1), 3);
assert.equal(clampPyramidFloorCount('no-es-un-numero'), 8);

const editor = read('src/editor.js');
const recorrido = read('src/recorrer.js');
const simulator = read('src/simulator.js');
const multiplayer = read('multiplayer-valery.php');
const index = read('index.php');
const packageJson = read('package.json');

assert.match(editor, /clampPyramidFloorCount\(appearance\.floorCount\)/);
assert.match(editor, /floors\.length>=\(isPyramid\?PYRAMID_MAX_FLOORS:2\)/);
assert.match(editor, /count=clampPyramidFloorCount\(count\)/);
assert.match(editor, /floorCount:PYRAMID_DEFAULT_FLOORS/);
assert.match(editor, /length:PYRAMID_DEFAULT_FLOORS/);
assert.match(editor, /Escaleras conectan las \$\{PYRAMID_DEFAULT_FLOORS\} plantas/);
assert.match(recorrido, /totalFloors=kind==='piramide'\?PYRAMID_DEFAULT_FLOORS:1/);
assert.match(recorrido, /clampPyramidFloorCount\(app\.floorCount\)/);
assert.match(simulator, /levels:clampPyramidFloorCount\(appearance\.floorCount\)/);
assert.match(multiplayer, /WORLD_PYRAMID_FLOORS = 8/);
assert.match(multiplayer, /WORLD_PYRAMID_LAST_FLOOR = WORLD_PYRAMID_FLOORS - 1/);
assert.match(multiplayer, /levels:WORLD_PYRAMID_FLOORS/);
assert.match(multiplayer, /Math\.min\(WORLD_PYRAMID_FLOORS-1/);
assert.match(multiplayer, /f<WORLD_PYRAMID_FLOORS/);
assert.match(multiplayer, /\$seatPattern='\/\^\[0-' \. WORLD_PYRAMID_LAST_FLOOR/);
assert.match(multiplayer, /<option value="7">Piso 8<\/option>/);
assert.match(index, /8 pisos · aulas · 2 escaleras · 2 ascensores didácticos/);
assert.match(packageJson, /verificar-ocho-pisos\.mjs/);

const ctx = new Proxy({}, { get: (target, key) => target[key] ?? (() => {}) });
globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ctx }) };

const scene = new THREE.Group();
const building = buildPiramideSENATI(scene, {
  width: 56,
  depth: 38,
  levelHeight: DEFAULT_LEVEL_HEIGHT,
  levels: PYRAMID_DEFAULT_FLOORS,
  mode: 'recorrido',
  roofVisible: true
});
const floorGroups = building.interior.children.filter(child => child.name.startsWith('Planta '));
assert.equal(floorGroups.length, PYRAMID_DEFAULT_FLOORS);
assert.equal(building.floorWallBoxes.length, PYRAMID_DEFAULT_FLOORS);
assert.equal(building.stairsByFloor(PYRAMID_DEFAULT_FLOORS - 1).length, 2);
assert.equal(building.elevatorsByFloor(PYRAMID_DEFAULT_FLOORS - 1).length, 2);
assert.equal(building.ground.stairs.length, 2);
assert.equal(building.ground.elevators.length, 2);
assert.equal(building.roof.visible, true);

console.log('Ocho pisos: límites compartidos, editor, recorrido, simulador, multijugador, dos escaleras y dos ascensores OK.');

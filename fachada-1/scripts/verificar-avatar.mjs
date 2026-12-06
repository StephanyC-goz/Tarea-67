import assert from 'node:assert/strict';
import { DEFAULT_AVATAR_PROFILE, normalizeAvatarProfile } from '../src/avatar-profile.js';
import { createAvatarRig } from '../src/avatar-core.js';

const safe = normalizeAvatarProfile({
  model: 'hacker', skin: 'url(javascript:alert(1))', hairStyle: 'unknown',
  expression: 'evil', eyeSize: 'huge', outfit: 'admin', heightScale: 99,
  shirtColor: '#123456', pantColor: '#abcdef', shoeColor: '#fedcba'
});
assert.equal(safe.model, DEFAULT_AVATAR_PROFILE.model);
assert.equal(safe.skin, DEFAULT_AVATAR_PROFILE.skin);
assert.equal(safe.hairStyle, DEFAULT_AVATAR_PROFILE.hairStyle);
assert.equal(safe.expression, DEFAULT_AVATAR_PROFILE.expression);
assert.equal(safe.eyeSize, DEFAULT_AVATAR_PROFILE.eyeSize);
assert.equal(safe.outfit, DEFAULT_AVATAR_PROFILE.outfit);
assert.equal(safe.heightScale, 1.12);
assert.equal(safe.shirtColor, '#123456');

const rig = createAvatarRig({ profile: DEFAULT_AVATAR_PROFILE });
assert(rig.root.isGroup);
assert(rig.body.children.length >= 8);
assert.equal(rig.limbs.length, 4);
const applied = rig.applyProfile({
  model: 'female', hairStyle: 'ponytail', expression: 'wink',
  skin: '#e9b28b', hair: '#6945c9', eye: '#4f7bb3',
  outfit: 'casual', shirtColor: '#8b3246', pantColor: '#233e69',
  shoeColor: '#ffffff', heightScale: 1.08
});
assert.equal(applied.model, 'female');
assert.equal(rig.profile.hairStyle, 'ponytail');
assert.equal(rig.profile.heightScale, 1.08);
assert.equal(rig.uniform.color.getHexString(), '8b3246');
rig.animate(1 / 60, { speed: 2.2, grounded: true, gesture: 'wave' });
rig.animate(1 / 60, { speed: 0, grounded: false, airborne: true, jumpVelocity: 2 });
assert(Number.isFinite(rig.limbs[1].rotation.x));
rig.root.traverse(o => o.geometry?.dispose?.());
console.log('Avatar: normalización segura, rig articulado, personalización y animaciones OK.');

import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { DEFAULT_AVATAR_PROFILE, normalizeAvatarProfile } from './avatar-profile.js';

const smooth = (current, target, rate, dt) => current + (target - current) * (1 - Math.exp(-rate * Math.max(0, dt)));

export function createAvatarRig({ profile = DEFAULT_AVATAR_PROFILE, addSeatLeg = null } = {}) {
  const root = new THREE.Group();
  root.name = 'Avatar SENATI · perfil personalizado';
  const body = new THREE.Group();
  root.add(body);

  const material = (color, roughness = .78) => new THREE.MeshStandardMaterial({ color, roughness });
  const skin = material('#d6a486');
  const uniform = material('#1760ac');
  const pants = material('#263b52');
  const shoe = material('#17212f');
  const hair = material('#362b28');
  const eyeWhite = material('#fffaf2');
  const iris = material('#5f4433', .48);
  const pupil = material('#111820', .35);
  const brow = material('#362b28');
  const mouthMaterial = material('#8e554f', .65);
  uniform.userData.senatiSurface = 'fabric';
  pants.userData.senatiSurface = 'fabric';

  function box(parent, w, h, d, x, y, z, mat, cast = true) {
    const radius = Math.max(.003, Math.min(w, h, d) * .16);
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, radius), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = cast;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function ball(parent, mat, sx, sy, sz, x, y, z, cast = true) {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 14), mat);
    mesh.scale.set(sx, sy, sz);
    mesh.position.set(x, y, z);
    mesh.castShadow = cast;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  box(body, .43, .57, .245, 0, 1.14, 0, uniform);
  const collar = box(body, .15, .045, .025, 0, 1.43, -.125, material('#e8eff8'), false);
  const badge = new THREE.Group();
  body.add(badge);
  box(badge, .085, .085, .012, .125, 1.25, -.128, material('#f4f7fb'), false);
  box(badge, .045, .012, .006, .125, 1.25, -.136, material('#1760ac'), false);
  box(badge, .012, .045, .006, .125, 1.25, -.137, material('#1760ac'), false);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(.07, .085, .13, 16), skin);
  neck.position.set(0, 1.47, 0);
  neck.castShadow = true;
  body.add(neck);

  const headPivot = new THREE.Group();
  headPivot.position.y = 1.63;
  body.add(headPivot);
  const head = box(headPivot, .31, .34, .285, 0, 0, 0, skin);
  ball(headPivot, skin, .045, .075, .035, -.165, -.025, 0);
  ball(headPivot, skin, .045, .075, .035, .165, -.025, 0);
  ball(headPivot, skin, .025, .035, .028, 0, -.025, -.151);
  const eyeL = ball(headPivot, eyeWhite, .039, .047, .018, -.073, .035, -.145, false);
  const eyeR = ball(headPivot, eyeWhite, .039, .047, .018, .073, .035, -.145, false);
  const irisL = ball(headPivot, iris, .018, .026, .012, -.073, .031, -.161, false);
  const irisR = ball(headPivot, iris, .018, .026, .012, .073, .031, -.161, false);
  const pupilL = ball(headPivot, pupil, .009, .016, .007, -.073, .031, -.171, false);
  const pupilR = ball(headPivot, pupil, .009, .016, .007, .073, .031, -.171, false);
  const browL = box(headPivot, .075, .014, .018, -.073, .092, -.145, brow, false);
  const browR = box(headPivot, .075, .014, .018, .073, .092, -.145, brow, false);
  const mouth = box(headPivot, .055, .018, .014, 0, -.105, -.15, mouthMaterial, false);
  const hairGroup = new THREE.Group();
  headPivot.add(hairGroup);

  function clearHair() {
    for (const child of [...hairGroup.children]) {
      child.traverse(o => o.geometry?.dispose?.());
      hairGroup.remove(child);
    }
  }
  function makeHair(style) {
    clearHair();
    ball(hairGroup, hair, .17, .095, .155, 0, .145, .012);
    if (style === 'fade') {
      box(hairGroup, .055, .095, .245, -.135, .045, .015, hair);
      box(hairGroup, .055, .095, .245, .135, .045, .015, hair);
      box(hairGroup, .27, .045, .19, 0, .205, -.025, hair);
    } else if (style === 'crew') {
      box(hairGroup, .29, .055, .25, 0, .19, .01, hair);
    } else if (style === 'spiky') {
      for (const [x, y, z, rz] of [[-.12,.205,-.04,-.22],[-.06,.23,-.03,-.12],[0,.25,-.025,0],[.07,.23,-.03,.12],[.13,.20,-.02,.22]]) {
        const spike = new THREE.Mesh(new THREE.ConeGeometry(.045, .13, 7), hair);
        spike.position.set(x, y, z);
        spike.rotation.z = rz;
        spike.castShadow = true;
        hairGroup.add(spike);
      }
    } else if (style === 'long' || style === 'ponytail') {
      box(hairGroup, .075, .31, .105, -.135, -.105, .035, hair);
      box(hairGroup, .075, .31, .105, .135, -.105, .035, hair);
      box(hairGroup, .285, .31, .075, 0, -.11, .115, hair);
      if (style === 'ponytail') {
        const tail = new THREE.Mesh(new THREE.CapsuleGeometry(.052, .25, 5, 10), hair);
        tail.position.set(0, -.29, .18);
        tail.rotation.x = -.22;
        tail.castShadow = true;
        hairGroup.add(tail);
      }
    } else {
      box(hairGroup, .28, .065, .075, 0, .085, -.125, hair);
    }
  }

  function makeArm(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * .285, 1.39, 0);
    body.add(pivot);
    ball(pivot, uniform, .085, .09, .085, 0, -.015, 0);
    box(pivot, .135, .30, .15, 0, -.17, 0, uniform);
    const forearm = new THREE.Group();
    forearm.position.y = -.31;
    pivot.add(forearm);
    box(forearm, .115, .22, .13, 0, -.105, -.005, skin);
    ball(forearm, skin, .065, .065, .06, 0, -.225, -.005);
    return pivot;
  }
  function makeLeg(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * .115, .87, 0);
    body.add(pivot);
    box(pivot, .17, .45, .185, 0, -.225, 0, pants);
    box(pivot, .17, .23, .185, 0, -.555, 0, pants);
    box(pivot, .215, .11, .29, 0, -.69, -.045, shoe);
    if (addSeatLeg) addSeatLeg(THREE, pivot, box, .18, .71, .19, pants, shoe);
    return pivot;
  }

  const limbs = [makeArm(-1), makeArm(1), makeLeg(-1), makeLeg(1)];
  let currentProfile = normalizeAvatarProfile(profile);
  let phase = 0;
  let blinkClock = 0;
  const eyeBase = [eyeL.scale.y, eyeR.scale.y];
  const irisBase = [irisL.scale.y, irisR.scale.y];
  const pupilBase = [pupilL.scale.y, pupilR.scale.y];

  function applyExpression() {
    const expression = currentProfile.expression;
    mouth.scale.set(.055, expression === 'surprised' ? .052 : expression === 'neutral' ? .012 : expression === 'serious' ? .01 : .022, .014);
    browL.rotation.z = expression === 'serious' ? -.15 : expression === 'surprised' ? -.19 : .035;
    browR.rotation.z = expression === 'serious' ? .15 : expression === 'surprised' ? .19 : -.035;
    eyeL.visible = eyeR.visible = irisL.visible = irisR.visible = pupilL.visible = pupilR.visible = true;
    if (expression === 'wink') {
      eyeL.scale.y = .006;
      irisL.visible = pupilL.visible = false;
    } else {
      eyeL.scale.y = eyeBase[0];
      irisL.visible = pupilL.visible = true;
    }
    eyeR.scale.y = eyeBase[1];
    irisL.scale.y = irisBase[0];
    irisR.scale.y = irisBase[1];
    pupilL.scale.y = pupilBase[0];
    pupilR.scale.y = pupilBase[1];
  }

  function applyProfile(next) {
    currentProfile = normalizeAvatarProfile(next);
    skin.color.set(currentProfile.skin);
    hair.color.set(currentProfile.hair);
    iris.color.set(currentProfile.eye);
    uniform.color.set(currentProfile.shirtColor);
    pants.color.set(currentProfile.pantColor);
    shoe.color.set(currentProfile.shoeColor);
    root.scale.setScalar(currentProfile.heightScale);
    body.scale.x = currentProfile.model === 'female' ? .96 : 1;
    head.scale.x = currentProfile.model === 'female' ? .97 : 1.03;
    badge.visible = currentProfile.outfit === 'senati';
    collar.visible = currentProfile.outfit === 'senati';
    makeHair(currentProfile.hairStyle);
    const eyeFactor = currentProfile.eyeSize === 'small' ? .84 : currentProfile.eyeSize === 'large' ? 1.16 : 1;
    eyeL.scale.x = .039 * eyeFactor;
    eyeR.scale.x = .039 * eyeFactor;
    irisL.scale.x = .018 * eyeFactor;
    irisR.scale.x = .018 * eyeFactor;
    pupilL.scale.x = .009 * eyeFactor;
    pupilR.scale.x = .009 * eyeFactor;
    applyExpression();
    return currentProfile;
  }

  function animate(dt, options = {}) {
    const speed = Math.max(0, Number(options.speed) || 0);
    const grounded = options.grounded !== false;
    const airborne = !!options.airborne;
    const gesture = options.gesture || '';
    const seated = !!options.seated;
    phase += Math.max(0, dt) * (speed > 2.5 ? 10.5 : 7);
    const swing = grounded && speed > .08 ? Math.min(.72, speed * .11) * Math.sin(phase) : 0;
    const targets = [swing, -swing, -swing, swing];
    limbs[0].rotation.z = limbs[1].rotation.z = 0;
    if (airborne) {
      const falling = Number(options.jumpVelocity) < 0;
      targets[0] = targets[1] = falling ? -.22 : -.58;
      targets[2] = falling ? .10 : .45;
      targets[3] = falling ? .10 : -.32;
    }
    if (seated) {
      targets[0] = targets[1] = .28;
      targets[2] = targets[3] = 0;
    }
    if (gesture === 'wave' || gesture === 'raise') {
      targets[1] = -2.5;
      limbs[1].rotation.z = gesture === 'wave' ? .35 + Math.sin(phase * 2) * .4 : .2;
    } else if (gesture === 'clap') {
      targets[0] = targets[1] = -1.1;
      limbs[0].rotation.z = -.7 + Math.sin(phase * 2) * .3;
      limbs[1].rotation.z = .7 - Math.sin(phase * 2) * .3;
    } else if (gesture === 'dance') {
      targets[0] = Math.sin(phase);
      targets[1] = -Math.sin(phase);
      limbs[0].rotation.z = -.5;
      limbs[1].rotation.z = .5;
    }
    const rate = airborne ? 12 : 14;
    for (let i = 0; i < limbs.length; i++) limbs[i].rotation.x = smooth(limbs[i].rotation.x, targets[i], rate, dt);
    body.scale.y = smooth(body.scale.y, options.crouched ? .76 : 1, 14, dt);
    headPivot.rotation.x = smooth(headPivot.rotation.x, options.crouched ? .08 : Math.sin(phase * .18) * .012, 10, dt);
    hairGroup.rotation.x = Math.sin(phase - .6) * (speed > 2.5 ? .075 : speed > .1 ? .035 : .009);
    blinkClock += Math.max(0, dt);
    const blink = blinkClock % 4.3 < .12 && blinkClock > .25 ? .12 : 1;
    if (currentProfile.expression !== 'wink') {
      eyeL.scale.y = eyeBase[0] * blink;
      irisL.scale.y = irisBase[0] * blink;
      pupilL.scale.y = pupilBase[0] * blink;
    }
    eyeR.scale.y = eyeBase[1] * blink;
    irisR.scale.y = irisBase[1] * blink;
    pupilR.scale.y = pupilBase[1] * blink;
  }

  applyProfile(currentProfile);
  return { root, body, uniform, pants, shoe, skin, hair, limbs, applyProfile, animate, get profile() { return { ...currentProfile }; } };
}

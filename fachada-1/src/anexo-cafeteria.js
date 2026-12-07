import * as THREE from 'three';

/**
 * Anexo académico posterior a la cafetería.
 * Es una ampliación virtual de ambientación, no un plano arquitectónico real.
 */
export function buildCafeRearAnnex({root, X, Z, group, box, beam, surface, mat, board}) {
  // La plazoleta une el nuevo bloque con la puerta posterior de la cafetería.
  surface('Plazoleta posterior de cafetería · adoquín', -68.55, 2.05, 18.0, 15.0, 0, 'tile');
  surface('Piso interior del bloque complementario', -68.45, 2.05, 10.62, 8.72, 0, 'concrete');
  surface('Galería entre cafetería y bloque académico', -61.32, 2.05, 4.42, 3.58, 0, 'tile');

  const block = group('Bloque académico posterior a cafetería', X(-68.45), 0, Z(2.05));
  block.userData.photoReference = 'CAFETERIA-R13';
  block.userData.visualRevision = 'CAFE-REAR-ANNEX-R1';
  block.userData.walkableInterior = true;

  const white = mat('#e3e5e1', .91);
  const pale = mat('#c9c5b9', .94);
  const blue = mat('#174a91', .88);
  const blueDark = mat('#123462', .87);
  const concrete = mat('#8b8981', .96);
  const frame = mat('#303a41', .48, .42);
  const steel = mat('#aeb7b9', .37, .62);
  const timber = mat('#a98159', .78);
  const deskTop = mat('#c9c4b9', .78);
  const dark = mat('#252d32', .76);
  const seat = mat('#31547a', .82);
  const green = mat('#477344', .95);
  const soil = mat('#665a48', .98);
  const yellow = mat('#d9ad4b', .88);
  const glass = new THREE.MeshPhysicalMaterial({
    color: '#b8d0d2', roughness: .18, metalness: .04,
    transparent: true, opacity: .34, depthWrite: false,
    side: THREE.DoubleSide, clearcoat: .55
  });
  for (const m of [white, pale, blue, blueDark, concrete, frame, steel, timber, deskTop, dark, seat, green, soil, yellow]) {
    m.userData.senatiAuthored = true;
  }
  glass.userData.senatiAuthored = true;

  function part(name, w, h, d, x, y, z, material, solid = false, parent = block) {
    const o = box(parent, X(w), h, Z(d), X(x), y, Z(z), material, solid);
    o.name = name;
    return o;
  }
  function beamLocal(a, b, radius = .035, material = steel, parent = block) {
    return beam(parent,
      [X(a[0]), a[1], Z(a[2])],
      [X(b[0]), b[1], Z(b[2])],
      radius, material);
  }

  // Volumen de dos plantas, orientado hacia la salida posterior de la cafetería (+X).
  part('Muro posterior del bloque académico', .24, 6.20, 9.0, -5.38, 3.10, 0, white, true);
  part('Muro lateral norte del bloque', 10.76, 6.20, .24, 0, 3.10, -4.50, white, true);
  part('Muro lateral sur del bloque', 10.76, 6.20, .24, 0, 3.10, 4.50, white, true);

  // Fachada acristalada con acceso central libre.
  part('Zócalo azul fachada anexo', .24, .58, 9.0, 5.38, .29, 0, blueDark, true);
  part('Franja azul entre niveles anexo', .24, .24, 9.0, 5.38, 3.08, 0, blue, true);
  part('Dintel blanco fachada anexo', .24, .42, 9.0, 5.38, 5.98, 0, white, true);
  for (const z of [-4.50, -1.36, 1.36, 4.50]) {
    part('Columna vertical fachada anexo', .28, 5.54, .28, 5.38, 2.77, z, blue, true);
  }

  // Ventanales inferiores y superiores: permiten ver el mobiliario interior.
  for (const z of [-2.82, 2.82]) {
    part('Cristal de recepción fachada posterior', .055, 2.36, 2.12, 5.52, 1.77, z, glass, true);
    for (const side of [-1, 1]) {
      part('Marco vertical cristal inferior', .085, 2.48, .055, 5.55, 1.77, z + side * 1.08, frame);
    }
    for (const y of [.60, 2.94]) part('Travesaño cristal inferior', .085, .06, 2.18, 5.55, y, z, frame);
  }
  for (const z of [-2.82, 0, 2.82]) {
    part('Cristal superior bloque académico', .052, 1.52, 2.05, 5.52, 4.62, z, glass);
    for (const side of [-1, 1]) {
      part('Marco vertical ventana superior', .075, 1.62, .055, 5.55, 4.62, z + side * 1.04, frame);
    }
    for (const y of [3.84, 5.40]) part('Travesaño ventana superior', .075, .06, 2.10, 5.55, y, z, frame);
  }

  // Puertas automáticas representadas abiertas, con un vano central despejado.
  part('Jamba izquierda acceso bloque', .11, 2.55, .10, 5.48, 1.275, -1.30, steel);
  part('Jamba derecha acceso bloque', .11, 2.55, .10, 5.48, 1.275, 1.30, steel);
  for (const side of [-1, 1]) {
    const z = side * .94;
    part('Hoja de vidrio automática bloque', .045, 2.28, .54, 5.55, 1.14, z, glass);
    for (const dz of [-.26, .26]) part('Perfil de puerta automática', .065, 2.34, .045, 5.59, 1.17, z + dz, frame);
    part('Manija de acero de puerta', .10, .25, .035, 5.64, 1.16, z - side * .18, steel);
  }

  // Entrepiso, cubierta y remates superiores.
  part('Losa de entrepiso del bloque', 10.60, .18, 8.72, 0, 3.05, 0, concrete);
  part('Cubierta plana azul del bloque', 11.0, .24, 9.34, 0, 6.34, 0, blueDark);
  part('Parapeto posterior de cubierta', 10.9, .46, .18, 0, 6.66, -4.60, white);
  part('Parapeto lateral norte', .18, .46, 9.1, -5.42, 6.66, 0, white);
  part('Parapeto lateral sur', .18, .46, 9.1, 5.42, 6.66, 0, white);
  part('Remate azul superior frontal', .18, .20, 9.10, 5.43, 6.66, 0, blue);

  // Rótulo principal orientado hacia la cafetería.
  const sign = board(block, 'SENATI\nSERVICIOS ACADÉMICOS', X(5.10), .76, X(5.57), 5.66, Z(0), '#174a91', Math.PI / 2);
  sign.name = 'Rótulo SENATI bloque posterior de cafetería';
  const smallSign = board(block, 'ESTUDIO · ORIENTACIÓN · APOYO', X(3.80), .34, X(5.58), 3.48, Z(0), '#263e5b', Math.PI / 2);
  smallSign.name = 'Rótulo de servicios académicos';

  // Recepción de planta baja.
  part('Mostrador de recepción bloque', 1.18, .92, 2.00, 3.55, .46, 0, timber, true);
  part('Cubierta del mostrador recepción', 1.27, .075, 2.10, 3.55, .96, 0, blueDark);
  part('Monitor de recepción', .10, .36, .52, 3.18, 1.18, -.18, dark);
  part('Base monitor recepción', .24, .045, .20, 3.18, 1.00, -.18, steel);
  part('Panel interior informativo', .06, 1.06, 2.30, -5.19, 1.95, 0, blue);
  const interiorLabel = board(block, 'INFORMACIÓN\nATENCIÓN AL ESTUDIANTE', .92, .62, X(-5.13), 2.25, Z(0), '#174a91', Math.PI / 2);
  interiorLabel.name = 'Panel de atención al estudiante del anexo';

  // Dos mesas de consulta y puestos de computadora en la planta baja.
  for (const z of [-2.42, 2.42]) {
    part('Mesa de consulta planta baja', 1.72, .075, .82, -.55, .78, z, deskTop, true);
    part('Monitor puesto de consulta', .085, .38, .55, -.22, 1.04, z, dark);
    part('Teclado puesto de consulta', .42, .035, .15, .18, .84, z, dark);
    part('CPU puesto de consulta', .28, .48, .34, -1.55, .27, z, steel);
    part('Silla puesto de consulta', .52, .12, .50, 1.00, .48, z, seat, true);
    part('Respaldo silla consulta', .10, .52, .50, 1.22, .78, z, seat);
    for (const dx of [-.18, .18]) part('Pata silla consulta', .045, .44, .045, 1.00 + dx, .22, z, frame);
  }

  // Estanterías, archivadores y vegetación interior.
  for (const z of [-2.65, 2.65]) {
    part('Estantería de recursos académicos', .48, 2.10, 1.65, -4.70, 1.05, z, blueDark, true);
    for (const y of [.48, .94, 1.40, 1.86]) {
      part('Bandeja estantería académica', .53, .035, 1.72, -4.69, y, z, steel);
      for (let i = 0; i < 5; i++) {
        part('Libro de consulta', .22, .28, .12, -4.65, y + .16, z - .65 + i * .32, i % 2 ? timber : pale);
      }
    }
  }

  // Escalera interior de ambientación hacia la planta alta.
  for (let i = 0; i < 9; i++) {
    const rise = .32 * (i + 1);
    part('Peldaño escalera interior anexo', .39, rise, 1.00, -3.76 + (i + .5) * .39, rise / 2, -3.48, concrete);
    part('Nariz metálica escalera interior', .39, .035, 1.03, -3.76 + (i + .5) * .39, rise + .012, -3.48, yellow);
  }
  beamLocal([-3.85, .20, -4.05], [-.15, 3.05, -4.05], .035, steel);
  beamLocal([-3.85, .20, -2.90], [-.15, 3.05, -2.90], .035, steel);

  // Área de trabajo visible desde los ventanales de la segunda planta.
  for (const z of [-2.55, 2.55]) {
    part('Mesa laboratorio planta alta', 1.82, .075, .90, -.55, 3.88, z, deskTop);
    for (const side of [-1, 1]) {
      part('Monitor laboratorio planta alta', .075, .38, .52, -.20, 4.16, z + side * .18, dark);
      part('Silla laboratorio planta alta', .50, .11, .48, 1.00, 3.58, z + side * .45, seat);
    }
    part('Archivador planta alta', .48, 1.65, 1.45, -4.68, 4.00, z, blue);
  }
  for (const z of [-3.25, 0, 3.25]) {
    part('Luminaria lineal planta alta', .90, .045, .22, 1.25, 5.80, z, pale);
  }
  for (const z of [-2.9, 2.9]) {
    part('Luminaria plafón planta baja', .88, .045, .22, 1.60, 2.91, z, pale);
  }

  // Equipos discretos de ventilación sobre la azotea.
  for (const z of [-2.85, 2.85]) {
    part('Unidad exterior de ventilación', 1.00, .48, .72, -3.85, 6.70, z, steel);
    for (let i = 0; i < 5; i++) part('Rejilla unidad de ventilación', .035, .32, .74, -4.25 + i * .19, 6.70, z, dark);
  }

  // Galería techada que une el nuevo bloque con la puerta abierta de la cafetería.
  const passage = group('Galería cubierta entre cafetería y bloque posterior', X(-61.32), 0, Z(2.05));
  passage.userData.photoReference = 'CAFETERIA-R13';
  function passagePart(name, w, h, d, x, y, z, material, solid = false) {
    const o = box(passage, X(w), h, Z(d), X(x), y, Z(z), material, solid);
    o.name = name;
    return o;
  }
  passagePart('Cubierta galería posterior', 4.25, .16, 3.62, 0, 3.12, 0, blueDark);
  passagePart('Viga frontal galería posterior', 4.20, .16, .18, 0, 2.98, 1.68, blue);
  passagePart('Viga posterior galería posterior', 4.20, .16, .18, 0, 2.98, -1.68, blue);
  for (const x of [-1.78, 1.78]) for (const z of [-1.48, 1.48]) {
    passagePart('Columna metálica galería posterior', .18, 2.96, .18, x, 1.48, z, steel, true);
  }
  for (const x of [-1.35, 0, 1.35]) {
    passagePart('Luminaria de galería posterior', .42, .045, .22, x, 3.015, 0, pale);
  }
  const passageSign = board(passage, 'BLOQUE ACADÉMICO', X(2.45), .42, X(0), 2.55, Z(1.78), '#174a91', Math.PI / 2);
  passageSign.name = 'Señal de galería posterior';

  // Jardines, bancas y luminarias: llenan el perímetro sin invadir el corredor.
  const garden = group('Jardines y mobiliario de plazoleta posterior', X(-68.55), 0, Z(2.05));
  garden.userData.photoReference = 'CAFETERIA-R13';
  function gardenPart(name, w, h, d, x, y, z, material, solid = false) {
    const o = box(garden, X(w), h, Z(d), X(x), y, Z(z), material, solid);
    o.name = name;
    return o;
  }
  const shrubGeo = new THREE.IcosahedronGeometry(.28, 1);
  for (const z of [-6.55, 6.55]) {
    gardenPart('Jardinera perimetral plazoleta', 4.15, .42, .82, -1.30, .21, z, concrete, true);
    gardenPart('Tierra jardinera plazoleta', 3.95, .055, .64, -1.30, .45, z, soil);
    for (let i = 0; i < 9; i++) {
      const bush = new THREE.Mesh(shrubGeo, green);
      bush.name = 'Arbusto ornamental plazoleta posterior';
      bush.position.set(X(-3.20 + i * .48), .72 + (i % 3) * .04, Z(z));
      bush.scale.set(.78, .75 + (i % 2) * .12, .78);
      bush.castShadow = true;
      garden.add(bush);
    }
  }
  for (const z of [-6.05, 6.05]) {
    gardenPart('Banca exterior plazoleta', 1.90, .12, .58, 2.10, .48, z, timber, true);
    for (const x of [1.42, 2.78]) gardenPart('Pata banca exterior plazoleta', .11, .43, .48, x, .22, z, frame);
    gardenPart('Respaldo banca exterior plazoleta', .10, .48, .58, 3.02, .74, z, seat);
  }
  for (const [x, z] of [[-7.15, -5.7], [-7.15, 5.7], [7.0, -5.7], [7.0, 5.7]]) {
    beam(garden, [X(x), .15, Z(z)], [X(x), 4.15, Z(z)], .055, frame);
    beam(garden, [X(x), 4.05, Z(z)], [X(x + .42), 4.20, Z(z)], .035, steel);
    gardenPart('Difusor farola plazoleta', .52, .12, .32, x + .46, 4.20, z, pale);
  }
  const access = new THREE.Group();
  access.name = 'Información de bloque académico posterior';
  access.position.set(X(-62.30), .02, Z(2.05));
  access.userData.campusAction = {
    kind: 'info',
    title: 'Bloque académico posterior',
    body: 'Espacio virtual de apoyo al estudiante con recepción, puestos de consulta y área de trabajo. Su distribución es una propuesta de ambientación, no un plano oficial.',
    range: 1.55,
    priority: -2
  };
  root.add(access);
}

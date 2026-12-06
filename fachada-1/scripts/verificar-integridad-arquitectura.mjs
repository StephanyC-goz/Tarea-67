import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const protectedFiles = [
  'piramide-senati.js',
  'senati-atrio.js',
  'exterior-campus.js',
  'ev52-layout.js',
  'navigation.js',
  'exterior-navigation.js',
  'scene-models.js'
];

let failed = false;
for (const name of protectedFiles) {
  const activePath = resolve(repoRoot, 'fachada-1/src', name);
  const backupPath = resolve(repoRoot, '_respaldo_jose/fachada-1/src', name);
  try {
    const active = readFileSync(activePath);
    const backup = readFileSync(backupPath);
    if (!active.equals(backup)) {
      failed = true;
      console.error(`[FAIL] ${name}: el archivo activo difiere del respaldo protegido.`);
    } else {
      console.log(`[OK]   ${name}: coincide byte por byte con el respaldo.`);
    }
  } catch (error) {
    failed = true;
    console.error(`[FAIL] ${name}: no se pudo verificar (${error.message}).`);
  }
}

if (failed) {
  console.error('Integridad arquitectónica no aprobada. No continúes con esta entrega.');
  process.exitCode = 1;
} else {
  console.log(`Integridad arquitectónica aprobada: ${protectedFiles.length} archivos protegidos.`);
}

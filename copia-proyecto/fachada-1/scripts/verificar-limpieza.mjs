import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url)),get=f=>fs.readFileSync(resolve(root,f),'utf8');
for(const file of ['index.php','recorrer.php']){const html=get(file);assert(html.includes('href="VISTA_DIMENSIONES.html"'));assert(!/VISTA_DIMENSIONES_V\d+\.html/.test(html));}
assert(get('VISTA_DIMENSIONES.html').includes("'./assets/ev52-layout-public.js'"));
for(const name of ["INSTRUCCIONES_V4.md","INSTRUCCIONES_V5.md","INSTRUCCIONES_V6.md","INSTRUCCIONES_V7.md","INSTRUCCIONES_V8.md","INSTRUCCIONES_V9.md","INSTRUCCIONES_V10.md","INTERIORES_V11.md","LEEME_ACTUALIZACION_V17.txt","LEEME_V18_CORREGIDA.txt","LEEME_V20.txt","LEEME_INSTALACION.txt","VISTA_DIMENSIONES_V9.html","VISTA_PLANTA_1_V8.html","VISTA_DIMENSIONES_V10.html","referencias/V8_planta_trazado_previsualizacion.png","referencias/V9_planta_ampliada_previsualizacion.png","scripts/verificar-v5.cjs","scripts/verificar-v8.mjs","scripts/verificar-v9.mjs","scripts/verificar-posterior-v17.mjs","tools/build-posterior-v17.mjs"])assert(!fs.existsSync(resolve(root,name)),'Archivo antiguo: '+name);
for(const f of ['FACHADA_EXTERIOR.html','simulador.php','multiplayer-valery.php','login.php','registro.php','admin.php','api/scenarios.php','database/INSTALAR_TODO.sql','database/ACTUALIZAR_BD_EXISTENTE.sql','package-lock.json','public/assets/editor.js','public/assets/multiplayer-three.js','public/assets/recorrer.js','public/assets/simulator.js','referencias/ev52/plano_ev52_foto_1.jpg'])assert(fs.existsSync(resolve(root,f)),'Falta archivo activo: '+f);
console.log('Limpieza: visores, enlaces y archivos esenciales OK.');
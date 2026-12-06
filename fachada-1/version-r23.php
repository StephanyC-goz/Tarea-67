<?php
header('Content-Type: text/plain; charset=utf-8');header('Cache-Control: no-store, max-age=0');
echo "SENATI WORLD R23\n";
$source=__DIR__.'/src/exterior-campus.js';$entry=__DIR__.'/public/assets/multiplayer-three.js';
$src=is_file($source)?file_get_contents($source):'';$js=is_file($entry)?file_get_contents($entry):'';
echo 'Fuente Servicio Médico: '.(strpos($src,'MEDICAL-R23')!==false?'OK':'ANTIGUA O AUSENTE')."\n";
$found=false;preg_match_all('~["\'](\./chunks/[^"\']+\.js)["\']~',$js,$matches);
foreach(array_unique($matches[1]??[]) as $rel){$file=__DIR__.'/public/assets/'.substr($rel,2);if(is_file($file)&&strpos(file_get_contents($file),'MEDICAL-R23')!==false){$found=true;echo 'Modelo compilado: OK ('.basename($file).")\n";}}
if(!$found)echo "Modelo compilado: ANTIGUO O AUSENTE. Ejecuta npm run build.\n";
echo 'Motor: '.(is_file($entry)?substr(hash_file('sha256',$entry),0,20):'AUSENTE')."\n";
echo "Vista directa: FACHADA_EXTERIOR.html?v=R23&vista=medico\n";
echo "Juego: multiplayer-valery.php?v=R23\n";

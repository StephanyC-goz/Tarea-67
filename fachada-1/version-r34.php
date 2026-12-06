<?php
header('Content-Type: text/plain; charset=utf-8');header('Cache-Control: no-store');
echo "SENATI WORLD — Escalinata R34\n";
$entry=__DIR__.'/public/assets/multiplayer-three.js';
$source=__DIR__.'/src/exterior-campus.js';
$src=is_file($source)&&strpos(file_get_contents($source),'ESCALINATA-R34')!==false;
$ok=false;if(is_file($entry)){preg_match_all('~["\'](\./chunks/[^"\']+\.js)["\']~',file_get_contents($entry),$m);foreach($m[1] as $chunk){$f=dirname($entry).'/'.substr($chunk,2);if(is_file($f)&&strpos(file_get_contents($f),'ESCALINATA-R34')!==false)$ok=true;}}
echo 'Fuente: '.($src?'ESCALINATA-R34':'ANTIGUA O AUSENTE')."\n";
echo 'Modelo compilado: '.($ok?'ESCALINATA-R34':'ANTIGUO O AUSENTE')."\n";
echo $src&&$ok?"ESTADO: R34 LISTA\n":"ESTADO: ACTUALIZAR O COMPILAR\n";

<?php
header('Content-Type: text/plain; charset=utf-8');
header('Cache-Control: no-store, max-age=0, must-revalidate');
echo "SENATI WORLD - Diagnóstico de cafetería R30\n";
echo 'Carpeta del proyecto: '.basename(dirname(__DIR__))."\n";
$base=__DIR__.'/public/assets';
$entry=$base.'/multiplayer-three.js';
$src=__DIR__.'/src/exterior-campus.js';
function revision($file){if(!is_file($file))return 'AUSENTE';$body=file_get_contents($file);return preg_match('/CAFE-INTERIOR-R[0-9]+/',$body,$m)?$m[0]:'SIN MARCADOR';}
echo 'Fuente: '.revision($src)."\n";
$seen=[];$versions=[];$missing=[];
function visitAsset($file,$base,&$seen,&$versions,&$missing){
 if(isset($seen[$file]))return;$seen[$file]=true;
 if(!is_file($file)){$missing[]=basename($file);return;}
 $s=file_get_contents($file);
 if(preg_match_all('/CAFE-INTERIOR-R[0-9]+/',$s,$m))foreach(array_unique($m[0]) as $v)$versions[$v]=basename($file);
 if(preg_match_all('~["\'](\./(?:chunks/)?[^"\']+\.js)["\']~',$s,$m))foreach(array_unique($m[1]) as $rel){$next=dirname($file).'/'.substr($rel,2);if(strpos($rel,'./chunks/')===0)$next=$base.'/'.substr($rel,2);visitAsset($next,$base,$seen,$versions,$missing);}
}
visitAsset($entry,$base,$seen,$versions,$missing);
foreach($versions as $v=>$file)echo "Modelo compilado: $v ($file)\n";
if(!$versions)echo "Modelo compilado: AUSENTE O ANTIGUO\n";
if($missing)echo 'Recursos faltantes: '.implode(', ',$missing)."\n";
echo 'Motor: '.(is_file($entry)?substr(hash_file('sha256',$entry),0,20):'AUSENTE')."\n";
echo (revision($src)==='CAFE-INTERIOR-R30'&&isset($versions['CAFE-INTERIOR-R30'])&&!$missing?"ESTADO: R30 LISTA\n":"ESTADO: ACTUALIZAR O COMPILAR\n");
echo "Juego: multiplayer-valery.php?v=R30\nVista: FACHADA_EXTERIOR.html?v=R30&vista=interior-cafe\n";

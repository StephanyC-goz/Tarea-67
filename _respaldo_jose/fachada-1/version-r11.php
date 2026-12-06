<?php
declare(strict_types=1);
header('Content-Type: text/plain; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
echo "SENATI WORLD R11.2\n";
$checks=['src/game-ui.js'=>'R11.2','src/world-shop.js'=>'pack_tech','multiplayer-valery.php'=>'id="gameShop"'];
foreach($checks as $path=>$marker){$file=__DIR__.'/'.$path;$data=is_file($file)?file_get_contents($file):false;echo $path.': '.(is_string($data)&&strpos($data,$marker)!==false?'OK':'FALTA ACTUALIZAR')."\n";}
echo "Abre multiplayer-valery.php desde esta misma carpeta.\n";

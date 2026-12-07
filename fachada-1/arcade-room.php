<?php
declare(strict_types=1);
require_once __DIR__.'/config/arcade-r46-rules.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function reply(array $data,int $status=200):never{http_response_code($status);echo json_encode($data,JSON_INVALID_UTF8_SUBSTITUTE);exit;}
if($_SERVER['REQUEST_METHOD']!=='POST')reply(['ok'=>false,'error'=>'Usa POST'],405);
if(!str_starts_with($_SERVER['CONTENT_TYPE']??'','application/json'))reply(['ok'=>false],415);
$raw=file_get_contents('php://input',false,null,0,16384);$p=json_decode($raw?:'',true);
if(!is_array($p))reply(['ok'=>false],400);
$mode=$p['mode']??'';$token=$p['token']??'';
if(!in_array($mode,['obby','sim','social','race'],true)||!is_string($token)||!preg_match('/^[a-f0-9]{32}$/D',$token))reply(['ok'=>false],400);
$difficulty=in_array($p['difficulty']??'',['easy','normal','hard'],true)?$p['difficulty']:'normal';
$now=microtime(true);$file=sys_get_temp_dir().DIRECTORY_SEPARATOR.'senati-arcade-'.hash('sha256',__DIR__.'|r46|'.$mode.'|'.($mode==='obby'?$difficulty:'all')).'.json';
$fp=fopen($file,'c+');if(!$fp||!flock($fp,LOCK_EX))reply(['ok'=>false,'error'=>'Sala no disponible'],503);
$state=json_decode(stream_get_contents($fp)?:'',true);if(!is_array($state))$state=[];
$players=$state['players']??[];$messages=$state['messages']??[];$results=$state['results']??[];$start=(float)($state['start']??0);$round=(int)($state['round']??0);$terminalAt=(float)($state['terminalAt']??$start);
foreach($results as $result)$terminalAt=max($terminalAt,(float)($result['at']??0));
foreach($players as $id=>$v){$terminalAt=max($terminalAt,(float)($v['terminalAt']??0));if($now-($v['seen']??0)>12)unset($players[$id]);}
$messages=array_values(array_filter($messages,fn($m)=>$now-$m['at']<120));
$results=array_values(array_filter($results,fn($m)=>$now-$m['at']<1800));
if($mode==='race'&&r46ShouldResetRaceRound($players,$results,$now,$start,$terminalAt)){$start=$now+15;$round++;$results=[];$terminalAt=0;foreach($players as &$v){$v['gate']=0;$v['finish']=null;$v['eligible']=true;$v['invalid']=null;$v['receipt']=null;$v['terminalAt']=null;$v['joined']=$now;$v['roundPending']=true;}unset($v);}
$id=hash('sha256',$token);$old=$players[$id]??null;
if(($p['leave']??false)===true){unset($players[$id]);}else{
if(!$old&&count($players)>=24){flock($fp,LOCK_UN);fclose($fp);reply(['ok'=>false,'error'=>'Sala llena (24 jugadores)'],409);}
$name=is_string($p['name']??null)?trim($p['name']):'Explorador';$name=preg_replace('/[\x00-\x1F\x7F]/u','',$name)??'Explorador';$name=function_exists('mb_substr')?mb_substr($name,0,24):substr($name,0,24);if($name==='')$name='Explorador';
$num=function($key,$min,$max)use($p){$v=$p[$key]??0;return is_numeric($v)?max($min,min($max,(float)$v)):0;};
$x=$num('x',-100,100);$y=$num('y',-20,20);$z=$num('z',-100,100);$yaw=$num('yaw',-10000,10000);
$v=$old??['gate'=>0,'finish'=>null,'eligible'=>$mode!=='race'||$now<=$start,'joined'=>$now,'lastChat'=>0,'nonce'=>'','invalid'=>null,'receipt'=>null,'falls'=>0,'terminalAt'=>null,'roundPending'=>false];
$v=array_merge($v,['name'=>$name,'x'=>$x,'y'=>$y,'z'=>$z,'yaw'=>$yaw,'car'=>($p['car']??false)===true,'seen'=>$now]);
if($mode==='race'&&$now<$start&&hypot($x,$z+20)>4&&!empty($v['roundPending'])){$v['roundPending']=false;}elseif($mode==='race'&&$now<$start&&hypot($x,$z+20)>4){$v['eligible']=false;$v['invalid']='Salida anticipada';$v['terminalAt']??=$now;}else{$v['roundPending']=false;}
if($mode==='race'&&$v['eligible']&&$now>=$start&&$v['finish']===null&&empty($v['invalid'])){
    $error=r46ValidateRace($old,$x,$z,$now,$start);if($error){$v['invalid']=$error;$v['eligible']=false;$v['terminalAt']??=$now;}
    else{$v['gate']=r46RaceGate((int)$v['gate'],$x,$z);if($v['gate']>=11){$v['finish']=round($now-$start,2);$v['terminalAt']=$now;$v['receipt']=r46Receipt($mode,$id,$round,(float)$v['joined']);$results[]=['id'=>$id,'name'=>$name,'time'=>$v['finish'],'at'=>$now,'receipt'=>$v['receipt']];}}
}
if($mode==='obby'&&$v['finish']===null&&empty($v['invalid'])){
    $gate=(int)$v['gate'];$falls=is_numeric($p['falls']??null)?max(0,min(10000,(int)$p['falls'])):0;
    $error=r46ValidateObby($old,$x,$y,$z,$now,$gate,$falls,$difficulty);if($error){$v['invalid']=$error;$v['eligible']=false;$v['terminalAt']??=$now;}
    else{if($gate<9&&r46ObbyAt($gate,$x,$y,$z,$difficulty)){$v['gate']++;if($v['gate']===9){$v['finish']=round($now-$v['joined'],2);$v['terminalAt']=$now;$v['receipt']=r46Receipt($mode,$id,$round,(float)$v['joined']);$results[]=['id'=>$id,'name'=>$name,'time'=>$v['finish'],'at'=>$now,'receipt'=>$v['receipt']];}}$v['falls']=$falls;}
}
$msg=$p['message']??null;if(is_array($msg)&&is_string($msg['text']??null)&&is_string($msg['nonce']??null)&&strlen($msg['nonce'])<=64&&$msg['nonce']!==$v['nonce']&&$now-$v['lastChat']>.7){$m=trim($msg['text']);$m=function_exists('mb_substr')?mb_substr($m,0,160):substr($m,0,160);$m=preg_replace('/[\x00-\x1F\x7F]/u',' ',$m)??'';$m=preg_replace('/\b(?:mierda|puta|puto|imb[eé]cil|fuck|shit|bitch)\b/iu','***',$m)??'';if($m!==''){$messages[]=['id'=>bin2hex(random_bytes(8)),'name'=>$name,'text'=>$m,'at'=>$now];$v['lastChat']=$now;}$v['nonce']=$msg['nonce'];}
$players[$id]=$v;
}
usort($results,fn($a,$b)=>$a['time']<=>$b['time']);$results=array_slice($results,0,30);$messages=array_slice($messages,-50);
foreach($players as $v)$terminalAt=max($terminalAt,(float)($v['terminalAt']??0));
$data=['players'=>$players,'messages'=>$messages,'results'=>$results,'start'=>$start,'round'=>$round,'terminalAt'=>$terminalAt];
rewind($fp);ftruncate($fp,0);fwrite($fp,json_encode($data,JSON_INVALID_UTF8_SUBSTITUTE));fflush($fp);flock($fp,LOCK_UN);fclose($fp);
$public=[];foreach($players as $key=>$v){$public[]=['id'=>$key,'name'=>$v['name'],'x'=>$v['x'],'y'=>$v['y'],'z'=>$v['z'],'yaw'=>$v['yaw'],'car'=>$v['car'],'gate'=>$v['gate'],'finish'=>$v['finish'],'invalid'=>$v['invalid']??null,'receipt'=>$key===$id?($v['receipt']??null):null];}
reply(['ok'=>true,'self'=>$id,'now'=>$now,'start'=>$start,'round'=>$round,'players'=>$public,'messages'=>$messages,'results'=>array_map(function($v){unset($v['receipt']);return $v;},$results),'eligible'=>$players[$id]['eligible']??false,'ack'=>$players[$id]['nonce']??'']);

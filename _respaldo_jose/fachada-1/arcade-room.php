<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function reply(array $data,int $status=200):never{http_response_code($status);echo json_encode($data,JSON_INVALID_UTF8_SUBSTITUTE);exit;}
if($_SERVER['REQUEST_METHOD']!=='POST')reply(['ok'=>false,'error'=>'Usa POST'],405);
if(!str_starts_with($_SERVER['CONTENT_TYPE']??'','application/json'))reply(['ok'=>false],415);
$raw=file_get_contents('php://input',false,null,0,16384);$p=json_decode($raw?:'',true);
if(!is_array($p))reply(['ok'=>false],400);
$mode=$p['mode']??'';$token=$p['token']??'';
if(!in_array($mode,['obby','sim','social','race'],true)||!is_string($token)||!preg_match('/^[a-f0-9]{32}$/D',$token))reply(['ok'=>false],400);
$now=microtime(true);$file=sys_get_temp_dir().DIRECTORY_SEPARATOR.'senati-arcade-'.hash('sha256',__DIR__.'|'.$mode).'.json';
$fp=fopen($file,'c+');if(!$fp||!flock($fp,LOCK_EX))reply(['ok'=>false,'error'=>'Sala no disponible'],503);
$state=json_decode(stream_get_contents($fp)?:'',true);if(!is_array($state))$state=[];
$players=$state['players']??[];$messages=$state['messages']??[];$results=$state['results']??[];$start=(float)($state['start']??0);$round=(int)($state['round']??0);
foreach($players as $id=>$v)if($now-($v['seen']??0)>12)unset($players[$id]);
$messages=array_values(array_filter($messages,fn($m)=>$now-$m['at']<120));
$results=array_values(array_filter($results,fn($m)=>$now-$m['at']<1800));
if($mode==='race'&&($start===0||$now>$start+150||(!$players&&$now>$start+5))){$start=$now+15;$round++;$results=[];foreach($players as &$v){$v['gate']=0;$v['finish']=null;$v['eligible']=true;}unset($v);}
$id=hash('sha256',$token);$old=$players[$id]??null;
if(($p['leave']??false)===true){unset($players[$id]);}else{
if(!$old&&count($players)>=24){flock($fp,LOCK_UN);fclose($fp);reply(['ok'=>false,'error'=>'Sala llena (24 jugadores)'],409);}
$name=is_string($p['name']??null)?trim($p['name']):'Explorador';$name=preg_replace('/[\x00-\x1F\x7F]/u','',$name)??'Explorador';$name=function_exists('mb_substr')?mb_substr($name,0,24):substr($name,0,24);if($name==='')$name='Explorador';
$num=function($key,$min,$max)use($p){$v=$p[$key]??0;return is_numeric($v)?max($min,min($max,(float)$v)):0;};
$x=$num('x',-100,100);$y=$num('y',-20,20);$z=$num('z',-100,100);$yaw=$num('yaw',-10000,10000);
$v=$old??['gate'=>0,'finish'=>null,'eligible'=>$mode!=='race'||$now<=$start,'joined'=>$now,'lastChat'=>0,'nonce'=>''];
$v=array_merge($v,['name'=>$name,'x'=>$x,'y'=>$y,'z'=>$z,'yaw'=>$yaw,'car'=>($p['car']??false)===true,'seen'=>$now]);
if($mode==='race'&&$v['eligible']&&$now>=$start&&$v['finish']===null){
 $points=[[0,-20],[20,-20],[20,20],[-20,20],[-20,-20],[0,-20]];$gate=(int)$v['gate'];$next=$gate===0?0:1+($gate-1)%5;$point=$points[$next];
 if(hypot($x-$point[0],$z-$point[1])<=4.0){$v['gate']++;if($v['gate']>=11){$v['finish']=round($now-$start,2);$results[]=['id'=>$id,'name'=>$name,'time'=>$v['finish'],'at'=>$now];}}
}
if($mode==='obby'){
 if(($p['reset']??false)===true&&hypot($x,$z)<2.5){$v['gate']=0;$v['finish']=null;$v['joined']=$now;}
 $gate=(int)$v['gate'];if($v['finish']===null&&$gate<9){$gx=$gate*6;$gz=$gate%3===2?2:0;$gy=2+($gate%4)*.55;if(hypot($x-$gx,$z-$gz)<2.1&&abs($y-$gy)<1.1){$v['gate']++;if($v['gate']===9){$v['finish']=round($now-$v['joined'],2);$results[]=['id'=>$id,'name'=>$name,'time'=>$v['finish'],'at'=>$now];}}}
}
$msg=$p['message']??null;if(is_array($msg)&&is_string($msg['text']??null)&&is_string($msg['nonce']??null)&&strlen($msg['nonce'])<=64&&$msg['nonce']!==$v['nonce']&&$now-$v['lastChat']>.7){$m=trim($msg['text']);$m=function_exists('mb_substr')?mb_substr($m,0,160):substr($m,0,160);$m=preg_replace('/[\x00-\x1F\x7F]/u',' ',$m)??'';$m=preg_replace('/\b(?:mierda|puta|puto|imb[eé]cil|fuck|shit|bitch)\b/iu','***',$m)??'';if($m!==''){$messages[]=['id'=>bin2hex(random_bytes(8)),'name'=>$name,'text'=>$m,'at'=>$now];$v['lastChat']=$now;}$v['nonce']=$msg['nonce'];}
$players[$id]=$v;
}
usort($results,fn($a,$b)=>$a['time']<=>$b['time']);$results=array_slice($results,0,30);$messages=array_slice($messages,-50);
$data=['players'=>$players,'messages'=>$messages,'results'=>$results,'start'=>$start,'round'=>$round];
rewind($fp);ftruncate($fp,0);fwrite($fp,json_encode($data,JSON_INVALID_UTF8_SUBSTITUTE));fflush($fp);flock($fp,LOCK_UN);fclose($fp);
$public=[];foreach($players as $key=>$v){$public[]=['id'=>$key,'name'=>$v['name'],'x'=>$v['x'],'y'=>$v['y'],'z'=>$v['z'],'yaw'=>$v['yaw'],'car'=>$v['car'],'gate'=>$v['gate'],'finish'=>$v['finish']];}
reply(['ok'=>true,'self'=>$id,'now'=>$now,'start'=>$start,'round'=>$round,'players'=>$public,'messages'=>$messages,'results'=>$results,'eligible'=>$players[$id]['eligible']??false,'ack'=>$players[$id]['nonce']??'']);

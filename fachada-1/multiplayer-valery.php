<?php
// SENATI WORLD V25: usa la sesión y los roles del acceso grupal.
require_once __DIR__.'/config/auth.php';
require_once __DIR__.'/config/world-social-r45.php';
auth_session();
$mpAccount=auth_user();
if(!isset($_GET['mp']) && isset($_GET['guest']) && !$mpAccount){
    $_SESSION['guest_user']=['full_name'=>'Visitante','role'=>'visitante','is_active'=>1];
}
$mpCurrent=$mpAccount ?: ($_SESSION['guest_user']??null);
if(!$mpCurrent){
    if(isset($_GET['mp'])){http_response_code(401);header('Content-Type: application/json; charset=utf-8');echo json_encode(['ok'=>false,'error'=>'Sesión finalizada. Vuelve a iniciar sesión o entra como visitante.']);exit;}
    header('Location: login.php');exit;
}
$mpRole=($mpCurrent['role']??'visitante')==='admin'?'admin':(($mpCurrent['role']??'visitante')==='alumno'?'student':'visitor');
$mpName=(string)($mpCurrent['full_name']??'Visitante');
$mpName=function_exists('mb_substr')?mb_substr($mpName,0,24,'UTF-8'):substr($mpName,0,24);
$mpCsrf=csrf_token();$mpSessionOwner=hash('sha256',session_id());session_write_close();
if(!isset($_GET['mp'])){header('Cache-Control: no-store, max-age=0, must-revalidate');header('Pragma: no-cache');}
$mpEngineFile=__DIR__.'/public/assets/multiplayer-three.js';$mpEngineVersion=is_file($mpEngineFile)?substr(hash_file('sha256',$mpEngineFile),0,20):'sin-compilar';
$mpAssetMap=[];foreach(['game-ui','interaction-core','world-shop','world-loading','world-extras','hud-apps','campus-education','network-social-r45','shop-preview-r47','account-economy-r47','campus-audio-r48'] as $name){$path='./src/'.$name.'.js';$file=__DIR__.'/src/'.$name.'.js';if(is_file($file))$mpAssetMap[$path]=$path.'?v='.substr(hash_file('sha256',$file),0,16);}

// Cambia estos valores si tu instalación de Laragon usa otras credenciales.
function worldDB(){
    $host=getenv('SENATI_DB_HOST')?:'127.0.0.1'; $port=getenv('SENATI_DB_PORT')?:'3306';
    $user=getenv('SENATI_DB_USER')?:'root'; $pass=getenv('SENATI_DB_PASS')?:'';
    $pdo=new PDO("mysql:host=$host;port=$port;charset=utf8mb4",$user,$pass,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_EMULATE_PREPARES=>false]);
    try{$pdo->exec('USE senati_world');$pdo->query('SELECT 1 FROM world_room r LEFT JOIN world_profiles p ON 1=0 LEFT JOIN world_friends f ON 1=0 WHERE r.id=1');return $pdo;}catch(PDOException $e){}
    $pdo->exec('CREATE DATABASE IF NOT EXISTS senati_world CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');$pdo->exec('USE senati_world');
    $pdo->exec('CREATE TABLE IF NOT EXISTS world_room (id INT PRIMARY KEY, data LONGTEXT NOT NULL) ENGINE=InnoDB');
    $pdo->exec("INSERT IGNORE INTO world_room (id,data) VALUES (1,'{}')");
    $pdo->exec('CREATE TABLE IF NOT EXISTS world_profiles (id CHAR(64) PRIMARY KEY, avatar LONGTEXT NOT NULL, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP) ENGINE=InnoDB');
    $pdo->exec('CREATE TABLE IF NOT EXISTS world_friends (a CHAR(64) NOT NULL,b CHAR(64) NOT NULL,PRIMARY KEY(a,b)) ENGINE=InnoDB');
    return $pdo;
}
if (isset($_GET['mp'])) {
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    function answer($data,$status=200){http_response_code($status);echo json_encode($data,JSON_INVALID_UTF8_SUBSTITUTE);exit;}
    // Moderación en el servidor: nunca se difunde el texto sin filtrar.
    function cleanChat($text){
        $pattern='~(?<![\p{L}\p{N}])(?:m[ií1][eé3]rd[aá4]s?|p[uú][t7][aá4oó0]s?|c[aá4]br[oó0]n(?:es|a|as)?|c[aá4]r[aá4]j[oó0]s?|j[oó0]d[eé3]r|j[oó0]d[ií1]d[oóaá]s?|p[eé3]nd[eé3]j[oóaá]s?|imb[eé3]c[ií1]l(?:es)?|id[ií1][oó0]t[aá4]s?|est[uú]pid[oóaá]s?|cojud[oóaá]s?|huev[oó0]n(?:es|a|as)?|we[oó0]n(?:es|a|as)?|conch[aá4]sum[aá4]dre|concha\s+de\s+tu\s+madre|h[ií1]j[oóaá]s?\s+de\s+p[uú]t[aá4]|ctm|hdp|ptm|fuck(?:ing|er)?|shit|bitch|asshole)(?![\p{L}\p{N}])~iu';
        return preg_replace($pattern,'***',$text)??'';
    }
    if ($_SERVER['REQUEST_METHOD']!=='POST') answer(['ok'=>false,'error'=>'Usa POST'],405);
    $raw=file_get_contents('php://input',false,null,0,131072);
    $in=json_decode($raw,true);
    if (!is_array($in) || !is_string($in['token']??null) || !preg_match('/^[a-f0-9]{32}$/D',$in['token'])) answer(['ok'=>false,'error'=>'Identificador inválido'],400);
    $id=hash('sha256',$in['token']);
    try{$db=worldDB();r45Schema($db);}catch(Throwable $e){answer(['ok'=>false,'error'=>'MySQL no disponible. Inicia MySQL en Laragon y revisa las credenciales.'],503);}
    $profileToken=$in['profileToken']??$in['token'];
    if(!is_string($profileToken)||!preg_match('/^[a-f0-9]{32}$/D',$profileToken))answer(['ok'=>false,'error'=>'Perfil inválido'],400);
    $profile=hash('sha256','profile:'.$profileToken);
    try{if(($in['action']??'')==='loadProfile'){$q=$db->prepare('SELECT avatar FROM world_profiles WHERE id=?');$q->execute([$profile]);$v=$q->fetchColumn();answer(['ok'=>true,'avatar'=>$v?json_decode($v,true):null]);}
    $db->beginTransaction();$room=json_decode($db->query('SELECT data FROM world_room WHERE id=1 FOR UPDATE')->fetchColumn(),true);if(!is_array($room))$room=[];
    $players=$room['players']??[];$messages=$room['messages']??[];$doorOpen=(bool)($room['door']??false);$lastDoor=$room['lastDoor']??'';
    if(!is_array($players))$players=[];if(!is_array($messages))$messages=[];
    $now=microtime(true);foreach($players as $k=>$v)if(($v['seen']??0)<$now-20)unset($players[$k]);
    $previous=$players[$id]??[];if(isset($previous['sessionOwner'])&&!hash_equals($previous['sessionOwner'],$mpSessionOwner)){$db->rollBack();answer(['ok'=>false,'error'=>'Sesión de jugador no válida','code'=>'session_owner'],403);}
    $action=$in['action']??'';if(!in_array($action,['leave','saveAvatar'],true)){foreach($players as $pid=>$other){if($pid!==$id&&($other['profile']??'')===$profile){$db->rollBack();answer(['ok'=>false,'error'=>'Este perfil ya está conectado en otra sesión. Cierra la otra pestaña o espera su desconexión.','code'=>'duplicate_profile'],409);}}}
    [$blocked,$ownBlocks]=r45Blocks($db,$profile);$isBlocked=fn($pid)=>isset($blocked[$players[$pid]['profile']??'']);$modAck=$chatAck=$socialAck=null;
    $signals=array_values(array_filter($room['signals']??[],fn($v)=>($v['at']??0)>$now-35 && isset($players[$v['to']],$players[$v['from']])));
    $events=array_values(array_filter($room['events']??[],fn($e)=>($e['at']??0)>$now-45));
    $trips=$room['trips']??[];if(!is_array($trips))$trips=[];
    foreach($trips as $tk=>$trip){if(($trip['arrive']??0)<$now-60)unset($trips[$tk]);}
    $groups=$room['groups']??[];foreach($groups as $k=>$g)if(!isset($players[$k]))unset($groups[$k]);
    $doors=$room['classDoors']??[];if(!is_array($doors))$doors=[];
    $error=null;
    if(($in['action']??'')==='leave')unset($players[$id]);
    else if(($in['action']??'')!=='saveAvatar' && !isset($players[$id]) && count($players)>=40)$error='Sala llena (40 plazas)';
    else {
        $a=$in['avatar']??[];if(!is_array($a))$a=[];
        $choice=function($k,$list,$def)use($a){return in_array($a[$k]??null,$list,true)?$a[$k]:$def;};
        $hex=function($k,$def)use($a){return is_string($a[$k]??null)&&preg_match('/^#[0-9a-fA-F]{6}$/D',$a[$k])?$a[$k]:$def;};
        $num=function($v,$min,$max,$def=0){return is_numeric($v)?max($min,min($max,(float)$v)):$def;};
        $name=is_string($a['name']??null)?trim($a['name']):'';
        $name=preg_replace('/[\x00-\x1f\x7f]/u','',$name)??'';$name=function_exists('mb_substr')?mb_substr($name,0,24,'UTF-8'):substr($name,0,72);
        $model=$choice('model',['male','female'],'male');

        $avatar=['name'=>cleanChat($name)?:'Jugador','program'=>'','studentRole'=>$mpRole,'model'=>$model,'skin'=>$hex('skin','#e9b28b'),'hair'=>$hex('hair','#533424'),'eye'=>$hex('eye','#5f4433'),'hairStyle'=>$model==='male'?$choice('hairStyle',['short','fade','crew','spiky'],'short'):$choice('hairStyle',['wavy','long','ponytail'],'long'),'expression'=>$choice('expression',['neutral','happy','surprised','serious','wink'],'happy'),'outfit'=>$choice('outfit',['senati','casual'],'senati'),'jacket'=>$choice('jacket',['none','light','hoodie'],'none'),'shoesType'=>$choice('shoesType',['shoes','sneakers','sport'],'shoes'),'heightScale'=>$num($a['heightScale']??1,.9,1.12,1),'eyeSize'=>$choice('eyeSize',['small','normal','large'],'normal'),'browStyle'=>$choice('browStyle',['natural','straight','arched'],'natural'),'shirtColor'=>$hex('shirtColor','#0d56b6'),'pantColor'=>$hex('pantColor','#2a2e39'),'shoeColor'=>$choice('shoeColor',['default','black','white','brown'],'default'),'tie'=>$choice('tie',['on','off'],'on'),'avatarStyle'=>$choice('avatarStyle',['stylized','classic'],'stylized'),'headwear'=>$choice('headwear',['none','cap','beanie'],'none'),'backwear'=>$choice('backwear',['none','daypack'],'none'),'eyewear'=>$choice('eyewear',['none','frames'],'none')];
        if(($in['action']??'')==='saveAvatar'){$q=$db->prepare('INSERT INTO world_profiles(id,avatar) VALUES(?,?) ON DUPLICATE KEY UPDATE avatar=VALUES(avatar)');$q->execute([$profile,json_encode($avatar,JSON_INVALID_UTF8_SUBSTITUTE)]);$db->commit();answer(['ok'=>true,'avatar'=>$avatar]);}
        $players[$id]=['id'=>$id,'avatar'=>$avatar,'x'=>$num($in['x']??0,-220,220),'z'=>$num($in['z']??5,-220,220,5),'y'=>$num($in['y']??0,-20,100),'floor'=>(int)$num($in['floor']??0,0,5),'yaw'=>$num($in['yaw']??0,-100000,100000),'anim'=>in_array($in['anim']??'', ['idle','walk','run','jump','sit','wave','clap','dance','raise','cross','type','handshake','highfive','phone'],true)?$in['anim']:'idle','speed'=>$num($in['speed']??0,0,5),'jumpStage'=>in_array($in['jumpStage']??'', ['prep','air','land'],true)?$in['jumpStage']:'','jumpProgress'=>$num($in['jumpProgress']??0,0,1),'jumpHeight'=>$num($in['jumpHeight']??0,0,2),'crouch'=>!empty($in['crouch']),'seen'=>$now,'speaking'=>!empty($in['speaking']),'voiceLevel'=>!empty($in['speaking'])?$num($in['voiceLevel']??0,0,1):0,'status'=>in_array($in['status']??'', ['online','busy','lab','call','afk'],true)?$in['status']:'online','typing'=>!empty($in['typing']),'typingMode'=>in_array($in['typingMode']??'', ['global','near','private','group'],true)?$in['typingMode']:'global','typingTo'=>is_string($in['typingTo']??null)?$in['typingTo']:'','reaction'=>in_array($in['reaction']??'', ['👍','👏','😂','😮','❤️'],true)?$in['reaction']:'','reactionId'=>is_string($in['reactionId']??null)?substr($in['reactionId'],0,32):''];
        $players[$id]['profile']=$profile;$players[$id]['sessionOwner']=$mpSessionOwner;$players[$id]['voiceConsent']=!empty($in['voiceConsent']);if(!$players[$id]['voiceConsent']){$players[$id]['speaking']=false;$players[$id]['voiceLevel']=0;}
        $players[$id]['chatAt']=$previous['chatAt']??0;$players[$id]['chatReceipts']=$previous['chatReceipts']??[];$players[$id]['socialAt']=$previous['socialAt']??0;$players[$id]['socialReceipts']=$previous['socialReceipts']??[];
        $modAck=r45Moderation($db,$profile,$id,$players,$messages,$blocked,$in['moderation']??null,$now);if($modAck&&$modAck['ok']){[$blocked,$ownBlocks]=r45Blocks($db,$profile);}$isBlocked=fn($pid)=>isset($blocked[$players[$pid]['profile']??'']);
        $seat=is_string($in['seat']??null)?$in['seat']:'';
        if(!preg_match('/^[0-5]:[0-9]{1,3}$/D',$seat)||!str_starts_with($seat,$players[$id]['floor'].':')||!in_array($players[$id]['anim'],['sit','type'],true))$seat='';
        if($seat!==''){foreach($players as $pid=>$other){if($pid!==$id&&($other['seat']??'')===$seat){$seat='';break;}}}
        $players[$id]['seat']=$seat;
        $tripResult=null;$liftError=null;$lift=$in['lift']??null;
        if(is_array($lift)&&is_string($lift['nonce']??null)&&preg_match('/^[a-f0-9]{32}$/D',$lift['nonce'])&&in_array($lift['id']??'', ['ascensor-A','ascensor-B'],true)){
            $from=$players[$id]['floor'];$dest=(int)$num($lift['dest']??$from,0,5,$from);$key=$lift['id'].':'.$from;$existing=$trips[$key]??null;$busyElsewhere=false;foreach($trips as $otherKey=>$otherTrip)if($otherKey!==$key&&$otherTrip['id']===$lift['id']&&$otherTrip['arrive']>$now)$busyElsewhere=true;
            if($existing&&isset($existing['members'][$id])&&$existing['members'][$id]===$lift['nonce']){$tripResult=$existing;}
            elseif($busyElsewhere||($existing&&$existing['arrive']>$now&&($existing['depart']<=$now||$existing['to']!==$dest||count($existing['members'])>=4))){$liftError='Ascensor ocupado: espera el siguiente viaje.';}
            elseif($dest!==$from&&$seat===''){
                if(!$existing||$existing['arrive']<=$now){$depart=$now+5;$existing=['id'=>$lift['id'],'from'=>$from,'to'=>$dest,'depart'=>$depart,'arrive'=>$depart+2+abs($dest-$from)*1.1,'members'=>[]];}
                $existing['members'][$id]=$lift['nonce'];$trips[$key]=$existing;$tripResult=$existing;
            }
        }
        if(!$tripResult){foreach($trips as $trip){if(isset($trip['members'][$id])&&($trip['arrive']??0)>$now-1){$tripResult=$trip;break;}}}
        if($tripResult&&$now>=$tripResult['depart']&&$now<$tripResult['arrive'])$players[$id]['seat']='';

        if(($room['players'][$id]['avatar']??null)!=$avatar||($room['players'][$id]['profile']??null)!==$profile||!empty($in['saveProfile'])){
            $q=$db->prepare('INSERT INTO world_profiles(id,avatar) VALUES(?,?) ON DUPLICATE KEY UPDATE avatar=VALUES(avatar)');$q->execute([$profile,json_encode($avatar,JSON_INVALID_UTF8_SUBSTITUTE)]);
        }
        $social=$in['social']??null;
        if(is_array($social)&&is_string($social['nonce']??null)&&preg_match('/^[a-f0-9]{32}$/D',$social['nonce'])){
            $eid=hash('sha256',$id.$social['nonce']);$type=$social['type']??'';$to=$social['to']??'';$socialAck=$players[$id]['socialReceipts'][$eid]??null;
            if(!$socialAck){$isInvitation=in_array($type,['friend','group','meet','talk','handshake','highfive','dance'],true);$allowed=$type==='leavegroup'||(is_string($to)&&isset($players[$to])&&$to!==$id&&!$isBlocked($to)&&($isInvitation||in_array($type,['accept','decline'],true)));if(!$allowed)$socialAck=['ok'=>false,'message'=>'Interacción no disponible'];elseif(!in_array($type,['accept','decline','leavegroup'],true)&&$now-$players[$id]['socialAt']<.8)$socialAck=['ok'=>false,'message'=>'Espera antes de enviar otra invitación'];else{$socialAck=['ok'=>true,'message'=>'Solicitud procesada'];$players[$id]['socialAt']=$now;}}
            if($socialAck['ok']&&!isset($players[$id]['socialReceipts'][$eid])&&!in_array($eid,array_column($events,'id'),true)){
                if($type==='leavegroup'){unset($groups[$id]);}
                elseif($type==='accept'||$type==='decline'){
                    foreach($events as &$ev){if($ev['id']!==($social['request']??'')||$ev['to']!==$id||!empty($ev['answered']))continue;$ev['answered']=true;$from=$ev['from'];$kind=$ev['type'];
                        if(!isset($players[$from])||$isBlocked($from))break;
                        $ok=$type==='accept';if(in_array($kind,['handshake','highfive','dance'],true)&&(abs($players[$id]['y']-$players[$from]['y'])>2.5||hypot($players[$id]['x']-$players[$from]['x'],$players[$id]['z']-$players[$from]['z'])>2.8))$ok=false;
                        if($ok&&in_array($kind,['handshake','highfive'],true)&&hypot($players[$id]['x']-$players[$from]['x'],$players[$id]['z']-$players[$from]['z'])>1.65)$ok=false;
                        if($ok&&$kind==='friend'){$a=$profile;$b=$players[$from]['profile'];if($a!==$b){$pair=[$a,$b];sort($pair);$q=$db->prepare('INSERT IGNORE INTO world_friends(a,b) VALUES(?,?)');$q->execute($pair);}}
                        if($ok&&$kind==='group'){$g=$groups[$from]??$from;$groups[$from]=$g;$groups[$id]=$g;}
                        $result=['id'=>$eid,'from'=>$from,'to'=>$id,'type'=>'result','kind'=>$kind,'ok'=>$ok,'at'=>$now,'start'=>$now+1.15];break;
                    }unset($ev);if(isset($result))$events[]=$result;
                }elseif(is_string($to)&&isset($players[$to])&&$to!==$id&&in_array($type,['friend','group','meet','talk','handshake','highfive','dance'],true)&&!$isBlocked($to)){
                    $events[]=['id'=>$eid,'from'=>$id,'to'=>$to,'type'=>$type,'at'=>$now,'answered'=>false];
                }
            }
            $players[$id]['socialReceipts'][$eid]=$socialAck;$players[$id]['socialReceipts']=array_slice($players[$id]['socialReceipts'],-12,null,true);
        }
        $events=array_slice($events,-250);
        if(empty($players[$id]['voiceConsent']))$signals=array_values(array_filter($signals,fn($v)=>$v['to']!==$id&&$v['from']!==$id));
        $acks=is_array($in['voiceAck']??null)?array_slice($in['voiceAck'],0,150):[];
        $signals=array_values(array_filter($signals,fn($v)=>!($v['to']===$id&&in_array($v['id'],$acks,true))));
        $out=is_array($in['voiceSignals']??null)?array_slice($in['voiceSignals'],0,30):[];
        foreach($out as $sig){if(!is_array($sig))continue;$to=$sig['to']??'';$nonce=$sig['id']??'';$payload=$sig['payload']??null;
            if(!is_string($to)||!isset($players[$to])||$to===$id||$isBlocked($to)||empty($players[$id]['voiceConsent'])||empty($players[$to]['voiceConsent'])||!is_string($nonce)||!preg_match('/^[a-f0-9]{32}$/D',$nonce)||!is_array($payload)||strlen(json_encode($payload))>16000)continue;
            if(!in_array($payload['type']??null,['offer','answer','candidate'],true))continue;
            $sid=hash('sha256',$id.$nonce);if(!in_array($sid,array_column($signals,'id'),true))$signals[]=['id'=>$sid,'from'=>$id,'to'=>$to,'payload'=>$payload,'at'=>$now];
        }
        $signals=array_slice($signals,-1800);
        $doorEvent=$in['doorEvent']??'';
        if(is_string($doorEvent)&&preg_match('/^[a-f0-9]{32}$/D',$doorEvent)&&$doorEvent!==$lastDoor&&$players[$id]['floor']===0){$doorOpen=!$doorOpen;$lastDoor=$doorEvent;}
        $dc=$in['classDoor']??null;
        if(is_array($dc)&&is_string($dc['id']??null)&&preg_match('/^[A-Za-z0-9_-]{1,70}$/D',$dc['id'])&&is_string($dc['nonce']??null)&&preg_match('/^[a-f0-9]{32}$/D',$dc['nonce'])&&isset($dc['floor'])&&(int)$dc['floor']===$players[$id]['floor']){
            $dk=$players[$id]['floor'].':'.$dc['id'];
            if(($doors[$dk]['nonce']??'')!==$dc['nonce']&&(isset($doors[$dk])||count($doors)<500))$doors[$dk]=['open'=>!empty($dc['open']),'nonce'=>$dc['nonce']];
        }
        $m=$in['message']??null;
        if(is_array($m)&&is_string($m['nonce']??null)&&preg_match('/^[a-f0-9]{32}$/D',$m['nonce'])&&is_string($m['text']??null)){
            $mid=hash('sha256',$id.$m['nonce']);$exists=false;foreach($messages as $v)if($v['id']===$mid){$exists=true;break;}
            $text=trim(preg_replace('/[\x00-\x1f\x7f]/u','',$m['text'])??'');$text=function_exists('mb_substr')?mb_substr($text,0,160,'UTF-8'):substr($text,0,160);
            $text=cleanChat($text);$mode=in_array($m['mode']??null,['global','near','private','group'],true)?$m['mode']:'global';$to=$m['to']??'';$recipients=[];
            if($mode==='private'&&is_string($to)&&isset($players[$to])&&!$isBlocked($to))$recipients=[$id,$to];
            if($mode==='group'&&isset($groups[$id])){foreach($groups as $pid=>$gid)if($gid===$groups[$id]&&isset($players[$pid]))$recipients[]=$pid;}
            if($mode==='near'){foreach($players as $pid=>$v)if(abs($v['y']-$players[$id]['y'])<2.5&&hypot($v['x']-$players[$id]['x'],$v['z']-$players[$id]['z'])<=5)$recipients[]=$pid;}
            $recipients=array_values(array_filter($recipients,fn($pid)=>!$isBlocked($pid)));$chatAck=$players[$id]['chatReceipts'][$mid]??null;if(!$chatAck){if($exists)$chatAck=['ok'=>true,'message'=>'Mensaje enviado'];elseif($text===''||(!in_array($mode,['global','near'],true)&&!$recipients))$chatAck=['ok'=>false,'message'=>'Canal o destinatario no disponible'];elseif($now-$players[$id]['chatAt']<.8)$chatAck=['ok'=>false,'message'=>'Espera un segundo antes de enviar otro mensaje'];else{$messages[]=['id'=>$mid,'sender'=>$id,'senderProfile'=>$profile,'name'=>$avatar['name'],'text'=>$text,'mode'=>$mode,'recipients'=>$recipients,'at'=>$now];$players[$id]['chatAt']=$now;$chatAck=['ok'=>true,'message'=>'Mensaje enviado'];}$players[$id]['chatReceipts'][$mid]=$chatAck;$players[$id]['chatReceipts']=array_slice($players[$id]['chatReceipts'],-12,null,true);}
        }
    }
    $messages=array_slice(array_values(array_filter($messages,fn($v)=>($v['at']??0)>$now-300)),-120);
    if(!$players){$messages=[];$doorOpen=false;$lastDoor='';$events=[];$groups=[];$trips=[];$doors=[];}
    $q=$db->prepare('UPDATE world_room SET data=? WHERE id=1');$q->execute([json_encode(['players'=>$players,'messages'=>$messages,'door'=>$doorOpen,'lastDoor'=>$lastDoor,'signals'=>$signals,'events'=>$events,'groups'=>$groups,'trips'=>$trips,'classDoors'=>$doors],JSON_INVALID_UTF8_SUBSTITUTE)]);$db->commit();
    $q=$db->prepare('SELECT a,b FROM world_friends WHERE a=? OR b=?');$q->execute([$profile,$profile]);$friends=[];foreach($q->fetchAll(PDO::FETCH_ASSOC) as $pair)$friends[]=$pair['a']===$profile?$pair['b']:$pair['a'];
    if($error)answer(['ok'=>false,'error'=>$error],409);
    $me=$players[$id]??null;$friendList=r45FriendList($db,$friends,$players,$blocked);$blockedSessions=[];foreach($players as $pid=>$row)if(isset($blocked[$row['profile']??'']))$blockedSessions[]=$pid;unset($players[$id]);foreach($players as &$p){if(($p['typingMode']??'')==='group')$p['typing']=false;if($p['typingMode']==='private'&&$p['typingTo']!==$id)$p['typing']=false;if($p['typingMode']==='near'&&(!$me||abs($p['y']-$me['y'])>2.5||hypot($p['x']-$me['x'],$p['z']-$me['z'])>5))$p['typing']=false;if(in_array($p['id'],$blockedSessions,true)){$p['typing']=false;$p['speaking']=false;$p['voiceLevel']=0;$p['reaction']='';}unset($p['typingMode'],$p['typingTo']);}unset($p);$visible=[];foreach($messages as $m)if(($m['mode']==='global'||in_array($id,$m['recipients'],true))&&!isset($blocked[$m['senderProfile']??''])&&!in_array($m['sender'],$blockedSessions,true)){unset($m['recipients'],$m['senderProfile']);$visible[]=$m;}
    foreach($players as &$p){$p['friend']=in_array($p['profile']??'', $friends,true);$p['group']=isset($groups[$id],$groups[$p['id']])&&$groups[$id]===$groups[$p['id']];$p['blocked']=in_array($p['id'],$blockedSessions,true);unset($p['profile'],$p['sessionOwner'],$p['chatAt'],$p['chatReceipts'],$p['socialAt'],$p['socialReceipts']);}unset($p);
    answer(['ok'=>true,'players'=>array_values($players),'self'=>$id,'messages'=>$visible,'door'=>$doorOpen,'classDoors'=>$doors,'voiceSignals'=>array_values(array_filter($signals,fn($v)=>!empty($me['voiceConsent'])&&$v['to']===$id&&!in_array($v['from'],$blockedSessions,true)&&!empty($players[$v['from']]['voiceConsent']))),'events'=>array_values(array_filter($events,fn($v)=>($v['to']===$id||($v['type']==='result'&&$v['from']===$id))&&!in_array($v['from'],$blockedSessions,true)&&!in_array($v['to'],$blockedSessions,true))),'friendList'=>$friendList,'blocks'=>$ownBlocks,'moderationAck'=>$modAck,'chatAck'=>$chatAck,'socialAck'=>$socialAck,'inGroup'=>isset($groups[$id]),'seat'=>$me['seat']??'','trip'=>$tripResult??null,'liftError'=>$liftError??null,'serverTime'=>$now,'lifts'=>array_values(array_map(fn($t)=>['id'=>$t['id'],'from'=>$t['from'],'to'=>$t['to'],'depart'=>$t['depart'],'arrive'=>$t['arrive'],'count'=>count($t['members'])],array_filter($trips,fn($t)=>$t['arrive']>$now)))]);
    }catch(Throwable $e){if($db->inTransaction())$db->rollBack();answer(['ok'=>false,'error'=>'No se pudo guardar la sala MySQL'],500);}
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>SENATI WORLD | Cafetería R33</title>
<script type="importmap"><?=json_encode(['imports'=>$mpAssetMap],JSON_UNESCAPED_SLASHES|JSON_HEX_TAG|JSON_HEX_AMP)?></script>
<style>
  :root{
    --bg:#07182f;
    --panel:#122844;
    --panel2:#0d2038;
    --line:#4f77a5;
    --text:#eaf3ff;
    --muted:#9db5d3;
    --accent:#1ec8ff;
    --accent2:#ffd54b;
  }
  *{box-sizing:border-box}
  body{margin:0;background:radial-gradient(circle at 20% 20%, #163a64, #07182f 58%);color:var(--text);font-family:Arial,Helvetica,sans-serif}
  #app{display:grid;grid-template-columns:340px 1fr;min-height:100vh;gap:14px;padding:14px}
  .panel{background:linear-gradient(180deg,var(--panel),var(--panel2));border:1px solid rgba(140,180,235,.35);border-radius:18px;box-shadow:0 10px 30px rgba(0,0,0,.24)}
  #left{padding:16px;overflow:auto;max-height:calc(100vh - 28px)}
  #right{position:relative;overflow:hidden}
  h1{font-size:28px;margin:0;font-style:italic;letter-spacing:-.8px}
  h1 span{color:var(--accent2)}
  .sub{font-size:11px;letter-spacing:2px;color:#86b9f1;font-weight:700;margin-bottom:6px}
  .section{margin-top:14px;padding-top:12px;border-top:1px solid rgba(255,255,255,.07)}
  .grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  label{display:block;font-size:12px;color:var(--muted);margin-bottom:5px}
  select,input[type="range"],input[type="text"]{width:100%;padding:10px;border-radius:10px;border:1px solid #46678d;background:#0d1e35;color:#fff;outline:none}
  input[type="checkbox"]{transform:translateY(1px)}
  .swatches{display:flex;flex-wrap:wrap;gap:7px}
  .swatches button{width:28px;height:28px;border-radius:50%;border:2px solid rgba(255,255,255,.35);cursor:pointer;padding:0}
  .swatches button.active{outline:2px solid var(--accent2);outline-offset:2px}
  .toggle{display:flex;gap:6px;flex-wrap:wrap}
  .toggle button,.anims button{padding:9px 10px;border-radius:10px;border:1px solid #57779e;background:#183357;color:#fff;cursor:pointer;font-weight:700}
  .toggle button.active,.anims button.active{border-color:var(--accent2);color:var(--accent2)}
  .row{display:flex;align-items:center;gap:8px;justify-content:space-between;margin:8px 0}
  .tiny{font-size:11px;color:var(--muted);line-height:1.5}
  .pill{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;background:#0d2544;border:1px solid rgba(255,255,255,.08);font-size:11px;color:#cbe0fa}
  #viewport{position:absolute;inset:0}
  #viewport canvas{display:block;width:100%;height:100%}
  #hud{position:absolute;left:14px;top:14px;display:grid;gap:10px;pointer-events:none}
  #hud .card{min-width:190px;max-width:235px;padding:14px;border-radius:16px;background:rgba(13,31,54,.92);border:1px solid rgba(119,156,201,.4);backdrop-filter:blur(6px)}
  #hud .btnbar{margin:10px 0 0;display:grid;justify-items:start;gap:8px}
  .btnbar{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
  .btnbar button{pointer-events:auto}
  .bigbtn{background:linear-gradient(90deg,var(--accent),#3d79ff);border:0;color:#fff;font-weight:900;padding:12px 14px;border-radius:12px;cursor:pointer}
  .bigbtn.yellow{background:linear-gradient(90deg,#ffd54b,#ffb300);color:#14243b}
  #nameTag{position:absolute;right:14px;top:14px;padding:12px 14px;border-radius:14px;background:rgba(13,31,54,.92);border:1px solid rgba(119,156,201,.4);font-weight:700}
  #footerBar{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:flex;gap:8px;align-items:center;padding:10px 14px;border-radius:18px;background:rgba(13,31,54,.92);border:1px solid rgba(119,156,201,.4);min-width:min(760px,88%);justify-content:space-between}
  #footerBar .leftinfo{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
  .animeBadge{display:inline-flex;align-items:center;gap:6px;padding:7px 10px;border-radius:999px;background:#18345b;color:#dbe9ff;font-size:11px}
  .rangeVal{font-size:12px;color:#dce9fb;font-weight:700}
  @media (max-width:980px){#app{grid-template-columns:1fr}#left{max-height:none}#right{min-height:680px}}

  [hidden]{display:none!important}
  #app.playing{display:block;padding:0;height:100dvh;min-height:0}
  #app.playing #left,#app.playing #hud,#app.playing #footerBar{display:none}
  #app.playing #right{height:100%;min-height:0;border:0;border-radius:0}
  #gameHUD{position:absolute;top:16px;left:16px;width:245px;display:grid;gap:12px;pointer-events:none}
  #gameHUD .card{background:#13263bea;border:1px solid #547594;border-radius:16px;padding:16px}
  #gameHUD button{pointer-events:auto;font-size:12px;padding:10px}
  #mapGame{display:block;width:100%;background:#0b1d2c;border-radius:8px;margin:12px 0 6px}
  #gameHUD kbd{font:700 11px monospace;background:#29445f;padding:3px 5px;border-radius:4px;color:#eaf3ff}
  #gameHUD .controls{font-size:12px;line-height:2.15;color:#c5d8ee}
  #gameHint{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:#13263bee;border:1px solid #547594;border-radius:10px;padding:12px 16px;text-align:center;font-size:13px;pointer-events:none}
  #crossGame{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:22px;text-shadow:0 1px 3px #000;pointer-events:none}
  #goPlay{width:100%;font-size:15px;margin:10px 0 0}
  #gameMode{font-size:13px;color:#a6c7e9;margin-top:5px}
  @media(max-width:720px){#gameHUD{width:160px;left:8px;top:8px}#gameHUD .card{padding:9px}#gameHUD .controls{font-size:10px}#gameHUD kbd{font-size:9px}#gameHint{bottom:8px;max-width:75%}}

#worldTools{position:absolute;right:14px;top:126px;width:300px;z-index:5;color:#edf6ff;font-size:13px;filter:drop-shadow(0 12px 20px #05152c55)}
#worldTools button,#worldTools select,#worldTools input{font:inherit}#worldTools button{cursor:pointer;color:#e6f3ff;background:#203c5c;border:1px solid #41658a;border-radius:9px;padding:9px;font-weight:700}#worldTools button:hover,#worldTools button.sel{background:#256bb0;border-color:#76c7ff}#worldTools button:disabled{opacity:.4;cursor:default}
.worldbar{display:flex;justify-content:space-between;align-items:center;background:#11283fee;border:1px solid #587b9c;border-radius:13px;padding:10px;letter-spacing:1px;font-weight:bold}.worldbar b{color:#ffd54b}.worldtabs{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin:6px 0}.worldtabs button{font-size:11px!important;padding:9px 3px!important}.worldpane{background:#10263df5;border:1px solid #4c6b8c;border-radius:13px;padding:12px}.worldpane h3{font-size:13px;margin:0 0 10px;color:#9dd5ff}.chatlog{height:170px;overflow:auto;overflow-wrap:anywhere;display:flex;flex-direction:column;gap:8px;margin-bottom:8px}.chatline{background:#1c3550;padding:7px;border-radius:8px;font-size:12px}.chatline b{color:#9dd5ff}.chatline small{color:#b2c4d6}.chatcontrols{display:flex;gap:5px;margin:5px 0}.chatcontrols select{min-width:0;padding:7px!important}.chatcontrols input{min-width:0}.worldlist{max-height:230px;overflow:auto}.peerrow{display:flex;align-items:center;gap:7px;border-bottom:1px solid #314962;padding:8px 0}.peerrow span{flex:1;min-width:0;overflow-wrap:anywhere}.peerrow small{display:block;color:#a6bed8}.gestures{display:grid;grid-template-columns:1fr 1fr;gap:7px}.worldtoast{position:absolute;bottom:65px;left:50%;transform:translateX(-50%);padding:12px 18px;border:1px solid #7baddb;border-radius:12px;background:#10263df5;color:white;z-index:8;max-width:80%;text-align:center;pointer-events:none}.peerbubble{display:block;background:#f3f8ff;color:#152e47;padding:8px;border-radius:9px;margin-bottom:4px;max-width:190px;white-space:normal;overflow-wrap:anywhere;font-weight:normal}.peername{display:block;text-align:center}.worldquiz{position:absolute;inset:0;background:#071729bb;display:grid;place-items:center;z-index:12}.worldquiz article{width:min(440px,90%);background:#142e49;border:1px solid #6292b8;border-radius:18px;padding:24px}.worldquiz button{display:block;width:100%;margin:8px 0;padding:12px;color:white;background:#254769;border:1px solid #52779d;border-radius:9px;cursor:pointer}.worldquiz button:hover{background:#306ca0}#worldQuizClose{background:#193249!important}.worldquiz h2{margin-top:4px}.worldquiz p{line-height:1.5}.worldmini{font-size:11px;color:#9cb9d2;margin:8px 0 0;line-height:1.4}
@media(max-height:730px){#worldTools{top:110px}.chatlog{height:100px}.worldlist{max-height:140px}}@media(max-width:760px){#worldTools{width:220px;right:6px}.worldtabs{grid-template-columns:repeat(2,1fr)}}
#voiceBadge{position:absolute;left:50%;top:20px;transform:translateX(-50%);z-index:9;background:#10334c;border:1px solid #6cabb8;padding:9px 15px;border-radius:30px;color:white;font-weight:bold;pointer-events:none}#voiceBadge.live{background:#13634b;border-color:#7bf0c0;box-shadow:0 0 24px #52e2af66}#voiceHold.live{background:#187653!important} .worldtabs{grid-template-columns:repeat(4,1fr)} .worldtabs button{padding:7px 3px!important;font-size:11px!important}#voiceInfo{min-height:32px} .peername.talking{color:#81f6bd} .peername.talking:before{content:'🎙 '}

#typingHint{min-height:17px;color:#9ad8ee;font-size:11px;padding:3px 0} .peerrow .peeractions{display:flex;gap:4px;flex-shrink:0}.peerrow .peeractions button{padding:5px;font-size:11px}.peerReaction{display:block;text-align:center;font-size:25px;line-height:1.2;text-shadow:0 2px 5px #000}.peerTyping{display:block;color:#9de2ff;text-align:center;font-size:10px}.reactionGrid{display:flex;gap:5px;flex-wrap:wrap}.reactionGrid button{flex:1;font-size:20px!important}.photo-mode #gameHUD,.photo-mode #worldTools,.photo-mode #nameTag,.photo-mode #mpCount,.photo-mode #gameHint,.photo-mode #peerTags,.photo-mode #crossGame,.photo-mode #voiceBadge,.photo-mode #ownReaction{visibility:hidden}#photoBar,#followBadge{position:absolute;left:50%;transform:translateX(-50%);z-index:10;background:#10243bea;border:1px solid #587b9c;padding:10px;border-radius:12px;color:white;display:flex;gap:8px;align-items:center}#photoBar{bottom:20px}#followBadge{top:75px}#photoBar[hidden],#followBadge[hidden]{display:none}#photoBar button,#followBadge button{background:#28527b;color:white;border:1px solid #759bc2;border-radius:8px;padding:8px;cursor:pointer}

#right.v23Transition{animation:v23in .65s ease-out}@keyframes v23in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}#v23Social[hidden]{display:none}
#v23Social{position:absolute;z-index:15;right:18px;bottom:24px;width:min(310px,85vw);max-height:80%;overflow:auto;background:#11263e;border:1px solid #6384a6;border-radius:20px;padding:15px;color:white;box-shadow:0 14px 45px #07132299}#v23Social button{background:#254b72;color:white;border:1px solid #6689ad;border-radius:9px;padding:9px;cursor:pointer;margin:3px}#v23Social .socialgrid{display:grid;grid-template-columns:1fr 1fr;gap:5px}#v23Social h3{margin:8px 0;color:#add4ff}.photo-mode .photo-mode #v23Social{visibility:hidden}

/* R8 · interfaz de sala y minimapa, con los mismos IDs y manejadores */
#app.playing #gameHUD{top:12px;left:12px;width:176px;gap:7px}
body:has(.senati-game-ui[data-release="R43"][data-mode="Multijugador"]) #app.playing #gameHUD,body:has(.senati-game-ui[data-release="R43"][data-mode="Multijugador"]) #app.playing #mpCount{visibility:hidden!important;pointer-events:none!important}
#app.playing #gameHUD .card{background:#101827ed;border:1px solid #34445b;border-radius:11px;padding:9px;box-shadow:0 8px 24px #0004}
#app.playing #gameHUD #gameFloor{font-size:17px!important;color:#edf5ff}
#app.playing #mapGame{margin:6px 0;border:1px solid #34445b;border-radius:7px}
#app.playing #gameHUD .sub{font-size:10px;letter-spacing:.06em;color:#aabbd0}
#app.playing #gameHUD .tiny{font-size:10px;line-height:1.3}
#app.playing #gameHUD button{padding:6px;font-size:11px;border-radius:7px}
#app.playing #nameTag{visibility:hidden}
#app.playing #mpCount{top:72px!important;right:12px!important;background:#101827ed!important;border:1px solid #34445b!important;border-radius:8px!important;padding:6px 9px!important;font-size:11px!important;max-width:280px}
#app.playing #worldTools{top:110px;right:12px;width:min(285px,42vw);filter:none}
#worldTools .worldbar,#worldTools .worldpane{background:#101827f2;border:1px solid #34445b;border-radius:10px;padding:9px;box-shadow:0 8px 24px #0004}
#worldTools .worldbar{font-size:11px;letter-spacing:.06em}
#worldTools .worldtabs{grid-template-columns:repeat(4,minmax(0,1fr));gap:3px}
#worldTools button{background:#25364d;border:1px solid #41536c;border-radius:7px;padding:6px;font-size:11px}
#worldTools button.sel{background:#315f9b;border-color:#8cbdff}
#worldTools .chatlog{height:135px}.chatline{background:#223147;border-radius:7px}.worldlist{max-height:175px}.peerrow{gap:4px;padding:6px 0}
#worldTools .worldpane:not([hidden]){animation:sw-reveal .15s ease-out}
#worldToast{left:auto;right:12px;bottom:90px;transform:none;max-width:min(280px,70vw);background:#101827f2;border:1px solid #34445b;border-left:3px solid #54dfab;border-radius:8px;padding:9px 12px;text-align:left;font-size:12px}
#app.playing #gameHint{bottom:89px;font-size:11px;padding:6px 10px;max-width:50vw}
body:has(.senati-proximity-prompt:not([hidden])) #gameHint{visibility:hidden}
@media(max-width:760px){#app.playing #gameHUD{top:68px;left:6px;width:128px}#app.playing #worldTools{top:100px;right:6px;width:min(220px,46vw)}#app.playing #mpCount{right:6px!important;top:64px!important}#worldTools .worldtabs{grid-template-columns:repeat(2,1fr)}#worldTools .chatlog{height:90px}.worldlist{max-height:105px}#worldToast{bottom:72px;right:6px}#app.playing #gameHint{bottom:72px}}
@media(pointer:coarse){#app.playing #gameHUD{top:120px}#app.playing #worldTools{top:145px}#app.playing #mpCount{top:120px!important}}
@media(prefers-reduced-motion:reduce){#worldTools .worldpane{animation:none!important}}

#quickChat{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin:6px 0}#worldTools #quickChat button{font-size:10px;padding:5px}#peopleSearch{width:100%;margin:7px 0;padding:7px;border:1px solid #41536c;border-radius:7px;background:#152236;color:#fff}#worldPeople .peerrow[hidden]{display:none!important}#peopleCount{margin-bottom:4px}
</style>
</head>
<body>
<div id="app">
  <div id="left" class="panel">
    <div class="sub">EDITOR DE PERSONAJE</div>


    <div class="section">
      <label>Nombre del jugador</label>
      <input id="playerName" type="text" value="<?=h($mpName)?>" maxlength="24" />
    </div>

    <div class="section">
      <div class="sub">MODELO DE AVATAR</div>
      <div class="toggle" id="modelBtns" style="display:grid;grid-template-columns:1fr 1fr">
        <button type="button" data-model="male" class="active" aria-pressed="true">Hombre</button>
        <button type="button" data-model="female" aria-pressed="false">Mujer</button>
      </div>
    </div>
    <div class="section">
      <div class="sub">EXPRESIÓN Y ROSTRO</div>
      <div class="grid2">
        <div>
          <label>Expresión</label>
          <select id="expression">
            <option value="neutral">Neutral</option>
            <option value="happy" selected>Amigable</option>
            <option value="surprised">Sorprendida</option>
            <option value="serious">Seria</option>
            <option value="wink">Guiño</option>
          </select>
        </div>
        <div>
          <label>Largo del cuerpo</label>
          <input id="heightScale" type="range" min="90" max="112" value="100" />
          <div class="rangeVal" id="heightVal">100%</div>
        </div>
      </div>
      <label style="margin-top:8px">Tono de piel</label>
      <div id="skinSwatches" class="swatches"></div>
      <label style="margin-top:10px">Color de ojos</label>
      <div id="eyeSwatches" class="swatches"></div>
      <div class="grid2" style="margin-top:10px"><div><label>Tamaño de ojos</label><select id="eyeSize"><option value="small">Pequeños</option><option value="normal" selected>Normal</option><option value="large">Grandes</option></select></div><div><label>Forma de cejas</label><select id="browStyle"><option value="natural">Natural</option><option value="straight">Rectas</option><option value="arched">Arqueadas</option></select></div></div>
    </div>

    <div class="section">
      <div class="sub">CABELLO</div>
      <div>
        <div>
          <label>Peinado</label>
          <select id="hairStyle"></select>
        </div>

      </div>
      <label style="margin-top:8px">Color de cabello</label>
      <div id="hairSwatches" class="swatches"></div>
    </div>

    <div class="section">
      <div class="sub">ROPA</div>
      <div class="toggle" id="outfitBtns">
        <button data-outfit="senati" class="active">Uniforme SENATI</button>
        <button data-outfit="casual">Ropa casual</button>
      </div>
      <div class="grid2" style="margin-top:8px">
        <div>
          <label>Calzado</label>
          <select id="shoesType">
            <option value="sneakers">Zapatillas</option>
            <option value="sport">Deportivas</option>
            <option value="shoes" selected>Zapatos</option>
          </select>
        </div>
        <div>
          <label>Parte superior</label>
          <select id="jacket"><option value="none" selected>Polo SENATI</option><option value="light">Casaca SENATI</option><option value="hoodie">Casaca con capucha</option></select>
        </div>
      </div>
      <div id="casualOptions" hidden><label style="margin-top:10px">Color de blazer / camisa</label><div id="shirtSwatches" class="swatches"></div><label style="margin-top:10px">Color de pantalón (y corbata)</label><div id="pantSwatches" class="swatches"></div><label style="margin-top:10px">Corbata</label><select id="tie"><option value="on">A juego con el pantalón</option><option value="off">Sin corbata</option></select></div>
      <label style="margin-top:10px">Color de calzado</label><select id="shoeColor"><option value="default">Original</option><option value="black">Negro</option><option value="white">Blanco</option><option value="brown">Marrón</option></select>
    </div>

    <div class="section"><div class="sub">ESTILO Y ACCESORIOS</div><label>Estilo visual</label><select id="avatarStyle"><option value="stylized">Estilizado R41</option><option value="classic">Clásico</option></select><label>Sombrero</label><select id="headwear"><option value="none">Sin sombrero</option><option value="cap">Gorra urbana</option><option value="beanie">Gorro tejido</option></select><label>Mochila</label><select id="backwear"><option value="none">Sin mochila</option><option value="daypack">Mochila estudiantil</option></select><label>Lentes</label><select id="eyewear"><option value="none">Sin lentes</option><option value="frames">Montura oscura</option></select><div class="btnbar"><button type="button" id="saveAvatarR41" class="bigbtn yellow">Guardar apariencia</button><button type="button" id="cancelAvatarR41" class="bigbtn">Cancelar cambios</button></div><button type="button" id="restoreAvatarR41" class="bigbtn">Restaurar apariencia anterior</button><p id="avatarStatusR41" class="tiny" role="status">Vista previa · sin modificar tus datos hasta guardar.</p></div>
    <div class="section">
      <div class="sub">ANIMACIONES</div>
      <div class="anims" style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <button data-anim="idle" class="active">Reposo</button>
        <button data-anim="walk">Caminar</button>
        <button data-anim="run">Correr</button>
        <button data-anim="jump">Saltar</button>
        <button data-anim="sit">Sentarse</button>
        <button data-anim="wave">Saludar</button><button data-anim="clap">Aplaudir</button><button data-anim="cross">Cruzar brazos</button><button data-anim="raise">Mano arriba</button><button data-anim="dance">Bailar</button><button data-anim="phone">Teléfono</button><button data-anim="type">Escribir PC</button><button data-anim="crouch">Agacharse</button><button data-anim="fall">Caer</button><button data-anim="land">Aterrizar</button><button data-anim="stand">Levantarse</button>
      </div>
    </div>

    <div class="section"><label for="startCamera">Cámara inicial</label><select id="startCamera"><option value="third">Tercera persona · libre</option><option value="front">Vista frontal</option><option value="first">Primera persona</option></select><button id="goPlay" class="bigbtn yellow">Guardar avatar y recorrer →</button><div id="releaseMarker" style="margin-top:7px;padding:7px;border:1px solid #497aa9;border-radius:7px;color:#b8d8ff;font-size:11px">R48 · Audio inmersivo · Tienda (6)<span id="shopModuleStatus"> · Cargando módulo…</span></div><a href="arcade.html" style="display:block;text-align:center;background:#263e60;color:#eef5ff;padding:11px;margin-top:8px;border-radius:8px;font-weight:800;text-decoration:none">Arcade · 5 videojuegos →</a></div>
    <div class="section">
      <div class="sub">NOTA</div>
      <div class="tiny">Prueba LAN del módulo multiplayer. El laboratorio es independiente del edificio grupal.</div>
    </div>
  </div>

  <div id="right" class="panel">
    <div id="viewport"></div>
    <div id="hud">
      <div class="card">
        <div style="font-size:22px;font-weight:800">Editor de avatar</div>
        <div class="btnbar">
          <button class="bigbtn" id="facePreview">Ver rostro</button>
          <button class="bigbtn yellow" id="resetPose">Reset</button>
          <button class="bigbtn yellow" id="quickPlay">Recorrer escenario →</button>
        </div>
      </div>
    </div>
    <div id="gameHUD" hidden>
      <div class="card"><div class="sub">UBICACIÓN / LIVE</div><div style="font-size:27px;font-weight:800" id="gameFloor">Piso 1</div><canvas id="mapGame" width="210" height="150"></canvas><div class="tiny"><span style="color:#ffd54b">● Tú</span> · <span id="gameLocation">Exterior SENATI</span></div><label style="margin-top:7px">Planta actual<select id="campusFloor" disabled><option value="0">Piso 1</option><option value="1">Piso 2</option><option value="2">Piso 3</option><option value="3">Piso 4</option><option value="4">Piso 5</option><option value="5">Piso 6</option></select></label></div>
      <div class="card"><div class="sub">CONTROLES</div><div class="controls"><kbd>W A S D</kbd> caminar<br><kbd>Shift</kbd> correr <kbd>Space</kbd> saltar<br><kbd>C/Ctrl</kbd> agacharse <kbd>E</kbd> puerta / silla<br><kbd>V</kbd> libre / frontal / primera<br><kbd>1–6</kbd> accesos <kbd>Esc</kbd> mouse<br><kbd>T</kbd> chat <kbd>B</kbd> hablar (mantener)<br><kbd>N</kbd> efectos sonoros<br><kbd>R</kbd> mano arriba <kbd>F</kbd> compañero<br><kbd>P</kbd> modo foto <kbd>H</kbd> teléfono </div><div class="btnbar"><button id="gameShop" class="bigbtn" style="background:#2459a1;color:white" title="Tienda virtual (6)">Tienda · 6</button><button id="gameCamera" class="bigbtn">Cámara libre</button><button id="gameSports" class="bigbtn" style="background:#246c48;color:white" title="Ir directamente al campo de fútbol">Campo de fútbol</button><button id="gameExit" class="bigbtn yellow">Salir</button></div></div>
    </div><div id="gameHint" hidden></div><div id="peerTags" style="position:absolute;inset:0;pointer-events:none;overflow:hidden" hidden></div><div id="mpCount" style="position:absolute;right:14px;top:70px;background:#13263bea;border:1px solid #547594;border-radius:12px;padding:12px;color:white;font-size:13px" hidden>Conectando…</div><div id="crossGame" hidden>+</div>
    <div id="worldTools" hidden><div class="worldbar"><span>SENATI <b>WORLD</b></span><button id="worldToggle" aria-label="Minimizar panel">−</button></div><div id="worldBody"><div class="worldtabs"><button data-tab="chat" class="sel">Chat</button><button data-tab="people">Equipo</button><button data-tab="gestures">Gestos</button><button data-tab="audio">Audio / FX</button></div>
<div class="worldpane" data-pane="chat"><h3>COMUNICACIÓN EN VIVO</h3><div id="worldLog" class="chatlog" aria-live="polite"></div><div id="typingHint" aria-live="polite"></div><form id="worldForm"><div class="chatcontrols"><select id="worldMode" aria-label="Canal"><option value="global">Global</option><option value="near">Cercanos (5 m)</option><option value="private">Privado</option><option value="group">Equipo / grupo privado</option></select><select id="worldTarget" aria-label="Destinatario" hidden></select></div><div class="chatcontrols"><input id="worldText" type="text" placeholder="Escribe un mensaje…" maxlength="160" required autocomplete="off"><button type="submit">Enviar</button></div></form><div class="worldmini">Mensajes rápidos (selecciona y envía)</div><div id="quickChat" class="quickchat"><button type="button" data-message="¡Hola!">Saludar</button><button type="button" data-message="¿Estudiamos juntos?">Estudiar</button><button type="button" data-message="¿Me puedes ayudar?">Pedir ayuda</button><button type="button" data-message="¡Gracias!">Gracias</button></div><div class="worldmini">T abre el chat · Enter envía · Esc cierra</div></div>
<div class="worldpane" data-pane="people" hidden><h3>COMPAÑEROS EN LÍNEA</h3><select id="worldStatus"><option value="online">Disponible</option><option value="busy">Ocupado</option><option value="lab">En laboratorio</option><option value="call">En llamada</option><option value="afk">Ausente / AFK</option></select><input id="peopleSearch" type="search" maxlength="60" placeholder="Buscar compañero…" aria-label="Buscar compañero"><div id="peopleCount" class="worldmini" aria-live="polite"></div><div id="worldPeople" class="worldlist"></div><p id="groupStatus" class="worldmini">Sin grupo privado</p><button id="groupLeave" disabled style="width:100%">Salir del grupo</button><button id="worldShare" style="width:100%;margin-top:8px">Copiar enlace de sala</button><details style="margin:9px 0"><summary>Amigos y estado</summary><div id="friendsR45" class="worldlist"></div></details><details><summary>Perfiles bloqueados</summary><div id="blocksR45" class="worldlist"></div></details><div class="worldmini">Comparte la IP del servidor Laragon, no localhost.</div></div>
<div class="worldpane" data-pane="gestures" hidden><h3>EXPRESA TU PERSONALIDAD</h3><div class="gestures"><button data-gesture="wave">👋 Saludar</button><button data-gesture="clap">👏 Aplaudir</button><button data-gesture="dance">🎵 Bailar</button><button data-gesture="raise">✋ Mano arriba</button><button data-gesture="cross">Cruzar brazos</button><button data-gesture="phone">Usar teléfono</button><button data-gesture="sit">Sentarse</button></div><h3>REACCIONES RÁPIDAS</h3><div class="reactionGrid"><button data-reaction="👍">👍</button><button data-reaction="👏">👏</button><button data-reaction="😂">😂</button><button data-reaction="😮">😮</button><button data-reaction="❤️">❤️</button></div><button id="worldPhoto" style="width:100%;margin-top:9px">📷 Modo foto · P</button><button id="worldSound" style="width:100%;margin-top:6px">Sonido: apagado</button></div>
<div class="worldpane" data-pane="audio" hidden><h3>VOZ Y EFECTOS</h3><label><input type="checkbox" id="voiceConsentR45"> Permitir voz de proximidad (8 m)</label><small class="worldmini">Desactivada al entrar. Activa sólo si aceptas escuchar y establecer conexiones de voz con compañeros cercanos. B transmite únicamente mientras lo mantienes presionado.</small><button id="voiceButton" style="width:100%">🎙 Habilitar micrófono</button><label style="margin-top:8px">Nivel de voz <meter id="micLevel" min="0" max="1" value="0" style="width:100%"></meter></label><p id="voiceInfo" class="worldmini" aria-live="polite">Mantén B para hablar. Suelta para silenciarte. Voz entre jugadores cercanos (8 m).</p><button id="voiceHold" style="width:100%;touch-action:none">Mantener para hablar · B</button><label style="margin-top:12px">Calidad gráfica</label><select id="fxQuality"><option value="rendimiento">Bajo · rendimiento</option><option value="equilibrado">Medio · equilibrado</option><option value="alto">Alto · recomendado</option><option value="ultra">Ultra · GPU potente</option></select><label><input type="checkbox" id="fxAdaptive" checked> Resolución adaptativa</label><label><input type="checkbox" id="fxContact"> Oclusión ambiental · GTAO</label><div id="fxAdvanced"></div><small id="fxFps" class="worldmini">Calculando FPS…</small><small id="cafeBuildStatus" class="worldmini" style="display:block;color:#b6d9ff">Cafetería · sin cargar</small><small id="hallBuild" class="worldmini" style="display:block">Modelo · sin cargar</small><label style="margin-top:12px"><input type="checkbox" id="fxCamera" checked> Movimiento suave de cámara</label><label>Sensibilidad <input id="cameraSensitivityR42" type="range" min=".4" max="2" step=".05" value="1"><output id="cameraSensitivityValueR42">1.00</output></label><label><input type="checkbox" id="gamepadR42"> Mando estándar (opcional)</label><small class="worldmini">Stick izquierdo: caminar · derecho: mirar · LB correr · A salto · B agacharse · X usar · Y cámara · Start teléfono</small><small id="motionStateR42" class="worldmini" role="status">En reposo</small><label><input type="checkbox" id="fxSounds" checked> Sonidos del entorno</label><label>Volumen de voz</label><input type="range" id="voiceVolume" min="0" max="100" value="80"></div>
</div></div><section id="v23Social" hidden><div style="display:flex;justify-content:space-between"><h3 id="socialName">Compañero</h3><button id="socialClose">×</button></div><div class="socialgrid" id="socialActions"></div><label>Volumen individual</label><input id="socialVolume" type="range" min="0" max="100" value="100"><button id="socialMute">Silenciar</button><div id="socialInbox"></div></section><div id="ownReaction" hidden style="position:absolute;pointer-events:none;z-index:4;font-size:30px;transform:translate(-50%,-100%);text-shadow:0 2px 6px #13263b"></div><div id="photoBar" hidden><span>Modo foto</span><label title="Exposición fotográfica">Luz <input id="photoExposure" type="range" min=".65" max="1.65" step=".05" value="1" style="width:76px"></label><label title="Campo visual fotográfico">FOV <input id="photoFov" type="range" min="32" max="85" step="1" value="55" style="width:76px"></label><label><input id="photoClean" type="checkbox"> Sin partículas</label><button id="takePhoto">📷 Capturar</button><button id="exitPhoto">Volver · P</button></div><div id="followBadge" hidden><span id="followName"></span><button id="stopFollow">Dejar de seguir</button></div><div id="voiceBadge" hidden></div><div id="worldToast" class="worldtoast" hidden></div><div id="liftPanel" class="worldquiz" hidden><article><div class="sub">ASCENSOR SENATI</div><h2 id="liftTitle">Selecciona una planta</h2><p id="liftInfo" aria-live="polite">Viaje compartido</p><div id="liftChoices" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px"></div><button id="liftClose" style="margin-top:12px">Cerrar</button></article></div><div id="worldQuiz" class="worldquiz" hidden><article><div class="sub" id="seatTitle">LABORATORIO · RETO DE REDES</div><p id="seatInfo" aria-live="polite"></p><h2 id="worldQuestion"></h2><div id="worldAnswers"></div><p id="worldFeedback" aria-live="polite"></p><details id="labPracticeR44" hidden style="margin:12px 0;border:1px solid #547594;border-radius:9px;padding:10px"><summary style="cursor:pointer;font-weight:800">Prácticas guiadas de laboratorio</summary><div id="labCasesR44" style="display:grid;gap:6px;margin-top:8px"></div></details><button id="worldQuizClose">Volver al recorrido</button></article></div><div id="nameTag">Jugador</div>
    <div id="footerBar">
      <div class="leftinfo">
        <span class="animeBadge">👀 ojos expresivos</span>
        <span class="animeBadge">💇 peinados estilizados 3D</span>
                <span class="animeBadge">👟 calzado</span>
      </div>
      <div class="tiny">Prueba multiplayer LAN · PHP + MySQL</div>
    </div>
  </div>
</div>

<script type="module">
import * as T from './public/assets/multiplayer-three.js?v=<?=h($mpEngineVersion)?>';
import {mountMobileControls,isTouchDevice} from './src/mobile-controls.js';
import {liftPosition as valeryLiftPosition,liftDoorOpen} from './src/valery-sync.js';
import {SOCIAL_REVISION,pushSnapshot,samplePeer,createNetworkClock,retryDelay as nextRetryDelay,stalePeer} from './src/network-social-r45.js';
import {advanceJump,sweepAxes,gameKey,movementKeys,movementVector,stairBase,isTyping} from './src/movement-core.js';
import {MOVEMENT_REVISION,smoothAngle,cameraZoom,motionLabel,textFocus,inputBlocked,createGamepadInput,dispatchGameAction,readCameraPrefs,saveCameraPrefs} from './src/movement-camera-r42.js';
import {speedBoost} from './src/campus-education.js';
import {createGameHUD,THEMES} from './src/game-ui.js';
import {attachShopWear,SHOP,findHairMaterials} from './src/world-shop.js';
import {AVATAR_REVISION,appearanceSnapshot,normalizeAvatarExtras,visualState,poseTransition,blendJointPose,decorateAvatar,syncAvatarAccessories} from './src/avatar-visual-r41.js';
import {createWorldLoading} from './src/world-loading.js';
import {INTERACTION_REVISION,COLLAB_PROMPT,renderLabPractice,createSessionGuide} from './src/campus-experiences-r44.js';
import {campusSound,playCampusSound,surfaceFor,AUDIO_REVISION} from './src/campus-audio-r48.js';
import {nearestInteraction,buildingInteractions,seatOccupied,createProximityPrompt,doorCandidates,liftCandidates,doorCanToggle,createInteractionPanel,interactionSound,createViewTransition,cafeAmbience} from './src/interaction-core.js';
const {insideFootprint,canCrossBuilding,canOccupyPyramidInterior}=T;
const THREE={Scene:T.S,Color:T.C,Fog:T.a3,WebGLRenderer:T.W,PerspectiveCamera:T.P,HemisphereLight:T.H,DirectionalLight:T.D,Mesh:T.Q,MeshStandardMaterial:T.l,MeshBasicMaterial:T.K,Group:T.G,SphereGeometry:T.y,BoxGeometry:T.w,CapsuleGeometry:T.a2,CylinderGeometry:T._,PlaneGeometry:T.s,CircleGeometry:T.s,CanvasTexture:T.J,Clock:T.k,DoubleSide:T.c,PCFSoftShadowMap:T.a,SRGBColorSpace:T.b};
function interleavedGeometry(vertices){const p=[],n=[],uv=[];for(let i=0;i<vertices.length;i+=8){p.push(...vertices.slice(i,i+3));n.push(...vertices.slice(i+3,i+6));uv.push(...vertices.slice(i+6,i+8));}const g=new T.o();g.setAttribute('position',new T.p(new Float32Array(p),3));g.setAttribute('normal',new T.p(new Float32Array(n),3));g.setAttribute('uv',new T.p(new Float32Array(uv),2));g.computeBoundingSphere();return g;}

try {


const $ = id => document.getElementById(id);
const state = {
  program:'',studentRole:<?=json_encode($mpRole,JSON_HEX_TAG|JSON_HEX_APOS|JSON_HEX_AMP|JSON_HEX_QUOT)?>,
  name:<?=json_encode($mpName,JSON_HEX_TAG|JSON_HEX_APOS|JSON_HEX_AMP|JSON_HEX_QUOT|JSON_INVALID_UTF8_SUBSTITUTE)?>,
  model:'male',
  expression:'happy',
  skin:'#e9b28b',
  eye:'#5f4433',
  hair:'#533424',
  hairStyle:'short',
  eyeSize:'normal',browStyle:'natural',shirtColor:'#0d56b6',pantColor:'#2a2e39',shoeColor:'default',tie:'on',
  avatarStyle:'stylized',headwear:'none',backwear:'none',eyewear:'none',
  hairAcc:'none',
  outfit:'senati',
  shoesType:'shoes',
  jacket:'none',
  glasses:false,
  backpack:false,
  headphones:false,
  extraAcc:false,
  heightScale:1,
  anim:'idle',
  autoRotate:false
};

const scene = new THREE.Scene();const r44Guide=createSessionGuide(THREE,scene);
scene.background = new THREE.Color('#a9c7e7');
scene.fog = new THREE.Fog('#a9c7e7', 12, 28);
const renderer = new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.25));
renderer.setSize($('right').clientWidth, $('right').clientHeight);
renderer.shadowMap.enabled = true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.outputColorSpace=THREE.SRGBColorSpace;
$('viewport').appendChild(renderer.domElement);
const camera = new THREE.PerspectiveCamera(40, $('right').clientWidth / $('right').clientHeight, 0.1, 350);
const nativeLookAt=camera.lookAt.bind(camera);camera.target=[0,0,0];camera.lookAt=(x,y,z)=>{camera.target=[x,y,z];nativeLookAt(x,y,z);};
camera.position.set(0,2.0,6.2);

const hemi=new THREE.HemisphereLight(0xf7fbff,0x7593a8,1.35);scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff5e6, 2.6);
sun.position.set(5,8,6); sun.castShadow = true; sun.shadow.mapSize.set(1024,1024);
scene.add(sun);

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(16,16),
  new THREE.MeshStandardMaterial({color:'#cbd8e8', roughness:.9})
);
floor.rotation.x = -Math.PI/2; floor.receiveShadow = true; scene.add(floor);
const platform = new THREE.Mesh(
  new THREE.CylinderGeometry(1.55, 1.8, .16, 64),
  new THREE.MeshStandardMaterial({color:'#3a6bb4', metalness:.15, roughness:.35})
);
platform.position.y = .08; platform.receiveShadow = true; scene.add(platform);

let avatarRoot = new THREE.Group();
let buildingPeer=false;
scene.add(avatarRoot);
let parts = {};

function mat(color, rough=.72, metal=.0){ return new THREE.MeshStandardMaterial({color, roughness:rough, metalness:metal,side:THREE.DoubleSide}); }
function sphere(color, sx, sy, sz){
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 22), mat(color));
  m.scale.set(sx, sy, sz); m.castShadow = true; return m;
}
function box(color, sx, sy, sz, r=.68){
  const m = new THREE.Mesh(new THREE.BoxGeometry(1,1,1), mat(color, r));
  m.scale.set(sx, sy, sz); m.castShadow = true; return m;
}
function capsule(color, radius=.16, len=.42){
  const g = new THREE.CapsuleGeometry(radius, len, 8, 16);
  const m = new THREE.Mesh(g, mat(color)); m.castShadow = true; return m;
}
// Malla elíptica de secciones suavizadas: un solo torso, sin esfera abdominal.
function tailoredMesh(color, rings, segments=40) {
  const vertices=[];
  const tau=2*Math.PI;
  function vertex(i,j){
    const [y,rx,rz]=rings[i], a=tau*j/segments, c=Math.cos(a), b=Math.sin(a);
    const lo=rings[Math.max(0,i-1)], hi=rings[Math.min(rings.length-1,i+1)];
    const dy=hi[0]-lo[0], dx=(hi[1]-lo[1])*c, dz=(hi[2]-lo[2])*b;
    const nx=rz*c*dy, ny=-(rx*b*dz+rz*c*dx), nz=rx*b*dy;
    const n=Math.hypot(nx,ny,nz)||1;
    return [rx*c,y,rz*b,nx/n,ny/n,nz/n,j/segments,i/(rings.length-1)];
  }
  for(let i=0;i<rings.length-1;i++)for(let j=0;j<segments;j++){
    const a=vertex(i,j),b=vertex(i+1,j),c=vertex(i+1,j+1),d=vertex(i,j+1);
    vertices.push(...a,...b,...c,...a,...c,...d);
  }
  const geo=interleavedGeometry(vertices);
  const mesh=new THREE.Mesh(geo,mat(color)); mesh.castShadow=true;return mesh;
}
const shirtProfile=[[1.07,.001,.001],[1.08,.205,.132],[1.12,.225,.145],[1.22,.232,.148],[1.36,.232,.149],[1.50,.238,.154],[1.63,.252,.158],[1.73,.278,.162],[1.80,.286,.150],[1.85,.252,.136],[1.90,.175,.102],[1.94,.082,.078],[1.95,.001,.001]];
const femaleProfile=[[1.07,.001,.001],[1.08,.235,.145],[1.12,.25,.155],[1.24,.239,.155],[1.36,.221,.151],[1.49,.229,.16],[1.62,.248,.176],[1.73,.273,.17],[1.80,.278,.156],[1.86,.237,.135],[1.91,.151,.109],[1.94,.078,.079],[1.95,.001,.001]];
function activeShirtProfile(outer=false){let profile=state.model==='female'?femaleProfile:shirtProfile;if(state.outfit==='casual'&&state.jacket==='hoodie')profile=[[.91,.001,.001],[.925,.235,.145],[.99,.245,.15],...profile.slice(2)];return profile.map(([y,x,z])=>[y,x*(outer?1.08:1),z*(outer?1.10:1)]);}
function shirtMesh(color,outer=false){return tailoredMesh(color,activeShirtProfile(outer));}
function clearGroup(g){ while(g.children.length){ const c=g.children.pop(); c.traverse(o=>{ if(o.geometry) o.geometry.dispose?.(); if(o.material) { if(Array.isArray(o.material)) o.material.forEach(m=>m.dispose?.()); else o.material.dispose?.(); } }); } }

function buildAvatar(){
  clearGroup(avatarRoot); parts={};
  const female=state.model==='female';
  avatarRoot.scale.setScalar(state.heightScale);

  const body = new THREE.Group(); avatarRoot.add(body); parts.body = body;

  // hips / root offset
  const root = new THREE.Group(); root.position.y = .15; body.add(root); parts.root = root;

  // pelvis + torso
  const pelvis=tailoredMesh(state.outfit==='senati'?'#191b22':state.pantColor,[[.86,.001,.001],[.91,.18,.11],[.99,.235,.145],[1.08,.245,.15],[1.14,.24,.14],[1.15,.001,.001]],40);pelvis.material.userData.senatiSurface='fabric';root.add(pelvis);
  const pantColor = state.outfit === 'senati' ? '#191b22' : state.pantColor;
  const casualFormal = state.outfit==='casual' && state.jacket!=='none';
  const torsoColor = state.outfit === 'senati' ? '#0d56b6' : (casualFormal ? '#f4f6fb' : state.shirtColor);
  const topColor = state.outfit==='senati'
    ? (state.jacket==='hoodie' ? '#0c305c' : torsoColor)
    : (casualFormal ? state.shirtColor : torsoColor);
  const torso = shirtMesh(topColor,state.jacket!=='none'); root.add(torso); parts.torso = torso;torso.material.detail=1;torso.material.userData.senatiSurface='fabric';torso.material.roughness=.82;

  // Superficies de ropa ajustadas al contorno real del torso.
  const outer=state.jacket!=='none';
  const clothingProfile=activeShirtProfile(outer);
  function contour(x,y){
    let i=0;while(i<clothingProfile.length-2&&y>clothingProfile[i+1][0])i++;
    const a=clothingProfile[i],b=clothingProfile[i+1],t=Math.max(0,Math.min(1,(y-a[0])/(b[0]-a[0])));
    const rx=a[1]+(b[1]-a[1])*t,rz=a[2]+(b[2]-a[2])*t;
    return rz*Math.sqrt(Math.max(0,1-(x/Math.max(rx,.001))**2));
  }
  // Paneles triangulados y subdivididos para que las solapas no floten ni se corten con el pecho.
  function patch(points,color,offset=.008){
    const verts=[];
    const point=(a,b,c,u,v)=>{const x=a[0]+(b[0]-a[0])*u+(c[0]-a[0])*v,y=a[1]+(b[1]-a[1])*u+(c[1]-a[1])*v;return [x,y,contour(x,y)+offset,0,0,1,0,0];};
    const n=12;
    for(let k=1;k<points.length-1;k++){
      const a=points[0],b=points[k],c=points[k+1];const v=(i,j)=>point(a,b,c,i/n,j/n);
      for(let i=0;i<n;i++)for(let j=0;j<n-i;j++){verts.push(...v(i,j),...v(i+1,j),...v(i,j+1));if(i+j<n-1)verts.push(...v(i+1,j),...v(i+1,j+1),...v(i,j+1));}
    }
    const geo=interleavedGeometry(verts);const mesh=new THREE.Mesh(geo,mat(color));root.add(mesh);return mesh;
  }
  const collarTone=state.outfit==='senati'?'#08477f':casualFormal?'#f8f9fc':'#d8e0e7';
  if(casualFormal){
    // Camisa blanca visible en la abertura; blazer abierto, sin piezas sobresalientes.
    const opening=[[1.92,.071],[1.80,.125],[1.62,.095],[1.40,.047],[1.10,.040]];for(let i=0;i<opening.length-1;i++){const [y,a]=opening[i],[yy,b]=opening[i+1];patch([[-a,y],[a,y],[b,yy],[-b,yy]],'#f4f6fb',.014);}
    // Solapas simétricas, con muesca y borde cosido, pegadas al cuerpo.
    const shade=(hex,f)=>'#'+[1,3,5].map(i=>Math.round(parseInt(hex.slice(i,i+2),16)*f).toString(16).padStart(2,'0')).join('');
    for(const side of [-1,1]){
      const mirror=p=>p.map(([x,y])=>[side*x,y]);
      patch(mirror([[.060,1.925],[.150,1.872],[.180,1.79],[.115,1.755],[.159,1.705],[.041,1.435],[.066,1.657],[.116,1.79]]),shade(topColor,.82),.021);
      patch(mirror([[.178,1.36],[.088,1.36],[.088,1.345],[.178,1.345]]),shade(topColor,.72),.012);
    }
    for(const y of [1.39,1.27]){const btn=sphere('#202e42',.012,.012,.007);btn.position.set(.043,y,contour(.043,y)+.022);root.add(btn);}
  }
  for(const side of [-1,1]){
    patch([[side*.016,1.918],[side*.067,1.94],[side*.117,1.862],[side*.064,1.79]],collarTone,.028);
  }
  if(!casualFormal){patch([[-.019,1.84],[.019,1.84],[.019,1.63],[-.019,1.63]],state.outfit==='senati'?'#0a438e':'#d1d7e0',.012);}
  for(let i=0;i<3;i++){const y=1.79-i*.07,btn=sphere(casualFormal?'#18528a':'#f0f3f6',.010,.010,.006);btn.position.set(0,y,contour(0,y)+.024);root.add(btn);}
  if(state.outfit==='casual'&&state.tie==='on'){
    patch([[-.024,1.876],[.024,1.876],[.031,1.84],[0,1.801],[-.031,1.84]],pantColor,.040);
    patch([[-.015,1.81],[.015,1.81],[.047,1.49],[0,1.448],[-.047,1.49]],pantColor,.037);
  }
  // neck / head
  const neck = capsule(state.skin, .08, .08); neck.position.y = 1.98; root.add(neck);
  const headPivot = new THREE.Group(); headPivot.position.y = 2.22; root.add(headPivot); parts.headPivot = headPivot;
  const head=tailoredMesh(state.skin,[[-.34,.001,.001],[-.32,.088,.092],[-.29,.15,.155],[-.24,.205,.210],[-.17,.248,.255],[-.08,.279,.278],[.02,.287,.284],[.12,.281,.274],[.22,.252,.236],[.29,.182,.172],[.335,.092,.087],[.345,.001,.001]],64);head.scale.x=female?.95:1.03; head.scale.y=female?1.0:.975;if(state.avatarStyle!=='classic'){const pos=head.geometry.attributes.position;for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);const side=Math.abs(x)/.287;const chin=1+.075*Math.exp(-Math.pow((y+.19)/.10,2))*side;pos.setXYZ(i,x*chin,y,z);}pos.needsUpdate=true;head.geometry.computeVertexNormals();head.geometry.computeBoundingSphere();} headPivot.add(head);parts.head=head;
  for(const side of [-1,1]){const ear=sphere(state.skin,female?.057:.052,female?.085:.080,female?.047:.045);ear.position.set(side*(female?.268:.286),-.072,0);headPivot.add(ear);}
  // La mandíbula forma parte de la cabeza, sin un bulto separado.
  const nose = sphere(state.skin, female?.032:.044,.052,.046); nose.position.set(0,-.005,.255); headPivot.add(nose); parts.nose=nose;
  const mouth = sphere('#8e554f', female?.036:.032, female?.022:.015, .012); mouth.position.set(0,-.145,.256); headPivot.add(mouth); parts.mouth=mouth;
  const speechMouth=sphere('#48272c',.045,.016,.012);speechMouth.position.set(0,-.143,.272);speechMouth.visible=false;headPivot.add(speechMouth);parts.speechMouth=speechMouth;
  const speechTeeth=sphere('#fff7e9',.030,.007,.006);speechTeeth.position.set(0,-.132,.282);speechTeeth.visible=false;headPivot.add(speechTeeth);parts.speechTeeth=speechTeeth;
  // eyes
  const eyeFactor=state.eyeSize==='small'?.83:state.eyeSize==='large'?1.13:1;
  const eyeL = sphere('#fffaf0', female?.076:.064,female?.084:.070,.031); eyeL.position.set(-.112,.034,.257); headPivot.add(eyeL);
  const eyeR = sphere('#fffaf0', female?.076:.064,female?.084:.070,.031); eyeR.position.set(.112,.034,.257); headPivot.add(eyeR);parts.eyeL=eyeL;parts.eyeR=eyeR;[eyeL,eyeR].forEach(o=>{o.scale.x*=eyeFactor;o.scale.y*=eyeFactor;});parts.eyeBase=[eyeL.scale.y,eyeR.scale.y];
  const irisL = sphere(state.eye, female?.034:.030, female?.045:.038, .012); irisL.position.set(-.11,.024,.282); headPivot.add(irisL); parts.irisL=irisL;
  const irisR = sphere(state.eye, female?.034:.030, female?.045:.038, .012); irisR.position.set(.11,.024,.282); headPivot.add(irisR); parts.irisR=irisR;
  const pupilL = sphere('#111820', .016,.024,.008); pupilL.position.set(-.11,.025,.294); headPivot.add(pupilL); parts.pupilL=pupilL;
  const pupilR = sphere('#111820', .016,.024,.008); pupilR.position.set(.11,.025,.294); headPivot.add(pupilR); parts.pupilR=pupilR;
  const browL = box(state.hair, female?.10:.11, female?.012:.028, .03); browL.position.set(-.11,female?.142:.136,.25); browL.rotation.z=female?.08:.03; headPivot.add(browL); parts.browL=browL;
  const browR = box(state.hair, female?.10:.11, female?.012:.028, .03); browR.position.set(.11,female?.142:.136,.25); browR.rotation.z=female?-.08:-.03; headPivot.add(browR); parts.browR=browR;
  const browAngle=state.browStyle==='straight'?.015:state.browStyle==='arched'?.20:female?.08:.03;
  parts.browRest=[browAngle,-browAngle];parts.browHeight=female?.142:.136;
  [irisL,irisR,pupilL,pupilR].forEach(o=>{o.scale.x*=eyeFactor;o.scale.y*=eyeFactor;});
  parts.irisBase=[irisL.scale.y,irisR.scale.y];parts.pupilBase=[pupilL.scale.y,pupilR.scale.y];parts.eyeFactor=eyeFactor;
  const gleams=[];for(const side of [-1,1]){const glint=sphere('#fffdf5',.008*eyeFactor,.010*eyeFactor,.004);glint.position.set(side*.11-.009,.037,.301);headPivot.add(glint);gleams.push(glint);}parts.gleams=gleams;
  if(female){
    const blushL = sphere('#ef9fa0', .045,.026,.01); blushL.position.set(-.19,-.06,.21); blushL.material.transparent=true; blushL.material.opacity=.55; headPivot.add(blushL);
    const blushR = sphere('#ef9fa0', .045,.026,.01); blushR.position.set(.19,-.06,.21); blushR.material.transparent=true; blushR.material.opacity=.55; headPivot.add(blushR);
    for(const side of [-1,1]){
      const lash=sphere('#30201f',.076,.014,.025);lash.position.set(side*.112,.097,.276);lash.rotation.z=side*.09;headPivot.add(lash);
    }
  }
  // Cabello: superficie continua, con línea frontal y mechones esculpidos.
  const hairColor=state.hair, hs=state.hairStyle;
  function hairSurface(fn,nu,nv,color){
    const verts=[];
    function vertex(u,v){const a=fn(u,v),d=.0005;
      const du=fn(Math.min(1,u+d),v).map((x,i)=>x-fn(Math.max(0,u-d),v)[i]);
      const dv=fn(u,v+d).map((x,i)=>x-fn(u,v-d)[i]);
      let n=[du[1]*dv[2]-du[2]*dv[1],du[2]*dv[0]-du[0]*dv[2],du[0]*dv[1]-du[1]*dv[0]];let l=Math.hypot(...n)||1;n=n.map(x=>x/l);
      return [...a,...n,u,v];}
    for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){let a=vertex(i/nu,j/nv),b=vertex((i+1)/nu,j/nv),c=vertex((i+1)/nu,(j+1)/nv),d=vertex(i/nu,(j+1)/nv);verts.push(...a,...b,...c,...a,...c,...d)}
    const geo=interleavedGeometry(verts);let m=new THREE.Mesh(geo,mat(color,.85));headPivot.add(m);return m;
  }
  if(female){
  hairSurface((u,v)=>{
    let a=2*Math.PI*v,front=Math.cos(a),side=Math.abs(Math.sin(a));
    let edge;
    if(female){
      edge=front>.0?1.10+.77*Math.pow(side,2):1.87+.56*(-front);
    }else{
      edge=front>.0?0.98+.48*Math.pow(side,1.55):1.26+.24*(-front);
    }
    let locks;
    if(hs==='short'){
      locks=female?Math.pow(Math.abs(Math.sin(a*5+.8)),4)*.22:(0.07*Math.sin(a*4.3+0.6)+0.035*Math.sin(a*8.1))*Math.max(0,front+.18);
    }else{
      locks=.07*Math.sin(a*7+1);
    }
    edge+=locks*Math.max(0,front);
    let th=.001+(edge-.001)*u;
    let ridge=female?(1+.018*Math.cos(a*15+th*3)+.013*Math.cos(a*26-th*2)):(1+.012*Math.cos(a*10+th*2)+.008*Math.cos(a*18-th*2));
    const yBase=female?(.025+.354*Math.cos(th)+.012*Math.sin(th)*Math.sin(a*5)):(.045+.336*Math.cos(th)+.007*Math.sin(th)*Math.sin(a*3));
    return [.307*Math.sin(th)*Math.sin(a)*ridge,yBase,.306*Math.sin(th)*Math.cos(a)*ridge];
  },38,96,hairColor);
  }else{
    const fade=hs==='fade',crew=hs==='crew',spiky=hs==='spiky';
    hairSurface((u,v)=>{
      const a=2*Math.PI*v,front=Math.cos(a),side=Math.abs(Math.sin(a));
      const frontEdge=fade?1.11:crew?1.08:spiky?1.15:1.35,sideEdge=fade?1.38:crew?1.47:1.66;
      let edge=front>=0?frontEdge+(sideEdge-frontEdge)*Math.pow(side,1.45):sideEdge+(2.18-sideEdge)*Math.pow(-front,1.2);
      edge+=(spiky?.18:crew?.007:fade?.035:.105)*Math.sin(a*(spiky?9:7)+.7)*Math.max(0,front);
      const th=.001+(edge-.001)*u,crown=Math.max(0,Math.cos(th));
      const r=.307+(fade?.012*crown:0),ridge=1+(spiky?.025:crew?.003:.009)*Math.cos(16*a+th*3);
      let yy=.022+.35*Math.cos(th)+(fade?.065:crew?.012:spiky?.05:.027)*crown;
      if(crew)yy=Math.min(yy,.365);
      return [r*Math.sin(th)*Math.sin(a)*ridge,yy,.307*Math.sin(th)*Math.cos(a)*ridge];
    },38,96,hairColor);
    if(fade){
      // Parte superior más voluminosa, laterales rebajados.
      const top=sphere(hairColor,.238,.091,.232);top.position.set(0,.315,.025);headPivot.add(top);
    }
    if(spiky){
      for(const [x,y,z,rx,rz] of [[-.16,.27,.10,-.25,.40],[-.08,.32,.13,-.35,.24],[0,.34,.12,-.38,0],[.09,.31,.11,-.31,-.24],[.16,.27,.05,-.20,-.45]]){
        const sp=tailoredMesh(hairColor,[[-.075,.001,.001],[-.04,.07,.065],[.02,.071,.06],[.09,.036,.029],[.15,.001,.001]],24);sp.position.set(x,y,z);sp.rotation.set(rx,0,rz);headPivot.add(sp);
      }
    }
  }

  if(hs==='long'||hs==='wavy'){
    // Una cortina de cabello unida al cuero cabelludo, no esferas separadas.
    const length=hs==='long'?1.04:.67;
    parts.hairMotion=hairSurface((u,v)=>{
      const a=(1.03+v*(2*Math.PI-2.06)), wave=(hs==='wavy'||female)?.023: .009;
      const flare=1+.13*Math.sin(u*Math.PI)-.27*Math.pow(u,5);
      const rx=.307*flare,rz=.302*(1-.31*u);
      const wiggle=wave*Math.sin(u*10+a*3)*Math.sin(u*Math.PI);
      return [(rx+wiggle)*Math.sin(a),.025-length*u+.035*Math.cos(a*6)*Math.pow(u,4),(rz+wiggle)*Math.cos(a)-.07*u];
    },44,80,hairColor);
  }else if(hs==='ponytail'){
    const tail=tailoredMesh(hairColor,[[-.76,.001,.001],[-.68,.055,.06],[-.54,.085,.09],[-.35,.105,.10],[-.16,.10,.11],[.03,.065,.065],[.08,.001,.001]],40);tail.position.set(0,-.04,-.285);tail.rotation.x=-.21;headPivot.add(tail);parts.hairMotion=tail;parts.hairRest=-.21;
  }

  // Brazos
  function makeArm(side){
    const g = new THREE.Group(); g.position.set(side*(female?.247:.276),1.745,0); root.add(g);
    const sleeveColor = topColor; const longSleeve=state.jacket!=='none';
    // El hombro redondeado comparte el pivote del brazo y penetra suavemente en el torso.
    const shoulder=sphere(sleeveColor,.119,.122,.128); shoulder.position.y=.005; g.add(shoulder);
    const upper=tailoredMesh(longSleeve?sleeveColor:state.skin,[[-.515,.001,.001],[-.49,.074,.077],[-.43,.083,.086],[-.30,.093,.097],[-.17,.102,.107],[-.06,.108,.115],[.035,.107,.113],[.095,.073,.08],[.125,.001,.001]],40); g.add(upper);
    if(!longSleeve){const shortSleeve=tailoredMesh(sleeveColor,[[-.245,.092,.098],[-.228,.105,.112],[-.12,.117,.121],[-.015,.121,.128],[.065,.103,.11],[.115,.064,.072],[.132,.001,.001]],40);g.add(shortSleeve);}
    const joint=new THREE.Group();joint.position.y=-.46;g.add(joint);
    const elbow=sphere(longSleeve?sleeveColor:state.skin,.084,.094,.087);joint.add(elbow);
    const lower=tailoredMesh(longSleeve?sleeveColor:state.skin,[[-.35,.052,.054],[-.32,.060,.063],[-.24,.068,.070],[-.14,.078,.080],[-.06,.084,.086],[.04,.081,.084],[.095,.001,.001]],40);joint.add(lower);
    if(longSleeve){const cuff=tailoredMesh(sleeveColor,[[-.35,.053,.055],[-.33,.066,.066],[-.29,.068,.068],[-.28,.060,.060]],40);joint.add(cuff);}
    const hand=sphere(state.skin,.055,.083,.044);hand.position.set(0,-.365,.013);joint.add(hand);
    const fingers=[];for(let i=0;i<4;i++){
      const finger=sphere(state.skin,.011,.031,.013);finger.position.set((i-1.5)*.019,-.425+(i===0||i===3?.009:0),.014);joint.add(finger);fingers.push(finger);
    }
    const thumb=sphere(state.skin,.022,.039,.023);thumb.position.set(-side*.048,-.347,.028);thumb.rotation.z=-side*.4;joint.add(thumb);
    return {group:g, upper, lower, hand, joint, fingers, thumb};
  }
  parts.leftArm = makeArm(-1);
  parts.rightArm = makeArm(1);

  // Pantalón de malla continua, con caída recta y sin rodillas esféricas.
  function makeLeg(side){
    const g=new THREE.Group();g.position.set(side*.125,1.02,0);root.add(g);
    const leg=tailoredMesh(pantColor,[[-.65,.001,.001],[-.62,.083,.086],[-.54,.091,.096],[-.40,.101,.108],[-.20,.112,.115],[-.045,.12,.12],[.09,.11,.11],[.13,.001,.001]],32);g.add(leg);leg.material.detail=.8;leg.material.userData.senatiSurface='fabric';
    const knee=new THREE.Group();knee.position.y=-.58;g.add(knee);
    const shin=tailoredMesh(pantColor,[[-.54,.001,.001],[-.525,.076,.083],[-.45,.080,.086],[-.26,.084,.089],[-.09,.088,.095],[.035,.089,.095],[.09,.001,.001]],32);shin.material.detail=.8;shin.material.userData.senatiSurface='fabric';knee.add(shin);
    const shoeColor=state.shoeColor==='black'?'#171a20':state.shoeColor==='white'?'#eef4ff':state.shoeColor==='brown'?'#694631':state.shoesType==='shoes'?'#16191e':state.shoesType==='sport'?'#d3dcef':'#eef4ff';
    const soleColor=state.shoesType==='shoes'?'#14161a':'#c1cbd7';
    const ankle=new THREE.Group();ankle.position.y=-.55;knee.add(ankle);
    const shoe=sphere(shoeColor,.105,.083,.174);shoe.position.set(0,-.03,.057);ankle.add(shoe);
    const sole=sphere(soleColor,.11,.025,.181);sole.position.set(0,-.08,.057);ankle.add(sole);
    return {group:g,shoe,knee,ankle};
  }
  parts.leftLeg=makeLeg(-1);parts.rightLeg=makeLeg(1);

  if(state.outfit==='senati'&&state.jacket==='hoodie'){const hood=sphere(topColor,.23,.14,.17);hood.position.set(0,1.92,-.16);root.add(hood);}
  // Emblema blanco inspirado en la foto: S geométrica dentro de un hexágono, SENATI debajo.
  if(state.outfit==='senati'||casualFormal){
    const canvas=document.createElement('canvas');canvas.width=256;canvas.height=256;const ctx=canvas.getContext('2d');
    ctx.fillStyle='#ffffff';
    function shape(points){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();}
    shape([[96,23],[157,23],[172,46],[110,46],[89,78],[106,101],[141,101],[133,88],[111,88],[102,75],[111,62],[144,62],[166,90],[150,118],[94,118],[66,80]]);
    shape([[163,57],[190,92],[161,139],[100,139],[84,123],[150,123],[172,92],[153,71],[118,71],[110,82],[102,72],[113,57]]);
    ctx.font='bold 44px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('SENATI',128,190);
    const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
    function decal(w,h,x,y,back=false){
      const vertices=[],n=12;
      const vert=(i,j)=>{const u=i/n,v=j/n,xx=x+(u-.5)*w*(back?-1:1),yy=y+(v-.5)*h;return [xx,yy,(contour(xx,yy)+.016)*(back?-1:1),0,0,back?-1:1,u,v];};
      for(let i=0;i<n;i++)for(let j=0;j<n;j++)vertices.push(...vert(i,j),...vert(i+1,j),...vert(i+1,j+1),...vert(i,j),...vert(i+1,j+1),...vert(i,j+1));
      const geo=interleavedGeometry(vertices);root.add(new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:tex,transparent:true})));
    }
    decal(casualFormal?.085:.111,casualFormal?.085:.111,.15,1.65);
    if(state.outfit==='senati')decal(.205,.205,0,1.66,true);
  }
  decorateAvatar(THREE,parts,state,{box,sphere});avatarRoot.userData.avatarRevision=AVATAR_REVISION;
  applyExpression();
  if(!buildingPeer)updateTag();
}

function applyExpression(){
  if(!parts.mouth) return;
  // reset defaults
  parts.mouth.scale.set(1,1,1); parts.mouth.position.set(0,-.142,.256);
  parts.browL.rotation.z=parts.browRest[0]; parts.browR.rotation.z=parts.browRest[1];parts.browL.position.y=parts.browR.position.y=parts.browHeight;
  parts.mouth.visible=true; parts.irisL.scale.y=parts.irisBase[0]; parts.irisR.scale.y=parts.irisBase[1]; parts.irisL.position.y=.025; parts.irisR.position.y=.025;
  parts.pupilL.scale.y=parts.pupilBase[0]; parts.pupilR.scale.y=parts.pupilBase[1];
  if(state.expression==='neutral'){
    parts.mouth.scale.set(.038,.028,.020);
  } else if(state.expression==='happy'){
    parts.mouth.scale.set(.042,.022,.013); parts.mouth.position.set(0,-.145,.246);
    parts.browL.position.y = parts.browHeight+.008;
  } else if(state.expression==='surprised'){
    parts.mouth.visible=true; parts.mouth.scale.set(.048,.060,.022); parts.mouth.position.set(0,-.14,.248);
    if(!parts.surprise){ parts.surprise=sphere('#9d554d', .05,.08,.03); parts.surprise.position.set(0,-.14,.245); parts.headPivot.add(parts.surprise); }
    parts.surprise.visible=true;
    parts.irisL.position.y=.00; parts.irisR.position.y=.00;
    parts.browL.rotation.z=-.15; parts.browR.rotation.z=.15;
  } else if(state.expression==='serious'){
    parts.mouth.scale.set(.048,.014,.012); parts.mouth.position.set(0,-.142,.256);
    parts.browL.rotation.z=-.15; parts.browR.rotation.z=.15;
  } else if(state.expression==='wink'){
    parts.mouth.scale.set(.041,.023,.013);
    parts.irisL.scale.y=.006; parts.pupilL.scale.y=.003;
    parts.browL.rotation.z=.2; parts.browR.rotation.z=-.08;
  }
  if(parts.surprise && state.expression!=='surprised') parts.surprise.visible=false;
  parts.mouth.position.z=.265;
  parts.faceRest={mouth:[parts.mouth.scale.x,parts.mouth.scale.y,parts.mouth.scale.z],iris:[parts.irisL.scale.y,parts.irisR.scale.y],pupil:[parts.pupilL.scale.y,parts.pupilR.scale.y],eyeY:[parts.irisL.position.y,parts.irisR.position.y]};
}

function updateTag(){
  $('nameTag').textContent = state.name.trim() || 'Jugador';
  $('playerName').value = state.name;
}

// UI color swatches
function makeSwatches(id, colors, key){
  const holder = $(id);
  colors.forEach(c=>{
    const b = document.createElement('button'); b.style.background=c; if(state[key]===c) b.classList.add('active');
    b.onclick = () => { state[key]=c; [...holder.children].forEach(x=>x.classList.remove('active')); b.classList.add('active'); buildAvatar(); };
    holder.appendChild(b);
  });
}
makeSwatches('skinSwatches', ['#f5c8a8','#e9b28b','#d4956c','#ad6f49','#7f5038'], 'skin');
makeSwatches('eyeSwatches', ['#5f4433','#1d1c21','#4d7d64','#4f7bb3','#8b5ac6','#8f9a9e','#a17a38'], 'eye');
makeSwatches('hairSwatches', ['#533424','#1c1f27','#7f4c2d','#d29a54','#b84f31','#6945c9','#2c201d','#96908b'], 'hair');

$('playerName').addEventListener('input', e=>{ state.name=e.target.value; updateTag(); });
const studentLabels={student:'Alumno',admin:'Administrador',visitor:'Visitante'};
function studentInfo(a){return studentLabels[a.studentRole]||'Visitante';}
$('expression').onchange = e => { state.expression=e.target.value; applyExpression(); };
const hairOptions={
  male:[['short','Corto texturizado'],['fade','Degradado'],['crew','Corte militar'],['spiky','Puntas cortas']],
  female:[['wavy','Ondulado'],['long','Largo'],['ponytail','Coleta']]
};
const modelHair={male:'short',female:'long'};
function updateHairOptions(){
  const select=$('hairStyle');
  const opts=hairOptions[state.model];
  select.innerHTML=opts.map(([v,t])=>`<option value="${v}">${t}</option>`).join('');
  const allowed=opts.map(o=>o[0]);
  if(!allowed.includes(state.hairStyle)) state.hairStyle=modelHair[state.model]||allowed[0];
  select.value=state.hairStyle;
}
function syncUpperOptions(){
  const sel=$('jacket');
  if(state.outfit==='senati'){
    sel.innerHTML='<option value="none">Polo SENATI</option><option value="light">Casaca SENATI</option><option value="hoodie">Casaca con capucha</option>';
    if(!['none','light','hoodie'].includes(state.jacket)) state.jacket='none';
  }else{
    sel.innerHTML='<option value="light">Blazer formal</option><option value="none">Camisa casual</option><option value="hoodie">Blazer largo</option>';
    if(!['none','light','hoodie'].includes(state.jacket)) state.jacket='light';
    if(state.jacket==='none' && state.tie==='on'){} // permitido
  }
  sel.value=state.jacket;
}
for(const btn of document.querySelectorAll('#modelBtns button'))btn.onclick=()=>{
  const next=btn.dataset.model;if(next===state.model)return;
  modelHair[state.model]=state.hairStyle;
  state.model=next;state.hairStyle=modelHair[next];
  updateHairOptions();
  for(const b of document.querySelectorAll('#modelBtns button')){const selected=b===btn;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected));}
  buildAvatar();
};
$('hairStyle').onchange = e => { state.hairStyle=e.target.value; buildAvatar(); };
updateHairOptions();
syncUpperOptions();
makeSwatches('shirtSwatches',['#0d56b6','#1c3358','#22334a','#f1f5fa','#8b3246','#22262d','#5c738f'],'shirtColor');
makeSwatches('pantSwatches',['#2a2e39','#17191f','#233e69','#847b6e','#553e35','#57605a'],'pantColor');
for(const key of ['eyeSize','browStyle','shoeColor','tie'])$(key).onchange=e=>{state[key]=e.target.value;buildAvatar();};
$('jacket').onchange = e => { state.jacket=e.target.value; buildAvatar(); };
$('shoesType').onchange = e => { state.shoesType=e.target.value; buildAvatar(); };
$('heightScale').oninput = e => { state.heightScale = Number(e.target.value)/100; $('heightVal').textContent = `${e.target.value}%`; avatarRoot.scale.setScalar(state.heightScale); };
[...document.querySelectorAll('#outfitBtns button')].forEach(btn=>btn.onclick=()=>{ [...document.querySelectorAll('#outfitBtns button')].forEach(x=>x.classList.remove('active')); btn.classList.add('active'); state.outfit=btn.dataset.outfit; if(state.outfit==='casual'){state.jacket='light';} else {state.jacket='none';} $('casualOptions').hidden=state.outfit!=='casual'; syncUpperOptions(); buildAvatar(); });
[...document.querySelectorAll('.anims button')].forEach(btn=>btn.onclick=()=>{ [...document.querySelectorAll('.anims button')].forEach(x=>x.classList.remove('active')); btn.classList.add('active'); state.anim=btn.dataset.anim; timer=0; });
$('resetPose').onclick = ()=>{ state.anim='idle'; timer=0; avatarRoot.rotation.y=0; state.autoRotate=false; previewFace=false; orbitY=0; orbitX=.25; distance=6.2; $('facePreview').textContent='Ver rostro'; [...document.querySelectorAll('.anims button')].forEach(x=>x.classList.toggle('active', x.dataset.anim==='idle')); };

buildAvatar();

// Simple orbit controls
let orbitY = .0, orbitX = .25, distance = 6.2, dragging=false, lastX=0, lastY=0, previewFace=false;
$('facePreview').onclick=()=>{previewFace=!previewFace;state.autoRotate=false;avatarRoot.rotation.y=0;orbitY=0;orbitX=previewFace?.22:.25;distance=previewFace?2.5:6.2;$('facePreview').textContent=previewFace?'Ver cuerpo':'Ver rostro';};
renderer.domElement.addEventListener('pointerdown', e=>{ if(playing){if(photoMode){photoDrag={id:e.pointerId,x:e.clientX,y:e.clientY};renderer.domElement.setPointerCapture(e.pointerId);return;}if(!mpInputBlocked()&&e.pointerType==='mouse'&&!isTouchDevice())renderer.domElement.requestPointerLock?.();return;} dragging=true; lastX=e.clientX; lastY=e.clientY; renderer.domElement.setPointerCapture(e.pointerId); });
renderer.domElement.addEventListener('pointermove', e=>{ if(playing&&photoMode&&photoDrag?.id===e.pointerId){const dx=e.clientX-photoDrag.x,dy=e.clientY-photoDrag.y;photoDrag.x=e.clientX;photoDrag.y=e.clientY;mpLook(dx,dy);return;}if(!dragging) return; orbitY -= (e.clientX-lastX)*.01; orbitX = Math.max(-.2, Math.min(1.0, orbitX - (e.clientY-lastY)*.008)); lastX=e.clientX; lastY=e.clientY; });
for(const t of ['pointerup','pointercancel','lostpointercapture'])renderer.domElement.addEventListener(t,()=>{dragging=false;photoDrag=null;});
renderer.domElement.addEventListener('wheel', e=>{ e.preventDefault(); if(playing){if(!mpInputBlocked()||photoMode)gameDistance=Math.max(1.9,Math.min(6.4,gameDistance+e.deltaY*.003));}else distance=Math.max(2.5, Math.min(9.5, distance + e.deltaY*.003)); }, {passive:false});

let timer = 0;
// IK de dos segmentos para dirigir las palmas sin atravesar el torso.
function aimArm(arm,target,pole){
  const A=arm.group.position,L=.46,M=.365,delta=[target[0]-A.x,target[1]-A.y,target[2]-A.z];
  const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),norm=a=>{let n=Math.hypot(...a)||1;return a.map(v=>v/n)};
  const u=norm(delta),d=Math.min(L+M-.004,Math.max(Math.abs(L-M)+.004,Math.hypot(...delta)));
  const a=(L*L-M*M+d*d)/(2*d),b=Math.sqrt(Math.max(0,L*L-a*a)),bend=norm(pole.map((v,i)=>v-u[i]*dot(pole,u)));
  const e=u.map((v,i)=>v*a+bend[i]*b),upper=norm(e),lower=norm(u.map((v,i)=>v*d-e[i]));
  const angles=v=>[-Math.asin(Math.max(-1,Math.min(1,v[2]))),Math.atan2(v[0],-v[1])];
  const [x,z]=angles(upper);arm.group.rotation.set(x,0,z);
  const c=Math.cos(z),ss=Math.sin(z),cx=Math.cos(x),sx=Math.sin(x);const rx=c*lower[0]+ss*lower[1],ry=-ss*lower[0]+c*lower[1],rz=lower[2];
  const [ex,ez]=angles([rx,cx*ry+sx*rz,-sx*ry+cx*rz]);arm.joint.rotation.set(ex,0,ez);
}
// Two-segment leg IK: the hips and knees follow the requested ankle position.
function naturalLeg(leg,y,z,roll=0){
  const L=.58,M=.55,d0=Math.hypot(y,z)||.001,d=Math.max(.04,Math.min(L+M-.003,d0));
  const knee=Math.acos(Math.max(-1,Math.min(1,(d*d-L*L-M*M)/(2*L*M))));
  const hip=Math.atan2(-z,-y)-Math.atan2(M*Math.sin(knee),L+M*Math.cos(knee));
  leg.group.rotation.x=hip;leg.knee.rotation.x=knee;leg.ankle.rotation.x=-hip-knee+roll;
}
function gaitFoot(t,amp,clearance,stance){
  t=((t%1)+1)%1;
  if(t<stance){const u=t/stance;return {z:amp*(1-2*u),lift:0,roll:-.10*Math.max(0,1-u*5)+.22*Math.max(0,(u-.75)*4)};}
  const u=(t-stance)/(1-stance),v=u*u*(3-2*u);return {z:amp*(2*v-1),lift:clearance*Math.pow(Math.sin(Math.PI*u),1.15),roll:.16*Math.sin(Math.PI*u*2)};
}
function solvePlantedFoot(leg,target,roll=0){
  const root=parts.root;
  const v=leg.group.position.clone().set(target.x,target.y,target.z)
    .sub(root.position).applyQuaternion(root.quaternion.clone().invert())
    .sub(leg.group.position);
  // Abducción para alcanzar la componente lateral sin girar las rodillas hacia fuera.
  const abduction=Math.atan2(v.x,-v.y),y=-Math.hypot(v.x,v.y),z=v.z;
  const L=.58,M=.55,d=Math.max(.05,Math.min(L+M-.001,Math.hypot(y,z)));
  const knee=Math.acos(Math.max(-1,Math.min(1,(d*d-L*L-M*M)/(2*L*M))));
  const hip=Math.atan2(-z,-y)-Math.atan2(M*Math.sin(knee),L+M*Math.cos(knee));
  leg.group.rotation.set(hip,0,abduction,'ZXY');
  leg.knee.rotation.set(knee,0,0);
  // Deshacer las rotaciones de pelvis, muslo y rodilla: el zapato no patina angularmente.
  leg.ankle.rotation.set(roll,0,0);
  const sole=leg.ankle.quaternion.clone();
  leg.ankle.quaternion.copy(root.quaternion).multiply(leg.group.quaternion).multiply(leg.knee.quaternion).invert().multiply(sole);
}

function animateAvatar(dt){
  timer += dt;
  const pace=state.anim==='run'?11:7;parts.motionPhase=(parts.motionPhase||0)+dt*pace;const a=Math.sin(parts.motionPhase);
  const rArm = parts.rightArm?.group, lArm = parts.leftArm?.group, rLeg = parts.rightLeg?.group, lLeg = parts.leftLeg?.group;
  const head = parts.headPivot, root = parts.root;
  if(!rArm) return;
  if(state.autoRotate && !playing) avatarRoot.rotation.y += dt*.35;
  // reset
  [rArm,lArm,rLeg,lLeg].forEach(g=>{ g.rotation.set(0,0,0); });
  // Abducción leve para dejar espacio real entre los brazos y la cintura.
  rArm.rotation.z=.15; lArm.rotation.z=-.15;
  parts.rightArm.joint.rotation.set(-.10,0,0); parts.leftArm.joint.rotation.set(-.10,0,0);
  root.position.y = .38; root.rotation.set(0,0,0); head.rotation.set(0,0,0); head.position.y=2.22;

  for(const arm of [parts.rightArm,parts.leftArm])for(const f of arm.fingers)f.rotation.x=0;
  const poseKey=visualState(state.anim,{jumpStage:parts.jumpStage,jumpProgress:parts.jumpProgress,crouch:parts.visualCrouch});const machine=poseTransition(parts,poseKey,dt);if(parts.visualAccessories)parts.visualAccessories.phone.visible=state.anim==='phone';
  switch(state.anim){
    case 'handshake':aimArm(parts.rightArm,[.015,1.40+.035*Math.sin(timer*8),.67],[1,-1,0]);for(const f of parts.rightArm.fingers)f.rotation.x=.5;root.rotation.x=.04;break;
    case 'highfive':aimArm(parts.rightArm,[.015,2.12,.56+.05*Math.sin(timer*5)],[1,0,-.1]);break;
    case 'tired':root.rotation.x=.14;root.position.y-=.06;aimArm(parts.rightArm,[.25,1.18,.12],[1,-1,0]);aimArm(parts.leftArm,[-.25,1.18,.12],[-1,-1,0]);break;
    case 'idle':
      root.position.y += Math.sin(timer*2.4)*.015;
      head.rotation.z = Math.sin(timer*1.7)*.03;
      break;
    case 'walk':
    case 'run':
    case 'jump':
      // Se calculan abajo con apoyo de pies, articulaciones y fases del salto.
      break;
    case 'sit':
      root.position.y -= .40;
      rLeg.rotation.x = -1.3; lLeg.rotation.x = -1.3;
      rArm.rotation.x = -.2; lArm.rotation.x = -.2;
      break;
    case 'clap':{const spread=.055+.15*(1-Math.cos(timer*13))/2;aimArm(parts.rightArm,[spread,1.52,.58],[1,-1,.1]);aimArm(parts.leftArm,[-spread,1.52,.58],[-1,-1,.1]);break;}
    case 'dance':break; // V32: baile articulado con apoyo de pies
    case 'raise':rArm.rotation.z=2.55;rArm.rotation.x=-.18;break;
    case 'cross':aimArm(parts.rightArm,[-.18,1.43,.30],[1,-1,0]);aimArm(parts.leftArm,[.18,1.58,.39],[-1,-1,.1]);break;
    case 'phone':aimArm(parts.rightArm,[.20,1.76,.37],[1,-1,0]);head.rotation.x=.20;head.rotation.y=-.12;for(const f of parts.rightArm.fingers)f.rotation.x=.35;break;
    case 'crouch':if(!playing){root.position.y-=.24;root.rotation.x=.13;rLeg.rotation.x=lLeg.rotation.x=-.45;}break;
    case 'fall':if(!playing){root.rotation.x=.08;rArm.rotation.x=lArm.rotation.x=-.62;rArm.rotation.z=.40;lArm.rotation.z=-.40;rLeg.rotation.x=-.15;lLeg.rotation.x=.12;}break;
    case 'land':if(!playing){const k=Math.max(0,1-machine.age/.42);root.position.y-=.22*k;root.rotation.x=.12*k;rLeg.rotation.x=lLeg.rotation.x=-.42*k;}break;
    case 'stand':if(!playing){const k=Math.max(0,1-machine.age/.45);root.position.y-=.40*k;rLeg.rotation.x=lLeg.rotation.x=-1.3*k;}break;
    case 'type':root.position.y-=.40;rLeg.rotation.x=lLeg.rotation.x=-1.3;aimArm(parts.rightArm,[.15,1.27+.012*Math.sin(timer*15),.58],[1,-1,0]);aimArm(parts.leftArm,[-.15,1.27+.012*Math.cos(timer*17),.58],[-1,-1,0]);break;
    case 'wave':
      parts.rightArm.fingers.forEach((f,i)=>{f.rotation.x=.16+.13*Math.sin(timer*9+i*.7);});
      rArm.rotation.z = 1.25; rArm.rotation.x = -.25;
      parts.rightArm.joint.rotation.z=.8+Math.sin(timer*10)*.32;
      lArm.rotation.x = .15;
      head.rotation.z = Math.sin(timer*4)*.05;
      break;
  }
  if(playing&&mpInteractPanel.session.consumeVisualUntil>Date.now()&&(state.anim==='idle'||state.anim==='sit')){aimArm(parts.rightArm,[.11,1.96,.32],[1,-1,0]);head.rotation.x=.10;}
  // Animación secundaria y transición entre poses, por avatar.
  const walk=state.anim==='walk',run=state.anim==='run',locomotion=walk||run;
  const phase=parts.motionPhase;
  const rk=parts.rightLeg.knee,lk=parts.leftLeg.knee;
  const ra=parts.rightLeg.ankle,la=parts.leftLeg.ankle;
  rk.rotation.x=lk.rotation.x=(state.anim==='sit'||state.anim==='type')?1.25:!playing&&state.anim==='crouch'?.78:!playing&&state.anim==='stand'?1.25*Math.max(0,1-machine.age/.45):!playing&&state.anim==='land'?.65*Math.max(0,1-machine.age/.42):0;
  ra.rotation.x=la.rotation.x=0;
  if(locomotion){
    const amp=run?.56:.43,stance=run?.53:.65,clearance=run?.30:.17;
    const scale=Math.max(.45,(state.heightScale||1)*.65),speed=playing?(parts.motionSpeed??(run?3:1.45)):(run?3:1.45);
    const cycle=Math.min(2.2,Math.max(.15,speed/(4*amp*scale)));
    parts.gaitPhase=((parts.gaitPhase||0)+dt*cycle)%1;
    const p=parts.gaitPhase,angle=p*2*Math.PI;
    const drop=(run?.17:.11)+.012*Math.cos(angle*2);
    root.position.y=.38-drop;
    for(const [leg,t] of [[parts.rightLeg,p],[parts.leftLeg,p+.5]]){
      const foot=gaitFoot(t,amp,clearance,stance);
      const step=parts.stepGround;let extra=0;
      if(playing&&step&&step.floor===0&&building&&!insideFootprint(step.x,step.z,building.footprint)){
        const c=Math.cos(step.yaw),q=Math.sin(step.yaw),side=leg.group.position.x,fx=step.x+(side*c+foot.z*q)*scale,fz=step.z+(-side*q+foot.z*c)*scale;
        if(outdoorStair(step.x,step.z)||outdoorStair(fx,fz))extra=Math.max(-.13,Math.min(.40,(outdoorHeight(fx,fz)-step.y)/scale));
      }
      naturalLeg(leg,-1.13+drop+foot.lift+extra,foot.z,foot.roll);
    }
    // Arms counter-swing the legs; elbows, torso and pelvis remain articulated.
    const swing=Math.cos(angle),swingAmp=run?.69:.35;
    rArm.rotation.x=swing*swingAmp;lArm.rotation.x=-swing*swingAmp;
    rArm.rotation.z=.10;lArm.rotation.z=-.10;
    parts.rightArm.joint.rotation.x=-(run?.93:.20)-.16*Math.max(0,swing);
    parts.leftArm.joint.rotation.x=-(run?.93:.20)-.16*Math.max(0,-swing);
    root.rotation.y=.065*swing;root.rotation.x=run?.115:.027;root.rotation.z=.022*Math.sin(angle);
    head.rotation.x=-root.rotation.x*.65;head.rotation.y=(parts.lookYaw||0)*.45;
  }else if(state.anim==='jump'){
    let stage=parts.jumpStage,progress=parts.jumpProgress||0;
    if(!playing||!stage){const t=timer%1.02;stage=t<.14?'prep':t<.80?'air':'land';progress=stage==='prep'?t/.14:stage==='air'?(t-.14)/.66:(t-.80)/.22;if(!playing&&stage==='air')root.position.y+=Math.sin(Math.PI*progress)*.78;}
    progress=Math.max(0,Math.min(1,progress));
    if(stage==='prep'||stage==='land'){
      const b=stage==='prep'?Math.sin(progress*Math.PI/2):Math.pow(1-progress,1.35);
      const drop=.23*b;root.position.y-=drop;root.rotation.x=.12*b;
      naturalLeg(parts.rightLeg,-1.13+drop,.035*b);naturalLeg(parts.leftLeg,-1.13+drop,-.025*b);
      rArm.rotation.x=lArm.rotation.x=stage==='prep'?.50*b:-.35*b;
      parts.rightArm.joint.rotation.x=parts.leftArm.joint.rotation.x=-.30-.20*b;
    }else{
      const tuck=Math.sin(Math.PI*progress),drop=.035+.085*tuck;
      root.position.y-=drop;root.rotation.x=.065*tuck;
      naturalLeg(parts.rightLeg,-1.13+drop+.30*tuck,.19*tuck,.13*tuck);
      naturalLeg(parts.leftLeg,-1.13+drop+.23*tuck,.08*tuck,.10*tuck);
      rArm.rotation.x=-.75-1.0*tuck;lArm.rotation.x=-.68-.85*tuck;if(poseKey==='fall'){rArm.rotation.x+=.28;lArm.rotation.x+=.28;}
      rArm.rotation.z=.20;lArm.rotation.z=-.20;
      parts.rightArm.joint.rotation.x=parts.leftArm.joint.rotation.x=-.45-.30*tuck;
    }
  }else if(state.anim==='idle'){root.rotation.z=Math.sin(phase*.17)*.013;head.rotation.y=(parts.lookYaw||0)+Math.sin(phase*.12)*.055;}
  let plantedFeet=null;
  // Baile original procedural: dos pasos laterales, cambio de peso y brazos articulados.
  if(state.anim==='dance'){
    const beat=timer*Math.PI*2*1.55,half=beat*.5,w=Math.sin(half);
    const bend=.045+.055*(1-Math.cos(beat))/2,groove=Math.sin(beat-.3);
    root.position.y=.38-bend;root.rotation.set(.035+.065*groove,.16*Math.sin(half-.45),-.095*w);
    head.rotation.set(-.045*groove,-root.rotation.y*.45,.035*w);
    const liftR=Math.pow(Math.max(0,Math.sin(half)),2),liftL=Math.pow(Math.max(0,-Math.sin(half)),2);
    plantedFeet=[{leg:parts.rightLeg,target:{x:parts.rightLeg.group.position.x+.055+.13*liftR,y:.275+.11*liftR,z:.045*Math.sin(beat)*liftR},roll:.10*liftR},{leg:parts.leftLeg,target:{x:parts.leftLeg.group.position.x-.055-.13*liftL,y:.275+.11*liftL,z:-.045*Math.sin(beat)*liftL},roll:.10*liftL}];
    const swing=Math.sin(half-.55),upR=(1+Math.sin(half-.65))/2,upL=1-upR;
    aimArm(parts.rightArm,[.28+.10*upR,1.37+.39*upR,.30+.10*swing],[1,-1,.06]);
    aimArm(parts.leftArm,[-.28-.10*upL,1.37+.39*upL,.30-.10*swing],[-1,-1,.06]);
    for(const arm of [parts.rightArm,parts.leftArm])for(const f of arm.fingers)f.rotation.x=.20+.10*Math.sin(beat);
  }
  root.rotation.z+=(parts.turnLean||0);if(parts.torso)parts.torso.scale.z=1+Math.sin(phase*.23)*(state.anim==='tired'?.028:state.anim==='idle'?.012:.006);
  if(parts.hairMotion){const amp=run?.08:walk?.04:.012;parts.hairMotion.rotation.x=(parts.hairRest||0)+Math.sin(phase-.6)*amp;parts.hairMotion.rotation.z=Math.cos(phase-.7)*amp*.5;}
  const rest=parts.faceRest;if(rest){parts.blinkClock=(parts.blinkClock||0)+dt;const period=4.2;const t=parts.blinkClock%period;const blink=t<.16&&parts.blinkClock>.2?Math.max(.10,1-Math.sin(t/.16*Math.PI)*.92):1;
    [parts.eyeL,parts.eyeR].forEach((o,i)=>o.scale.y=parts.eyeBase[i]*blink);[parts.irisL,parts.irisR].forEach((o,i)=>o.scale.y=rest.iris[i]*blink);[parts.pupilL,parts.pupilR].forEach((o,i)=>o.scale.y=rest.pupil[i]*blink);
    parts.gazeClock=(parts.gazeClock||0)+dt;if(!parts.gazeTarget||parts.gazeClock>parts.gazeNext){parts.gazeClock=0;parts.gazeNext=1.4+Math.random()*2.2;parts.gazeTarget=[(Math.random()-.5)*.027,(Math.random()-.5)*.016];}
    const look=parts.lookYaw||0,gx=Math.max(-.024,Math.min(.024,parts.gazeTarget[0]+look*.025)),gy=parts.gazeTarget[1];
    const smoothEye=1-Math.exp(-dt*16);parts.gazeX=(parts.gazeX||0)+(gx-(parts.gazeX||0))*smoothEye;parts.gazeY=(parts.gazeY||0)+(gy-(parts.gazeY||0))*smoothEye;
    for(let i=0;i<2;i++){const side=i===0?-1:1,iris=i===0?parts.irisL:parts.irisR,pupil=i===0?parts.pupilL:parts.pupilR,glint=parts.gleams[i],ey=i===0?parts.eyeL:parts.eyeR;const wink=state.expression==='wink'&&i===0;iris.position.x=pupil.position.x=side*.11+parts.gazeX;iris.position.y=pupil.position.y=rest.eyeY[i]+parts.gazeY;glint.position.set(pupil.position.x-.009,pupil.position.y+.011,.302);glint.visible=blink>.55&&!wink;if(wink)ey.scale.y*=.12;}
    parts.mouth.scale.set(...rest.mouth);
    const target=parts.speaking?Math.max(0,Math.min(1,parts.voiceLevel||0)):0;
    parts.mouthOpen=(parts.mouthOpen||0)+(target-(parts.mouthOpen||0))*(1-Math.exp(-dt*20));
    const open=parts.mouthOpen;parts.speechMouth.visible=open>.025;parts.speechTeeth.visible=open>.16;parts.mouth.visible=open<=.025;
    parts.speechMouth.scale.set(.039+open*.013,.009+open*.046,.015);parts.speechTeeth.position.y=-.143+open*.026;
    if(parts.surprise)parts.surprise.visible=open<=.025&&state.expression==='surprised';
  }
  const joints=[rArm,lArm,rLeg,lLeg,rk,lk,ra,la,parts.rightArm.joint,parts.leftArm.joint,root,head];
  blendJointPose(parts,joints,dt,locomotion?32:state.anim==='jump'?25:machine.previous==='sit'&&machine.age<.3?20:15);
  if(plantedFeet){for(const foot of plantedFeet)solvePlantedFoot(foot.leg,foot.target,foot.roll);for(const idx of [2,3,4,5,6,7]){const q=joints[idx].rotation;parts.poseCache[idx]=[q.x,q.y,q.z];}}else{for(const leg of [parts.rightLeg,parts.leftLeg])leg.group.rotation.order='XYZ';}
}

function resize(){
  const w = Math.max(1,$('right').clientWidth), h = Math.max(1,$('right').clientHeight);
  renderer.setSize(w,h); camera.aspect = w/h; camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();


// Modo de prueba local, reutiliza exactamente el avatar personalizado.
let jumpPrep=0,landPose=0,jumpStage='',jumpProgress=0,motionSpeed=0;
let playing=false, firstPerson=false, cameraView='third', playerYaw=0, yaw=0, pitch=0, px=0,pz=5,jumpY=0,vy=0,crouched=false,sitting=false,waveUntil=0,doorOpen=true,oldAnim='idle',oldAngle=0;
const gameKeys=movementKeys(),lab=new THREE.Group();scene.add(lab);lab.visible=false;
const HUMAN=.65,H=T.e;
let building=null,currentFloor=0,groundY=0,stairRoute=null,stations=[],furniture=null;
const mpLoading=createWorldLoading();let mpLoadingFrame=false,mpLoadingConnection=false,mpStarting=false,mpVisual={fps:0},mpLink={connection:'Conectando',latency:null};let mpCampusActions=[],mpRest=null;const mpTransition=createViewTransition();const mpPrompt=createProximityPrompt();const mpInteractPanel=createInteractionPanel(()=>{gameKeys.clear();velX=velZ=0;});let originalGameOutfit=null;const mpGameHUD=createGameHUD(mpInteractPanel,{mode:'Multijugador',shopTHREE:THREE,onAudioChange:()=>{syncSoundUI();updateVoiceTracks();},onWear:equipped=>{attachShopWear(THREE,parts.root,equipped,{headY:2.65,backY:1.65,backZ:.20,shirtMaterial:parts.torso?.material,shoeMaterials:[parts.leftLeg?.shoe?.material,parts.rightLeg?.shoe?.material],hairMaterials:findHairMaterials(parts.headPivot,state.hair),headPivot:parts.headPivot,faceScale:1.7,faceZ:.32});syncAvatarAccessories(parts,equipped);},onShopGesture:g=>{if(mpRest||pcSeat||liftRequest||liftTrip){toast('Finaliza la actividad antes de usar gestos');return;}gesture=g;sitting=false;waveUntil=performance.now()+6000;},onExit:()=>{if(pcSeat||liftRequest||liftTrip){toast('Finaliza la actividad antes de salir');return;}gameExit();},onLogout:()=>{if(pcSeat||liftRequest||liftTrip){toast('Finaliza la actividad antes de salir');return;}gameExit();const form=document.createElement('form');form.method='post';form.action='logout.php';const input=document.createElement('input');input.type='hidden';input.name='csrf_token';input.value=<?=json_encode($mpCsrf,JSON_HEX_TAG|JSON_HEX_AMP|JSON_HEX_APOS|JSON_HEX_QUOT)?>;form.append(input);document.body.append(form);form.submit();},onRespawn:respawnPlayer,getTelemetry:()=>({...mpVisual,...mpLink}),getNotice:()=>$('worldToast').hidden?'':$('worldToast').textContent,onClimate:value=>T.applyVisualClimate({renderer,scene,hemi,sun},value),onSocial:tab=>{clearMovement();if(document.pointerLockElement)document.exitPointerLock();tabWorld(tab);if(tab==='chat')$('worldText').focus();},getMap:n=>building?{area:n===0?building.campus.bounds:building.footprint,footprint:building.footprint,walls:building.floorWallBoxes[n]||[]}:null,getLocation:()=>$('gameLocation').textContent,getPeers:()=>Array.from(remote.values(),r=>({name:r.data.avatar.name,floor:r.data.floor??0,x:r.data.x,z:r.data.z})),onBeforeOpen:app=>{if(!['chat','people'].includes(app))closeWorldTools();},onSports:()=>respawnPlayer(true),controlOptions:()=>['cameraSensitivityR42','fxCamera','gamepadR42'].map((id,i)=>hudControl(id,['Sensibilidad de cámara','Suavizado de cámara','Mando estándar'][i])),getName:()=>state.name,getRole:()=>studentInfo(state),getActions:()=>mpCampusActions,onPhoto:()=>setPhoto(true),onEmotes:()=>{if(document.pointerLockElement)document.exitPointerLock();tabWorld('gestures');},onSound:()=>toggleFX(),onCamera:()=>camMode(),onGraphics:()=>{if(document.pointerLockElement)document.exitPointerLock();tabWorld('audio');},onOutfit:value=>{if(value==='original'){if(originalGameOutfit)Object.assign(state,originalGameOutfit);}else{state.outfit='casual';state.jacket='none';state.shirtColor=THEMES[value];}buildAvatar();}});
let liftRequest=null,liftTrip=null,liftSelected=null,liftList=[],serverDelta=0,seatConfirmed=false;
function ensureCampus(){if(building)return;building=T.u(lab,{width:T.g,depth:T.f,levelHeight:H,levels:6,mode:'recorrido',roofVisible:true});furniture=new THREE.Group();lab.add(furniture);populate();mpCampusActions=buildingInteractions(building);const hall=building.interior.getObjectByName('Hall central SENATI · primer piso según fotos');const cafe=building.campus?.root.getObjectByName('Cafetería y caseta técnica');const cafeRevision=cafe?.userData.interiorRevision||cafe?.userData.photoReference||'modelo anterior';$('hallBuild').textContent='Modelo · '+(hall?.userData.visualRevision||'ATRIO anterior')+' · Cafetería: '+cafeRevision;const school=building.campus?.root.getObjectByName('Escuela de Administración Industrial');$('cafeBuildStatus').textContent=cafe?.userData.interiorRevision?cafe.userData.interiorRevision.replace('CAFE-INTERIOR-','')+' · Interior cafetería cargado':building.campus?.root.getObjectByName('Edificio académico blanco R21')?.userData.visualRevision==='MEDICAL-R23'?'R23 · Servicio Médico cargado':building.campus?.root.getObjectByName('Vía principal y campo deportivo R22')?.userData.visualRevision==='SPORTS-R22'?'R22.5 · campo junto a escaleras':building.campus?.root.getObjectByName('Vía lateral y jardines R21')?.userData.visualRevision==='SIDE-ROAD-R21'?'R21 · vía lateral cargada':building.campus?.root.getObjectByName('Patio de circulación y corredores R20')?.userData.visualRevision==='CIRCULATION-R20'?'R20 · patio y corredores cargados':building.campus?.root.getObjectByName('ETI y patio de circulación R19')?.userData.accessRevision==='ETI-ACCESS-R19.3'?'ETI R19.3 · acceso corregido':cafe?.userData.visualRevision==='CAFE-R18'?'Cafetería R18 cargada':building.campus?.root.getObjectByName('Patio interior junto a cafetería')?.userData.visualRevision==='PATIO-R15'?'Patio R15, Administración y cafetería cargados':school?.userData.visualRevision==='ADMIN-R14'?'Administración R14 y cafetería cargadas':cafeRevision==='CAFETERIA-R13'?'Cafetería R13 cargada · falta Administración R14':'Cafetería antigua: actualiza y compila';}
function populate(){if(!building)return;for(const o of [...furniture.children]){furniture.remove(o);o.traverse(m=>{m.geometry?.dispose();m.material?.dispose();});}stations=[];const sx=building.scaleX,sz=building.scaleZ;for(const r of T.ag(currentFloor).filter(r=>r.pcs)){const cx=(r.x0+r.x1)/2,cz=(r.z0+r.z1)/2;for(const dz of [-1.35,1.05])for(const dx of (currentFloor===0?[-1.6,1.6]:[-1.25,1.25])){const x=(cx+dx)*sx,z=(cz+dz)*sz,g=new THREE.Group();g.position.set(x,currentFloor*H,z);furniture.add(g);const add=(color,w,h,d,a,b,c)=>{const o=box(color,w,h,d);o.position.set(a,b,c);g.add(o);};add('#1554a1',1.65,.09,.72,0,.77,0);for(const a of [-.73,.73])for(const c of [-.25,.25])add('#687b90',.055,.72,.055,a,.36,c);add('#182b3d',.62,.39,.055,0,1.15,-.22);add('#64a6cc',.58,.35,.012,0,1.15,-.19);add('#1d293b',.045,.14,.045,0,.91,-.17);add('#1d293b',.6,.025,.17,0,.835,.12);add('#263446',.51,.11,.52,0,.55,.90);add('#263446',.50,.58,.1,0,.94,1.16);add('#687b90',.08,.5,.08,0,.28,.9);stations.push({x,z,id:currentFloor+':'+stations.length,room:r.label||r.id,screen:g.children[6]});}}}
function setFloor(f){const next=Math.max(0,Math.min(5,Math.round(f)));if(next!==currentFloor){currentFloor=next;populate();} $('campusFloor').value=String(currentFloor);}
function teleport(f,id){setFloor(f);stairRoute=null;const lifts=building.elevatorsByFloor(currentFloor),el=lifts.find(l=>l.id===id)||lifts[0];px=el?.x??0;pz=el?.accessZ??0;groundY=currentFloor*H;jumpY=vy=velX=velZ=jumpPrep=landPose=0;jumpStage='';motionSpeed=0;sitting=false;cameraReady=false;cancelFollow();}
// Cabinas dinámicas V32: no se altera ni oculta ninguna parte de la pirámide.
const liftCabins=new Map();let liftVisualOrigin=null,liftPreviousCamera=null;
function createLiftCabin(){const group=new THREE.Group(),add=(color,w,h,d,x,y,z)=>{const m=box(color,w,h,d);m.position.set(x,y,z);m.receiveShadow=true;group.add(m);return m;};add('#6b7b8a',1,.07,1,0,-.035,0);add('#b0c2d0',1,.09,1,0,2.48,0);for(const x of [-.48,.48])for(const z of [-.48,.48])add('#46596c',.045,2.45,.045,x,1.225,z);for(const x of [-.48,.48]){const g=add('#accde2',.025,2.35,.95,x,1.2,0);g.material.transparent=true;g.material.opacity=.19;g.material.depthWrite=false;}const back=add('#accde2',.95,2.35,.025,0,1.2,-.48);back.material.transparent=true;back.material.opacity=.20;back.material.depthWrite=false;add('#152d49',.12,.32,.035,.37,1.35,.46);const left=add('#9ab2c7',.48,2.33,.025,-.25,1.18,.49),right=add('#9ab2c7',.48,2.33,.025,.25,1.18,.49);for(const p of [left,right]){p.material.transparent=true;p.material.opacity=.24;p.material.depthWrite=false;}scene.add(group);return {group,left,right};}

function renderLiftCabins(){
 const now=(Date.now()+serverDelta)/1000,seen=new Set();
 for(const t of [...(liftTrip?[liftTrip]:[]),...liftList]){if(now>t.arrive+.3||seen.has(t.id))continue;const p=valeryLiftPosition(building,H,t,now);if(!p)continue;seen.add(t.id);let c=liftCabins.get(t.id);if(!c){c=createLiftCabin();liftCabins.set(t.id,c);}c.group.position.set(p.x,p.y,p.z);c.group.scale.set(p.w,1,p.d);const open=liftDoorOpen(t,now);c.left.position.x=-.25-.47*open;c.right.position.x=.25+.47*open;}
 for(const [id,c] of liftCabins)if(!seen.has(id)){scene.remove(c.group);clearGroup(c.group);liftCabins.delete(id);}
}
function finishLiftVisual(){liftVisualOrigin=null;if(liftPreviousCamera!==null){setCameraView(liftPreviousCamera);liftPreviousCamera=null;}}
function clearLiftCabins(){for(const c of liftCabins.values()){scene.remove(c.group);clearGroup(c.group);}liftCabins.clear();}
function resetLift(){finishLiftVisual();clearLiftCabins();liftRequest=null;liftTrip=null;liftSelected=null;liftList=[];$('liftPanel').hidden=true;$('liftClose').disabled=false;}
function openLift(lift){if(liftTrip||liftRequest||pcSeat)return;liftSelected=lift;gameKeys.clear();velX=velZ=0;endTalk();if(document.pointerLockElement)document.exitPointerLock();$('liftPanel').hidden=false;$('liftClose').disabled=false;$('liftTitle').textContent='Ascensor '+lift.id.split('-').pop()+' · Piso '+(currentFloor+1);const active=liftList.find(t=>t.id===lift.id&&t.from===currentFloor);$('liftInfo').textContent=active?'Viaje a piso '+(active.to+1)+' · '+active.count+' participante(s).':'Elige el destino; tus compañeros pueden unirse durante 5 segundos.';const panel=$('liftChoices');panel.replaceChildren();for(let f=0;f<6;f++){const b=document.createElement('button');b.textContent='Piso '+(f+1);b.disabled=f===currentFloor||(active&&active.to!==f);b.onclick=()=>{if(!playing||liftRequest||liftTrip)return;liftRequest={id:lift.id,dest:f,nonce:makeToken()};$('liftInfo').textContent='Solicitando viaje…';$('liftClose').disabled=true;panel.replaceChildren();};panel.append(b);}}
$('liftClose').onclick=()=>{if(!liftTrip&&!liftRequest)$('liftPanel').hidden=true;};
function tickLift(){
 if(!liftTrip)return;const now=(Date.now()+serverDelta)/1000,t=liftTrip,p=valeryLiftPosition(building,H,t,now);
 if(!p){finishLiftVisual();liftTrip=null;liftSelected=null;$('liftPanel').hidden=true;$('liftClose').disabled=false;toast('No se pudo visualizar el ascensor.');return;}
 if(!liftVisualOrigin){liftVisualOrigin={x:px,z:pz,start:now};liftPreviousCamera=cameraView;setCameraView('third');cancelFollow();jumpY=vy=jumpPrep=landPose=0;jumpStage='';}
 const peers=Object.keys(t.members||{}).sort(),idx=Math.max(0,peers.indexOf(selfId)),ox=(idx%2===0?-.22:.22)*p.w,oz=(idx<2?-.20:.20)*p.d;
 const board=Math.max(0,Math.min(1,(now-liftVisualOrigin.start)/Math.max(.15,Math.min(1.3,t.depart-liftVisualOrigin.start))));
 px=liftVisualOrigin.x+(p.x+ox-liftVisualOrigin.x)*board;pz=liftVisualOrigin.z+(p.z+oz-liftVisualOrigin.z)*board;groundY=p.y;playerYaw=0;cameraView='third';firstPerson=false;yaw=0;pitch=.05;
 $('liftPanel').hidden=true;$('liftClose').disabled=true;
 if(now<t.arrive)return;
 teleport(t.to,t.id);playCampusSound('arrival');const origin=px,off=((idx%3)-1)*.55;if(valid(origin+off,pz))px=origin+off;finishLiftVisual();liftTrip=null;liftSelected=null;$('liftPanel').hidden=true;$('liftClose').disabled=false;toast('Llegaste al piso '+(currentFloor+1));
}
function nearEntry(){return currentFloor===0&&Math.hypot(px-building.entry.x,pz-building.entry.z)<2.7;}
function nearLift(){return building.elevatorsByFloor(currentFloor).find(e=>Math.hypot(px-e.x,pz-e.accessZ)<2.1);}
function nearClass(){return building.classroomDoors.find(e=>e.floor===currentFloor&&Math.hypot(px-e.x,pz-e.z)<1.7);}
function outdoorStair(x,z){
  if(!building)return null;
  const sx=building.width/56,sz=building.depth/38;
  const layouts=[[33*sx,-20*sz,5.3,3.8,Math.PI],[33*sx,20.5*sz,5.3,3.8,0]];
  for(let i=0;i<layouts.length;i++){
    const [cx,cz,w,run,rot]=layouts[i],dx=x-cx,dz=z-cz,c=Math.cos(rot),q=Math.sin(rot),lx=c*dx-q*dz,lz=q*dx+c*dz;
    if(Math.abs(lx)<=w/2+.001&&Math.abs(lz)<=run/2+.001){const t=Math.max(0,Math.min(.999999,(run/2-lz)/run));return {i,lx,lz,w,run,y:-1.15+1.15*(Math.floor(t*8)+1)/8};}
  }return null;
}
function outdoorHeight(x,z){return outdoorStair(x,z)?.y??building.campus.heightAt(x,z);}
function outdoorStepClear(x,z){
  const a=outdoorStair(px,pz),b=outdoorStair(x,z);
  if(!a&&!b)return true;
  // Prevent crossing the high sides or the handrail in the middle.
  if(a&&b&&a.i===b.i&&Math.abs(a.lz)<a.run/2-.20&&Math.abs(b.lz)<b.run/2-.20){
    if(Math.abs(b.lx)<.18&&Math.abs(b.lx)<Math.abs(a.lx))return false;
    if(a.lx*b.lx<0)return false;
  }
  return Math.abs(outdoorHeight(x,z)-outdoorHeight(px,pz))<=.31;
}
function campusHeight(prevZ){if(currentFloor===0&&!insideFootprint(px,pz,building.footprint)){stairRoute=null;return outdoorHeight(px,pz);}const inside=st=>px>st.xMin+.20&&px<st.xMax-.20&&pz<st.zBottom&&pz>st.zTop;const c=building.stairsByFloor(currentFloor).find(inside);if(c&&!stairRoute){const base=stairBase(c,building.ground.stairs,currentFloor,prevZ,6);if(base===null){pz=prevZ;return currentFloor*H;}stairRoute={base,st:c};}if(stairRoute){const {base,st}=stairRoute;const percent=Math.max(0,Math.min(1,(st.zBottom-pz)/(st.zBottom-st.zTop)));if(!inside(st)){setFloor(base+(pz<=st.zTop?1:0));stairRoute=null;return currentFloor*H;}return (base+percent)*H;}return currentFloor*H;}
const mapCtx=$('mapGame').getContext('2d');
function drawMap(){const g=mapCtx,b=building;if(!b)return;g.fillStyle='#111c2b';g.fillRect(0,0,210,150);g.strokeStyle='#26374b';for(let i=0;i<210;i+=15){g.beginPath();g.moveTo(i,0);g.lineTo(i,150);g.stroke();}for(let i=0;i<150;i+=15){g.beginPath();g.moveTo(0,i);g.lineTo(210,i);g.stroke();}const area=currentFloor===0?b.campus.bounds:b.footprint,fp=b.footprint;const sx=190/Math.max(1,area.right-area.left),sz=130/Math.max(1,area.front-area.back),fx=x=>10+(x-area.left)*sx,fz=z=>10+(z-area.back)*sz;g.strokeStyle='#456078';g.strokeRect(10,10,190,130);g.fillStyle='#aabbd0';g.font='bold 9px system-ui';g.fillText('↑ -Z',14,20);g.fillStyle='#293e55';g.fillRect(fx(fp.left),fz(fp.back),(fp.right-fp.left)*sx,(fp.front-fp.back)*sz);g.fillStyle='#7794af';for(const w of b.floorWallBoxes[currentFloor]||[])g.fillRect(fx(w.x0),fz(w.z0),Math.max(1,(w.x1-w.x0)*sx),Math.max(1,(w.z1-w.z0)*sz));for(const r of remote.values())if(r.data.floor===currentFloor){g.fillStyle='#7cb9ff';g.beginPath();g.arc(fx(r.data.x),fz(r.data.z),3,0,Math.PI*2);g.fill();}if(currentFloor===0){const types={reception:['R','#71d9ff'],vending:['V','#ffd54b'],activity:['E','#a0e6ae'],safety:['S','#5ddb91']};for(const a of mpCampusActions){const q=types[a.kind];if(!q)continue;g.fillStyle=q[1];g.fillRect(fx(a.x)-3,fz(a.z)-3,6,6);g.font='bold 8px Arial';g.fillText(q[0],fx(a.x)+5,fz(a.z)+3);}}g.save();g.translate(fx(px),fz(pz));g.rotate(-yaw);g.fillStyle='#ffd064';g.beginPath();g.moveTo(0,-7);g.lineTo(-5,5);g.lineTo(5,5);g.closePath();g.fill();g.restore();$('gameFloor').textContent='Piso '+(currentFloor+1);$('gameLocation').textContent=currentFloor===0&&!insideFootprint(px,pz,fp)?(px<-49*(building.width/56)&&pz>9*(building.depth/38)?'Vía y campo deportivo':'Exterior SENATI'):'Pirámide SENATI';}

function setCameraView(mode){cameraReady=false;cameraView=mode;firstPerson=mode==='first';yaw=playerYaw+(mode==='front'?Math.PI:0);$('crossGame').hidden=!firstPerson;$('gameCamera').textContent=mode==='first'?'Primera persona':mode==='front'?'Vista frontal':'Cámara libre';}
function camMode(){mpTransition.begin(camera);interactionSound('camera');cancelFollow();setCameraView(cameraView==='third'?'front':cameraView==='front'?'first':'third');}
function setDoor(){if(!pendingDoor)pendingDoor=makeToken();}
function valid(x,z){if(!building)return false;const b=building,f=currentFloor,r=f===0?.18:.26;
for(const w of b.floorWallBoxes[f]||[])if(x>w.x0-r&&x<w.x1+r&&z>w.z0-r&&z<w.z1+r)return false;
for(const d of b.classroomDoors){if(d.floor!==f)continue;if(d.open){const dx=x-d.pivot.position.x,dz=z-d.pivot.position.z,c=Math.cos(d.pivot.rotation.y),s=Math.sin(d.pivot.rotation.y),along=dx*c-dz*s,across=dx*s+dz*c;if(along>-r&&along<2*d.halfWidth+r&&Math.abs(across)<r+.04)return false;}else if(Math.abs(z-d.z)<r+.075&&Math.abs(x-d.x)<(d.halfWidth||.84)+r)return false;}
for(const st of b.stairsByFloor(f)){const was=px>st.xMin+.16&&px<st.xMax-.16&&pz<st.zBottom&&pz>st.zTop,now=x>st.xMin+.16&&x<st.xMax-.16&&z<st.zBottom&&z>st.zTop;if(was!==now&&z<st.zBottom-.30&&z>st.zTop+.30)return false;}
const outside=!insideFootprint(x,z,b.footprint);if(!canCrossBuilding({x:px,z:pz},{x,z},{footprint:b.footprint,entry:b.entry,doorOpen,floor:f,radius:r}))return false;if(!outside&&!canOccupyPyramidInterior(x,z,{walkBounds:b.walkBounds,entry:b.entry,doorOpen,floor:f,radius:r}))return false;if(outside&&(!b.campus.canWalk(insideFootprint(px,pz,b.footprint)?{x,z}:{x:px,z:pz},{x,z},r)||!outdoorStepClear(x,z)))return false;for(const p of stations)if(x>p.x-.92-r&&x<p.x+.92+r&&z>p.z-.55-r&&z<p.z+1.34+r)return false;return true;}
function cameraSafe(tx,ty,tz,cx,cy,cz,f){if(!building)return [cx,cy,cz];const b=building,r=.13,dx=cx-tx,dy=cy-ty,dz=cz-tz,len=Math.hypot(dx,dy,dz),steps=Math.max(1,Math.ceil(len/.095));let last=[tx,ty,tz];for(let i=1;i<=steps;i++){const k=i/steps,x=tx+dx*k,y=ty+dy*k,z=tz+dz*k;if(insideFootprint(x,z,b.footprint)&&(y>=(f+1)*H-.16||y<f*H+.08))break;let blocked=false;for(const w of b.floorWallBoxes[f]||[]){if(x>w.x0-r&&x<w.x1+r&&z>w.z0-r&&z<w.z1+r){blocked=true;break;}}if(!blocked)for(const d of b.classroomDoors){if(d.floor!==f)continue;if(!d.open){if(Math.abs(z-d.z)<r+.075&&Math.abs(x-d.x)<(d.halfWidth||.84)+r){blocked=true;break;}}else{const a=x-d.pivot.position.x,h=z-d.pivot.position.z,c=Math.cos(d.pivot.rotation.y),q=Math.sin(d.pivot.rotation.y);if(a*c-h*q>-r&&a*c-h*q<2*d.halfWidth+r&&Math.abs(a*q+h*c)<r+.05){blocked=true;break;}}}if(blocked||!canCrossBuilding({x:last[0],z:last[2]},{x,z},{footprint:b.footprint,entry:b.entry,doorOpen,floor:f,radius:r}))break;if(!insideFootprint(x,z,b.footprint)&&!b.campus.canWalk({x:last[0],z:last[2]},{x,z},r))break;last=[x,y,z];}return last;}
async function gameStart(){if(playing||mpStarting)return;if(!state.name.trim()){alert('Escribe tu nombre');$('playerName').focus();return;}mpStarting=true;mpLoading.begin('Entrando a SENATI WORLD',4,'Preparando campus');await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));try{ensureCampus();mpLoading.advance('Preparando jugador y sala');}catch(e){mpStarting=false;mpLoading.fail(e.message);console.error(e);return;}oldAnim=state.anim;oldAngle=avatarRoot.rotation.y;cameraReady=false;velX=velZ=0;playing=true;applyMPGraphics();setFloor(0);stairRoute=null;const spawn=(new URLSearchParams(location.search).get('destino')==='futbol'?sportsSpawn():null)||building.entry.approach;playerYaw=spawn.yaw||0;pitch=0;setCameraView($('startCamera').value);px=spawn.x;pz=spawn.z;groundY=outdoorHeight(px,pz);jumpY=0;vy=0;jumpPrep=landPose=motionSpeed=0;jumpStage='';crouched=false;sitting=false;waveUntil=0;gameKeys.clear();lab.visible=true;scene.fog.near=110;scene.fog.far=300;floor.visible=false;platform.visible=false;avatarRoot.visible=!firstPerson;$('app').classList.add('playing');$('gameHUD').hidden=false;$('gameHint').hidden=false;$('crossGame').hidden=!firstPerson;camera.fov=firstPerson?72:55;resize();$('gameHint').textContent='Haz clic en el escenario para girar con el mouse';worldStart();T.applyVisualClimate({renderer,scene,hemi,sun},mpInteractPanel.session.climate);mpLoading.advance('Renderizando primera imagen');mpLoadingFrame=true;mpLoadingConnection=true;mpStarting=false;mpStart();$('right').classList.add('v23Transition');setTimeout(()=>$('right').classList.remove('v23Transition'),700);}
function gameExit(){campusSound().stopScene();r44Guide.clear();building?.campus?.root.userData.football?.leave();cafeAmbience(false);mpLoading.hide();mpLoadingFrame=false;mpLoadingConnection=false;mpMobile.show(false);mpGameHUD.hide();if(originalGameOutfit){Object.assign(state,originalGameOutfit);originalGameOutfit=null;buildAvatar();}mpTransition.clear();mpPrompt.hide();mpInteractPanel.close();mpRest=null;resetLift();worldStop();mpStop();playing=false;applyMPGraphics();gameKeys.clear();if(document.pointerLockElement)document.exitPointerLock();lab.visible=false;scene.fog.near=12;scene.fog.far=28;platform.visible=true;floor.visible=true;avatarRoot.visible=true;avatarRoot.position.set(0,0,0);avatarRoot.rotation.y=oldAngle;avatarRoot.scale.setScalar(state.heightScale);state.anim=oldAnim;timer=0;$('app').classList.remove('playing');$('gameHUD').hidden=true;$('gameHint').hidden=true;$('crossGame').hidden=true;camera.fov=40;resize();}
$('shopModuleStatus').textContent=' · Módulo '+(Object.keys(SHOP).length)+' artículos listo';$('gameShop').onclick=()=>{if(!playing||pcSeat||liftTrip||liftRequest||!$('worldQuiz').hidden||!$('liftPanel').hidden||!$('v23Social').hidden)return;mpGameHUD.open('shop');};$('goPlay').onclick=()=>{rememberAppearance();gameStart();};$('quickPlay').onclick=()=>{rememberAppearance();gameStart();};$('gameExit').onclick=gameExit;$('gameCamera').onclick=()=>{if(playing)camMode()};
function mpTarget(){const pc=nearPC(),peers=Array.from(remote.values()).map(r=>({x:r.group.position.x,y:r.data.y,z:r.group.position.z}));return nearestInteraction([...doorCandidates(building,currentFloor),...liftCandidates(building,currentFloor),...mpCampusActions.filter(a=>a.seatTop===undefined||!seatOccupied(a,peers)),...(pc?[{kind:'pc',title:stationHint(pc),x:pc.x,z:pc.z+.90,floor:currentFloor,range:1.75}]:[])],px,pz,currentFloor,groundY);}
let classDoorQueue=[],sharedClassDoors={};let lastPlayerInput=Date.now();
for(const event of ['pointerdown','pointermove','keydown','touchstart'])window.addEventListener(event,()=>{lastPlayerInput=Date.now();},{passive:true});
function currentPresence(){const selected=$('worldStatus').value;return selected==='online'&&Date.now()-lastPlayerInput>90000?'afk':selected;}
function interact(){if(liftRequest||liftTrip||pcSeat||jumpY>0||vy!==0||jumpPrep||stairRoute)return;if(mpRest){mpTransition.begin(camera);interactionSound('stand');px=mpRest.x;pz=mpRest.z;groundY=mpRest.y;playerYaw=mpRest.yaw;yaw=mpRest.cameraYaw;mpRest=null;sitting=false;clearMovement();return;}const a=mpTarget();if(!a){sitting=false;return;}if(a.football){const f=building.campus.root.userData.football;if(f?.inside({x:px,z:pz,floor:currentFloor})){mpInteractPanel.open('Fútbol · partido local','Tres minutos contra NPC. Elige equipo. El multijugador del campus continúa activo, pero balón y marcador son locales.',[{key:'1',label:'Equipo azul',value:0},{key:'2',label:'Equipo blanco',value:1}],team=>f.start(team,credits=>{const s=mpInteractPanel.session;if(!s.completed.has('football-r22')){s.completed.add('football-r22');s.credits=Math.min(999,s.credits+credits);mpInteractPanel.save();}}));}return;}if(a.kind==='lift'){interactionSound('lift');openLift(a.lift);return;}if(a.kind==='door'){const d=a.door;if(!doorCanToggle(d,px,pz)){interactionSound('error');toast('Aléjate de la puerta para cerrarla.');return;}if(classDoorQueue.length>=8){interactionSound('error');toast('Espera la sincronización de puertas.');return;}classDoorQueue.push({id:d.id,floor:d.floor,open:!d.open,nonce:makeToken()});building.setClassroomDoorOpen(d.floor,d.id,!d.open);playCampusSound('door',{source:{x:a.x,z:a.z,y:groundY,floor:currentFloor}});toast(d.open?'Puerta abierta':'Puerta cerrada');return;}if(a.kind==='pc'){openQuiz();return;}if(a.kind==='bench'){if(seatOccupied(a,Array.from(remote.values()).map(r=>({x:r.group.position.x,y:r.data.y,z:r.group.position.z})))){interactionSound('error');toast('Asiento ocupado. Busca otra plaza.');return;}mpTransition.begin(camera);interactionSound('sit');mpRest={x:px,z:pz,y:groundY,yaw:playerYaw,cameraYaw:yaw,seat:a};px=a.x;pz=a.z;groundY=a.y;playerYaw=a.yaw;yaw=a.yaw;sitting=true;crouched=false;clearMovement();cancelFollow();return;}if(!mpInteractPanel.campus(a)){interactionSound('tap');mpInteractPanel.open(a.title,a.body);}}
T.installFootballInput(()=>building?.campus?.root.userData.football,()=>playing&&!mpInteractPanel.active&&!pcSeat&&!liftTrip&&!liftRequest&&$('worldQuiz').hidden&&$('v23Social').hidden&&!photoMode,renderer.domElement);
window.addEventListener('keydown',e=>{if(playing&&e.key==='F3'&&!e.repeat&&!isTyping(e)){e.preventDefault();clearMovement();if(document.pointerLockElement)document.exitPointerLock();else if(!mpInputBlocked())renderer.domElement.requestPointerLock?.();return;}if(playing&&!$('worldBody').hidden&&!isTyping(e)&&['q','escape'].includes(e.key.toLowerCase())){e.preventDefault();closeWorldTools();return;}if(mpInteractPanel.handle(e))return;if(playing&&!pcSeat&&!liftTrip&&!liftRequest&&$('worldQuiz').hidden&&$('liftPanel').hidden&&$('v23Social').hidden&&!photoMode&&mpGameHUD.handle(e))return;if(mpRest){if(isTyping(e)||photoMode||mpInteractPanel.active)return;if(['e',' '].includes(gameKey(e))&&!e.repeat){e.preventDefault();interact();}else if(gameKey(e)==='v'&&!e.repeat){e.preventDefault();camMode();}return;}if(!playing||mpInputBlocked()||isTyping(e))return;let k=gameKey(e);if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift',' ','v','c','control','e'].includes(k)){e.preventDefault();if(!e.repeat){if(k==='v')camMode();if((k==='c'||k==='control')&&jumpY===0&&vy===0&&!jumpPrep&&!pcSeat&&!liftTrip&&!liftRequest){crouched=!crouched;sitting=false;}if(k==='e')interact();if(k===' '&&jumpY===0&&vy===0&&!jumpPrep&&!landPose&&!pcSeat&&!liftTrip&&!liftRequest&&!stairRoute){jumpPrep=.13;sitting=false;crouched=false;}}if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift'].includes(k)&&!e.repeat)gameKeys.add(e);}});
function clearMovement(){gameKeys.clear();velX=velZ=0;}
function sportsSpawn(){const o=building?.campus?.root.getObjectByName('Punto de llegada campo R22.2');if(!o)return null;const v=o.getWorldPosition(o.position.clone());if(!building.campus.canWalk(v,v,.18))return null;return {x:v.x,z:v.z,yaw:Math.PI/2};}
$('gameSports').onclick=()=>respawnPlayer(true);
function respawnPlayer(sports=false){if(!playing||!building||pcSeat||liftRequest||liftTrip||mpRest||!$('liftPanel').hidden||!$('worldQuiz').hidden||!$('v23Social').hidden){toast('Finaliza la actividad antes de reaparecer.');return;}const spawn=sports===true?sportsSpawn():building.entry.approach;if(!spawn){toast('El campo no está cargado. Verifica la versión R22.5.');return;}building.campus.root.userData.football?.leave();mpInteractPanel.close();setFloor(0);stairRoute=null;px=spawn.x;pz=spawn.z;groundY=outdoorHeight(px,pz);playerYaw=spawn.yaw||0;yaw=playerYaw;pitch=0;jumpY=vy=jumpPrep=landPose=motionSpeed=0;jumpStage='';sitting=crouched=false;waveUntil=0;mpTransition.clear();cameraReady=false;cancelFollow();clearMovement();toast(sports===true?'Campo de fútbol · camina hacia el portón amarillo y pulsa E dentro del campo':'Has vuelto a la entrada del campus');}
const mpPrefsKey='senati-camera-r42:multi',mpPrefs=readCameraPrefs(localStorage,mpPrefsKey);
$('cameraSensitivityR42').value=mpPrefs.sensitivity;$('cameraSensitivityValueR42').textContent=mpPrefs.sensitivity.toFixed(2);$('gamepadR42').checked=mpPrefs.pad;$('fxCamera').checked=mpPrefs.smooth;
for(const id of ['cameraSensitivityR42','gamepadR42','fxCamera'])$(id).addEventListener('input',()=>{mpPrefs.sensitivity=Number($('cameraSensitivityR42').value);mpPrefs.pad=$('gamepadR42').checked;mpPrefs.smooth=$('fxCamera').checked;$('cameraSensitivityValueR42').textContent=mpPrefs.sensitivity.toFixed(2);saveCameraPrefs(localStorage,mpPrefsKey,mpPrefs);});
function mpInputBlocked(){return inputBlocked({active:playing,menu:mpInteractPanel.active||!$('worldBody').hidden||!!pcSeat||!!liftTrip||!!liftRequest||!$('liftPanel').hidden||!$('worldQuiz').hidden||!$('v23Social').hidden,typing:textFocus(document.activeElement),photo:photoMode,hidden:document.hidden});}
function mpLook(dx,dy){yaw-=dx*.004*mpPrefs.sensitivity;pitch=Math.max(-1.45,Math.min(1.45,pitch-dy*.004*mpPrefs.sensitivity));}
const mpPad=createGamepadInput({keys:gameKeys,look:(dx,dy)=>{if(!mpInputBlocked())mpLook(dx,dy);},action:dispatchGameAction});
const mpMobile=mountMobileControls({canvas:renderer.domElement,keys:gameKeys,canInput:()=>!mpInputBlocked(),canLook:()=>!mpInputBlocked(),onLook:mpLook,onZoom:d=>{if(firstPerson)setCameraView('third');gameDistance=Math.max(1.9,Math.min(6.4,gameDistance+d*.45));}});
T.enableWorldWeather(renderer,scene,()=>playing&&currentFloor===0&&building&&!insideFootprint(px,pz,building.footprint));
T.enableInteriorLighting?.(renderer,()=>playing&&!!building&&(currentFloor>0||insideFootprint(px,pz,building.footprint)));
window.addEventListener('keyup',e=>gameKeys.delete(e));window.addEventListener('blur',clearMovement);document.addEventListener('visibilitychange',()=>{if(document.hidden)clearMovement();});document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement)clearMovement();});document.addEventListener('focusin',e=>{if(isTyping(e))clearMovement();});document.addEventListener('mousemove',e=>{if(playing&&!mpInputBlocked()&&document.pointerLockElement===renderer.domElement){yaw-=e.movementX*.0025*mpPrefs.sensitivity;pitch=Math.max(-1.45,Math.min(1.45,pitch-e.movementY*.0022*mpPrefs.sensitivity));}});
let velX=0,velZ=0,cameraReady=false,landing=0,gameDistance=3.0,visualDistance=3,visualYaw=0,visualPitch=0,photoSnapshot=null,photoDrag=null;
function updateGame(dt){tickLift();renderLiftCabins();const blocked=mpInputBlocked();mpPad.update(dt,mpPrefs.pad&&!blocked);if(blocked){clearMovement();mpMobile.clear();}if(mpRest||mpInteractPanel.active)clearMovement();if(liftRequest||liftTrip||pcSeat||!$('liftPanel').hidden||!$('worldQuiz').hidden||!$('v23Social').hidden)clearMovement();let x=Number(gameKeys.has('d')||gameKeys.has('arrowright'))-Number(gameKeys.has('a')||gameKeys.has('arrowleft')),z=Number(gameKeys.has('s')||gameKeys.has('arrowdown'))-Number(gameKeys.has('w')||gameKeys.has('arrowup'));let moving=!!(x||z),run=moving&&!crouched&&gameKeys.has('shift');let speed=(crouched?.85:run?3.0:1.45)*(jumpPrep?.55:landPose?.7:1)*speedBoost(mpInteractPanel.session),n=Math.hypot(x,z)||1;const moveYaw=yaw;const desired=movementVector(gameKeys,moveYaw,speed);let dx=desired.x*dt,dz=desired.z*dt;const targetYaw=mpRest?mpRest.seat.yaw:firstPerson?yaw:moving?Math.atan2(-dx,-dz):playerYaw;parts.turnLean=(parts.turnLean||0)*Math.exp(-dt*8)+Math.max(-.12,Math.min(.12,Math.atan2(Math.sin(targetYaw-playerYaw),Math.cos(targetYaw-playerYaw))*.035))*(1-Math.exp(-dt*10));playerYaw+=Math.atan2(Math.sin(targetYaw-playerYaw),Math.cos(targetYaw-playerYaw))*(firstPerson?1:1-Math.exp(-dt*15));if(moving&&!pcSeat)sitting=false;const acc=1-Math.exp(-dt*(moving?18:30));velX+=(dx/Math.max(dt,.0001)-velX)*acc;velZ+=(dz/Math.max(dt,.0001)-velZ)*acc;dx=velX*dt;dz=velZ*dt;const prevX=px,prevZ=pz;if(!mpRest&&!mpInteractPanel.active&&!pcSeat&&!liftTrip&&!liftRequest){const hit=sweepAxes(dx,dz,
  step=>{if(!valid(px+step,pz)||!peerClear(px+step,pz))return false;px+=step;return true;},
  step=>{if(!valid(px,pz+step)||!peerClear(px,pz+step))return false;pz+=step;return true;});
  if(hit.blockedX)velX=0;if(hit.blockedZ)velZ=0;
}else{velX=velZ=0;jumpY=vy=jumpPrep=landPose=0;jumpStage='';}if(!mpRest&&!pcSeat&&!liftTrip&&!liftRequest)groundY=campusHeight(prevZ);if(pcSeat||liftTrip||liftRequest){velX=velZ=0;}const traveled=Math.hypot(px-prevX,pz-prevZ);motionSpeed=traveled/Math.max(.0001,dt);moving=motionSpeed>.08;run=run&&moving;
if(jumpPrep>0){jumpPrep=Math.max(0,jumpPrep-dt);jumpStage='prep';jumpProgress=1-jumpPrep/.13;if(jumpPrep===0){vy=3.75;jumpStage='air';jumpProgress=0;}}
else if(jumpY>0||vy>0){const jump=advanceJump(jumpY,vy,dt,currentFloor===0&&!insideFootprint(px,pz,building.footprint)?1.2:Math.max(0,H-2.85*state.heightScale*HUMAN-.18));jumpY=jump.height;vy=jump.velocity;jumpStage='air';jumpProgress=Math.max(0,Math.min(1,(3.75-vy)/7.5));if(jumpY===0&&vy<=0){vy=0;landPose=.22;jumpStage='land';jumpProgress=0;landing=.10;}}
else if(landPose>0){landPose=Math.max(0,landPose-dt);jumpStage=landPose?'land':'';jumpProgress=1-landPose/.22;}
else{jumpStage='';jumpProgress=0;}
landing*=Math.exp(-dt*12);
if(moving)cancelFollow();let anim=pcSeat?'type':jumpStage?'jump':sitting?'sit':moving?(run?'run':'walk'):performance.now()<waveUntil?gesture:'idle';if(anim!==state.anim){state.anim=anim;timer=0;}parts.lookYaw=lookAtNearby(px,pz,playerYaw+Math.PI)||Math.max(-.55,Math.min(.55,Math.atan2(Math.sin(yaw-playerYaw),Math.cos(yaw-playerYaw))*.40));parts.speaking=voiceTalking;parts.voiceLevel=measureVoice(dt);parts.motionSpeed=motionSpeed;parts.jumpStage=jumpStage;parts.jumpProgress=jumpProgress;parts.visualCrouch=crouched;parts.stepGround={x:px,z:pz,y:groundY,floor:currentFloor,yaw:playerYaw+Math.PI};animateAvatar(dt);
let scale=state.heightScale*HUMAN;avatarRoot.scale.set(scale,scale*(crouched?.75:1),scale);avatarRoot.position.set(px,(mpRest?mpRest.seat.seatTop-.47:groundY)+jumpY-.165*scale,pz);avatarRoot.rotation.y=playerYaw+Math.PI;avatarRoot.visible=!firstPerson;
const smoothView=$('fxCamera').checked&&!firstPerson&&!photoMode&&cameraReady;visualYaw=smoothView?smoothAngle(visualYaw,yaw,20,dt):yaw;visualPitch=smoothView?visualPitch+(pitch-visualPitch)*(1-Math.exp(-20*dt)):pitch;visualDistance=cameraReady?cameraZoom(visualDistance,gameDistance,dt,1.9,6.4):gameDistance;
let eyeHeight=mpRest?mpRest.seat.seatTop+.83:(crouched?1.72:sitting?1.85:2.52)*scale+groundY+jumpY,dxCam=Math.sin(visualYaw),dzCam=Math.cos(visualYaw);
camera.fov=firstPerson?72:55;
// El ángulo vertical es independiente de la distancia de la cámara.
// En tercera persona se orbita alrededor del pecho, no se desplaza el objetivo junto con la cámara.
let aimX=px,aimY=(cameraView==='front'?2.04:1.95)*scale+groundY+jumpY,aimZ=pz,aimFloor=currentFloor;
let camX=px,camY=eyeHeight,camZ=pz,following=false;
if(!firstPerson){
  const horizontal=Math.max(.38,visualDistance*Math.cos(visualPitch));
  camX=px+dxCam*horizontal;camZ=pz+dzCam*horizontal;
  camY=Math.max(groundY+.22,aimY-visualDistance*Math.sin(visualPitch));
}
if(followId){
  const p=remote.get(followId)?.data;
  if(!p)cancelFollow();
  else{
    following=true;aimX=p.x;aimY=p.y+1.28;aimZ=p.z;aimFloor=p.floor??0;
    camX=p.x+Math.sin(p.yaw)*3.0;camZ=p.z+Math.cos(p.yaw)*3.0;camY=p.y+2.1;
  }
}
if($('fxCamera').checked&&!firstPerson&&cameraReady){
  const k=1-Math.exp(-dt*18);
  camX=camera.position.x+(camX-camera.position.x)*k;
  camY=camera.position.y+(camY-camera.position.y)*k;
  camZ=camera.position.z+(camZ-camera.position.z)*k;
}
const bob=$('fxCamera').checked?(moving&&jumpY===0?Math.sin(parts.motionPhase*2)*.025:0)-landing:0;
camY+=bob;
if(!firstPerson||following){
  [camX,camY,camZ]=cameraSafe(aimX,aimY,aimZ,camX,camY,camZ,aimFloor);
}
camera.position.set(camX,camY,camZ);
if(following){
  if(Math.hypot(aimX-camX,aimY-camY,aimZ-camZ)>.03)camera.lookAt(aimX,aimY,aimZ);
  else camera.lookAt(camX-dxCam,camY,camZ-dzCam);
}else{
  // Mirar arriba/abajo incluso cuando la órbita choca con suelo, techo o pared.
  const cp=Math.cos(visualPitch),sp=Math.sin(visualPitch);
  camera.lookAt(camX-dxCam*cp*5,camY+sp*5,camZ-dzCam*cp*5);
  avatarRoot.visible=!firstPerson&&Math.hypot(camX-px,camZ-pz)>.38;
}
cameraReady=true;const label=motionLabel({seat:sitting||!!pcSeat,crouch:crouched,air:jumpStage==='air',fall:vy<0,landing:jumpStage==='land',speed:motionSpeed,run});if($('motionStateR42').textContent!==label)$('motionStateR42').textContent=label;camera.updateProjectionMatrix();updateShadow(localShadow,px,pz,scale,jumpY,groundY);updateVoiceTracks();
const action=mpTarget(),peersForPrompt=action||mpRest?[]:Array.from(remote.values()).map(r=>({x:r.group.position.x,y:r.data.y,z:r.group.position.z})),occupiedSeat=action||mpRest?null:nearestInteraction(mpCampusActions.filter(a=>a.seatTop!==undefined&&seatOccupied(a,peersForPrompt)),px,pz,currentFloor,groundY),shown=mpRest?.seat||action||occupiedSeat,occupiedPC=!mpRest&&action?.kind==='pc'&&action.title.startsWith('PC ocupada'),doorBlocked=!mpRest&&action?.kind==='door'&&(!doorCanToggle(action.door,px,pz)||classDoorQueue.length>=8);mpPrompt.show(shown,camera,renderer.domElement,{seated:!!mpRest,key:'E',available:!occupiedSeat&&!occupiedPC&&!doorBlocked,reason:occupiedSeat?'Asiento ocupado':occupiedPC?action.title:doorBlocked?'No disponible · espera o aléjate':'',...(!mpRest&&action?.kind==='pc'?{action:'Usar computadora',objectName:occupiedPC?'Computadora':action.title.replace(/^E · /,'').replace(/ · PC disponible$/,'')}:{}),blocked:photoMode||mpInteractPanel.active||!$('worldBody').hidden||!!pcSeat||!!liftTrip||!!liftRequest||!$('liftPanel').hidden||!$('worldQuiz').hidden||!$('v23Social').hidden});$('gameHint').textContent=mpRest?'E · Levantarte de la banca':action?(action.kind==='pc'?action.title:'E · '+action.title):'WASD · Espacio salto · C/Ctrl agacharse · V cámara · T chat';worldTick(dt,moving);drawMap();}


// Red de prueba: cada pestaña tiene un token distinto, y PHP mantiene la sala temporal.
const remote=new Map();let mpGeneration=0,mpToken='',mpTimer=0,retryDelay=250;
function makeToken(){return Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');}
const r45Clock=createNetworkClock();let r45LastGood=0,r45Moderation=[],r45SendAt=-Infinity,r45SocialAt=-Infinity,r45RosterKey='';
function mpStart(){r45Clock.reset();r45LastGood=0;mpLink={connection:'Conectando',latency:null};retryDelay=250;mpGeneration++;mpToken=makeToken();$('mpCount').hidden=false;$('peerTags').hidden=false;$('mpCount').textContent='Conectando…';mpPoll(mpGeneration);}
function removePeer(id){campusSound().forget(id);if(followId===id)cancelFollow();let r=remote.get(id);if(!r)return;scene.remove(r.group);clearGroup(r.group);if(r.shadow)scene.remove(r.shadow);closeVoice(id);r.tag.remove();remote.delete(id);}
function mpStop(){socialQueue=[];$('v23Social').hidden=true;mpGeneration++;clearTimeout(mpTimer);const token=mpToken;mpToken='';$('mpCount').hidden=true;$('peerTags').hidden=true;for(const id of remote.keys())removePeer(id);if(token)fetch('?mp=1',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token,action:'leave'}),keepalive:true}).catch(()=>{});}
window.addEventListener('pagehide',()=>{if(mpToken)navigator.sendBeacon('?mp=1',new Blob([JSON.stringify({token:mpToken,action:'leave'})],{type:'application/json'}));});
function buildPeer(p){let group=new THREE.Group();let tag=document.createElement('div');tag.style.cssText='position:absolute;transform:translate(-50%,-100%);background:#10243eee;border:1px solid #7899b8;padding:5px 9px;border-radius:7px;font-size:12px;font-weight:bold;white-space:nowrap;color:white';const name=document.createElement('span');name.className='peername';name.textContent=p.avatar.name;const react=document.createElement('span');react.className='peerReaction';const typing=document.createElement('span');typing.className='peerTyping';const identity=document.createElement('div');identity.className='peerIdentity';identity.style.cssText='font-size:10px;color:#b9d8ef;font-weight:normal;max-width:210px;white-space:normal;text-align:center';identity.textContent=studentInfo(p.avatar);tag.append(react,name,typing,identity);$('peerTags').appendChild(tag);
  const savedRoot=avatarRoot,savedParts=parts,savedState={...state};let peerParts;
  try{buildingPeer=true;avatarRoot=group;Object.assign(state,p.avatar,normalizeAvatarExtras(p.avatar),{autoRotate:false});buildAvatar();peerParts=parts;}
  finally{avatarRoot=savedRoot;parts=savedParts;Object.assign(state,savedState);buildingPeer=false;}
  scene.add(group);group.position.set(p.x,p.y-.165*p.avatar.heightScale*HUMAN,p.z);group.rotation.y=p.yaw+Math.PI;return {group,tag,shadow:makeShadow(),parts:peerParts,look:JSON.stringify(p.avatar),data:p,time:0,snapshots:[]};
}
async function mpPoll(gen){if(gen!==mpGeneration||!playing)return;
  const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),6500);const startedPoll=performance.now(),seatSent=pcSeat?.id||'',liftSent=liftRequest,socialSent=socialQueue[0]||null,modSent=r45Moderation[0]||null,classDoorSent=classDoorQueue[0]||null,sent=pendingMessages[0]||null,doorSent=pendingDoor,voiceBatch=voiceOut.slice(0,30),ackBatch=voiceAcks.slice(0,150);
  try{const res=await fetch('?mp=1',{method:'POST',signal:controller.signal,headers:{'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify({token:mpToken,profileToken:profileKey(),social:socialSent,moderation:modSent,voiceConsent:$('voiceConsentR45').checked,avatar:state,seat:seatSent,lift:liftSent,x:px,z:pz,y:groundY+jumpY,floor:currentFloor,yaw:playerYaw,anim:pcSeat?'type':state.anim,speed:motionSpeed,jumpStage,jumpProgress,jumpHeight:jumpY,crouch:crouched,status:currentPresence(),message:sent,doorEvent:doorSent,classDoor:classDoorSent,speaking:voiceTalking,voiceLevel:localVoiceLevel,typing:performance.now()<typingUntil,typingMode:lastTypingMode,typingTo:lastTypingTo,reaction:performance.now()<reactionUntil?reaction:'',reactionId,voiceSignals:voiceBatch,voiceAck:ackBatch})});const data=await res.json();if(gen!==mpGeneration||!playing)return;if(!res.ok||!data.ok){const error=Error(data.error||'Error de sala');error.code=data.code||String(res.status);throw error;}const rtt=performance.now()-startedPoll;r45Clock.observe(Number(data.serverTime),rtt);const recovered=r45LastGood&&performance.now()-r45LastGood>1400;r45LastGood=performance.now();retryDelay=250;mpLink={connection:'En línea',latency:r45Clock.latency};serverDelta=Number(data.serverTime)*1000-Date.now();if(recovered)toast('Conexión recuperada');liftList=data.lifts||[];if(liftRequest&&liftSent===liftRequest&&data.liftError){toast(data.liftError);liftRequest=null;$('liftInfo').textContent=data.liftError;$('liftClose').disabled=false;}if(liftRequest&&liftSent===liftRequest&&data.trip&&data.trip.members?.[data.self]===liftSent.nonce){liftTrip=data.trip;liftRequest=null;}else if(liftTrip&&data.trip&&data.trip.depart===liftTrip.depart){liftTrip=data.trip;}if(pcSeat&&seatSent===pcSeat.id){if(data.seat===pcSeat.id){if(!seatConfirmed){seatConfirmed=true;playCampusSound('pc');$('seatInfo').textContent='Puesto reservado · '+state.name;renderQuiz();$('labPracticeR44').hidden=false;renderLabPractice($('labCasesR44'),()=>!!pcSeat&&seatConfirmed,ok=>interactionSound(ok?'reward':'error'));}}else{$('worldQuizClose').click();toast('No se pudo reservar: puesto ocupado.');}} 
  const ids=new Set();for(const p of data.players){ids.add(p.id);let r=remote.get(p.id);if(r&&r.look!==JSON.stringify(p.avatar)){removePeer(p.id);r=null;}if(!r){r=buildPeer(p);remote.set(p.id,r);}if(recovered){r.snapshots.length=0;r.snap=true;}r.data=p;if(pushSnapshot(r.snapshots,p,data.serverTime))r.snap=true;if(p.blocked){closeVoice(p.id);r.tag.querySelector('.peerbubble')?.remove();for(const line of $('worldLog').children)if(line.dataset.sender===p.id)line.hidden=true;if(followId===p.id)cancelFollow();}}
  for(const id of remote.keys())if(!ids.has(id))removePeer(id);updateStationStatus();$('mpCount').textContent='● Jugadores conectados: '+(1+remote.size)+' / 40 · '+Math.round(performance.now()-startedPoll)+' ms · Café '+(building?.campus?.root.getObjectByName('Cafetería y caseta técnica')?.userData.interiorRevision?.replace('CAFE-INTERIOR-','')||'sin versión')+' · Escalera '+(building?.campus?.root.getObjectByName('Patio de circulación y corredores R20')?.userData.stairRevision?.replace('ESCALINATA-','')||'sin versión')+' · Avatar R41 · Movimiento R42 · HUD R43 · Interacción R44 · Red R45 · Audio R48';if(socialSent&&socialQueue[0]===socialSent){socialQueue.shift();if(data.socialAck&&!data.socialAck.ok)toast(data.socialAck.message);}if(modSent&&r45Moderation[0]===modSent){r45Moderation.shift();if(data.moderationAck)toast(data.moderationAck.message);}renderR45Lists(data);receiveSocial(data);if(sent&&pendingMessages[0]===sent){pendingMessages.shift();if(data.chatAck&&!data.chatAck.ok)toast(data.chatAck.message);}if(doorSent===pendingDoor)pendingDoor='';doorOpen=true;building?.setDoorOpen(true);if(classDoorSent&&classDoorQueue[0]===classDoorSent)classDoorQueue.shift();const previousDoors=sharedClassDoors;sharedClassDoors=data.classDoors||{};for(const d of building?.classroomDoors||[]){const key=d.floor+':'+d.id,entry=sharedClassDoors[key];if(entry&&!classDoorQueue.some(q=>q.id===d.id&&q.floor===d.floor)&&d.open!==entry.open&& (d.floor!==currentFloor||entry.open||doorCanToggle(d,px,pz))){building.setClassroomDoorOpen(d.floor,d.id,entry.open);if(previousDoors[key]&&previousDoors[key].open!==entry.open&&d.floor===currentFloor){const a=doorCandidates(building,currentFloor).find(v=>v.door?.id===d.id);if(a)playCampusSound('door',{id:key,source:{x:a.x,z:a.z,y:groundY,floor:d.floor}});}}}worldReceive(data);voiceOut.splice(0,voiceBatch.length);voiceAcks.splice(0,ackBatch.length);receiveVoice(data);
  }catch(e){if(gen===mpGeneration){const duplicate=e.code==='duplicate_profile',expired=e.code==='401'||e.code==='session_owner';mpLink={connection:duplicate?'Perfil duplicado':expired?'Sesión finalizada':'Reconectando',latency:null};retryDelay=nextRetryDelay(retryDelay);$('mpCount').textContent=mpLink.connection+' · '+e.message.slice(0,100);endTalk();voiceOut=[];voiceAcks=[];for(const [id,r] of remote){closeVoice(id);r.snapshots.length=0;r.data=stalePeer(r.data);if(!r45LastGood||performance.now()-r45LastGood>2500)removePeer(id);}if(duplicate||expired){toast(e.message);retryDelay=3000;}}}
  finally{clearTimeout(timeout);if(gen===mpGeneration&&playing)mpTimer=setTimeout(()=>mpPoll(gen),retryDelay);}
}
function updatePeers(dt){const savedRoot=avatarRoot,savedParts=parts,savedState={...state},savedTimer=timer;
  try{for(const r of remote.values()){const p=samplePeer(r.snapshots,r.data,r45Clock.now(),r45Clock.delay),g=r.group,k=r.snap?1:1-Math.exp(-22*dt),h=p.avatar.heightScale*HUMAN;r.snap=false;g.position.x+=(p.x-g.position.x)*k;g.position.z+=(p.z-g.position.z)*k;g.position.y+=(p.y-.165*h-g.position.y)*k;let angle=p.yaw+Math.PI-g.rotation.y;g.rotation.y+=Math.atan2(Math.sin(angle),Math.cos(angle))*k;g.scale.set(h,h*(p.crouch?.75:1),h);avatarRoot=g;parts=r.parts;Object.assign(state,p.avatar,{anim:p.anim,autoRotate:false});timer=r.time;parts.lookYaw=lookAtNearby(p.x,p.z,p.yaw+Math.PI,p.id);parts.speaking=!!p.speaking;parts.voiceLevel=p.voiceLevel||0;parts.motionSpeed=p.speed??(p.anim==='run'?3:1.45);parts.jumpStage=p.jumpStage||'';parts.jumpProgress=p.jumpProgress||0;parts.visualCrouch=!!p.crouch;parts.stepGround={x:g.position.x,z:g.position.z,y:p.y-(p.jumpHeight||0),floor:p.floor??0,yaw:g.rotation.y};animateAvatar(dt);if(!p.blocked){const inside=p.floor>0||insideFootprint(g.position.x,g.position.z,building.footprint);campusSound().actor(p.id,dt,{active:playing,speed:['walk','run'].includes(p.anim)?p.speed||0:0,run:p.anim==='run',air:p.jumpStage==='air',seated:p.anim==='sit'||p.anim==='type',typing:false,gesture:p.anim,surface:surfaceFor({inside}),source:{x:g.position.x,y:p.y,z:g.position.z,floor:p.floor}});}r.tag.querySelector('.peername').classList.toggle('talking',!!p.speaking);r.tag.querySelector('.peername').textContent=(p.speaking?'🎙 ':'')+p.avatar.name;r.tag.querySelector('.peerIdentity').textContent=studentInfo(p.avatar)+' · '+(statuses[p.status]||'Disponible');r.tag.querySelector('.peerReaction').textContent=p.reaction||'';r.tag.querySelector('.peerTyping').textContent=p.typing?'Escribiendo…':'';updateShadow(r.shadow,g.position.x,g.position.z,h,p.jumpHeight||0,p.y-(p.jumpHeight||0));r.time=timer;}}
  finally{avatarRoot=savedRoot;parts=savedParts;Object.assign(state,savedState);timer=savedTimer;}
  const norm=v=>{let d=Math.hypot(...v)||1;return v.map(x=>x/d)},dot=(a,b)=>a.reduce((n,x,i)=>n+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const c=[camera.position.x,camera.position.y,camera.position.z],f=norm(camera.target.map((v,i)=>v-c[i])),right=norm(cross(f,[0,1,0])),up=cross(right,f),fov=1/Math.tan(camera.fov*Math.PI/360),w=$('right').clientWidth,h=$('right').clientHeight;
  const own=$('ownReaction'),od=[px-c[0],avatarRoot.position.y+2.99*avatarRoot.scale.y-c[1],pz-c[2]],oz=dot(od,f),ox=dot(od,right)*fov/camera.aspect/oz,oy=dot(od,up)*fov/oz;own.hidden=firstPerson||performance.now()>=reactionUntil||oz<.3||Math.abs(ox)>1||Math.abs(oy)>1;own.textContent=reaction;own.style.left=((1+ox)*w/2)+'px';own.style.top=((1-oy)*h/2)+'px';
  for(const r of remote.values()){const g=r.group,d=[g.position.x-c[0],g.position.y+2.99*g.scale.y-c[1],g.position.z-c[2]],z=dot(d,f),x=dot(d,right)*fov/camera.aspect/z,y=dot(d,up)*fov/z;r.tag.hidden=Math.abs(r.data.y-groundY-jumpY)>3||z<.3||Math.abs(x)>1||Math.abs(y)>1;r.tag.style.left=((1+x)*w/2)+'px';r.tag.style.top=((1-y)*h/2)+'px';}
}


// Módulo social y educativo. La escena de prueba sigue siendo independiente.
let pendingMessages=[],pendingDoor='',gesture='wave',selfId='',seenMessages=new Set(),rosterKey='',knownPeers=new Set(),photoRequested=false,toastTimer=0,quizIndex=0,quizAnswered=false,soundOn=false;
let reaction='',reactionId='',reactionUntil=0,typingUntil=0,lastTypingMode='',lastTypingTo='',followId='',photoMode=false,pcSeat=null,localVoiceLevel=0,voiceAnalyser=null,voiceSource=null,voiceMeterContext=null,voiceSamples=null,peerNames=new Map();
const statuses={online:'Disponible',busy:'Ocupado',lab:'En laboratorio',call:'En llamada',afk:'Ausente / AFK'};
function followPlayer(id){if(!remote.has(id)||remote.get(id).data.blocked)return;followId=id;cameraReady=false;gameKeys.clear();$('followBadge').hidden=false;$('followName').textContent='Siguiendo a '+remote.get(id).data.avatar.name;toast('Cámara de seguimiento · F o movimiento para salir');}
function cancelFollow(){if(!followId)return;followId='';cameraReady=false;$('followBadge').hidden=true;}
function updatePhotoVisual(){T.setPhotoVisual?.(renderer,photoMode?{exposure:Number($('photoExposure').value),fov:Number($('photoFov').value),hideParticles:$('photoClean').checked}:null);}
function setPhoto(on){if(on===photoMode)return;if(on){if(mpRest||pcSeat||liftTrip||liftRequest||jumpStage){toast('Finaliza la actividad antes del modo foto');return;}photoSnapshot={mode:cameraView,yaw,pitch,distance:gameDistance};endTalk();cancelFollow();if(firstPerson)setCameraView('third');}photoMode=on;photoDrag=null;clearMovement();mpPad.clear();mpMobile.clear();if(!on&&photoSnapshot){const old=photoSnapshot;photoSnapshot=null;setCameraView(old.mode);yaw=old.yaw;pitch=old.pitch;gameDistance=visualDistance=old.distance;}cameraReady=false;updatePhotoVisual();$('right').classList.toggle('photo-mode',on);$('photoBar').hidden=!on;if(on&&document.pointerLockElement)document.exitPointerLock();}
function setReaction(value){reaction=value;reactionId=makeToken();reactionUntil=performance.now()+4200;toast(value);}
function lookAtNearby(x,z,rotation,exclude=''){let angle=0,dist=3;const consider=(tx,tz)=>{const dx=tx-x,dz=tz-z,d=Math.hypot(dx,dz),a=Math.atan2(Math.sin(Math.atan2(dx,dz)-rotation),Math.cos(Math.atan2(dx,dz)-rotation));if(d>.25&&d<dist&&Math.abs(a)<1.15){dist=d;angle=a*.65;}};if(exclude)consider(px,pz);for(const [id,r] of remote)if(id!==exclude&&Math.abs(r.data.y-groundY-jumpY)<2.5)consider(r.data.x,r.data.z);return angle;}
function closestPeer(){let best=null,d=3;for(const [id,r] of remote){if(r.data.blocked)continue;const v=Math.hypot(px-r.data.x,pz-r.data.z);if(v<d){best=id;d=v;}}return best;}
function selectNearby(){if(followId){cancelFollow();return;}const id=closestPeer();if(!id){toast('Acércate a un compañero (3 m)');return;}if(document.pointerLockElement)document.exitPointerLock();openSocial(id);}
function attachMeter(stream){try{if(!voiceMeterContext)voiceMeterContext=new (window.AudioContext||window.webkitAudioContext)();voiceMeterContext.resume().catch(()=>{});voiceSource?.disconnect();voiceSource=voiceMeterContext.createMediaStreamSource(stream);voiceAnalyser=voiceMeterContext.createAnalyser();voiceAnalyser.fftSize=512;voiceSamples=new Float32Array(512);voiceSource.connect(voiceAnalyser);}catch(e){voiceAnalyser=null;}}
function measureVoice(dt){let target=0;if(voiceTalking&&voiceAnalyser&&voiceSamples){voiceAnalyser.getFloatTimeDomainData(voiceSamples);const rms=Math.sqrt(voiceSamples.reduce((sum,x)=>sum+x*x,0)/voiceSamples.length);target=Math.min(1,Math.max(0,(rms-.012)*8));}localVoiceLevel+=(target-localVoiceLevel)*(1-Math.exp(-dt*24));$('micLevel').value=localVoiceLevel;return localVoiceLevel;}
const questions=[['¿Qué comando comprueba conectividad entre dos equipos?',['ping','mkdir','format'],0,'Ping envía solicitudes de eco para comprobar la conectividad.'],['¿Qué identifica una interfaz en una red local?',['Nombre del archivo','Dirección MAC','Resolución de pantalla'],1,'La dirección MAC identifica una interfaz de red en la capa de enlace.'],['¿Cuál es una dirección IPv4 privada?',['8.8.8.8','1.1.1.1','192.168.1.10'],2,'192.168.0.0/16 es un rango privado.']];
function toast(t){if(playing&&/no se pudo|ocupad|insuficiente|no disponible|aléjate|error|rechazad/i.test(t))playCampusSound('error');$('worldToast').textContent=t;$('worldToast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('worldToast').hidden=true,3300);}
function hudControl(id,label){const el=$(id);return {label,type:el.type,min:el.min,max:el.max,step:el.step,value:el.type==='checkbox'?el.checked:el.value,apply:v=>{if(el.type==='checkbox')el.checked=v;else el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));}};}
function closeWorldTools(){if($('worldBody').hidden)return;if($('worldTools').contains(document.activeElement))document.activeElement.blur();$('worldBody').hidden=true;$('worldToggle').textContent='+';clearMovement();}
function tabWorld(t){clearMovement();if(mpInteractPanel.active)mpInteractPanel.close();if(document.pointerLockElement)document.exitPointerLock();for(const b of document.querySelectorAll('[data-tab]'))b.classList.toggle('sel',b.dataset.tab===t);for(const p of document.querySelectorAll('[data-pane]'))p.hidden=p.dataset.pane!==t;$('worldBody').hidden=false;$('worldToggle').textContent='−';}
function worldStart(){r45Moderation=[];r45RosterKey='';r45SendAt=r45SocialAt=-Infinity;$('friendsR45').replaceChildren();$('blocksR45').replaceChildren();$('voiceConsentR45').checked=false;classDoorQueue=[];sharedClassDoors={};lastPlayerInput=Date.now();mpRest=null;mpInteractPanel.setProfile('multi:'+profileKey());originalGameOutfit={outfit:state.outfit,jacket:state.jacket,shirtColor:state.shirtColor};mpGameHUD.applyOutfit();resetLift();seatConfirmed=false;socialQueue=[];seenSocial.clear();inGroup=false;$('groupStatus').textContent='Sin grupo privado';$('groupLeave').disabled=true;$('socialInbox').replaceChildren();$('v23Social').hidden=true;reaction='';reactionId='';reactionUntil=typingUntil=0;peerNames.clear();$('typingHint').textContent='';pcSeat=null;cancelFollow();setPhoto(false);pendingMessages=[];pendingDoor='';selfId='';seenMessages.clear();knownPeers.clear();rosterKey='';quizIndex=0;quizAnswered=false;$('worldLog').replaceChildren();$('worldPeople').replaceChildren();$('peopleSearch').value='';$('peopleCount').textContent='Conectando…';$('worldTarget').replaceChildren();$('worldText').value='';$('worldTools').hidden=false;tabWorld('chat');$('worldBody').hidden=true;$('worldToggle').textContent='+';localShadow.visible=true;}
function worldStop(){r45Moderation=[];$('voiceConsentR45').checked=false;classDoorQueue=[];sharedClassDoors={};seatConfirmed=false;$('ownReaction').hidden=true;$('micLevel').value=0;cancelFollow();setPhoto(false);pcSeat=null;typingUntil=0;stopVoice();localShadow.visible=false;$('worldTools').hidden=true;$('worldQuiz').hidden=true;$('worldToast').hidden=true;clearTimeout(toastTimer);pendingMessages=[];pendingDoor='';}
function stationHint(p){const owner=Array.from(remote.values()).find(r=>r.data.seat===p.id);return owner?'PC ocupada · '+owner.data.avatar.name:'E · '+p.room+' · PC disponible';}
function updateStationStatus(){for(const p of stations){const occupied=(pcSeat?.id===p.id&&seatConfirmed)||Array.from(remote.values()).some(r=>r.data.seat===p.id);if(p.screen?.material?.color)p.screen.material.color.set(occupied?'#e6ad46':'#64a6cc');}}
function nearPC(){return stations.reduce((a,p)=>{const d=Math.hypot(px-p.x,pz-p.z-.90);return d<1.75&&(!a||d<Math.hypot(px-a.x,pz-a.z-.90))?p:a;},null);}
function renderQuiz(){const q=questions[quizIndex];$('worldFeedback').textContent='';$('worldAnswers').replaceChildren();if(!q){$('worldQuestion').textContent='¡Reto completado!';$('worldFeedback').textContent='Has completado las tres preguntas.';return;}$('worldQuestion').textContent=(quizIndex+1)+'/3 · '+q[0];quizAnswered=false;q[1].forEach((text,i)=>{const b=document.createElement('button');b.textContent=text;b.onclick=()=>{if(quizAnswered)return;if(i!==q[2]){interactionSound('error');$('worldFeedback').textContent='Inténtalo otra vez.';return;}quizAnswered=true;const progress=mpInteractPanel.session,id='mp:'+(quizIndex+1),first=!progress.completed.has(id);if(first){progress.completed.add(id);progress.credits+=3;mpInteractPanel.save();interactionSound('reward');}$('worldFeedback').textContent='Correcto. '+q[3]+(first?' · +3 créditos y 40 XP':'');$('worldAnswers').replaceChildren();const next=document.createElement('button');next.textContent='Continuar';next.onclick=()=>{quizIndex++;renderQuiz()};$('worldAnswers').append(next);};$('worldAnswers').append(b);});}
function openQuiz(){if(pcSeat||liftRequest||liftTrip)return;const best=nearPC();if(!best)return;const owner=Array.from(remote.values()).find(r=>r.data.seat===best.id);if(owner){interactionSound('error');toast('PC ocupada por '+owner.data.avatar.name);return;}seatConfirmed=false;$('labPracticeR44').hidden=true;$('labPracticeR44').open=false;$('labCasesR44').replaceChildren();pcSeat={x:px,z:pz,yaw,playerYaw,id:best.id};$('seatTitle').textContent=best.room+' · PC '+(Number(best.id.split(':')[1])+1);$('seatInfo').textContent='Solicitando reserva en MySQL…';px=best.x;pz=best.z+.90;playerYaw=0;yaw=cameraView==='front'?Math.PI:0;sitting=true;crouched=false;velX=velZ=0;cancelFollow();gameKeys.clear();if(document.pointerLockElement)document.exitPointerLock();$('worldQuiz').hidden=false;$('worldQuestion').textContent='Reservando puesto…';$('worldAnswers').replaceChildren();$('worldFeedback').textContent='';}
$('worldQuizClose').onclick=()=>{$('labPracticeR44').hidden=true;$('labPracticeR44').open=false;$('labCasesR44').replaceChildren();$('worldQuiz').hidden=true;if(pcSeat){px=pcSeat.x;pz=pcSeat.z;yaw=pcSeat.yaw;playerYaw=pcSeat.playerYaw;pcSeat=null;}seatConfirmed=false;sitting=false;gameKeys.clear();};
function worldTick(dt,moving){const mixer=campusSound(),inside=currentFloor>0||insideFootprint(px,pz,building.footprint),c=building.campus?.root.getObjectByName('Cafetería y caseta técnica'),cafeDistance=c&&currentFloor===0?Math.hypot(px-c.position.x,pz-c.position.z):Infinity,cafe=cafeDistance<5.2;mixer.environment(dt,{active:playing,x:px,y:groundY,z:pz,yaw,floor:currentFloor,inside,cafe,cafeDistance,rain:mpInteractPanel.session.climate==='rain',lift:!!liftTrip});mixer.actor('local',dt,{active:playing,speed:moving?motionSpeed:0,run:state.anim==='run',air:jumpStage==='air',seated:!!(mpRest||pcSeat),lift:!!(liftTrip||liftRequest),typing:!!pcSeat&&seatConfirmed,gesture:state.anim,surface:surfaceFor({inside,cafe}),position:{x:px,z:pz,floor:currentFloor}});}


function filterPeople(){const q=$('peopleSearch').value.trim().toLocaleLowerCase();let count=0;for(const row of $('worldPeople').children){row.hidden=!!row.dataset.peer&&!row.textContent.toLocaleLowerCase().includes(q);if(!row.hidden)count++;}$('peopleCount').textContent=count+' participante(s) visible(s)';}
$('peopleSearch').addEventListener('input',filterPeople);for(const b of document.querySelectorAll('#quickChat [data-message]'))b.onclick=()=>{$('worldText').value=b.dataset.message;$('worldText').dispatchEvent(new Event('input'));$('worldText').focus();};
function renderPeople(players){const key=JSON.stringify(players.map(p=>[p.id,p.avatar.name,p.avatar.program,p.avatar.studentRole,p.status,p.floor,p.seat,p.friend,p.group,p.blocked]));if(key===rosterKey)return;rosterKey=key;const selected=$('worldTarget').value;$('worldPeople').replaceChildren();$('worldTarget').replaceChildren();const me=document.createElement('div');me.className='peerrow';me.textContent='● '+state.name+' (tú) · '+studentInfo(state);$('worldPeople').append(me);for(const p of players){const o=document.createElement('option');o.value=p.id;o.textContent=p.avatar.name;if(!p.blocked)$('worldTarget').append(o);const row=document.createElement('div');row.className='peerrow';row.dataset.peer=p.id;const txt=document.createElement('span');txt.textContent=(p.status==='online'?'🟢 ':p.status==='afk'?'⚪ ':'🟠 ')+p.avatar.name;const sub=document.createElement('small');sub.textContent='Piso '+((p.floor??0)+1)+' · '+(statuses[p.status]||'Disponible')+' · '+studentInfo(p.avatar)+(p.seat?' · PC ocupada':'');txt.append(sub);const b=document.createElement('button');b.textContent='Chat';b.onclick=()=>{tabWorld('chat');$('worldMode').value='private';$('worldTarget').hidden=false;$('worldTarget').value=p.id;$('worldText').focus();};const actions=document.createElement('div');actions.className='peeractions';const follow=document.createElement('button');follow.textContent='Seguir';follow.onclick=()=>followPlayer(p.id);const more=document.createElement('button');more.textContent='Más';more.onclick=()=>openSocial(p.id);actions.append(b,follow,more);if(p.blocked){sub.textContent+=' · Contacto restringido';b.disabled=true;follow.disabled=true;more.disabled=true;}if(p.friend)sub.textContent+=' · Amigo';if(p.group)sub.textContent+=' · Grupo';row.append(txt,actions);$('worldPeople').append(row);}if(players.some(p=>p.id===selected))$('worldTarget').value=selected;filterPeople();}
function worldReceive(data){selfId=data.self;renderPeople(data.players);const ids=new Set(data.players.map(p=>p.id));const typing=data.players.filter(p=>p.typing).map(p=>p.avatar.name);$('typingHint').textContent=typing.length?typing.slice(0,3).join(', ')+(typing.length>3?' y otros':'')+(typing.length===1?' está escribiendo…':' están escribiendo…'):'';for(const p of data.players){if(!knownPeers.has(p.id)){toast(p.avatar.name+' entró a la sala');playFX('join');}peerNames.set(p.id,p.avatar.name);}for(const id of knownPeers)if(!ids.has(id)){toast((peerNames.get(id)||'Un compañero')+' salió de la sala');playFX('leave');peerNames.delete(id);}knownPeers=ids;for(const m of data.messages||[]){if(seenMessages.has(m.id))continue;seenMessages.add(m.id);if(seenMessages.size>600)seenMessages.delete(seenMessages.values().next().value);const line=document.createElement('div');line.className='chatline';const b=document.createElement('b');b.textContent=m.name+' ';const small=document.createElement('small');small.textContent='· '+({global:'Global',near:'Cercanos',private:'Privado',group:'Equipo'}[m.mode]||'')+' · '+new Date(m.at*1000).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});const text=document.createElement('div');text.textContent=m.text;line.dataset.sender=m.sender;line.append(b,small,text);if(m.sender!==selfId){const report=document.createElement('button');report.type='button';report.textContent='Reportar';report.setAttribute('aria-label','Reportar mensaje de '+m.name);report.onclick=()=>{if(confirm('¿Registrar este mensaje para revisión por el administrador?')&&queueModeration('report',m.id))report.disabled=true;};line.append(report);}$('worldLog').append(line);if(m.sender!==selfId&&r45Clock.now()-m.at<3)playCampusSound('message');while($('worldLog').children.length>80)$('worldLog').firstChild.remove();$('worldLog').scrollTop=$('worldLog').scrollHeight;const r=remote.get(m.sender);if(r&&['global','near'].includes(m.mode)&&r45Clock.now()-m.at<8){const bubble=document.createElement('span');bubble.className='peerbubble';bubble.textContent=m.text;r.tag.querySelector('.peerbubble')?.remove();r.tag.prepend(bubble);setTimeout(()=>bubble.remove(),5000);}}}
$('worldForm').onsubmit=e=>{e.preventDefault();const text=$('worldText').value.trim(),mode=$('worldMode').value,to=$('worldTarget').value;if(!text)return;if(performance.now()-r45SendAt<900){toast('Espera un segundo antes de enviar otro mensaje');return;}if(mode==='group'&&!inGroup){toast('Primero forma un grupo');return;}if(mode==='private'&&!to){toast('No hay un destinatario conectado');return;}if(pendingMessages.length>=5){toast('Espera a que se envíen los mensajes');return;}r45SendAt=performance.now();pendingMessages.push({nonce:makeToken(),text,mode,to});$('worldText').value='';typingUntil=0;};
$('worldMode').onchange=()=>{$('worldTarget').hidden=$('worldMode').value!=='private';};
$('worldToggle').onclick=()=>{if(!$('worldBody').hidden)closeWorldTools();else tabWorld('chat');};
for(const b of document.querySelectorAll('[data-tab]'))b.onclick=()=>tabWorld(b.dataset.tab);
for(const b of document.querySelectorAll('[data-gesture]'))b.onclick=()=>{if(mpRest||pcSeat||liftRequest||liftTrip){toast('Finaliza la actividad antes de usar gestos');return;}gesture=b.dataset.gesture;if(gesture==='sit')sitting=!sitting;else{sitting=false;waveUntil=performance.now()+4000;}};
for(const id of ['photoExposure','photoFov','photoClean'])$(id).addEventListener('input',updatePhotoVisual);$('worldPhoto').onclick=()=>setPhoto(!photoMode);$('takePhoto').onclick=()=>photoRequested=true;$('exitPhoto').onclick=()=>setPhoto(false);$('stopFollow').onclick=cancelFollow;for(const b of document.querySelectorAll('[data-reaction]'))b.onclick=()=>setReaction(b.dataset.reaction);$('worldText').addEventListener('input',()=>{typingUntil=$('worldText').value.trim()?performance.now()+2500:0;lastTypingMode=$('worldMode').value;lastTypingTo=$('worldTarget').value;});$('worldText').addEventListener('blur',()=>typingUntil=0);$('worldMode').addEventListener('change',()=>typingUntil=0);$('worldTarget').addEventListener('change',()=>typingUntil=0);
$('worldShare').onclick=async()=>{const u=location.origin+location.pathname;if(['localhost','127.0.0.1','[::1]'].includes(location.hostname)){toast('Abre la página usando la IP de tu PC para compartirla.');return;}try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(u);else{const a=document.createElement('textarea');a.value=u;document.body.append(a);a.select();const ok=document.execCommand('copy');a.remove();if(!ok)throw Error();}toast('Enlace copiado');}catch(e){prompt('Copia el enlace de la sala:',u);}};
$('worldSound').onclick=toggleFX;
window.addEventListener('keydown',e=>{if(!playing)return;const typing=/INPUT|TEXTAREA|SELECT/.test(e.target.tagName);if(e.key==='Escape'&&typing){e.target.blur();$('worldBody').hidden=true;$('worldToggle').textContent='+';gameKeys.clear();return;}if(typing||!$('worldQuiz').hidden||e.repeat)return;const k=e.key.toLowerCase();if(mpInputBlocked()&&!(photoMode&&k==='p'))return;if(k==='t'){e.preventDefault();endTalk();if(document.pointerLockElement)document.exitPointerLock();tabWorld('chat');$('worldText').focus();gameKeys.clear();}if(k==='b'){e.preventDefault();beginTalk();}if(k==='m'){e.preventDefault();toggleFX();}if(k==='r'){e.preventDefault();sitting=false;gesture='raise';waveUntil=performance.now()+4000;}if(k==='f'){e.preventDefault();selectNearby();}if(k==='p'){e.preventDefault();setPhoto(!photoMode);}});
window.addEventListener('keyup',e=>{if(e.key.toLowerCase()==='b')endTalk();});window.addEventListener('blur',endTalk);document.addEventListener('visibilitychange',()=>{if(document.hidden)endTalk();});
$('worldText').addEventListener('focus',()=>{endTalk();gameKeys.clear();});
function syncSoundUI(){const mixer=campusSound();soundOn=mixer.enabled();$('fxSounds').checked=soundOn;$('worldSound').textContent='Sonido: '+(soundOn?'encendido':'apagado');$('voiceVolume').value=Math.round(mixer.preferences.voice*100);}
async function toggleFX(){const mixer=campusSound(),on=mixer.toggle();if(on)await mixer.unlock();syncSoundUI();}
syncSoundUI();$('fxSounds').onchange=()=>{const mixer=campusSound();mixer.toggle($('fxSounds').checked);if(mixer.enabled())mixer.unlock();syncSoundUI();};

function applyMPGraphics(){
 const q=$('fxQuality').value;
 sun.position.set(...(playing?[-34,67,42]:[5,8,6]));
 T.applyGraphicsQuality({renderer,sun,scene,shadowRadius:playing?65:6},q);
 T.applyVisualClimate({renderer,scene,hemi,sun},playing?mpInteractPanel.session.climate:'day');if(!playing)scene.fog=new THREE.Fog('#a9c7e7',12,28);
 resize();
}
$('fxQuality').value=T.getQuality();$('fxAdaptive').checked=T.getAdaptive();$('fxContact').checked=T.getContact();$('fxContact').onchange=()=>T.setContact(renderer,$('fxContact').checked);
T.mountVisualControls?.($('fxAdvanced'),renderer,{excludeAO:true});$('fxQuality').onchange=()=>{applyMPGraphics();$('fxContact').checked=T.getVisualSettings?.(renderer)?.ao??T.getContact();};
$('fxAdaptive').onchange=()=>T.setAdaptiveResolution(renderer,$('fxAdaptive').checked);
applyMPGraphics();
function playFX(type){playCampusSound(type);}
const shadowCanvas=document.createElement('canvas');shadowCanvas.width=shadowCanvas.height=64;const shctx=shadowCanvas.getContext('2d'),grad=shctx.createRadialGradient(32,32,3,32,32,31);grad.addColorStop(0,'rgba(12,26,44,.42)');grad.addColorStop(.5,'rgba(12,26,44,.24)');grad.addColorStop(1,'rgba(12,26,44,0)');shctx.fillStyle=grad;shctx.fillRect(0,0,64,64);const shadowTex=new THREE.CanvasTexture(shadowCanvas);
function makeShadow(){let m=new THREE.Mesh(new THREE.PlaneGeometry(1.35,1.15),new THREE.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));m.rotation.x=-Math.PI/2;m.position.y=.035;scene.add(m);return m;}
const localShadow=makeShadow();localShadow.visible=false;
function updateShadow(m,x,z,h,y,base=0){if(!m)return;m.visible=T.getVisualSettings?.(renderer)?.shadows??($('fxQuality').value!=='rendimiento');m.position.set(x,base+.035,z);m.scale.set(h*(1+y*.25),h*(1+y*.25),1);m.material.opacity=1/(1+y*1.8);}

// Voz WebRTC de proximidad. PHP solo intercambia señales; no guarda el audio.
const voicePeers=new Map(),voiceSeen=new Set();let voiceOut=[],voiceAcks=[],voiceStream=null,voiceTalking=false,voiceHeld=false,voicePermission=null,voiceEpoch=0,voiceWork=Promise.resolve();
const voiceSupported=()=>window.isSecureContext&&!!navigator.mediaDevices?.getUserMedia&&typeof RTCPeerConnection!=='undefined';
function voiceStatus(text){$('voiceInfo').textContent=text;}
function voiceBadge(){const badge=$('voiceBadge');badge.hidden=!playing||!voiceTalking;badge.classList.toggle('live',voiceTalking);badge.textContent='🎙 MICRÓFONO ACTIVO · Suelta B';$('voiceHold').classList.toggle('live',voiceTalking);$('voiceHold').textContent=voiceTalking?'Hablando…':'Mantener para hablar · B';}
async function enableVoice(){if(!$('voiceConsentR45').checked){voiceStatus('Activa primero el consentimiento de voz.');return false;}if(!voiceSupported()){voiceStatus('Micrófono bloqueado: usa localhost o HTTPS de confianza.');toast('Para el micrófono necesitas localhost o HTTPS');return false;}if(voiceStream)return true;if(voicePermission)return voicePermission;const epoch=voiceEpoch;voicePermission=(async()=>{try{const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:false});stream.getAudioTracks().forEach(t=>t.enabled=false);if(epoch!==voiceEpoch||!playing){stream.getTracks().forEach(t=>t.stop());return false;}voiceStream=stream;attachMeter(stream);$('voiceButton').textContent='🎙 Micrófono habilitado';voiceStatus('Micrófono listo · mantén B para hablar (8 m).');updateVoiceTracks();return true;}catch(e){voiceStatus('No se pudo acceder al micrófono. Revisa los permisos.');toast('Permiso de micrófono no disponible');return false;}finally{if(epoch===voiceEpoch)voicePermission=null;}})();return voicePermission;}
async function beginTalk(){if(!playing||voiceHeld||!$('voiceConsentR45').checked)return;voiceHeld=true;const epoch=voiceEpoch;if(!await enableVoice()||!voiceHeld||!playing||epoch!==voiceEpoch)return;voiceTalking=true;voiceStream.getAudioTracks().forEach(t=>t.enabled=true);updateVoiceTracks();voiceBadge();}
function endTalk(){voiceHeld=false;voiceTalking=false;localVoiceLevel=0;if(voiceStream)voiceStream.getAudioTracks().forEach(t=>t.enabled=false);updateVoiceTracks();voiceBadge();}
function stopVoice(){voiceEpoch++;endTalk();voiceSource?.disconnect();voiceSource=null;voiceAnalyser=null;voiceSamples=null;if(voiceMeterContext){voiceMeterContext.close().catch(()=>{});voiceMeterContext=null;}if(voiceStream)voiceStream.getTracks().forEach(t=>t.stop());voiceStream=null;voicePermission=null;voiceOut=[];voiceAcks=[];voiceSeen.clear();for(const id of voicePeers.keys())closeVoice(id);$('voiceButton').textContent='🎙 Habilitar micrófono';voiceStatus('Mantén B para hablar. Suelta para silenciarte.');voiceWork=Promise.resolve();}
$('voiceButton').onclick=async()=>{if(voiceStream){endTalk();voiceStream.getTracks().forEach(t=>t.stop());voiceStream=null;voiceSource?.disconnect();voiceSource=null;voiceAnalyser=null;voiceSamples=null;$('micLevel').value=0;$('voiceButton').textContent='🎙 Habilitar micrófono';voiceStatus('Micrófono deshabilitado.');}else await enableVoice();};
$('voiceHold').onpointerdown=e=>{e.preventDefault();$('voiceHold').setPointerCapture(e.pointerId);beginTalk();};$('voiceHold').onpointerup=endTalk;$('voiceHold').onpointercancel=endTalk;$('voiceHold').onlostpointercapture=endTalk;
function queueVoice(to,payload){if(playing&&$('voiceConsentR45').checked&&!remote.get(to)?.data.blocked&&voiceOut.length<400)voiceOut.push({id:makeToken(),to,payload});}
function voiceDistance(id){const r=remote.get(id);return r?Math.hypot(px-r.data.x,groundY+jumpY-r.data.y,pz-r.data.z):Infinity;}
function updateVoiceTracks(){for(const [id,v] of voicePeers){const track=voiceTalking&&voiceStream&&voiceDistance(id)<=8?voiceStream.getAudioTracks()[0]:null;if(v.sender&&v.track!==track){v.track=track;v.sender.replaceTrack(track).catch(()=>{});}if(v.audio){v.audio.volume=Math.max(0,1-voiceDistance(id)/8)*campusSound().voiceGain*(peerVolumes.get(id)??1);v.audio.muted=!$('voiceConsentR45').checked||voiceDistance(id)>8||mutedPeers.has(id)||!!remote.get(id)?.data.blocked;}}}
function closeVoice(id){const v=voicePeers.get(id);if(!v)return;voicePeers.delete(id);v.pc.onicecandidate=null;v.pc.ontrack=null;v.pc.close();v.audio.srcObject=null;v.audio.remove();}
function newVoice(id,initiator){if(voicePeers.has(id))return voicePeers.get(id);const pc=new RTCPeerConnection({iceServers:[]}),a=document.createElement('audio');a.autoplay=true;a.playsInline=true;a.style.display='none';document.body.append(a);const v={pc,audio:a,sender:null,track:null,candidates:[],created:Date.now()};voicePeers.set(id,v);pc.onicecandidate=e=>{if(e.candidate&&voicePeers.get(id)===v)queueVoice(id,{type:'candidate',candidate:e.candidate.toJSON()});};pc.ontrack=e=>{a.srcObject=e.streams[0]||new MediaStream([e.track]);a.play().catch(()=>{voiceStatus('Haz clic en el escenario para habilitar la reproducción de voz.');});};pc.onconnectionstatechange=()=>{if(pc.connectionState==='failed'||pc.connectionState==='closed')closeVoice(id);};if(initiator)v.sender=pc.addTransceiver('audio',{direction:'sendrecv'}).sender;return v;}
async function offerVoice(id){const v=newVoice(id,true);try{await v.pc.setLocalDescription(await v.pc.createOffer());if(voicePeers.get(id)===v)queueVoice(id,{type:'offer',sdp:v.pc.localDescription.sdp});}catch(e){closeVoice(id);}}
async function handleVoice(sig){const id=sig.from,p=sig.payload;if(!$('voiceConsentR45').checked||!remote.has(id)||remote.get(id).data.blocked||!remote.get(id).data.voiceConsent||voiceDistance(id)>10||!p)return;let v=voicePeers.get(id);try{if(p.type==='offer'){if(!v)v=newVoice(id,false);await v.pc.setRemoteDescription({type:'offer',sdp:p.sdp});const transceiver=v.pc.getTransceivers().find(t=>t.receiver.track.kind==='audio');if(transceiver)transceiver.direction='sendrecv';v.sender=transceiver?.sender||null;await v.pc.setLocalDescription(await v.pc.createAnswer());queueVoice(id,{type:'answer',sdp:v.pc.localDescription.sdp});}else if(p.type==='answer'){if(!v||v.pc.signalingState!=='have-local-offer')return;await v.pc.setRemoteDescription({type:'answer',sdp:p.sdp});}else if(p.type==='candidate'){if(!v)v=newVoice(id,false);if(v.pc.remoteDescription)await v.pc.addIceCandidate(p.candidate);else v.candidates.push(p.candidate);}if(v?.pc.remoteDescription){for(const c of v.candidates.splice(0))await v.pc.addIceCandidate(c).catch(()=>{});}updateVoiceTracks();}catch(e){console.warn('Voz:',e.message);closeVoice(id);}}
function receiveVoice(data){if(!voiceSupported()||!$('voiceConsentR45').checked)return;const epoch=voiceEpoch;voiceWork=voiceWork.then(async()=>{if(epoch!==voiceEpoch||!playing)return;for(const sig of data.voiceSignals||[]){if(!voiceSeen.has(sig.id)){voiceSeen.add(sig.id);await handleVoice(sig);}if(epoch!==voiceEpoch)return;voiceAcks.push(sig.id);}for(const [id,v] of voicePeers){if(!remote.has(id)||remote.get(id).data.blocked||!remote.get(id).data.voiceConsent||voiceDistance(id)>10||(v.pc.connectionState==='new'&&Date.now()-v.created>15000))closeVoice(id);}for(const p of data.players){if(p.voiceConsent&&!p.blocked&&selfId<p.id&&voiceDistance(p.id)<=8&&!voicePeers.has(p.id)){await offerVoice(p.id);if(epoch!==voiceEpoch)return;}}updateVoiceTracks();if(voiceSeen.size>2500)voiceSeen.clear();}).catch(e=>console.warn('Voz:',e));}
$('voiceConsentR45').onchange=()=>{if(!$('voiceConsentR45').checked)stopVoice();else voiceStatus('Voz permitida. Habilita el micrófono o mantén B para hablar.');};$('voiceVolume').oninput=()=>{campusSound().set('voice',Number($('voiceVolume').value)/100);updateVoiceTracks();};renderer.domElement.addEventListener('pointerdown',()=>{for(const v of voicePeers.values())if(v.audio.srcObject)v.audio.play().catch(()=>{});});

// V23: perfil persistente por dispositivo, interacción con consentimiento.
let socialQueue=[],seenSocial=new Set(),socialTarget='',inGroup=false,peerVolumes=new Map(),mutedPeers=new Set(),localProfileKeys={};
function profileKey(){const name=state.name.trim().toLowerCase()||'jugador';if(localProfileKeys[name])return localProfileKeys[name];let k;try{k=localStorage.getItem('senati23-profile:'+name);}catch(e){}if(!/^[a-f0-9]{32}$/.test(k||'')){k=makeToken();try{localStorage.setItem('senati23-profile:'+name,k);}catch(e){}}return localProfileKeys[name]=k;}
let savedAppearanceR41=appearanceSnapshot(state),previousAppearanceR41={...savedAppearanceR41};
function rememberAppearance(){previousAppearanceR41={...savedAppearanceR41};savedAppearanceR41=appearanceSnapshot(state);}
function syncAppearanceR41(){modelHair[state.model]=state.hairStyle;updateHairOptions();syncUpperOptions();for(const b of document.querySelectorAll('#modelBtns button')){b.classList.toggle('active',b.dataset.model===state.model);b.setAttribute('aria-pressed',String(b.dataset.model===state.model));}for(const b of document.querySelectorAll('#outfitBtns button'))b.classList.toggle('active',b.dataset.outfit===state.outfit);$('casualOptions').hidden=state.outfit!=='casual';for(const k of ['expression','eyeSize','browStyle','shoesType','shoeColor','tie','jacket','avatarStyle','headwear','backwear','eyewear'])$(k).value=state[k];$('heightScale').value=Math.round(state.heightScale*100);$('heightVal').textContent=$('heightScale').value+'%';for(const [id,k] of [['skinSwatches','skin'],['eyeSwatches','eye'],['hairSwatches','hair'],['shirtSwatches','shirtColor'],['pantSwatches','pantColor']])for(const b of $(id).children){const c=document.createElement('span');c.style.color=state[k];b.classList.toggle('active',b.style.background===c.style.color);}buildAvatar();}
for(const k of ['avatarStyle','headwear','backwear','eyewear'])$(k).onchange=e=>{state[k]=e.target.value;buildAvatar();$('avatarStatusR41').textContent='Cambios sin guardar';};
$('cancelAvatarR41').onclick=()=>{Object.assign(state,savedAppearanceR41);syncAppearanceR41();$('avatarStatusR41').textContent='Cambios descartados';};
$('restoreAvatarR41').onclick=()=>{Object.assign(state,previousAppearanceR41);syncAppearanceR41();$('avatarStatusR41').textContent='Apariencia anterior recuperada en vista previa; guarda para confirmar.';};
$('saveAvatarR41').onclick=async()=>{const btn=$('saveAvatarR41');if(playing||btn.disabled)return;const draft=appearanceSnapshot(state),name=state.name;btn.disabled=true;try{const res=await fetch('?mp=1',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:makeToken(),profileToken:profileKey(),action:'saveAvatar',avatar:{...state}})});const data=await res.json();if(!res.ok||!data.ok)throw Error(data.error||'No se pudo guardar');if(state.name===name){previousAppearanceR41={...savedAppearanceR41};savedAppearanceR41={...draft,...appearanceSnapshot(data.avatar||{})};$('avatarStatusR41').textContent='Apariencia guardada en tu perfil';}}catch(e){$('avatarStatusR41').textContent='No se guardó: '+e.message;}finally{btn.disabled=false;}};
async function restoreSavedAvatar(){const requestedName=state.name;const snapshot=JSON.stringify(state);try{const res=await fetch('?mp=1',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:makeToken(),profileToken:profileKey(),action:'loadProfile'})});const data=await res.json();if(!data.ok)throw Error(data.error);if(!data.avatar||playing||state.name!==requestedName||JSON.stringify(state)!==snapshot)return;const role=state.studentRole;Object.assign(state,data.avatar,normalizeAvatarExtras(data.avatar),{name:requestedName,program:'',studentRole:role});savedAppearanceR41=appearanceSnapshot(state);previousAppearanceR41={...savedAppearanceR41};for(const k of ['avatarStyle','headwear','backwear','eyewear'])$(k).value=state[k];modelHair[state.model]=state.hairStyle;updateHairOptions();syncUpperOptions();for(const b of document.querySelectorAll('#modelBtns button')){b.classList.toggle('active',b.dataset.model===state.model);b.setAttribute('aria-pressed',String(b.dataset.model===state.model));}for(const b of document.querySelectorAll('#outfitBtns button'))b.classList.toggle('active',b.dataset.outfit===state.outfit);$('casualOptions').hidden=state.outfit!=='casual';for(const k of ['expression','eyeSize','browStyle','shoesType','shoeColor','tie','jacket'])$(k).value=state[k];$('heightScale').value=Math.round(state.heightScale*100);$('heightVal').textContent=$('heightScale').value+'%';for(const [id,k] of [['skinSwatches','skin'],['eyeSwatches','eye'],['hairSwatches','hair'],['shirtSwatches','shirtColor'],['pantSwatches','pantColor']])for(const b of $(id).children){const c=document.createElement('span');c.style.color=state[k];b.classList.toggle('active',b.style.background===c.style.color);}buildAvatar();}catch(e){console.warn('Perfil guardado:',e.message);}}
function peerClear(x,z){for(const r of remote.values()){if(Math.abs(r.data.y-groundY-jumpY)>2.5)continue;const p=r.group.position;const d=Math.hypot(px-p.x,pz-p.z),next=Math.hypot(x-p.x,z-p.z);if(next<.60&&next<d)return false;}return true;}
function queueModeration(type,to){if(r45Moderation.length>=5){toast('Espera a que se procese la solicitud');return false;}r45Moderation.push({type,to,nonce:makeToken()});return true;}
function renderR45Lists(data){const key=JSON.stringify([data.friendList,data.blocks]);if(key===r45RosterKey)return;r45RosterKey=key;const f=$('friendsR45'),b=$('blocksR45');f.replaceChildren();b.replaceChildren();for(const friend of data.friendList||[]){const row=document.createElement('div');row.className='peerrow';row.textContent=friend.name+' · '+(friend.status==='offline'?'Desconectado':statuses[friend.status]||'Disponible');if(friend.session){const action=document.createElement('button');action.textContent='Perfil';action.onclick=()=>openSocial(friend.session);row.append(action);}f.append(row);}if(!f.children.length)f.textContent='Todavía no tienes amigos visibles.';for(const blocked of data.blocks||[]){const row=document.createElement('div');row.className='peerrow';row.textContent=blocked.name;const btn=document.createElement('button');btn.textContent='Desbloquear';btn.onclick=()=>queueModeration('unblock',blocked.id);row.append(btn);b.append(row);}if(!b.children.length)b.textContent='No hay perfiles bloqueados.';}
function socialSend(type,to='',request=''){if(socialQueue.length>=12||remote.get(to)?.data.blocked){toast('Interacción no disponible');return false;}if(!['accept','decline','leavegroup'].includes(type)){if(performance.now()-r45SocialAt<900){toast('Espera antes de enviar otra invitación');return false;}r45SocialAt=performance.now();}socialQueue.push({type,to,request,nonce:makeToken()});return true;}
const socialLabels={friend:'Agregar como amigo',group:'Invitar a grupo',meet:'Invitar a reunirse',talk:'Invitar a conversar',handshake:'Dar la mano',highfive:'Chocar los cinco',dance:'Bailar juntos'};
function openSocial(id){const r=remote.get(id);if(!r||r.data.blocked)return;endTalk();gameKeys.clear();if(document.pointerLockElement)document.exitPointerLock();socialTarget=id;$('socialName').textContent=r.data.avatar.name;$('v23Social').hidden=false;$('socialActions').replaceChildren();for(const [k,t] of Object.entries(socialLabels)){let b=document.createElement('button');b.textContent=t;b.onclick=()=>{if(socialSend(k,id))toast('Invitación en cola');};$('socialActions').append(b);}const study=document.createElement('button');study.type='button';study.textContent='Proponer reto de redes';study.onclick=()=>{if(!remote.has(id)||!Array.from($('worldTarget').options).some(o=>o.value===id)){interactionSound('error');toast('Compañero no disponible');return;}$('v23Social').hidden=true;tabWorld('chat');$('worldMode').value='private';$('worldMode').dispatchEvent(new Event('change'));$('worldTarget').hidden=false;$('worldTarget').value=id;$('worldText').value=COLLAB_PROMPT;$('worldText').dispatchEvent(new Event('input'));$('worldText').focus();toast('Borrador de reto listo. Revisa y pulsa Enviar.');};$('socialActions').append(study);const block=document.createElement('button');block.textContent='Bloquear perfil';block.onclick=()=>{if(confirm('¿Bloquear mensajes, invitaciones y voz de este perfil?')&&queueModeration('block',id)){closeVoice(id);$('v23Social').hidden=true;}};$('socialActions').append(block);$('socialVolume').value=(peerVolumes.get(id)??1)*100;$('socialMute').textContent=mutedPeers.has(id)?'Activar sonido':'Silenciar';}
$('socialClose').onclick=()=>{$('v23Social').hidden=true;};$('socialVolume').oninput=()=>{peerVolumes.set(socialTarget,Number($('socialVolume').value)/100);updateVoiceTracks();};$('socialMute').onclick=()=>{if(mutedPeers.has(socialTarget))mutedPeers.delete(socialTarget);else mutedPeers.add(socialTarget);$('socialMute').textContent=mutedPeers.has(socialTarget)?'Activar sonido':'Silenciar';updateVoiceTracks();};
function receiveSocial(data){inGroup=!!data.inGroup;$('groupStatus').textContent=inGroup?'Grupo privado activo':'Sin grupo privado';$('groupLeave').disabled=!inGroup;for(const ev of data.events||[]){if(seenSocial.has(ev.id))continue;seenSocial.add(ev.id);const other=ev.from===data.self?ev.to:ev.from;const p=remote.get(other)?.data;const name=p?.avatar.name||'Compañero';if(ev.type==='result'){toast(name+(ev.ok?' · Invitación aceptada':' · Invitación rechazada o fuera de alcance'));if(ev.ok&&['handshake','highfive','dance'].includes(ev.kind)&&p){const delay=Math.max(0,(ev.start-r45Clock.now())*1000);setTimeout(()=>{if(!playing||!remote.has(other)||remote.get(other).data.blocked||pcSeat||mpRest||liftTrip||liftRequest)return;$('v23Social').hidden=true;sitting=false;gameKeys.clear();playerYaw=Math.atan2(-(p.x-px),-(p.z-pz));gesture=ev.kind;waveUntil=performance.now()+3500;timer=0;},Math.min(1500,delay));}if(ev.ok&&(ev.kind==='talk'||ev.kind==='meet')){$('v23Social').hidden=true;tabWorld('chat');$('worldMode').value='private';$('worldTarget').hidden=false;$('worldTarget').value=other;}continue;}if(ev.answered)continue;const row=document.createElement('div');row.style.margin='8px 0';const t=document.createElement('div');t.textContent=name+' · '+(socialLabels[ev.type]||ev.type);row.append(t);for(const [a,label] of [['accept','Aceptar'],['decline','Rechazar']]){const b=document.createElement('button');b.textContent=label;b.onclick=()=>{if(socialSend(a,other,ev.id))row.remove();};row.append(b);}$('socialInbox').append(row);setTimeout(()=>row.remove(),40000);$('v23Social').hidden=false;toast('Nueva invitación de '+name);}if(seenSocial.size>1000)seenSocial.clear();}
$('groupLeave').onclick=()=>socialSend('leavegroup');
window.addEventListener('keydown',e=>{if(!playing||e.repeat||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='Escape'){$('v23Social').hidden=true;}});
const fullBtn=document.createElement('button');fullBtn.textContent='Pantalla completa';fullBtn.style.width='100%';fullBtn.onclick=()=>{if(document.fullscreenElement)document.exitFullscreen?.();else document.documentElement.requestFullscreen?.().catch(()=>toast('Pantalla completa no disponible'));};document.querySelector('[data-pane="audio"]').append(fullBtn);
const clock = new THREE.Clock();
function loop(){
  requestAnimationFrame(loop);
  const dt = Math.min(clock.getDelta(), .04);
  if(playing){r44Guide.tick(building,true,currentFloor,performance.now());const touchReady=!mpInputBlocked();mpMobile.show(touchReady);updateGame(dt);building?.campus?.root.userData.tickCafeR16?.(performance.now(),{x:px,z:pz,yaw,floor:currentFloor,peers:Array.from(remote.values(),r=>r.data)});updatePeers(dt);mpGameHUD.update(true,currentFloor,{hidden:photoMode||mpInteractPanel.active||!!pcSeat||!!liftTrip||!!liftRequest||!$('liftPanel').hidden||!$('worldQuiz').hidden||!$('v23Social').hidden,x:px,z:pz,yaw});const visual=mpVisual=T.renderEnhanced(renderer,scene,mpTransition.sample(camera,dt));if(mpLoadingFrame){mpLoadingFrame=false;mpLoading.advance('Escenario listo · verificando conexión LAN');}if(mpLoadingConnection&&!mpLoadingFrame&&mpLink.connection!=='Conectando'){mpLoadingConnection=false;if(mpLink.connection==='En línea')mpLoading.advance('Sala conectada');else mpLoading.update('Escenario listo · conexión no disponible, reintentando');mpLoading.hide();}if(visual.fps)$('fxFps').textContent=visual.fps+' FPS · escala '+Math.round(visual.adaptive*100)+'%'+(visual.contact?' · contacto activo':'');if(photoRequested){photoRequested=false;try{const a=document.createElement('a');a.download='SENATI-WORLD.png';a.href=renderer.domElement.toDataURL('image/png');mpGameHUD.addPhoto(a.href);a.click();toast('Captura guardada del escenario');}catch(e){toast('No se pudo capturar');}}return;}
  animateAvatar(dt);
  camera.position.set(Math.sin(orbitY)*distance, (previewFace?2.50*state.heightScale:2.1) + orbitX*2.0, Math.cos(orbitY)*distance);
  camera.lookAt(0, previewFace?2.50*state.heightScale:1.7, 0);
  T.renderEnhanced(renderer,scene,camera);
}
loop();
restoreSavedAvatar();
} catch(e) { document.getElementById("viewport").textContent="No se pudo iniciar la vista 3D: "+e.message; document.getElementById("viewport").style.cssText="position:absolute;inset:0;display:grid;place-items:center;padding:32px;text-align:center"; console.error(e); }
</script>
</body>
</html>

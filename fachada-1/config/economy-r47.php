<?php
declare(strict_types=1);
// Optional account wallet. Never read or import localStorage, avatar-profile tokens or Arcade points.
function r47Catalog():array {return json_decode(file_get_contents(__DIR__.'/economy-catalog-r47.json'),true,512,JSON_THROW_ON_ERROR);}
function r47Schema(PDO $db):void {
 try{foreach(['economy_wallet_r47','economy_items_r47','economy_equipped_r47','economy_rewards_r47','economy_ops_r47'] as $table)$db->query('SELECT 1 FROM '.$table.' LIMIT 1');return;}catch(PDOException $e){}
 $db->exec('CREATE TABLE IF NOT EXISTS economy_wallet_r47 (user_id BIGINT UNSIGNED PRIMARY KEY, balance INT UNSIGNED NOT NULL DEFAULT 0, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4');
 $db->exec('CREATE TABLE IF NOT EXISTS economy_items_r47 (user_id BIGINT UNSIGNED NOT NULL, item VARCHAR(64) NOT NULL, acquired_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(user_id,item)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4');
 $db->exec('CREATE TABLE IF NOT EXISTS economy_equipped_r47 (user_id BIGINT UNSIGNED NOT NULL, slot VARCHAR(32) NOT NULL,item VARCHAR(64) NOT NULL, PRIMARY KEY(user_id,slot)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4');
 $db->exec('CREATE TABLE IF NOT EXISTS economy_rewards_r47 (user_id BIGINT UNSIGNED NOT NULL, reward_key VARCHAR(80) NOT NULL, amount INT UNSIGNED NOT NULL, earned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(user_id,reward_key)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4');
 $db->exec('CREATE TABLE IF NOT EXISTS economy_ops_r47 (user_id BIGINT UNSIGNED NOT NULL, op CHAR(32) NOT NULL, signature CHAR(64) NOT NULL, kind VARCHAR(20) NOT NULL, target VARCHAR(80) NOT NULL, delta INT NOT NULL, balance_after INT UNSIGNED NOT NULL, result TEXT NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(user_id,op),KEY(user_id,created_at)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4');
}
function r47Tasks():array{return [
 'algorithm'=>['Algoritmos','Ordena: 1 calcular promedio; 2 leer notas; 3 mostrar resultado; 4 validar rango. Escribe números separados por espacios.', '2 4 1 3',6],
 'sql'=>['Oracle SQL','ALUMNOS(id,nombre,nota): escribe SELECT para nombre y nota donde nota >= 14.',null,6],
 'web'=>['Frontend','Escribe el nombre del atributo HTML que hace obligatorio un campo de formulario.','required',6],
 'os'=>['Sistemas operativos','FCFS: P1 llega 0, dura 4; P2 llega 1, dura 2; P3 llega 2, dura 1. Escribe los tiempos de finalización.','4 6 7',6],
 'network'=>['Redes','PC 192.168.10.20/24; router 192.168.10.1. Escribe máscara y puerta de enlace.','255.255.255.0 192.168.10.1',6],
 'debug'=>['Depuración','total = 12+15+18; promedio = total/2. Escribe la expresión corregida usando total.','total/3',6],
 ];}
function r47Day():string{return gmdate('Y-m-d');}
function r47DailyTask():string{$keys=array_keys(r47Tasks());return $keys[(int)gmdate('z')%count($keys)];}
function r47Correct(string $id,string $answer):bool{$t=r47Tasks()[$id]??null;if(!$t||strlen($answer)>240)return false;$v=trim($answer);if($id==='sql')return (bool)preg_match('/^select\s+nombre\s*,\s*nota\s+from\s+alumnos\s+where\s+nota\s*>=\s*14\s*;?$/iD',$v);if($id==='debug')return (bool)preg_match('/^total\s*\/\s*3$/iD',$v);return strtolower(preg_replace('/[,\s]+/',' ',$v))===$t[2];}
function r47Rows(PDO $db,string $sql,int $uid):array{$q=$db->prepare($sql);$q->execute([$uid]);return $q->fetchAll(PDO::FETCH_ASSOC);}
function r47Snapshot(PDO $db,int $uid):array{
 $wallet=r47Rows($db,'SELECT balance FROM economy_wallet_r47 WHERE user_id=?',$uid);$owned=array_column(r47Rows($db,'SELECT item FROM economy_items_r47 WHERE user_id=? ORDER BY item',$uid),'item');$equip=[];foreach(r47Rows($db,'SELECT slot,item FROM economy_equipped_r47 WHERE user_id=?',$uid) as $e)if(in_array($e['item'],$owned,true))$equip[$e['slot']]=$e['item'];
 $earned=array_column(r47Rows($db,'SELECT reward_key FROM economy_rewards_r47 WHERE user_id=?',$uid),'reward_key');
 $history=r47Rows($db,'SELECT op,kind,target,delta,balance_after,created_at FROM economy_ops_r47 WHERE user_id=? ORDER BY created_at DESC,op DESC LIMIT 100',$uid);
 $tasks=[];foreach(r47Tasks() as $id=>$t)$tasks[]=['id'=>$id,'title'=>$t[0],'prompt'=>$t[1],'amount'=>$t[3],'done'=>in_array($id,$earned,true)];
 $daily=r47DailyTask();$task=r47Tasks()[$daily];
 return ['enabled'=>!!$wallet,'balance'=>(int)($wallet[0]['balance']??0),'owned'=>$owned,'equipped'=>(object)$equip,'earned'=>$earned,'history'=>$history,'tasks'=>$tasks,'daily'=>['id'=>$daily,'title'=>$task[0],'prompt'=>$task[1],'amount'=>3,'day'=>r47Day(),'done'=>in_array('daily:'.r47Day(),$earned,true)]];
}
function r47Process(PDO $db,int $uid,array $req):array{
 $op=$req['op']??null;$kind=$req['action']??null;$target=$req['target']??'';$answer=$req['answer']??'';
 if(!is_string($op)||!preg_match('/^[a-f0-9]{32}$/D',$op)||!is_string($kind)||!in_array($kind,['enable','buy','equip','unequip','earn','daily','achievement'],true)||!is_string($target)||strlen($target)>80||!is_string($answer)||strlen($answer)>240)throw new InvalidArgumentException('Operación inválida');
 $signature=hash('sha256',json_encode([$kind,$target,$answer],JSON_THROW_ON_ERROR));
 $catalog=r47Catalog();$db->beginTransaction();try{
 if($kind==='enable'){$q=$db->prepare('INSERT IGNORE INTO economy_wallet_r47(user_id,balance) VALUES(?,0)');$q->execute([$uid]);}
 $q=$db->prepare('SELECT balance FROM economy_wallet_r47 WHERE user_id=? FOR UPDATE');$q->execute([$uid]);$row=$q->fetch(PDO::FETCH_ASSOC);if(!$row){$db->rollBack();return ['ok'=>false,'message'=>'Activa primero la cartera de cuenta','wallet'=>r47Snapshot($db,$uid)];}
 $balance=(int)$row['balance'];$q=$db->prepare('SELECT signature,result FROM economy_ops_r47 WHERE user_id=? AND op=?');$q->execute([$uid,$op]);$old=$q->fetch(PDO::FETCH_ASSOC);
 if($old){if(!hash_equals($old['signature'],$signature)){$db->rollBack();return ['ok'=>false,'message'=>'Identificador reutilizado con otros datos','wallet'=>r47Snapshot($db,$uid)];}$result=json_decode($old['result'],true,512,JSON_THROW_ON_ERROR);$result['replayed']=true;$result['wallet']=r47Snapshot($db,$uid);$db->commit();return $result;}
 $q=$db->prepare('SELECT COUNT(*) FROM economy_ops_r47 WHERE user_id=? AND created_at>NOW()-INTERVAL 1 MINUTE');$q->execute([$uid]);if((int)$q->fetchColumn()>=60){$db->rollBack();return ['ok'=>false,'message'=>'Límite temporal de operaciones. Intenta nuevamente en un minuto.','wallet'=>r47Snapshot($db,$uid)];}
 $delta=0;$ok=false;$message='Operación no disponible';$owned=array_column(r47Rows($db,'SELECT item FROM economy_items_r47 WHERE user_id=?',$uid),'item');$earned=array_column(r47Rows($db,'SELECT reward_key FROM economy_rewards_r47 WHERE user_id=?',$uid),'reward_key');
 if($kind==='enable'){$ok=true;$message='Cartera de cuenta activada. Saldo local intacto.';}
 elseif($kind==='buy'&&isset($catalog[$target])){[$price,$slot]=$catalog[$target];$required=$catalog[$target][2]??null;if(in_array($target,$owned,true))$message='Ya tienes este artículo';elseif($required&&!in_array($required,$earned,true))$message='Completa el requisito de cuenta';elseif($balance<$price)$message='Saldo insuficiente';else{$q=$db->prepare('INSERT INTO economy_items_r47(user_id,item) VALUES(?,?)');$q->execute([$uid,$target]);$delta=-$price;$ok=true;$message='Artículo entregado';}}
 elseif($kind==='equip'&&isset($catalog[$target])&&in_array($target,$owned,true)){$q=$db->prepare('INSERT INTO economy_equipped_r47(user_id,slot,item) VALUES(?,?,?) ON DUPLICATE KEY UPDATE item=VALUES(item)');$q->execute([$uid,$catalog[$target][1],$target]);$ok=true;$message='Artículo equipado';}
 elseif($kind==='unequip'&&in_array($target,['head','back','shirt','gesture','shoes','hair','face','phone'],true)){$q=$db->prepare('DELETE FROM economy_equipped_r47 WHERE user_id=? AND slot=?');$q->execute([$uid,$target]);$ok=true;$message='Artículo retirado';}
 elseif(in_array($kind,['earn','daily','achievement'],true)){
  $key=$target;$amount=0;
  if($kind==='earn'&&isset(r47Tasks()[$target])&&r47Correct($target,$answer))$amount=r47Tasks()[$target][3];
  if($kind==='daily'&&$target===r47DailyTask()&&r47Correct($target,$answer)){$key='daily:'.r47Day();$amount=3;}
  if($kind==='achievement'&&$target==='academy_complete'&&!array_diff(array_keys(r47Tasks()),$earned))$amount=10;
  if(in_array($key,$earned,true))$message='Recompensa ya registrada';
  elseif($amount>0&&$balance<=100000-$amount){$q=$db->prepare('INSERT INTO economy_rewards_r47(user_id,reward_key,amount) VALUES(?,?,?)');$q->execute([$uid,$key,$amount]);$delta=$amount;$ok=true;$message='Recompensa verificada por servidor';}
  else $message=$amount>0?'Límite de saldo alcanzado':'Solución incorrecta o requisito pendiente';
 }
 $next=$balance+$delta;if($next<0||$next>100000)throw new RuntimeException('Balance inválido');if($delta!==0){$q=$db->prepare('UPDATE economy_wallet_r47 SET balance=? WHERE user_id=?');$q->execute([$next,$uid]);}
 $result=['ok'=>$ok,'message'=>$message,'operation'=>$op,'delta'=>$delta];$q=$db->prepare('INSERT INTO economy_ops_r47(user_id,op,signature,kind,target,delta,balance_after,result) VALUES(?,?,?,?,?,?,?,?)');$q->execute([$uid,$op,$signature,$kind,$target,$delta,$next,json_encode($result,JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE)]);
 $result['wallet']=r47Snapshot($db,$uid);$db->commit();return $result;
 }catch(Throwable $e){if($db->inTransaction())$db->rollBack();throw $e;}
}

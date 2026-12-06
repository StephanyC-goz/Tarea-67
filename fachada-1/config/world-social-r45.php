<?php
// R45: additive moderation tables. Existing room, profile and friend schemas unchanged.
function r45Schema(PDO $db): void {
    try{$db->query('SELECT 1 FROM world_blocks LIMIT 1');$db->query('SELECT 1 FROM world_reports LIMIT 1');return;}catch(PDOException $e){}
    $db->exec('CREATE TABLE IF NOT EXISTS world_blocks (owner CHAR(64) NOT NULL,target CHAR(64) NOT NULL,display_name VARCHAR(96) NOT NULL,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(owner,target),KEY(target)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4');
    $db->exec('CREATE TABLE IF NOT EXISTS world_reports (reporter CHAR(64) NOT NULL,message_id CHAR(64) NOT NULL,sender CHAR(64) NOT NULL,display_name VARCHAR(96) NOT NULL,body VARCHAR(640) NOT NULL,channel VARCHAR(16) NOT NULL,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(reporter,message_id),KEY(reporter,created_at)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4');
}
function r45Blocks(PDO $db,string $profile): array {
    $q=$db->prepare('SELECT owner,target,display_name FROM world_blocks WHERE owner=? OR target=?');$q->execute([$profile,$profile]);$pairs=[];$own=[];
    foreach($q->fetchAll(PDO::FETCH_ASSOC) as $row){$other=$row['owner']===$profile?$row['target']:$row['owner'];$pairs[$other]=true;if($row['owner']===$profile)$own[]=['id'=>$other,'name'=>$row['display_name']];}
    return [$pairs,$own];
}
function r45Moderation(PDO $db,string $profile,string $id,array $players,array $messages,array $blocked,$action,float $now): ?array {
    if(!is_array($action)||!is_string($action['nonce']??null)||!preg_match('/^[a-f0-9]{32}$/D',$action['nonce']))return null;
    $nonce=$action['nonce'];$type=$action['type']??'';$target=$action['to']??'';$answer=fn($ok,$message)=>['nonce'=>$nonce,'ok'=>$ok,'message'=>$message];
    if($type==='block'&&is_string($target)&&isset($players[$target])&&$target!==$id){
        $other=$players[$target]['profile'];if($other===$profile)return $answer(false,'No puedes bloquear tu perfil');
        $q=$db->prepare('SELECT 1 FROM world_blocks WHERE owner=? AND target=?');$q->execute([$profile,$other]);if($q->fetchColumn())return $answer(true,'Perfil bloqueado');
        $q=$db->prepare('SELECT COUNT(*) FROM world_blocks WHERE owner=?');$q->execute([$profile]);if((int)$q->fetchColumn()>=100)return $answer(false,'Límite de bloqueos alcanzado');
        $q=$db->prepare('INSERT IGNORE INTO world_blocks(owner,target,display_name) VALUES(?,?,?)');$q->execute([$profile,$other,$players[$target]['avatar']['name']]);return $answer(true,'Perfil bloqueado');
    }
    if($type==='unblock'&&is_string($target)&&preg_match('/^[a-f0-9]{64}$/D',$target)){$q=$db->prepare('DELETE FROM world_blocks WHERE owner=? AND target=?');$q->execute([$profile,$target]);return $answer(true,'Bloqueo retirado');}
    if($type==='report'&&is_string($target)&&preg_match('/^[a-f0-9]{64}$/D',$target)){
        foreach($messages as $m){if($m['id']!==$target||$m['sender']===$id||($m['at']??0)<$now-300)continue;if($m['mode']!=='global'&&!in_array($id,$m['recipients']??[],true))continue;
            $sender=$m['senderProfile']??($players[$m['sender']]['profile']??null);if(!$sender||isset($blocked[$sender]))continue;
            $q=$db->prepare('SELECT 1 FROM world_reports WHERE reporter=? AND message_id=?');$q->execute([$profile,$target]);if($q->fetchColumn())return $answer(true,'Reporte ya registrado');
            $q=$db->prepare('SELECT COUNT(*) FROM world_reports WHERE reporter=? AND created_at>NOW()-INTERVAL 1 HOUR');$q->execute([$profile]);if((int)$q->fetchColumn()>=5)return $answer(false,'Límite de 5 reportes por hora');
            $q=$db->prepare('INSERT IGNORE INTO world_reports(reporter,message_id,sender,display_name,body,channel) VALUES(?,?,?,?,?,?)');$q->execute([$profile,$m['id'],$sender,$m['name'],$m['text'],$m['mode']]);return $answer(true,'Reporte registrado para revisión');
        }return $answer(false,'El mensaje ya no está disponible para reportar');
    }
    return $answer(false,'Acción social no disponible');
}
function r45FriendList(PDO $db,array $friends,array $players,array $blocked): array {
    if(!$friends)return [];$friends=array_slice(array_values(array_unique($friends)),0,100);$q=$db->prepare('SELECT id,avatar FROM world_profiles WHERE id IN ('.implode(',',array_fill(0,count($friends),'?')).')');$q->execute($friends);$online=[];foreach($players as $p)$online[$p['profile']??'']=$p;$result=[];
    foreach($q->fetchAll(PDO::FETCH_ASSOC) as $row){if(isset($blocked[$row['id']]))continue;$a=json_decode($row['avatar'],true);$p=$online[$row['id']]??null;$result[]=['name'=>(string)($a['name']??'Compañero'),'status'=>$p['status']??'offline','session'=>$p['id']??null];}return $result;
}

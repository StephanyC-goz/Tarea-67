<?php
declare(strict_types=1);
require_once __DIR__.'/config/auth.php';
require_once __DIR__.'/config/economy-r47.php';
header('Content-Type: application/json; charset=utf-8');header('Cache-Control: no-store');
function r47Reply(array $v,int $code=200):never{http_response_code($code);echo json_encode($v,JSON_INVALID_UTF8_SUBSTITUTE|JSON_UNESCAPED_UNICODE);exit;}
$user=auth_user();if(!$user)r47Reply(['ok'=>false,'message'=>'Inicia sesión con una cuenta SENATI WORLD. Los visitantes conservan la tienda local.'],401);
$uid=(int)$user['id'];$method=$_SERVER['REQUEST_METHOD'];$token=csrf_token();
if($method==='POST'){if(!str_starts_with($_SERVER['CONTENT_TYPE']??'','application/json'))r47Reply(['ok'=>false,'message'=>'Formato inválido'],415);$req=json_decode(file_get_contents('php://input',false,null,0,8192)?:'',true);if(!is_array($req)||!is_string($req['csrf']??null)||!csrf_ok($req['csrf']))r47Reply(['ok'=>false,'message'=>'Sesión inválida. Vuelve a abrir la tienda.'],403);}
elseif($method!=='GET')r47Reply(['ok'=>false,'message'=>'Método no admitido'],405);
session_write_close();
try{$db=db();r47Schema($db);if($method==='GET'){// consistent read across balance, ownership and ledger
$db->beginTransaction();$wallet=r47Snapshot($db,$uid);$db->commit();r47Reply(['ok'=>true,'csrf'=>$token,'wallet'=>$wallet]);}r47Reply(r47Process($db,$uid,$req));}
catch(InvalidArgumentException $e){r47Reply(['ok'=>false,'message'=>$e->getMessage()],400);}catch(Throwable $e){error_log('R47 economy: '.$e->getMessage());r47Reply(['ok'=>false,'message'=>'Cartera no disponible. No se ha confirmado ningún cargo; reintenta la misma operación.'],503);}

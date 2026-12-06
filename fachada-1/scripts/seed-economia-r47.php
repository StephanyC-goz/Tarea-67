<?php
require __DIR__.'/../config/database.php';
$q=db()->prepare('INSERT INTO users(full_name,email,password_hash,role,is_active) VALUES(?,?,?,?,1)');
foreach(['a','b'] as $id)$q->execute(['Cuenta prueba '.$id,'r47-'.$id.'@example.test',password_hash('CI-only-r47!',PASSWORD_DEFAULT),'alumno']);

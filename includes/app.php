<?php

require_once __DIR__ . '/../vendor/autoload.php';


$dotenv = Dotenv\Dotenv::createImmutable(__DIR__ . '/../');
$dotenv->load();

require_once __DIR__ . '/funciones.php';


require_once __DIR__ . '/database.php';

use Model\ActiveRecord;

ActiveRecord::setDB($db);





<?php

$db = new mysqli(
    $_ENV['DB_HOST'] ?? '127.0.0.1',
    $_ENV['DB_USER'] ?? 'root',
    $_ENV['DB_PASS'] ?? 'NuevaContraSegura123',
    $_ENV['DB_NAME'] ?? 'up_task',
    (int) ($_ENV['DB_PORT'] ?? 3306)
);


if ($db->connect_errno) {
    error_log("Error de conexión MySQL: " . $db->connect_errno . " - " . $db->connect_error);
    die("Error de conexión a la base de datos. Contacte al administrador.");
}


$db->set_charset("utf8");

return $db;

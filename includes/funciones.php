<?php

function debuguear($variable): string
{
    echo "<pre>";
    var_dump($variable);
    echo "</pre>";
    exit;
}

function sanitizar($html): string
{
    $sanitizar = htmlspecialchars($html);
    return $sanitizar;
}

function isAuth(): void
{
    if (!isset($_SESSION['login']) || !$_SESSION['login']) {
        header('Location: ' . $_ENV['APP_URL'] . '/');
        exit;
    }
}

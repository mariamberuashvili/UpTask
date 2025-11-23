<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UpTask | <?= htmlspecialchars($titulo ?? '', ENT_QUOTES, 'UTF-8') ?></title>
    <link rel="stylesheet" href="<?= $_ENV['APP_URL'] ?>/build/css/app.css">
</head>
<body>

    <main>
        <?= $contenido ?>
    </main>

    <?= $script ?? '' ?>

</body>
</html>

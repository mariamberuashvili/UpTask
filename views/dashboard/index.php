<?php include_once __DIR__ . '/header-dashboard.php'; ?>

<?php if(count($proyectos) === 0 ) { ?>
    <p class="no-proyectos">
        No Hay Proyectos Aún 
        <a href="<?= $_ENV['APP_URL'] ?>/crear-proyecto">Comienza creando uno</a>
    </p>
<?php } else { ?>
    <ul class="listado-proyectos">
        <?php foreach($proyectos as $proyecto) { ?>
            <li class="proyecto">
                <a href="<?= $_ENV['APP_URL'] ?>/proyecto?id=<?= urlencode($proyecto->url) ?>">
                    <?= htmlspecialchars($proyecto->proyecto, ENT_QUOTES, 'UTF-8') ?>
                </a>
            </li>
        <?php } ?>
    </ul>
<?php } ?>

<?php include_once __DIR__ . '/footer-dashboard.php'; ?>
 
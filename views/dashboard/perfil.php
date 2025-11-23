<?php include_once __DIR__  . '/header-dashboard.php'; ?>

<div class="contenedor-sm">
    <?php include_once __DIR__ . '/../templates/alertas.php'; ?>

    <a href="<?= $_ENV['APP_URL'] ?>/cambiar-password" class="enlace">Cambiar Password</a>

    <form class="formulario" method="POST"  action="<?= $_ENV['APP_URL'] ?>/perfil">
        <div class="campo">
            <label for="nombre">Nombre</label>
            <input
                type="text"
                value="<?= htmlspecialchars($usuario->nombre, ENT_QUOTES, 'UTF-8') ?>"
                name="nombre"
                placeholder="Tu Nombre"
            />
        </div>
        <div class="campo">
            <label for="email">Gmail</label>
            <input
                type="email"
                value="<?= htmlspecialchars($usuario->email, ENT_QUOTES, 'UTF-8') ?>"
                name="email"
                placeholder="Tu Gmail"
            />
        </div>

        <input type="submit" value="Guardar Cambios">
    </form>
</div>

<?php include_once __DIR__  . '/footer-dashboard.php'; ?>

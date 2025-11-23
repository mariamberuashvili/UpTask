<div class="contenedor olvide">
    <?php include_once __DIR__ .'/../templates/nombre-sitio.php'; ?>
    <div class="contenedor-sm">
        <p class="descripcion-pagina">Recupera tu Acceso UpTask</p>

        <?php include_once __DIR__ .'/../templates/alertas.php'; ?>

        <form class="formulario" method="POST"  action="<?= $_ENV['APP_URL'] ?>/olvide" novalidate>
            <div class="campo">
                <label for="email">Gmail</label>
                <input 
                    type="email"
                    id="email"
                    placeholder="Tu Gmail"
                    name="email"
                />
            </div>
            <input type="submit" class="boton" value="Enviar Instrucciones">
        </form>

        <div class="acciones">
            <a href=" <?= $_ENV['APP_URL'] ?> ">¿Ya tienes una cuenta? Inicia Sesión</a>
            <a href="<?= $_ENV['APP_URL'] ?>/crear">¿tienes una cuenta? Crear Cuenta</a>
        </div>
    </div> 
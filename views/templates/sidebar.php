<aside class="sidebar">
    <div class="contenedor-sidebar">
        <h2>UpTask</h2>
        

        <div class="cerrar-menu">
            <img id="cerrar-menu" src="<?= $_ENV['APP_URL'] ?>/build/img/cerrar.svg" alt="imagen cerrar menu">
        </div>
    </div>

    <nav class="sidebar-nav">
        <a class="<?= ($titulo === 'Proyectos') ? 'activo' : '' ?>" 
           href="<?= $_ENV['APP_URL'] ?>/dashboard">Proyectos</a>

        <a class="<?= ($titulo === 'Crear Proyecto') ? 'activo' : '' ?>" 
           href="<?= $_ENV['APP_URL'] ?>/crear-proyecto">Crear Proyecto</a>

        <a class="<?= ($titulo === 'Perfil') ? 'activo' : '' ?>" 
           href="<?= $_ENV['APP_URL'] ?>/perfil">Perfil</a>
    </nav>

    <div class="cerrar-sesion-mobile">
        <a href="<?= $_ENV['APP_URL'] ?>/logout" class="cerrar-sesion">Cerrar Sesión</a>
    </div>
</aside>

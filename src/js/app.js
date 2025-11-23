const mobileMenuBtn = document.querySelector('#mobile-menu');
const cerrarMenuBtn = document.querySelector('#cerrar-menu');
const sidebar = document.querySelector('.sidebar');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function () {

        sidebar.classList.remove('ocultar');
        sidebar.classList.add('mostrar');
    });
}

if (cerrarMenuBtn) {
    cerrarMenuBtn.addEventListener('click', function () {

        sidebar.classList.add('ocultar');

        setTimeout(() => {
            sidebar.classList.remove('mostrar');
            sidebar.classList.remove('ocultar');
        }, 1000);


    });
}



function verificarAnchoPantalla() {

    const anchoPantalla = window.innerWidth;


    if (anchoPantalla >= 768) {

        sidebar.classList.remove('mostrar');

        sidebar.classList.remove('ocultar');
    }
}


verificarAnchoPantalla();

window.addEventListener('resize', verificarAnchoPantalla);
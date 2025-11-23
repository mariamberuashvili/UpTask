(function () {

    let tareas = [];
    let filtradas = [];

    obtenerTareas();
    const nuevaTareaBtn = document.querySelector('#agregar-tarea');
    if (nuevaTareaBtn) {
        nuevaTareaBtn.addEventListener('click', function () {
            mostrarFormulario();
        });
    }

    const filtros = document.querySelectorAll('#filtros input[type="radio"]');
    filtros.forEach(radio => {
        radio.addEventListener('input', filtrarTareas);
    });

    function filtrarTareas(e) {
        const filtro = e.target.value;

        if (filtro !== '') {
            filtradas = tareas.filter(tarea => tarea.estado === filtro);
        } else {
            filtradas = [];
        }

        mostrarTareas();
    }

    async function obtenerTareas() {
        try {
            const id = obtenerProyecto();
            const url = `${App_Url}/api/tareas?id=${id}`;
            const respuesta = await fetch(url);
            const resultado = await respuesta.json();

            tareas = resultado.tareas || [];
            mostrarTareas();

        } catch (error) {
            console.log(error);
        }
    }

    function mostrarTareas() {
        limpiarTareas();
        totalPendientes();
        totalCompletas();

        const arrayTareas = filtradas.length ? filtradas : tareas;

        if (arrayTareas.length === 0) {
            const contenedorTareas = document.querySelector('#listado-tareas');
            const textoNoTareas = document.createElement('LI');
            textoNoTareas.textContent = 'No Hay Tareas';
            textoNoTareas.classList.add('no-tareas');
            contenedorTareas.appendChild(textoNoTareas);
            return;
        }

        const estados = {
            0: 'Pendiente',
            1: 'Completa'
        };

        arrayTareas.forEach(tarea => {
            const contenedorTarea = document.createElement('LI');
            contenedorTarea.dataset.tareaId = tarea.id;
            contenedorTarea.classList.add('tarea');

            const nombreTarea = document.createElement('P');
            nombreTarea.textContent = tarea.nombre;
            nombreTarea.ondblclick = function () {
                mostrarFormulario(true, { ...tarea });
            };

            const opcionesDiv = document.createElement('DIV');
            opcionesDiv.classList.add('opciones');

            const btnEstadoTarea = document.createElement('BUTTON');
            btnEstadoTarea.classList.add('estado-tarea');
            btnEstadoTarea.classList.add(estados[tarea.estado].toLowerCase());
            btnEstadoTarea.textContent = estados[tarea.estado];
            btnEstadoTarea.dataset.estadoTarea = tarea.estado;
            btnEstadoTarea.addEventListener('click', function () {
                cambiarEstadoTarea({ ...tarea });
            });

            const btnEliminarTarea = document.createElement('BUTTON');
            btnEliminarTarea.classList.add('eliminar-tarea');
            btnEliminarTarea.dataset.idTarea = tarea.id;
            btnEliminarTarea.textContent = 'Eliminar';
            btnEliminarTarea.addEventListener('click', function () {
                confirmarEliminarTarea({ ...tarea });
            });

            opcionesDiv.appendChild(btnEstadoTarea);
            opcionesDiv.appendChild(btnEliminarTarea);

            contenedorTarea.appendChild(nombreTarea);
            contenedorTarea.appendChild(opcionesDiv);

            const listadoTareas = document.querySelector('#listado-tareas');
            listadoTareas.appendChild(contenedorTarea);
        });
    }

    function totalPendientes() {
        const totalPend = tareas.filter(tarea => tarea.estado === "0");
        const pendientesRadio = document.querySelector('#pendientes');

        if (pendientesRadio) {
            pendientesRadio.disabled = totalPend.length === 0;
        }
    }

    function totalCompletas() {
        const totalComp = tareas.filter(tarea => tarea.estado === "1");
        const completasRadio = document.querySelector('#completadas');

        if (completasRadio) {
            completasRadio.disabled = totalComp.length === 0;
        }
    }

    function mostrarFormulario(editar = false, tarea = {}) {

        const modal = document.createElement('DIV');
        modal.classList.add('modal');
        modal.innerHTML = `
            <form class="formulario nueva-tarea">
                <legend>${editar ? 'Editar Tarea' : 'Añadir Tarea'}</legend>
                <div class="campo">
                    <label>Tarea</label>
                    <input 
                        type="text"
                        name="tarea"
                        placeholder="${editar ? 'Edita la Tarea' : 'Añadir Tarea al Proyecto'}"
                        id="tarea"
                        value="${tarea.nombre ? tarea.nombre : ''}"
                    />
                </div>
                <div class="opciones">
                    <input 
                        type="submit" 
                        class="submit-nueva-tarea" 
                        value="${editar ? 'Guardar Cambios' : 'Añadir Tarea'}" 
                    />
                    <button type="button" class="cerrar-modal">Cancelar</button>
                </div>
            </form>
        `;

        setTimeout(() => {
            const formulario = document.querySelector('.formulario');
            if (formulario) formulario.classList.add('animar');
        }, 10);

        modal.addEventListener('click', function (e) {
            if (e.target.classList.contains('cerrar-modal')) {
                cerrarModal(modal);
                return;
            }

            if (e.target.classList.contains('submit-nueva-tarea')) {
                e.preventDefault();

                const nombreTarea = document.querySelector('#tarea').value.trim();
                if (nombreTarea === '') {
                    mostrarAlerta('El nombre de la tarea es obligatorio', 'error', document.querySelector('.formulario legend'));
                    return;
                }

                if (editar) {
                    tarea.nombre = nombreTarea;
                    actualizarTarea(tarea);
                } else {
                    agregarTarea(nombreTarea);
                }
            }
        });

        document.querySelector('.dashboard').appendChild(modal);
    }

    function cerrarModal(modal) {
        const formulario = document.querySelector('.formulario');
        formulario.classList.add('cerrar');

        setTimeout(() => {
            modal.remove();
        }, 300);
    }

    function mostrarAlerta(mensaje, tipo, referencia) {
        const alertaPrevia = document.querySelector('.alerta');
        if (alertaPrevia) alertaPrevia.remove();

        const alerta = document.createElement('DIV');
        alerta.classList.add('alerta', tipo);
        alerta.textContent = mensaje;

        referencia.parentElement.insertBefore(alerta, referencia.nextElementSibling);

        setTimeout(() => alerta.remove(), 4000);
    }

    async function agregarTarea(tarea) {
        const datos = new FormData();
        datos.append('nombre', tarea);
        datos.append('proyectoId', obtenerProyecto());

        try {
            const url = `${App_Url}/api/tarea`;
            const respuesta = await fetch(url, {
                method: 'POST',
                body: datos
            });

            const resultado = await respuesta.json();

            mostrarAlerta(
                resultado.mensaje,
                resultado.tipo,
                document.querySelector('.formulario legend')
            );

            if (resultado.tipo === 'exito') {
                const modal = document.querySelector('.modal');
                setTimeout(() => cerrarModal(modal), 2000);

                const tareaObj = {
                    id: String(resultado.id),
                    nombre: tarea,
                    estado: "0",
                    proyectoId: resultado.proyectoId
                };

                tareas = [...tareas, tareaObj];
                mostrarTareas();
            }

        } catch (error) {
            console.log(error);
        }
    }

    function cambiarEstadoTarea(tarea) {
        tarea.estado = tarea.estado === "1" ? "0" : "1";
        actualizarTarea(tarea);
    }

    async function actualizarTarea(tarea) {

        const datos = new FormData();
        datos.append('id', tarea.id);
        datos.append('nombre', tarea.nombre);
        datos.append('estado', tarea.estado);
        datos.append('proyectoId', obtenerProyecto());

        try {
            const url = `${App_Url}/api/tarea/actualizar`;
            const respuesta = await fetch(url, {
                method: 'POST',
                body: datos
            });

            const resultado = await respuesta.json();

            if (resultado.respuesta.tipo === 'exito') {

                const modal = document.querySelector('.modal');
                if (modal) cerrarModal(modal);

                tareas = tareas.map(t => {
                    if (t.id === tarea.id) {
                        t.estado = tarea.estado;
                        t.nombre = tarea.nombre;
                    }
                    return t;
                });

                mostrarTareas();
            }

        } catch (error) {
            console.log(error);
        }
    }

    function confirmarEliminarTarea(tarea) {
        Swal.fire({
            title: '¿Eliminar Tarea?',
            showCancelButton: true,
            confirmButtonText: 'Sí',
            cancelButtonText: 'No',
            customClass: {
                popup: 'swal-modal-custom',
                confirmButton: 'btn-confirmar-custom',
                cancelButton: 'btn-cancelar-custom'
            }
        }).then(result => {
            if (result.isConfirmed) eliminarTarea(tarea);
        });
    }

    async function eliminarTarea(tarea) {

        const datos = new FormData();
        datos.append('id', tarea.id);
        datos.append('nombre', tarea.nombre);
        datos.append('estado', tarea.estado);
        datos.append('proyectoId', obtenerProyecto());

        try {
            const url = `${App_Url}/api/tarea/eliminar`;

            const respuesta = await fetch(url, {
                method: 'POST',
                body: datos
            });

            const resultado = await respuesta.json();

            if (resultado.resultado) {
                Swal.fire('Eliminado', resultado.mensaje, 'success');
                tareas = tareas.filter(t => t.id !== tarea.id);
                mostrarTareas();
            }

        } catch (error) {
            console.log(error);
        }
    }

    function obtenerProyecto() {
        const params = new URLSearchParams(window.location.search);
        return params.get('id');
    }

    function limpiarTareas() {
        const listadoTareas = document.querySelector('#listado-tareas');

        while (listadoTareas.firstChild) {
            listadoTareas.removeChild(listadoTareas.firstChild);
        }
    }

})();
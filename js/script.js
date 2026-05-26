const taskInput = document.getElementById('taskInput');
const categorySelect = document.getElementById('categorySelect');
const dueDataInput = document.getElementById('dueDataInput');
const addTaskButton = document.getElementById('addTask');
const taskListUl = document.getElementById('tasklist');
const searchInput = document.getElementById('searchInput');
const filterSelect = document.getElementById('filter-select');
const statisticsDiv = document.getElementById('statistics');

flatpickr(dueDataInput, {
    dateFormat: "Y-m-d"
});

let tareas = [];

function renderizarTareas() {
    taskListUl.innerHTML = '';

    const textoBusqueda = searchInput.value.toLowerCase();
    const filtroSeleccionado = filterSelect.value;

    let tareasCompletadas = 0;

    for (let i = 0; i < tareas.length; i++) {
        const tarea = tareas[i];

        const coincideTexto = tarea.texto.toLowerCase().includes(textoBusqueda);
        
        let coincideFiltro = false;
        if (filtroSeleccionado === 'all') {
            coincideFiltro = true;
        } else if (filtroSeleccionado === 'active' && !tarea.completada) {
            coincideFiltro = true;
        } else if (filtroSeleccionado === 'completed' && tarea.completada) {
            coincideFiltro = true;
        }

        if (coincideTexto && coincideFiltro) {
            if (tarea.completada) {
                tareasCompletadas++;
            }

            const li = document.createElement('li');
            li.className = "list-group-item d-flex justify-content-between align-items-center task-item";
            
            // Asignación de clases CSS para los colores de las categorías
            let claseBadge = "badge badge-general";
            if (tarea.categoria === "estudio") claseBadge = "badge badge-estudio";
            if (tarea.categoria === "personal") claseBadge = "badge badge-personal";
            if (tarea.categoria === "trabajo") claseBadge = "badge badge-trabajo";

            // Control de fecha vencida
            let claseFecha = "due-date";
            if (tarea.fecha) {
                const fechaHoy = new Date().toISOString().split('T')[0];
                if (tarea.fecha < fechaHoy && !tarea.completada) {
                    claseFecha = "due-date overdue";
                }
            }

            // Cambiar dinámicamente el botón verde según el estado de la tarea
            let botonEstado = '';
            if (tarea.completada) {
                botonEstado = `<button class="btn btn-success btn-sm me-2" style="background-color: #145a32; border-color: #145a32;" onclick="cambiarEstadoTarea(${i})">Descompletar</button>`;
            } else {
                botonEstado = `<button class="btn btn-success btn-sm me-2" onclick="cambiarEstadoTarea(${i})">Completar</button>`;
            }

            li.innerHTML = `
                <div>
                    <span class="me-2">${tarea.texto}</span>
                    <span class="${claseBadge} p-1 rounded me-2" style="font-size: 0.8em;">${tarea.categoria || 'general'}</span>
                    <span class="${claseFecha}">Vence: ${tarea.fecha || 'Sin fecha'}</span>
                </div>
                <div>
                    ${botonEstado}
                    <button class="btn btn-danger btn-sm" onclick="eliminarTarea(${i})">Eliminar</button>
                </div>
            `;

            taskListUl.appendChild(li);
        }
    }

    // Calcula las tareas completadas sobre el total real del arreglo
    const totalTareas = tareas.length;
    const completadasReal = tareas.filter(t => t.completada).length;
    const activasReal = totalTareas - completadasReal;

    statisticsDiv.innerHTML = `Total de tareas: ${totalTareas} | Completadas: ${completadasReal} | Activas: ${activasReal}`;
}

function agregarTarea() {
    const texto = taskInput.value.trim();
    const category = categorySelect.value;
    const fecha = dueDataInput.value;

    if (texto === "") {
        alert("Por favor, escribe una tarea.");
        return;
    }

    const nuevaTarea = {
        texto: texto,
        categoria: category,
        fecha: fecha,
        completada: false
    };

    tareas.push(nuevaTarea);

    taskInput.value = "";
    categorySelect.value = "";
    dueDataInput.value = "";

    renderizarTareas();
}

function cambiarEstadoTarea(posicion) {
    tareas[posicion].completada = !tareas[posicion].completada;
    renderizarTareas();
}

function eliminarTarea(posicion) {
    tareas.splice(posicion, 1);
    renderizarTareas();
}

addTaskButton.addEventListener('click', agregarTarea);

taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        agregarTarea();
    }
});

searchInput.addEventListener('input', renderizarTareas);
filterSelect.addEventListener('change', renderizarTareas);

renderizarTareas();
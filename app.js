
/* =================================
   1. ARREGLO
================================= */

const tareas = [];


/* =================================
   2. ELEMENTOS HTML
================================= */

const formulario = document.querySelector("#form-tarea");
const campoTitulo = document.querySelector("#titulo");
const campoPrioridad = document.querySelector("#prioridad");
const aviso = document.querySelector("#aviso");
const lista = document.querySelector("#lista-tareas");


/* =================================
   3. VALIDAR TITULO
================================= */

function esTituloValido(titulo) {

    return titulo.length >= 3 && titulo.length <= 80;

}


/* =================================
   4. CREAR TAREA
================================= */

formulario.addEventListener("submit", (e) => {

    e.preventDefault();

    aviso.textContent = "";

    const titulo = campoTitulo.value.trim();

    if (!esTituloValido(titulo)) {

        aviso.textContent =
            "El título debe tener entre 3 y 80 caracteres.";

        return;
    }

    tareas.push({
        titulo: titulo,
        prioridad: campoPrioridad.value,
        estado: "pendiente"
    });

    renderTareas();

    campoTitulo.value = "";

    campoTitulo.focus();

});


/* =================================
   5. MOSTRAR TAREAS
================================= */

function renderTareas() {

    lista.innerHTML = "";

    if (tareas.length === 0) {

        lista.innerHTML =
            "<li>No hay tareas. Crea la primera.</li>";

        return;
    }

    for (let i = 0; i < tareas.length; i++) {

        const tarea = tareas[i];

        // Crear LI

        const li = document.createElement("li");

        li.classList.add("tarea");

        li.dataset.indice = i;


        // Crear texto

        const texto = document.createElement("span");

        texto.textContent =
            `${tarea.titulo} (${tarea.prioridad})`;


        // Comprobar estado

        if (tarea.estado === "completada") {

            li.classList.add("hecha");

        }


        // Crear botón completar

        const completar = document.createElement("button");

        completar.textContent = "Completar";

        completar.classList.add("completar");

        completar.type = "button";


        // Crear botón borrar

        const borrar = document.createElement("button");

        borrar.textContent = "Borrar";

        borrar.classList.add("borrar");

        borrar.type = "button";


        // Agregar elementos al LI

        li.append(texto, completar, borrar);


        // Agregar LI a la lista

        lista.append(li);

    }

}


/* =================================
   6. COMPLETAR Y BORRAR
================================= */

lista.addEventListener("click", (e) => {

    const boton = e.target.closest("button");

    if (!boton || !lista.contains(boton)) {
        return;
    }

    const li = boton.closest(".tarea");

    if (!li) {
        return;
    }

    const indice = Number(li.dataset.indice);

    if (!Number.isInteger(indice) ||
        indice < 0 ||
        indice >= tareas.length) {
        return;
    }


    // COMPLETAR

    if (boton.classList.contains("completar")) {

        tareas[indice].estado = "completada";

        renderTareas();

    }


    // BORRAR

    else if (boton.classList.contains("borrar")) {

        tareas.splice(indice, 1);

        renderTareas();

    }

});


/* =================================
   7. CARGAR LISTA INICIAL
================================= */

renderTareas();

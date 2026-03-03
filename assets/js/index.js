const tareaInput = document.querySelector("#tareaInput")
const listaTareas = document.querySelector("#listaTareas")
const btnAgregar = document.querySelector("#btnAgregar")

//Inicializa Arreglo
const tareas = [];

btnAgregar.addEventListener("Click", () => {
    const nuevaTarea = tareaInput.value 
    console.log(nuevaTarea)
})

//Al precionar boton "agregar" agregar tarea al arreglo.
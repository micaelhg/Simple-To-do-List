import { eliminarTarea, agregarTarea, renderTareas , cuentaRealizadas} from "./utils.js";
import { tareas } from "./arregloTareas.js";

const tareaInput = document.querySelector("#tareaInput")
const listaTareas = document.querySelector("#listaTareas")
const btnAgregar = document.querySelector("#btnAgregar")
const totalTareas = document.querySelector("#totalTareas")
const tareasRealizadas = document.querySelector("#tareasRealizadas")

if (!tareaInput || !listaTareas || !btnAgregar || !totalTareas || !tareasRealizadas) {
    throw new Error("Faltan elementos del DOM: revisa los IDs en index.html");
}

function actualizarVista() {
    listaTareas.innerHTML = renderTareas();
    totalTareas.innerHTML = tareas.length;
    tareasRealizadas.innerHTML = cuentaRealizadas();
}

window.eliminarTarea = (id) => {
    eliminarTarea(id);
    actualizarVista();
};

actualizarVista();


btnAgregar.addEventListener("click", () => {
    agregarTarea(tareaInput.value);
    actualizarVista();
})






//Al precionar boton "agregar" agregar tarea al arreglo.

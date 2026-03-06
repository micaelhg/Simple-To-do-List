import { tareas } from "./arregloTareas.js";


function asignarId() {
    const nuevaId = tareas.length + 1;
    console.log(nuevaId);
    return nuevaId;
}

export function agregarTarea(nuevaTarea) {
    console.log("Entro a Agregar")
    console.log(nuevaTarea)
    tareas.push({
        id: asignarId(),
        texto: nuevaTarea,
        completado: false
    });

}

export function eliminarTarea(id) {
    console.log("Entro a eliminar")
    const index = tareas.findIndex(t => t.id === Number(id));
    tareas.splice(index, 1);
}

export function marcaCompletada() {
    console.log("Entro a marcaCompletada")
}

function checkBox(check) {
    let htmlCheckBox = "";
    if (check == "true") {
        htmlCheckBox = `<input type="checkbox" value="1" cheked="true">`;
    } else {
        htmlCheckBox = `<input type="checkbox" value="1">`;
    }
    return htmlCheckBox;
}
export function renderTareas() {
    console.log("Entro a rednerTareas")
    let html = "";
    tareas.forEach((tarea) => {
        html += `
         <tr>
            <td>${tarea.id}</td>
            <td>${tarea.texto}</td>
            <td>${checkBox(tarea.completado)}</td>
            <td> <button class="btnEliminar" onClick="eliminarTarea(${tarea.id})" >X</button> </td>
        </tr>
        `
        
        ;
    });
    return html;
}

export function cuentaRealizadas() {
    let contadorTareas = 0;
    for (let tarea of tareas) {
        if (tarea.check==true) {
            contadorTareas++
            console.log("Entro al if de tareas realizadas")
        }
    }
    return contadorTareas;
}
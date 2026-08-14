const tareas = [
  { id: 1, descripcion: "Compras supermercado", completado: false },
  { id: 2, descripcion: "Regar las plantas", completado: true },
  { id: 3, descripcion: "Comprar comida de los gatos", completado: false }
]

let ultimoId = 3

const input = document.querySelector("#nuevaTarea")
const boton = document.querySelector("#btnAgregar")
const lista = document.querySelector("#listaTareas")
const total = document.querySelector("#total")
const realizadas = document.querySelector("#realizadas")

function mostrarTareas() {
  let html = ""

  tareas.forEach((tarea) => {
    html += `
      <div class="tarea">
        <span>${tarea.id}</span>
        <span class="${tarea.completado ? "completada" : ""}">${tarea.descripcion}</span>
        <input type="checkbox" ${tarea.completado ? "checked" : ""} onclick="cambiarEstado(${tarea.id})">
        <button class="eliminar" onclick="borrarTarea(${tarea.id})">X</button>
      </div>
    `
  })

  lista.innerHTML = html
  total.innerHTML = tareas.length

  const tareasListas = tareas.filter((tarea) => tarea.completado == true)
  realizadas.innerHTML = tareasListas.length
}

boton.addEventListener("click", () => {
  if (input.value == "") {
    alert("Escribe una tarea")
    return
  }

  ultimoId++

  const nuevaTarea = {
    id: ultimoId,
    descripcion: input.value,
    completado: false
  }

  tareas.push(nuevaTarea)
  input.value = ""

  mostrarTareas()
})

function borrarTarea(id) {
  const indice = tareas.findIndex((tarea) => tarea.id == id)
  tareas.splice(indice, 1)

  mostrarTareas()
}

function cambiarEstado(id) {
  const indice = tareas.findIndex((tarea) => tarea.id == id)
  tareas[indice].completado = !tareas[indice].completado

  mostrarTareas()
}

mostrarTareas()

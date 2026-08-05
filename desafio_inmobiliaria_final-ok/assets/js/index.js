function crearTarjeta(propiedad) {
  let mensajeFumar = "";
  let claseFumar = "";
  let iconoFumar = "";
  let mensajeMascotas = "";
  let claseMascotas = "";
  let iconoMascotas = "";

  if (propiedad.smoke === true) {
    mensajeFumar = "Permitido fumar";
    claseFumar = "text-success";
    iconoFumar = "fas fa-smoking";
  } else {
    mensajeFumar = "No se permite fumar";
    claseFumar = "text-danger";
    iconoFumar = "fas fa-smoking-ban";
  }

  if (propiedad.pets === true) {
    mensajeMascotas = "Mascotas permitidas";
    claseMascotas = "text-success";
    iconoMascotas = "fas fa-paw";
  } else {
    mensajeMascotas = "No se permiten mascotas";
    claseMascotas = "text-danger";
    iconoMascotas = "fas fa-ban";
  }

  return `
    <div class="col-md-4 mb-4">
      <div class="card">
        <img src="${propiedad.src}" class="card-img-top" alt="${propiedad.nombre}">
        <div class="card-body">
          <h5 class="card-title">${propiedad.nombre}</h5>
          <p class="card-text">${propiedad.descripcion}</p>
          <p><i class="fas fa-map-marker-alt"></i> ${propiedad.ubicacion}</p>
          <p><i class="fas fa-bed"></i> ${propiedad.habitaciones} Habitaciones | <i class="fas fa-bath"></i> ${propiedad.banos} Baños</p>
          <p><i class="fas fa-dollar-sign"></i> ${propiedad.costo}</p>
          <p class="${claseFumar}"><i class="${iconoFumar}"></i> ${mensajeFumar}</p>
          <p class="${claseMascotas}"><i class="${iconoMascotas}"></i> ${mensajeMascotas}</p>
        </div>
      </div>
    </div>`;
}

const contenedorVenta = document.querySelector("#contenedor-venta");
const contenedorAlquiler = document.querySelector("#contenedor-alquiler");

for (let i = 0; i < 3; i++) {
  contenedorVenta.innerHTML += crearTarjeta(propiedades_venta[i]);
}

for (let i = 0; i < 3; i++) {
  contenedorAlquiler.innerHTML += crearTarjeta(propiedades_alquiler[i]);
}

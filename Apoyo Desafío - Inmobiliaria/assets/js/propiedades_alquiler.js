const propiedadesAlquiler = [
  {
    nombre: "Apartamento en el centro de la ciudad",
    src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    descripcion: "Ubicado en el corazón de la ciudad, cerca de todo.",
    ubicacion: "123 Main Street, Anytown, CA 91234",
    habitaciones: 2,
    banos: 2,
    costo: 2000,
    smoke: false,
    pets: true,
  },
  {
    nombre: "Apartamento con vista al mar",
    src: "https://images.unsplash.com/photo-1669071192880-0a94316e6e09",
    descripcion: "Hermoso apartamento con vista al mar.",
    ubicacion: "456 Ocean Avenue, Seaside Town, CA 56789",
    habitaciones: 3,
    banos: 3,
    costo: 2500,
    smoke: true,
    pets: true,
  },
  {
    nombre: "Condominio moderno",
    src: "https://images.unsplash.com/photo-1567496898669-ee935f5f647a",
    descripcion: "Moderno condominio en zona residencial tranquila.",
    ubicacion: "789 Green Street, Garden City, CA 11111",
    habitaciones: 2,
    banos: 2,
    costo: 2200,
    smoke: false,
    pets: false,
  },
  {
    nombre: "Loft amoblado con balcón",
    src: "https://picsum.photos/400/250?random=6",
    descripcion: "Ideal para jóvenes profesionales.",
    ubicacion: "Providencia, Santiago",
    habitaciones: 1,
    banos: 1,
    costo: 1500,
    smoke: true,
    pets: false,
  },
];

function mostrarPropiedadesAlquiler(id, limite = propiedadesAlquiler.length) {
  const contenedor = document.getElementById(id);
  contenedor.innerHTML = "";

  for (let i = 0; i < limite; i++) {
    const p = propiedadesAlquiler[i];
    contenedor.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card">
          <img src="${p.src}" class="card-img-top" alt="${p.nombre}">
          <div class="card-body">
            <h5 class="card-title">${p.nombre}</h5>
            <p class="card-text">${p.descripcion}</p>
            <p><i class="fas fa-map-marker-alt"></i> ${p.ubicacion}</p>
            <p><i class="fas fa-bed"></i> ${p.habitaciones} Habitaciones |
               <i class="fas fa-bath"></i> ${p.banos} Baños</p>
            <p><i class="fas fa-dollar-sign"></i> ${p.costo.toLocaleString()}</p>
            <p class="${p.smoke ? 'text-success' : 'text-danger'}">
              ${p.smoke ? '🚬 Permitido fumar' : '🚭 No se permite fumar'}
            </p>
            <p class="${p.pets ? 'text-success' : 'text-danger'}">
              ${p.pets ? '🐶 Mascotas permitidas' : '🚫 No se permiten mascotas'}
            </p>
          </div>
        </div>
      </div>
    `;
  }
}

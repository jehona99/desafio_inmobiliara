const propiedadesVenta = [
  {
    nombre: "Apartamento de lujo en zona exclusiva",
    src: "https://fotos.perfil.com/2018/09/21/trim/950/534/nueva-york-09212018-366965.jpg",
    descripcion: "Apartamento de lujo en una exclusiva zona residencial.",
    ubicacion: "123 Luxury Lane, Prestige Suburb, CA 45678",
    habitaciones: 4,
    banos: 4,
    costo: 5000,
    smoke: false,
    pets: false,
  },
  {
    nombre: "Apartamento acogedor en la montaña",
    src: "https://cdn.bioguia.com/embed/3d0fb0142790e6b90664042cbafcb1581427139/furgoneta.jpg",
    descripcion: "Situado en lo alto de una montaña con vistas increíbles.",
    ubicacion: "789 Mountain Road, Summit Peaks, CA 23456",
    habitaciones: 2,
    banos: 1,
    costo: 1200,
    smoke: true,
    pets: true,
  },
  {
    nombre: "Penthouse con terraza panorámica",
    src: "https://resizer.glanacion.com/resizer/fhK-tSVag_8UGJjPMgWrspslPoU=/768x0/filters:quality(80)/cloudfront-us-east-1.images.arcpublishing.com/lanacionar/CUXVMXQE4JD5XIXX4X3PDZAVMY.jpg",
    descripcion: "Penthouse de lujo con terraza y vista al horizonte.",
    ubicacion: "567 Skyline Avenue, Skyview City, CA 56789",
    habitaciones: 3,
    banos: 3,
    costo: 4500,
    smoke: false,
    pets: true,
  },
  {
    nombre: "Casa familiar con jardín amplio",
    src: "https://picsum.photos/400/250?random=5",
    descripcion: "Casa ideal para familia, con patio y quincho.",
    ubicacion: "Av. Los Robles 321, Ñuñoa, Santiago",
    habitaciones: 4,
    banos: 2,
    costo: 3500,
    smoke: true,
    pets: true,
  },
];

function mostrarPropiedadesVenta(id, limite = propiedadesVenta.length) {
  const contenedor = document.getElementById(id);
  contenedor.innerHTML = "";

  for (let i = 0; i < limite; i++) {
    const p = propiedadesVenta[i];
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

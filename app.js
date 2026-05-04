let servicios = [
    {
        nombre: "Caminata al Monte Tarn",
        precio: 25000,
        descripcion: "Espectacular caminata guiada hacia la cima del Monte Tarn, rodeado de naturaleza.",
        imagen: "imagenes/monte_tarn_tour.jpg"
    },
    {
        nombre: "Caminata a Parrillar",
        precio: 18000,
        descripcion: "Recorrido por la Reserva Nacional Laguna Parrillar, ideal para la observación de flora y fauna.",
        imagen: "imagenes/laguna_parrilar_tour.jpg"
    },
    {
        nombre: "Mirador Zapador Austral",
        precio: 15000,
        descripcion: "Ruta de trekking con vista panorámica desde el histórico Mirador Zapador Austral.",
        imagen: "imagenes/mirador_zapador_austral_tour.jpg"
    }
];

function mostrarServicios() {
    const contenedor = document.getElementById('contenedor-servicios');
    
    contenedor.innerHTML = "";

    servicios.forEach(servicio => {
        const divTarjeta = document.createElement('div');
        divTarjeta.className = 'tarjeta-servicio';

        divTarjeta.innerHTML = `
            <img src="${servicio.imagen}" alt="${servicio.nombre}">
            <h3>${servicio.nombre}</h3>
            <p><strong>Precio:</strong> $${servicio.precio}</p>
            <p>${servicio.descripcion}</p>
        `;

        contenedor.appendChild(divTarjeta);
    });
}

function validarFormulario(evento) {
    evento.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const celular = document.getElementById('celular').value.trim();
    const email = document.getElementById('email').value.trim();
    const pais = document.getElementById('pais').value.trim();
    const ciudad = document.getElementById('ciudad').value.trim();
    const consulta = document.getElementById('consulta').value.trim();

    const mensajeError = document.getElementById('mensaje-error');
    const mensajeExito = document.getElementById('mensaje-exito');

    mensajeError.style.display = 'none';
    mensajeExito.style.display = 'none';

    if (nombre === "" || celular === "" || email === "" || pais === "" || ciudad === "" || consulta === "") {
        mensajeError.innerText = "Error: Todos los campos son obligatorios y no pueden estar vacíos.";
        mensajeError.style.display = 'block';
        return;
    }

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
        mensajeError.innerText = "Error: Ingresa un correo electrónico válido.";
        mensajeError.style.display = 'block';
        return;
    }

    if (isNaN(celular)) {
        mensajeError.innerText = "Error: El celular debe contener solo números.";
        mensajeError.style.display = 'block';
        return;
    }

    mensajeExito.innerText = "¡Formulario enviado con éxito! Nos contactaremos contigo pronto.";
    mensajeExito.style.display = 'block';

    limpiarFormulario();
}

function limpiarFormulario() {
    document.getElementById('formulario-contacto').reset();
}

document.addEventListener('DOMContentLoaded', mostrarServicios);

const formulario = document.getElementById('formulario-contacto');
formulario.addEventListener('submit', validarFormulario);
const tituloDOM = document.getElementById('titulo-detalle');
const sinopsisDOM = document.getElementById('sinopsis-detalle');
const posterDOM = document.getElementById('poster-fondo');
const horariosDOM = document.getElementById('contenedor-horarios');

const parametrosURL = new URLSearchParams(window.location.search);
const idPelicula = parametrosURL.get('id');

async function cargarDetalle() {
    if (!idPelicula) {
        alert('No se especificó ninguna película.');
        window.location.href = 'index.html';
        return;
    }

    try {
        const respuesta = await fetch(`http://localhost:3000/api/peliculas/${idPelicula}`);
        
        if (!respuesta.ok) {
            throw new Error('Película no encontrada');
        }

        const peli = await respuesta.json();

        tituloDOM.innerText = peli.titulo;
        sinopsisDOM.innerText = peli.sinopsis;
        posterDOM.src = peli.poster;

        horariosDOM.innerHTML = ''; 
        peli.horarios.forEach(hora => {
            const enlace = document.createElement('a');
            enlace.href = `asientos.html?id=${peli._id}&titulo=${encodeURIComponent(peli.titulo)}&hora=${hora}&precio=${peli.precio}`;
            enlace.className = 'boton-hora';
            enlace.innerText = hora;
            
            horariosDOM.appendChild(enlace);
        });

    } catch (error) {
        console.error(error);
        tituloDOM.innerText = 'Error al cargar la película';
    }
}

cargarDetalle();
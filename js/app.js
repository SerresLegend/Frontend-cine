const contenedor = document.getElementById('contenedor-peliculas');

async function obtenerPeliculas() {
    try {
        const respuesta = await fetch('http://localhost:3000/api/cartelera');
        
        const peliculas = await respuesta.json();

        contenedor.innerHTML = '';

        peliculas.forEach(peli => {
            const tarjetaHTML = `
                <article class="tarjeta-peli">
                    <a href="detalle.html?id=${peli._id}">
                        <img src="${peli.poster}" alt="Póster ${peli.titulo}" class="poster-peli">
                        <h3 class="titulo-peli">${peli.titulo}</h3>
                        ${peli.etiqueta ? `<span class="etiqueta-estreno">${peli.etiqueta}</span>` : ''}
                    </a>
                </article>
            `;

            contenedor.innerHTML += tarjetaHTML;
        });

    } catch (error) {
        console.error('Error al cargar películas:', error);
        contenedor.innerHTML = '<p class="mensaje-error-carga">Error al cargar la cartelera. Revisa que el servidor esté encendido.</p>';
    }
}

obtenerPeliculas();
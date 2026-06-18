const resumenPelicula = document.getElementById('resumen-pelicula');
const resumenHora = document.getElementById('resumen-hora');
const resumenAsientos = document.getElementById('resumen-asientos');
const resumenTotal = document.getElementById('resumen-total');
const formulario = document.getElementById('formulario-compra');

const ordenPendiente = JSON.parse(localStorage.getItem('ordenCompra'));

if (!ordenPendiente) {
    alert('No hay ninguna compra pendiente.');
    window.location.href = 'index.html';
}

resumenPelicula.innerText = ordenPendiente.pelicula;
resumenHora.innerText = ordenPendiente.horario;
resumenAsientos.innerText = ordenPendiente.asientos.join(', ');
resumenTotal.innerText = `$${ordenPendiente.total.toFixed(2)}`;

formulario.addEventListener('submit', async (e) => {
    e.preventDefault(); 

    const usuarioNombre = document.getElementById('nombre').value;
    const usuarioEmail = document.getElementById('email').value;
    const btnFinalizar = document.querySelector('.boton-finalizar');

    btnFinalizar.innerText = 'Procesando...';
    btnFinalizar.disabled = true;

    const ticketParaBackend = {
        peliculaId: ordenPendiente.peliculaId,
        titulo: ordenPendiente.pelicula,
        horario: ordenPendiente.horario,
        asientos: ordenPendiente.asientos,
        usuario: {
            nombre: usuarioNombre,
            email: usuarioEmail
        }
    };

    try {
        const respuesta = await fetch('http://localhost:3000/api/comprar', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(ticketParaBackend)
        });

        if (respuesta.ok) {
            const respuestaJson = await respuesta.json();
            
            const ticketFinal = {
                ...ticketParaBackend,
                idCompra: respuestaJson.ticket._id, 
                total: ordenPendiente.total
            };

            localStorage.setItem('ticketGenerado', JSON.stringify(ticketFinal));
            window.location.href = 'ticket.html';

        } else {
            throw new Error('Error en el servidor al guardar');
        }

    } catch (error) {
        console.error(error);
        alert('Error al conectar con el servidor');
        btnFinalizar.innerText = '¡Comprar Boletos!';
        btnFinalizar.disabled = false;
    }
});
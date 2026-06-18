document.addEventListener('DOMContentLoaded', () => {
    
    const datosTexto = localStorage.getItem('ticketGenerado');
    
    if (!datosTexto) {
        window.location.href = 'index.html';
        return;
    }

    const ticketData = JSON.parse(datosTexto);


    
    const tituloEl = document.getElementById('ticket-titulo');
    if (tituloEl) tituloEl.innerText = ticketData.titulo;

    const horarioEl = document.getElementById('ticket-horario');
    if (horarioEl) horarioEl.innerText = ticketData.horario;

    const asientosEl = document.getElementById('ticket-asientos');
    if (asientosEl) asientosEl.innerText = ticketData.asientos.join(', ');

    const codigoEl = document.getElementById('ticket-codigo-visual');
    if (codigoEl) codigoEl.innerText = `CÓDIGO: #CN-${ticketData.idCompra}`;
    
    const nombreEl = document.getElementById('nombre-usuario');
    if (nombreEl && ticketData.usuario) {
        nombreEl.innerText = ticketData.usuario.nombre;
    }

    const btnVolver = document.getElementById('btn-volver-inicio');
    if (btnVolver) {
        btnVolver.addEventListener('click', () => {
            localStorage.removeItem('ticketGenerado');
            localStorage.removeItem('ordenCompra');
            
            window.location.href = 'index.html';
        });
    }
});
const parametrosURL = new URLSearchParams(window.location.search);
const datosPelicula = {
    id: parametrosURL.get('id'),
    titulo: parametrosURL.get('titulo'),
    hora: parametrosURL.get('hora'),
    precio: parseFloat(parametrosURL.get('precio')) || 75 
};

if (!datosPelicula.id) {
    alert("Error: No se seleccionó ninguna película.");
    window.location.href = 'index.html';
}

document.getElementById('titulo-pelicula').innerText = datosPelicula.titulo;
document.getElementById('horario-pelicula').innerText = `Función: ${datosPelicula.hora}`;
document.getElementById('btn-volver').onclick = () => window.history.back();

const FILAS = 8;
const COLUMNAS = 8;
const LETRAS_FILAS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

let asientosSeleccionados = [];
let asientosOcupadosDB = []; 

const contenedorGrilla = document.getElementById('grilla-asientos');
const textoAsientos = document.getElementById('texto-asientos');
const textoTotal = document.getElementById('total-precio');
const btnConfirmar = document.getElementById('btn-confirmar');

btnConfirmar.classList.add('btn-confirmar--disabled');
btnConfirmar.disabled = true;


async function cargarAsientosReales() {
    try {
        const respuesta = await fetch(`http://localhost:3000/api/ocupados?peliculaId=${datosPelicula.id}&horario=${datosPelicula.hora}`);
        
        if(respuesta.ok) {
            asientosOcupadosDB = await respuesta.json(); 
        }
        generarAsientos();

    } catch (error) {
        console.error("Error cargando asientos:", error);
        generarAsientos(); 
    }
}

function generarAsientos() {
    contenedorGrilla.innerHTML = ''; 

    for (let f = 0; f < FILAS; f++) {
        for (let c = 1; c <= COLUMNAS; c++) {
            
            const asientoId = `${LETRAS_FILAS[f]}${c}`; 
            const asientoDiv = document.createElement('div');
            
            asientoDiv.classList.add('asiento');
            asientoDiv.innerText = asientoId;
            
            if (asientosOcupadosDB.includes(asientoId)) {
                asientoDiv.classList.add('ocupado');
            } else {
                asientoDiv.addEventListener('click', () => toggleAsiento(asientoDiv, asientoId));
            }

            contenedorGrilla.appendChild(asientoDiv);
        }
    }
}

function toggleAsiento(elemento, id) {
    if (asientosSeleccionados.includes(id)) {
        console.log('asientos', id);
        asientosSeleccionados = asientosSeleccionados.filter(s => s !== id);
        elemento.classList.remove('seleccionado');
    } else {
        asientosSeleccionados.push(id);
        elemento.classList.add('seleccionado');
    }
    actualizarResumen();
}

function actualizarResumen() {
    if (asientosSeleccionados.length === 0) {
        textoAsientos.innerText = '-';
        textoTotal.innerText = '$0.00';
        btnConfirmar.classList.remove('btn-confirmar--active');
        btnConfirmar.classList.add('btn-confirmar--disabled');
        btnConfirmar.disabled = true;
    } else {
        textoAsientos.innerText = asientosSeleccionados.join(', ');
        const total = asientosSeleccionados.length * datosPelicula.precio;
        textoTotal.innerText = `$${total.toFixed(2)}`;
        btnConfirmar.classList.remove('btn-confirmar--disabled');
        btnConfirmar.classList.add('btn-confirmar--active');
        btnConfirmar.disabled = false;
    }
}

btnConfirmar.addEventListener('click', () => {
    if (asientosSeleccionados.length === 0) return;

    const ordenCompra = {
        peliculaId: datosPelicula.id, 
        pelicula: datosPelicula.titulo,
        horario: datosPelicula.hora,
        asientos: asientosSeleccionados,
        precioUnitario: datosPelicula.precio,
        total: asientosSeleccionados.length * datosPelicula.precio
    };

    localStorage.setItem('ordenCompra', JSON.stringify(ordenCompra));
    window.location.href = 'compra.html';
});

cargarAsientosReales();
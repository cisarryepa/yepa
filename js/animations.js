const btn = document.getElementById('btn-comenzar');
const ui = document.getElementById('ui-container');
const musica = document.getElementById('musica');

// Variable para saber si ya empezamos
let yaInicio = false;

btn.addEventListener('click', () => {
    if (typeof camera !== 'undefined') {
        yaInicio = true;
        ui.style.opacity = '0';
        
        // --- ESTO ES LO NUEVO ---
        // Buscamos el canvas y lo hacemos aparecer
        const lienzo3D = document.querySelector('canvas');
        if (lienzo3D) {
            lienzo3D.style.opacity = '1';
        }
        // ------------------------

        setTimeout(() => { 
            ui.style.display = 'none'; 
        }, 1000);

        musica.play().catch(err => console.log("Error de audio:", err));

        let zoomIn = setInterval(() => {
            if (camera.position.z > 35) { // Ajusté a 35 para que no se acerque tanto de golpe
                camera.position.z -= 0.2;
            } else {
                clearInterval(zoomIn);
            }
        }, 10);
    }
});

// Arreglo de frases
const frases = [
    "sapa",
    "🌻 Para ti",
    "Negra",
    "Te quiero mucho",
    "Un detalle amarillo",
    "pa que no digas q uno no te quiere",
    "Pagame mis 5" // Corregido el texto
];

// Función para crear el mensaje flotante
window.addEventListener('click', (e) => {
    // Usamos la variable booleana que es más confiable
    if (yaInicio) {
        crearMensajeFlotante(e.clientX, e.clientY);
    }
});

function crearMensajeFlotante(x, y) {
    const mensaje = document.createElement('span');
    
    // Elegir una frase aleatoria
    mensaje.innerText = frases[Math.floor(Math.random() * frases.length)];
    
    // Estilos dinámicos
    mensaje.className = 'mensaje-clic';
    mensaje.style.left = `${x}px`;
    mensaje.style.top = `${y}px`;
    
    document.body.appendChild(mensaje);
    
    // Borrar el elemento después de 2 segundos
    setTimeout(() => {
        mensaje.remove();
    }, 2000);
}
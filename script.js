
const tarjetas = [
    {
        pregunta: "¿Cuanto es 1+1?",
        respuesta: "La respuesta es 2 =D"
    },
    {
        pregunta: "¿Qué es lo que hace todo el mundo al despertar?",
        respuesta: " Abrir los ojos."
    },
    {
        pregunta: "¿Quién puede hablar en todos los idiomas del planeta?",
        respuesta: " El eco."
    },
    {
        pregunta: "¿Qué come un león muerto de hambre?",
        respuesta: " No puede comer nada si está muerto."
    }
];

let tarjetaActual = 0;
let mostrandoRespuesta = false;

const pregunta = document.getElementById('question');
const respuesta = document.getElementById('answer');
const progreso = document.getElementById('progressFill');
const textoProgreso = document.getElementById('progressText');
const indicador = document.getElementById('cardIndicator');

function mostrarTarjeta() {
    const tarjeta = tarjetas[tarjetaActual];
    pregunta.textContent = tarjeta.pregunta;
    respuesta.textContent = tarjeta.respuesta;

    mostrandoRespuesta = false;
    document.getElementById('flashcard').classList.remove('flipped');
    document.getElementById('flipBtn').textContent = 'Mostrar Respuesta';
    actualizarProgreso();
    actualizarBotones();
}

function voltearTarjeta() {
    mostrandoRespuesta = !mostrandoRespuesta;
    const tarjeta = document.getElementById('flashcard');
    const boton = document.getElementById('flipBtn');

    tarjeta.classList.toggle('flipped');
    boton.textContent = mostrandoRespuesta ? 'Ocultar Respuesta' : 'Mostrar Respuesta';
}

function siguienteTarjeta() {
    if (tarjetaActual < tarjetas.length - 1) {
        tarjetaActual++;
        mostrarTarjeta();
    }
}

function anteriorTarjeta() {
    if (tarjetaActual > 0) {
        tarjetaActual--;
        mostrarTarjeta();
    }
}

function actualizarProgreso() {
    const porcentaje = ((tarjetaActual + 1) / tarjetas.length) * 100;
    progreso.style.width = porcentaje + '%';
    textoProgreso.textContent = Math.round(porcentaje) + '% (' + (tarjetaActual + 1) + ' de ' + tarjetas.length + ')';
    indicador.textContent = 'Tarjeta ' + (tarjetaActual + 1) + ' de ' + tarjetas.length;
}

function actualizarBotones() {
    document.getElementById('prevBtn').disabled = tarjetaActual === 0;
    document.getElementById('nextBtn').disabled = tarjetaActual === tarjetas.length - 1;
}

function iniciar() {
    mostrarTarjeta();
}

document.getElementById('flipBtn').addEventListener('click', voltearTarjeta);
document.getElementById('nextBtn').addEventListener('click', siguienteTarjeta);
document.getElementById('prevBtn').addEventListener('click', anteriorTarjeta);
document.getElementById('flashcard').addEventListener('click', voltearTarjeta);

document.addEventListener('DOMContentLoaded', iniciar);
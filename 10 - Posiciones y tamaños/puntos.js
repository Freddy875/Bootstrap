/* ==================================================================
   PUNTOS DEL FONDO
   Objetivo: dibujar 365 puntos, uno por cada día del año, alrededor del
   círculo cobrizo. Al bajar por la página se van llenando: es la idea
   del libro, los pequeños cambios se acumulan.
   ================================================================== */

const lienzo = document.getElementById("puntos");
const pincel = lienzo.getContext("2d");
const circulo = document.querySelector(".circulo");

const DIAS = 365;
const AL_INICIO = 90; // puntos llenos antes de empezar a leer
const COLORES = ["#0072ae", "#0072ae", "#5fb3c4", "#8cc9cd", "#4d5a60"];
const GIRO = Math.PI * (3 - Math.sqrt(5)); // ángulo con el que crecen los girasoles

/* ------------------------------------------------------------------
   DIBUJAR
   Cada punto gira un poco más que el anterior y se aleja del centro,
   por eso forman una espiral pareja.
   ------------------------------------------------------------------ */
function dibujar() {
  const ancho = window.innerWidth;
  const alto = window.innerHeight;
  const nitidez = window.devicePixelRatio || 1;

  // Cambiar la medida del lienzo también lo borra
  lienzo.width = ancho * nitidez;
  lienzo.height = alto * nitidez;
  pincel.scale(nitidez, nitidez);

  // Avance de la lectura: 0 al inicio y 1 al final
  const recorrido = document.documentElement.scrollHeight - alto;
  const avance = recorrido > 0 ? Math.min(window.scrollY / recorrido, 1) : 1;
  const llenos = AL_INICIO + (DIAS - AL_INICIO) * avance;

  const dentro = circulo.offsetWidth / 2 + 16;
  const fuera = Math.hypot(ancho, alto) / 2;

  for (let dia = 0; dia < DIAS; dia++) {
    // La raíz cuadrada reparte los puntos con la misma separación
    const lejos = Math.sqrt(dentro ** 2 + (fuera ** 2 - dentro ** 2) * (dia / DIAS));
    const x = ancho / 2 + Math.cos(dia * GIRO) * lejos;
    const y = alto / 2 + Math.sin(dia * GIRO) * lejos;
    const radio = 4 + (dia % 4) * 1.5;

    pincel.beginPath();
    pincel.arc(x, y, radio, 0, Math.PI * 2);
    if (dia < llenos) {
      pincel.fillStyle = COLORES[dia % COLORES.length];
      pincel.fill();
    } else {
      pincel.strokeStyle = "#a9cdd4";
      pincel.lineWidth = 1.5;
      pincel.stroke();
    }
  }
}

/* ------------------------------------------------------------------
   CUÁNDO DIBUJAR
   Al abrir la página, al moverse por ella y al cambiar su tamaño.
   ------------------------------------------------------------------ */
let pendiente = false;

function pedirDibujo() {
  if (pendiente) return;
  pendiente = true;
  requestAnimationFrame(() => {
    pendiente = false;
    dibujar();
  });
}

window.addEventListener("scroll", pedirDibujo, { passive: true });
window.addEventListener("resize", pedirDibujo);
window.addEventListener("load", pedirDibujo);
dibujar();

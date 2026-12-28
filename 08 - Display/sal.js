// ==================================================================
// SAL QUE CAE Y SE ACUMULA
// Objetivo: los granos caen, forman un montón abajo de la ventana y el
// mouse los barre. Al barrer, el fondo cambia de negro a rojo.
// ==================================================================

// ------------------------------------------------------------------
// ELEMENTOS Y DATOS
// Hay dos canvas: uno atrás del texto, para los granos que caen, y otro
// adelante, para la sal acumulada.
// ------------------------------------------------------------------
const lienzoGranos = document.getElementById("granos");
const lienzoMonton = document.getElementById("monton");
const botonPausa = document.getElementById("pausa");
const saleros = document.querySelectorAll(".salero");
const lapizGranos = lienzoGranos.getContext("2d");
const lapizMonton = lienzoMonton.getContext("2d");

const ANCHO_COLUMNA = 3;
const ALTURA_MAXIMA = 85;
const RADIO_ESCOBA = 48;

let ancho = 0;
let alto = 0;
let enPausa = false;
let tiempoAnterior = 0;
let relojRojo = 0;
let textura = null;
let granos = [];
let alturas = []; // cuánta sal hay en cada columna de 3 píxeles
let mouseAnterior = null;

// ------------------------------------------------------------------
// TAMAÑO DE LOS CANVAS
// Si cambia la ventana, se conserva la sal que ya estaba acumulada.
// ------------------------------------------------------------------
function ajustarTamano() {
  const densidad = Math.min(window.devicePixelRatio || 1, 2);
  ancho = window.innerWidth;
  alto = window.innerHeight;

  [[lienzoGranos, lapizGranos], [lienzoMonton, lapizMonton]].forEach(function (par) {
    par[0].width = ancho * densidad;
    par[0].height = alto * densidad;
    par[1].setTransform(densidad, 0, 0, densidad, 0, 0);
  });

  const columnas = Math.ceil(ancho / ANCHO_COLUMNA);
  const nuevas = [];
  for (let i = 0; i < columnas; i++) {
    // Empieza con un poco de sal en forma de dunas
    const duna = 24 + Math.sin(i / 38) * 9 + Math.sin(i / 13) * 3 + Math.random() * 2;
    nuevas.push(alturas[i] === undefined ? duna : alturas[i]);
  }
  alturas = nuevas;
}

// ------------------------------------------------------------------
// GRANOS
// Caen por toda la ventana y también salen de la tapa del salero.
// ------------------------------------------------------------------
function crearGrano(x, y, vx, vy) {
  granos.push({ x: x, y: y, vx: vx, vy: vy, tamano: 1.3 + Math.random() * 1.6 });
}

function soltarSal(segundos) {
  // Sal que cae de todo el ancho: más ancho, más granos
  if (Math.random() < ancho * 0.05 * segundos) {
    crearGrano(Math.random() * ancho, -5, 0, 60 + Math.random() * 60);
  }

  // Chorro del salero que esté visible (el otro tiene d-none)
  saleros.forEach(function (salero) {
    const caja = salero.getBoundingClientRect();
    if (caja.width === 0 || caja.bottom < 0 || caja.top > alto) {
      return;
    }
    for (let i = 0; i < 2; i++) {
      const x = caja.left + caja.width * (0.3 + (Math.random() - 0.5) * 0.12);
      crearGrano(x, caja.top + caja.height * 0.75, (Math.random() - 0.6) * 70, 40 + Math.random() * 50);
    }
  });
}

function moverGranos(segundos) {
  granos = granos.filter(function (grano) {
    grano.vy += 420 * segundos; // gravedad
    grano.x += grano.vx * segundos;
    grano.y += grano.vy * segundos;

    const columna = Math.floor(grano.x / ANCHO_COLUMNA);
    if (columna < 0 || columna >= alturas.length) {
      return false;
    }

    // Al tocar el montón deja de ser grano y sube la altura de su columna
    if (grano.vy > 0 && grano.y >= alto - alturas[columna]) {
      if (alturas[columna] < ALTURA_MAXIMA) {
        alturas[columna] += 2.4;
      }
      return false;
    }
    return true;
  });
}

// ------------------------------------------------------------------
// MONTÓN
// Si una columna queda mucho más alta que su vecina, la sal resbala.
// ------------------------------------------------------------------
function acomodarMonton() {
  for (let vuelta = 0; vuelta < 3; vuelta++) {
    for (let i = 0; i < alturas.length - 1; i++) {
      const diferencia = alturas[i] - alturas[i + 1];
      if (Math.abs(diferencia) > 2.2) {
        const pasa = diferencia * 0.2;
        alturas[i] -= pasa;
        alturas[i + 1] += pasa;
      }
    }
  }
}

// Mosaico con puntos grises para que el montón parezca hecho de granos
function crearTextura() {
  const mosaico = document.createElement("canvas");
  mosaico.width = mosaico.height = 120;
  const lapiz = mosaico.getContext("2d");
  lapiz.fillStyle = "#ececec";
  lapiz.fillRect(0, 0, 120, 120);
  const tonos = ["#ffffff", "#cfcfcf", "#b9b9b9", "#f8f8f8"];
  for (let i = 0; i < 2600; i++) {
    lapiz.fillStyle = tonos[i % tonos.length];
    lapiz.fillRect(Math.random() * 120, Math.random() * 120, 1.6, 1.6);
  }
  return lapizMonton.createPattern(mosaico, "repeat");
}

function dibujar() {
  lapizGranos.clearRect(0, 0, ancho, alto);
  lapizGranos.fillStyle = "#ffffff";
  granos.forEach(function (grano) {
    lapizGranos.fillRect(grano.x, grano.y, grano.tamano, grano.tamano);
  });

  lapizMonton.clearRect(0, 0, ancho, alto);
  lapizMonton.fillStyle = textura;
  lapizMonton.beginPath();
  lapizMonton.moveTo(0, alto);
  alturas.forEach(function (altura, i) {
    lapizMonton.lineTo(i * ANCHO_COLUMNA, alto - altura);
  });
  lapizMonton.lineTo(ancho, alto - alturas[alturas.length - 1]);
  lapizMonton.lineTo(ancho, alto);
  lapizMonton.fill();
}

// ------------------------------------------------------------------
// BARRER
// El mouse quita la sal que toca y lanza algunos granos al aire.
// ------------------------------------------------------------------
function barrer(x, y, empuje) {
  let quitada = 0;
  const inicio = Math.max(0, Math.floor((x - RADIO_ESCOBA) / ANCHO_COLUMNA));
  const fin = Math.min(alturas.length - 1, Math.ceil((x + RADIO_ESCOBA) / ANCHO_COLUMNA));

  for (let i = inicio; i <= fin; i++) {
    const lejos = Math.abs(i * ANCHO_COLUMNA - x) / RADIO_ESCOBA;
    // La escoba toca la sal solo si el mouse está a su altura
    if (y < alto - alturas[i] - 14 || lejos > 1) {
      continue;
    }
    const queda = alturas[i] * lejos * lejos;
    const sale = alturas[i] - queda;
    quitada += sale;
    alturas[i] = queda;

    if (!enPausa && sale > 3 && granos.length < 900) {
      crearGrano(i * ANCHO_COLUMNA, alto - queda - 6, empuje * (4 + Math.random() * 6), -90 - Math.random() * 190);
    }
  }

  if (quitada > 40) {
    ponerFondoRojo();
  }
}

// La clase cambia el color en estilos.css; se quita 4 segundos después
// de la última barrida.
function ponerFondoRojo() {
  document.body.classList.add("barrida");
  clearTimeout(relojRojo);
  relojRojo = setTimeout(function () {
    document.body.classList.remove("barrida");
  }, 4000);
}

function usarEscoba(evento) {
  const x = evento.clientX;
  const y = evento.clientY;
  const antes = mouseAnterior || { x: x, y: y };
  const empuje = Math.max(-30, Math.min(30, x - antes.x));

  // Si el mouse va rápido, se barre también el camino intermedio
  const pasos = Math.max(1, Math.ceil(Math.abs(x - antes.x) / RADIO_ESCOBA));
  for (let i = 1; i <= pasos; i++) {
    const avance = i / pasos;
    barrer(antes.x + (x - antes.x) * avance, antes.y + (y - antes.y) * avance, empuje);
  }
  mouseAnterior = { x: x, y: y };

  if (enPausa) {
    dibujar();
  }
}

// ------------------------------------------------------------------
// ANIMACIÓN
// requestAnimationFrame repite esta función en cada cuadro.
// ------------------------------------------------------------------
function animar(ahora) {
  if (enPausa) {
    return;
  }
  const segundos = Math.min((ahora - tiempoAnterior) / 1000, 0.04);
  tiempoAnterior = ahora;

  soltarSal(segundos);
  moverGranos(segundos);
  acomodarMonton();
  dibujar();
  requestAnimationFrame(animar);
}

function cambiarPausa(pausar) {
  enPausa = pausar;
  document.body.classList.toggle("en-pausa", pausar);
  botonPausa.textContent = pausar ? "Reanudar animación" : "Pausar animación";
  if (!pausar) {
    tiempoAnterior = performance.now();
    requestAnimationFrame(animar);
  }
}

// ------------------------------------------------------------------
// EVENTOS
// pointermove y pointerdown también funcionan con el dedo.
// ------------------------------------------------------------------
window.addEventListener("pointermove", usarEscoba);

window.addEventListener("pointerdown", function (evento) {
  mouseAnterior = null;
  usarEscoba(evento);
});

document.documentElement.addEventListener("pointerleave", function () {
  mouseAnterior = null;
});

botonPausa.addEventListener("click", function () {
  cambiarPausa(!enPausa);
});

window.addEventListener("resize", function () {
  ajustarTamano();
  dibujar();
});

// ------------------------------------------------------------------
// INICIO
// Si la persona pidió menos movimiento en su equipo, empieza en pausa.
// ------------------------------------------------------------------
textura = crearTextura();
ajustarTamano();
dibujar();
cambiarPausa(window.matchMedia("(prefers-reduced-motion: reduce)").matches);

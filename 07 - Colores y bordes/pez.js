// ==================================================================
// PEZ DORADO CON BURBUJAS
// Objetivo: animar el fondo. El pez se dibuja en un canvas y sigue al
// mouse. Las burbujas son div con la clase rounded-circle de Bootstrap:
// salen al hacer clic y se revientan al tocarlas.
// ==================================================================

// ------------------------------------------------------------------
// ELEMENTOS Y DATOS
// ------------------------------------------------------------------
const pecera = document.getElementById("pecera");
const cajaBurbujas = document.getElementById("burbujas");
const botonPausa = document.getElementById("pausa");
const lapiz = pecera.getContext("2d");

let ancho = 0;
let alto = 0;
let enPausa = false;
let tiempoAnterior = 0;
let tiempoBurbuja = 0;

const mouse = { x: -999, y: -999, ultimoMovimiento: -9999 };
const destino = { x: 0, y: 0, cambio: 0 };
const pez = { x: 0, y: 0, vx: 0, vy: 0, lado: -1, giro: -1, tamano: 1, aleteo: 0 };
let burbujas = [];

// ------------------------------------------------------------------
// TAMAÑO DEL CANVAS
// Se ajusta a la ventana y a pantallas de alta resolución.
// ------------------------------------------------------------------
function ajustarTamano() {
  const densidad = Math.min(window.devicePixelRatio || 1, 2);
  ancho = window.innerWidth;
  alto = window.innerHeight;
  pecera.width = ancho * densidad;
  pecera.height = alto * densidad;
  lapiz.setTransform(densidad, 0, 0, densidad, 0, 0);
  pez.tamano = ancho < 768 ? 0.7 : 1.25;
}

// ------------------------------------------------------------------
// BURBUJAS
// Cada una es un div. rounded-circle lo hace redondo y border dibuja la
// orilla; aquí se guardan su lugar, su radio y su velocidad.
// ------------------------------------------------------------------
function crearBurbuja(fuerza) {
  const radio = 5 + Math.random() * 12;
  const elemento = document.createElement("div");
  elemento.className = "burbuja rounded-circle border border-2 border-light";
  elemento.style.width = radio * 2 + "px";
  elemento.style.height = radio * 2 + "px";
  cajaBurbujas.appendChild(elemento);

  burbujas.push({
    elemento: elemento,
    // La boca está al frente del pez, según el lado al que mira
    x: pez.x + 68 * pez.tamano * pez.lado,
    y: pez.y + 2,
    radio: radio,
    vx: pez.lado * (20 + Math.random() * fuerza),
    subida: 45 + Math.random() * 50,
    fase: Math.random() * 6,
    reventada: 0
  });
}

function moverBurbujas(segundos) {
  burbujas.forEach(function (burbuja) {
    if (burbuja.reventada > 0) {
      burbuja.reventada += segundos;
    } else {
      burbuja.fase += segundos * 3;
      burbuja.vx *= 0.97;
      burbuja.x += (burbuja.vx + Math.sin(burbuja.fase) * 18) * segundos;
      burbuja.y -= burbuja.subida * segundos;

      // Se revienta si el mouse la toca
      const distancia = Math.hypot(burbuja.x - mouse.x, burbuja.y - mouse.y);
      if (distancia < burbuja.radio + 6) {
        burbuja.reventada = 0.01;
      }
    }

    // Al reventarse crece y se desvanece
    const avance = Math.min(1, burbuja.reventada / 0.25);
    const izquierda = burbuja.x - burbuja.radio;
    const arriba = burbuja.y - burbuja.radio;
    burbuja.elemento.style.transform = `translate(${izquierda}px, ${arriba}px) scale(${1 + avance})`;
    burbuja.elemento.style.opacity = 1 - avance;
  });

  // Se quitan las que ya salieron o terminaron de reventarse
  burbujas = burbujas.filter(function (burbuja) {
    const sigue = burbuja.y > -30 && burbuja.reventada < 0.25;
    if (!sigue) {
      burbuja.elemento.remove();
    }
    return sigue;
  });
}

// ------------------------------------------------------------------
// MOVIMIENTO DEL PEZ
// Sigue al mouse; si lleva 3 segundos quieto, pasea por su cuenta.
// ------------------------------------------------------------------
function moverPez(segundos, ahora) {
  const sigueAlMouse = ahora - mouse.ultimoMovimiento < 3000;

  if (sigueAlMouse) {
    destino.x = mouse.x;
    destino.y = mouse.y;
  } else if (ahora > destino.cambio) {
    destino.x = ancho * (0.1 + Math.random() * 0.8);
    destino.y = alto * (0.2 + Math.random() * 0.6);
    destino.cambio = ahora + 4000 + Math.random() * 3000;
  }

  // El destino nunca queda fuera de la ventana
  const margen = 75 * pez.tamano;
  destino.x = Math.max(margen, Math.min(ancho - margen, destino.x));
  destino.y = Math.max(margen, Math.min(alto - margen, destino.y));

  const dx = destino.x - pez.x;
  const dy = destino.y - pez.y;
  const distancia = Math.hypot(dx, dy);
  // Se detiene un poco antes para que el mouse quede frente a la boca
  const espacio = sigueAlMouse ? 95 * pez.tamano : 20;
  const impulso = distancia > espacio ? (sigueAlMouse ? 2.6 : 0.5) : 0;

  pez.vx += dx * impulso * segundos;
  pez.vy += dy * impulso * segundos;
  // El agua lo frena
  pez.vx *= Math.pow(0.12, segundos);
  pez.vy *= Math.pow(0.12, segundos);
  pez.x += pez.vx * segundos;
  pez.y += pez.vy * segundos;

  if (Math.abs(dx) > 25) {
    pez.lado = dx > 0 ? 1 : -1;
  }
  // giro pasa poco a poco de -1 a 1 para que la vuelta se vea suave
  pez.giro += (pez.lado - pez.giro) * Math.min(1, segundos * 7);
  pez.aleteo += segundos * (4 + Math.hypot(pez.vx, pez.vy) / 40);
}

// ------------------------------------------------------------------
// DIBUJO DEL PEZ
// Se dibuja mirando a la derecha; scale lo voltea cuando va al revés.
// ------------------------------------------------------------------
function dibujarPez() {
  const cola = Math.sin(pez.aleteo) * 14;
  const aleta = Math.sin(pez.aleteo * 1.3) * 8;
  const inclinacion = Math.max(-0.5, Math.min(0.5, pez.vy / 500));
  const giro = Math.abs(pez.giro) < 0.15 ? 0.15 * pez.lado : pez.giro;

  lapiz.save();
  lapiz.translate(pez.x, pez.y + Math.sin(pez.aleteo * 0.5) * 4);
  lapiz.scale(giro * pez.tamano, pez.tamano);
  lapiz.rotate(inclinacion);

  // Cola: dos velos que ondean
  lapiz.fillStyle = "rgba(255, 150, 40, 0.85)";
  lapiz.beginPath();
  lapiz.moveTo(-42, 0);
  lapiz.bezierCurveTo(-70, -12, -84, -48 + cola, -122, -44 + cola * 1.6);
  lapiz.bezierCurveTo(-112, -20 + cola, -100, -6 + cola, -88, 2 + cola);
  lapiz.bezierCurveTo(-100, 14 + cola, -108, 30 + cola, -114, 52 + cola * 1.6);
  lapiz.bezierCurveTo(-82, 48 + cola, -68, 14, -42, 0);
  lapiz.fill();

  // Rayos de la cola
  lapiz.strokeStyle = "rgba(255, 215, 120, 0.7)";
  lapiz.lineWidth = 1.5;
  [-34, -18, 20, 38].forEach(function (altura) {
    lapiz.beginPath();
    lapiz.moveTo(-52, altura * 0.1);
    lapiz.quadraticCurveTo(-78, altura * 0.6 + cola * 0.6, -106, altura + cola * 1.4);
    lapiz.stroke();
  });

  // Aleta de arriba y aleta de abajo
  lapiz.fillStyle = "#f57c1f";
  lapiz.beginPath();
  lapiz.moveTo(28, -28);
  lapiz.bezierCurveTo(14, -64, -18, -62 + cola * 0.3, -40, -40 + cola * 0.4);
  lapiz.quadraticCurveTo(-32, -24, -34, -14);
  lapiz.fill();
  lapiz.beginPath();
  lapiz.moveTo(-6, 28);
  lapiz.quadraticCurveTo(-24, 52 + cola * 0.3, -42, 44 + cola * 0.5);
  lapiz.quadraticCurveTo(-34, 26, -30, 16);
  lapiz.fill();

  // Cuerpo dorado
  const dorado = lapiz.createLinearGradient(0, -36, 0, 36);
  dorado.addColorStop(0, "#f9861f");
  dorado.addColorStop(0.5, "#ffb02e");
  dorado.addColorStop(1, "#ffe08a");
  lapiz.fillStyle = dorado;
  lapiz.beginPath();
  lapiz.moveTo(66, 0);
  lapiz.bezierCurveTo(54, -32, 6, -46, -48, -5);
  lapiz.quadraticCurveTo(-52, 0, -48, 5);
  lapiz.bezierCurveTo(6, 46, 54, 32, 66, 0);
  lapiz.fill();

  // Escamas
  lapiz.strokeStyle = "rgba(214, 96, 10, 0.45)";
  lapiz.lineWidth = 1.5;
  [[8, -14], [8, 2], [8, 17], [-8, -8], [-8, 8], [-22, -4], [-22, 9]].forEach(function (punto) {
    lapiz.beginPath();
    lapiz.arc(punto[0], punto[1], 8, 1.7, 4.6);
    lapiz.stroke();
  });

  // Aleta del costado
  lapiz.fillStyle = "rgba(247, 125, 28, 0.95)";
  lapiz.beginPath();
  lapiz.moveTo(18, 8);
  lapiz.quadraticCurveTo(0, 14 + aleta, -12, 30 + aleta);
  lapiz.quadraticCurveTo(12, 32 + aleta, 22, 16);
  lapiz.fill();

  // Agalla, ojo y boca
  lapiz.beginPath();
  lapiz.arc(22, 0, 19, -0.9, 0.9);
  lapiz.stroke();
  lapiz.fillStyle = "#fffdf5";
  lapiz.beginPath();
  lapiz.arc(46, -9, 7.5, 0, Math.PI * 2);
  lapiz.fill();
  lapiz.fillStyle = "#212529";
  lapiz.beginPath();
  lapiz.arc(48, -9, 4.2, 0, Math.PI * 2);
  lapiz.fill();
  lapiz.fillStyle = "#fffdf5";
  lapiz.beginPath();
  lapiz.arc(49.5, -10.5, 1.4, 0, Math.PI * 2);
  lapiz.fill();
  lapiz.strokeStyle = "#c2570c";
  lapiz.lineWidth = 2.5;
  lapiz.lineCap = "round";
  lapiz.beginPath();
  lapiz.arc(63, 4, 4, 0.4, 2.6);
  lapiz.stroke();

  lapiz.restore();
}

// ------------------------------------------------------------------
// ANIMACIÓN
// requestAnimationFrame repite esta función en cada cuadro.
// ------------------------------------------------------------------
function dibujar() {
  lapiz.clearRect(0, 0, ancho, alto);
  dibujarPez();
}

function animar(ahora) {
  if (enPausa) {
    return;
  }

  // Segundos desde el cuadro anterior, con un máximo para evitar saltos
  const segundos = Math.min((ahora - tiempoAnterior) / 1000, 0.05);
  tiempoAnterior = ahora;

  // Cada cierto tiempo respira y suelta una burbuja
  if (ahora > tiempoBurbuja) {
    crearBurbuja(30);
    tiempoBurbuja = ahora + 500 + Math.random() * 900;
  }

  moverPez(segundos, ahora);
  moverBurbujas(segundos);
  dibujar();
  requestAnimationFrame(animar);
}

function cambiarPausa(pausar) {
  enPausa = pausar;
  botonPausa.textContent = pausar ? "Reanudar animación" : "Pausar animación";
  if (!pausar) {
    tiempoAnterior = performance.now();
    requestAnimationFrame(animar);
  }
}

// ------------------------------------------------------------------
// EVENTOS DEL MOUSE
// pointermove y pointerdown también funcionan con el dedo.
// ------------------------------------------------------------------
function guardarMouse(evento) {
  mouse.x = evento.clientX;
  mouse.y = evento.clientY;
  mouse.ultimoMovimiento = performance.now();
}

window.addEventListener("pointermove", guardarMouse);

window.addEventListener("pointerdown", function (evento) {
  guardarMouse(evento);
  // Los enlaces, los botones y los bloques de texto no sueltan burbujas
  if (enPausa || evento.target.closest("a, button, .columna-grande")) {
    return;
  }
  for (let i = 0; i < 14; i++) {
    crearBurbuja(220);
  }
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
ajustarTamano();
pez.x = destino.x = ancho * 0.75;
pez.y = destino.y = alto * (ancho < 768 ? 0.14 : 0.4);
destino.cambio = performance.now() + 3000;
dibujar();
cambiarPausa(window.matchMedia("(prefers-reduced-motion: reduce)").matches);

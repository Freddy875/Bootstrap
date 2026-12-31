/* ==================================================================
   ALERTAS DE CAPÍTULO COMPLETADO
   Objetivo: cuando se llega al final de un capítulo, cambiar su alerta
   de pendiente (alert-secondary) a completado (alert-success).
   ================================================================== */

const capitulos = document.querySelectorAll(".capitulo");
const enlaces = document.querySelectorAll(".etiqueta");
const puntos = document.getElementById("puntos");
const barra = document.getElementById("barra");
const ganaste = document.getElementById("ganaste");

const ESPERA = 1500; // milisegundos que la alerta debe estar a la vista
const NOMBRE = "implacable-completados";

/* ------------------------------------------------------------------
   GUARDAR EL AVANCE
   localStorage lo recuerda aunque se cierre la página. try evita que
   falle si el navegador no permite guardar.
   ------------------------------------------------------------------ */
let completados = [];

try {
  completados = JSON.parse(localStorage.getItem(NOMBRE)) || [];
} catch (error) {
  completados = [];
}

function guardar() {
  try {
    localStorage.setItem(NOMBRE, JSON.stringify(completados));
  } catch (error) {
    // Sin guardar, el avance dura hasta cerrar la página
  }
}

/* ------------------------------------------------------------------
   PINTAR
   Pone cada alerta, el índice y el marcador según la lista completados.
   ------------------------------------------------------------------ */
function pintar() {
  capitulos.forEach((capitulo, i) => {
    const numero = i + 1;
    const listo = completados.includes(numero);
    const alerta = capitulo.querySelector(".final");
    const mensaje = alerta.querySelector(".mensaje");
    const boton = alerta.querySelector("button");

    alerta.classList.toggle("alert-success", listo);
    alerta.classList.toggle("alert-secondary", !listo);
    boton.textContent = listo ? "Desmarcar" : "Marcar";
    boton.classList.toggle("btn-outline-dark", listo);
    boton.classList.toggle("btn-outline-light", !listo);
    enlaces[i].classList.toggle("completado", listo);

    const texto = listo ? `¡Capítulo ${numero} completado!` : `Capítulo ${numero} pendiente.`;
    if (mensaje.textContent !== texto) mensaje.textContent = texto;
  });

  const total = completados.length;
  puntos.textContent = total;
  barra.style.width = (total / capitulos.length) * 100 + "%";
  barra.parentElement.setAttribute("aria-valuenow", total);
  ganaste.classList.toggle("d-none", total < capitulos.length);
}

/* ------------------------------------------------------------------
   DETECTAR EL FINAL DEL CAPÍTULO
   IntersectionObserver avisa cuando una alerta entra o sale de la
   pantalla. Si se queda a la vista, el capítulo cuenta como leído; si
   solo se pasa rápido por ahí, no.
   ------------------------------------------------------------------ */
const relojes = new Map();

const vigilante = new IntersectionObserver((avisos) => {
  avisos.forEach((aviso) => {
    const alerta = aviso.target;
    clearTimeout(relojes.get(alerta));

    if (aviso.isIntersecting) {
      relojes.set(alerta, setTimeout(() => completar(alerta), ESPERA));
    }
  });
}, { threshold: 1 }); // 1 = la alerta completa a la vista

function completar(alerta) {
  const numero = Number(alerta.dataset.numero);
  if (completados.includes(numero)) return;

  completados.push(numero);
  alerta.classList.add("anotar");
  guardar();
  pintar();
}

/* ------------------------------------------------------------------
   BOTONES
   El de cada alerta marca o desmarca su capítulo. Al desmarcarlo se deja
   de vigilar (unobserve) para que no se vuelva a marcar solo.
   ------------------------------------------------------------------ */
capitulos.forEach((capitulo, i) => {
  const alerta = capitulo.querySelector(".final");
  alerta.dataset.numero = i + 1;
  vigilante.observe(alerta);

  alerta.querySelector("button").addEventListener("click", () => {
    clearTimeout(relojes.get(alerta));

    if (!completados.includes(i + 1)) {
      completar(alerta);
      return;
    }

    vigilante.unobserve(alerta);
    completados = completados.filter((numero) => numero !== i + 1);
    alerta.classList.remove("anotar");
    guardar();
    pintar();
  });
});

document.getElementById("reiniciar").addEventListener("click", () => {
  completados = [];
  document.querySelectorAll(".final").forEach((alerta) => {
    alerta.classList.remove("anotar");
    vigilante.observe(alerta);
  });
  guardar();
  pintar();
  window.scrollTo(0, 0);
});

pintar();

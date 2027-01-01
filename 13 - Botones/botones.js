/* ==================================================================
   BOTONES QUE DESTAPAN CAPÍTULOS
   Objetivo: controlar varios capítulos a la vez. Abrir y cerrar uno solo
   ya lo hace Bootstrap con data-bs-toggle="collapse".
   ================================================================== */

const paneles = [...document.querySelectorAll(".collapse")];
const destapar = document.getElementById("destapar");
const tapar = document.getElementById("tapar");
const cuenta = document.getElementById("cuenta");

// Un control de Bootstrap por capítulo; toggle: false evita que se abra solo
const controles = paneles.map((panel) => new bootstrap.Collapse(panel, { toggle: false }));

/* ------------------------------------------------------------------
   TODOS A LA VEZ
   ------------------------------------------------------------------ */
destapar.addEventListener("click", () => controles.forEach((control) => control.show()));
tapar.addEventListener("click", () => controles.forEach((control) => control.hide()));

/* ------------------------------------------------------------------
   CUENTA Y BOTONES DESACTIVADOS
   Bootstrap avisa con un evento cuando un capítulo termina de abrirse
   (shown) o de cerrarse (hidden).
   ------------------------------------------------------------------ */
function actualizar() {
  const abiertos = paneles.filter((panel) => panel.classList.contains("show")).length;

  cuenta.textContent = abiertos;
  destapar.disabled = abiertos === paneles.length;
  tapar.disabled = abiertos === 0;
}

paneles.forEach((panel) => {
  panel.addEventListener("shown.bs.collapse", actualizar);
  panel.addEventListener("hidden.bs.collapse", actualizar);
});

/* ------------------------------------------------------------------
   DESTAPAR EL SIGUIENTE
   Tapa el capítulo actual, abre el que sigue y lleva la pantalla a su
   botón cuando termina de abrirse.
   ------------------------------------------------------------------ */
document.querySelectorAll(".siguiente").forEach((boton, i) => {
  boton.addEventListener("click", () => {
    const titulo = document.querySelector(`[data-bs-target="#${paneles[i + 1].id}"]`);

    function irAlTitulo() {
      titulo.scrollIntoView();
      titulo.focus({ preventScroll: true });
    }

    if (paneles[i + 1].classList.contains("show")) {
      paneles[i].addEventListener("hidden.bs.collapse", irAlTitulo, { once: true });
    } else {
      paneles[i + 1].addEventListener("shown.bs.collapse", irAlTitulo, { once: true });
    }

    controles[i].hide();
    controles[i + 1].show();
  });
});

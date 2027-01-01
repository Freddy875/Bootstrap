# Aprendiendo Bootstrap

Este es un proyecto de práctica: estamos aprendiendo a usar [Bootstrap](https://getbootstrap.com/) 5.3 desde cero.

## Contenido

- `01 - Introducción/`: un "Hola, mundo" con un botón que muestra y oculta un mensaje.
- `02 - Layout/`: los apuntes del libro "Cómo comunicarse con los demás", de Leil Lowndes, en una rejilla de 12 bloques (contenedores, filas, columnas, `col-auto` y breakpoints).
- `03 - Contenedor fluido/`: los apuntes de "La sabiduría del Bhagavad-Gita" en franjas de ancho completo (`container-fluid`), con los títulos alineados verticalmente (`align-self`).
- `04 - Alineación horizontal/`: los apuntes de "Mi primer millón" en bloques lado a lado, alineados al centro con `justify-content-center`.
- `05 - Offset con Sass/`: una investigación de siete animales famosos con mi estilo de cuaderno de campo. Combina Sass y Bootstrap, y separa las columnas con `offset`.
- `06 - Columnas anidadas/`: los apuntes de "Las empresas sociales", de Muhammad Yunus, con filas dentro de columnas (hasta tres niveles), los colores de Bootstrap y bordes redondeados.
- `07 - Colores y bordes/`: los apuntes de "Agilidad emocional", de Susan David, con los colores (`text-bg-*`) y bordes (`rounded-*`) de Bootstrap. El fondo es un pez dorado animado que sigue al mouse y suelta burbujas.
- `08 - Display/`: los apuntes de "Sal", de Mark Kurlansky, con `d-none`, `d-flex`, `d-block` y `d-inline-block`. Cae sal que se acumula abajo; al barrerla con el mouse, el fondo cambia a rojo.
- `09 - Embebidos/`: los apuntes de "Ellos preguntan, tú respondes", de Marcus Sheridan, en forma de conversación, con contenido embebido que conserva su proporción (`ratio`).
- `10 - Posiciones y tamaños/`: los apuntes de "Hábitos atómicos", de James Clear, con las clases de posición (`position-relative`, `absolute`, `sticky` y `fixed`) y de tamaño (`w-*`, `h-*` y `min-vh-100`). El fondo tiene 365 puntos que se llenan al avanzar en la lectura.
- `11 - Flexbox/`: los apuntes de "38 formas de ganar una discusión", de Arthur Schopenhauer. Cada capítulo usa una clase distinta de Flexbox: `flex-wrap`, `flex-grow-1`, `justify-content-between`, `flex-row-reverse`, `align-items-*`, `align-self-*`, `flex-column` y `order-last`.
- `12 - Alertas/`: los apuntes de "Implacable", de Tim S. Grover, con los tipos de alerta de Bootstrap (`alert-*`, `alert-dismissible`, `alert-heading`). Al llegar al final de un capítulo, su alerta cambia a completado, suma un punto en la barra de avance y se guarda en el navegador.
- `13 - Botones/`: los apuntes de "El aullido del éxito", las lecciones de Jordan Belfort, con botones que destapan los capítulos (`btn-*`, `btn-outline-light`, `btn-lg`, `btn-sm`, `btn-group`, `disabled` y `data-bs-toggle="collapse"`). Los colores son variantes propias hechas con las variables `--bs-btn-*`.

## Cómo verlo

Bootstrap no está incluido en el repositorio, así que primero hay que descargarlo:

1. Descarga los archivos compilados (CSS y JS) de Bootstrap 5.3.9 desde [getbootstrap.com](https://getbootstrap.com/docs/5.3/getting-started/download/).
2. Descomprímelos en esta carpeta, de modo que queden así:

   ```text
   01 - Introducción/
   └── index.html
   02 - Layout/
   ├── index.html
   ├── estilos.css
   └── favicon.svg
   03 - Contenedor fluido/
   ├── index.html
   ├── estilos.css
   └── favicon.svg
   04 - Alineación horizontal/
   ├── index.html
   ├── estilos.css
   └── favicon.svg
   05 - Offset con Sass/
   ├── index.html
   ├── package.json
   ├── assets/img/
   ├── css/
   │   └── estilos.css
   └── scss/
       ├── _variables.scss
       ├── _mixins.scss
       └── estilos.scss
   06 - Columnas anidadas/
   ├── index.html
   ├── estilos.css
   ├── favicon.svg
   └── planta.svg
   07 - Colores y bordes/
   ├── index.html
   ├── estilos.css
   ├── pez.js
   └── favicon.svg
   08 - Display/
   ├── index.html
   ├── estilos.css
   ├── sal.js
   ├── salero.svg
   └── favicon.svg
   09 - Embebidos/
   ├── index.html
   ├── estilos.css
   ├── globos.svg
   └── favicon.svg
   10 - Posiciones y tamaños/
   ├── index.html
   ├── estilos.css
   ├── puntos.js
   ├── circulo.svg
   └── favicon.svg
   11 - Flexbox/
   ├── index.html
   ├── estilos.css
   ├── caballo-negro.svg
   ├── caballo-blanco.svg
   └── favicon.svg
   12 - Alertas/
   ├── index.html
   ├── estilos.css
   ├── alertas.js
   ├── canasta.svg
   └── favicon.svg
   13 - Botones/
   ├── index.html
   ├── estilos.css
   ├── botones.js
   ├── lobo.svg
   └── favicon.svg
   bootstrap-5.3.9-dist/
   └── bootstrap-5.3.9-dist/
       ├── css/
       └── js/
   ```

3. Abre en el navegador el `index.html` de la práctica que quieras ver.

## Cómo compilar la práctica 05

La página ya se ve sin compilar nada, porque `css/estilos.css` está incluido. Para cambiar los estilos se edita la carpeta `scss` y, con Node.js instalado, se ejecuta dentro de `05 - Offset con Sass`:

```bash
npm install
npm run sass
```

`npm run sass:watch` vuelve a compilar cada vez que se guarda un cambio.

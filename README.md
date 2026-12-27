# Aprendiendo Bootstrap

Este es un proyecto de práctica: estamos aprendiendo a usar [Bootstrap](https://getbootstrap.com/) 5.3 desde cero.

## Contenido

- `01 - Introducción/`: un "Hola, mundo" con un botón que muestra y oculta un mensaje.
- `02 - Layout/`: los apuntes del libro "Cómo comunicarse con los demás", de Leil Lowndes, en una rejilla de 12 bloques (contenedores, filas, columnas, `col-auto` y breakpoints).
- `03 - Contenedor fluido/`: los apuntes de "La sabiduría del Bhagavad-Gita" en franjas de ancho completo (`container-fluid`), con los títulos alineados verticalmente (`align-self`).
- `04 - Alineación horizontal/`: los apuntes de "Mi primer millón" en bloques lado a lado, alineados al centro con `justify-content-center`.
- `05 - Offset con Sass/`: una investigación de siete animales famosos con mi estilo de cuaderno de campo. Combina Sass y Bootstrap, y separa las columnas con `offset`.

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

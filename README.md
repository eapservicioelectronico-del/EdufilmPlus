# EduFilm+

Catálogo estático estilo plataforma de streaming, listo para GitHub Pages.

## Estructura

```
edufilm/
├── index.html              Inicio (los estilos van dentro de cada página .html)
├── peliculas/index.html    Películas: Tendencias + una fila por categoría
├── series/index.html       Series: Tendencias + una fila por categoría
├── lista/index.html        Mi Lista agrupada por categoría
├── js/app.js               Lógica (buscador, modal, Mi Lista, perfiles)
└── data/
    ├── peliculas.js        Catálogo de películas
    └── series.js           Catálogo de series
```

## Añadir títulos

Abre `data/peliculas.js` o `data/series.js`, copia un objeto, cambia el `id` (único en todo el sitio) y ajusta sus datos.
El primer valor de `generos` es la categoría principal; el título aparece además en una fila por cada género que tenga.
Para añadir una categoría nueva, inclúyela en la lista `GENEROS` de `js/app.js`.

## Reproducir desde Google Drive

Los videos pesan demasiado para GitHub. Súbelos a Drive y, en la ficha del título, añade el campo `drive`:

1. En Drive, clic derecho en el archivo → Compartir → Acceso general: **Cualquier persona con el enlace**.
2. Copia el enlace y pégalo en la ficha: `drive:'https://drive.google.com/file/d/XXXX/view?usp=sharing'` (también vale solo el ID).
3. Al pulsar Reproducir se abre el visor de Drive dentro de la ficha.

Orden de prioridad si una ficha tiene varios: `trailer` (YouTube), luego `drive`, luego `video` (.mp4).

## Publicar en GitHub Pages

1. Crea un repositorio público (por ejemplo `edufilm`).
2. Sube el contenido de la carpeta (`index.html` y las carpetas `js`, `data`, `peliculas`, `series`, `lista`).
3. En **Settings → Pages**: Source `Deploy from a branch`, rama `main`, carpeta `/ (root)`.
4. Abre `https://TU-USUARIO.github.io/edufilm/`.

Importante: abre siempre la dirección de GitHub Pages (`https://TU-USUARIO.github.io/...`). Si abres `index.html` desde la vista del repositorio o desde `raw.githubusercontent.com`, GitHub lo muestra como texto y no se ven los estilos.

Probar en local: `python3 -m http.server` dentro de la carpeta y abrir `http://localhost:8000`.

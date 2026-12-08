/* ==========================================================
   EduFilm+ · datos de series
   ----------------------------------------------------------
   Para añadir un título, copia un objeto y cambia el id (único en TODO el sitio).
   - generos: el primer género es la categoría principal (la usa "Mi Lista").
              Las demás categorías se muestran como filas en la página.
   - video:   ruta o URL de un .mp4 (si se omite, usa el video de muestra).
   - drive:   enlace o ID de un archivo de Google Drive (compartido con "Cualquier persona con el enlace").
   - trailer: ID de un video de YouTube (si existe, se usa <iframe>).
   - hue:     tono (0-360) con el que se genera la portada SVG.
   ========================================================== */
window.EDUFILM = window.EDUFILM || {};
window.EDUFILM.series = [
  {id:2,  titulo:'Última Frontera',     tipo:'serie',    anio:2023, duracion:'3 temporadas', generos:['Acción','Thriller'],          tendencia:true,  hue:12,
   sinopsis:'Una agente fronteriza descubre que el contrabando que persigue esconde algo mucho más grande que el dinero.'},
  {id:4,  titulo:'Eco de Neón',         tipo:'serie',    anio:2025, duracion:'2 temporadas', generos:['Ciencia ficción','Misterio'], tendencia:true,  hue:300,
   sinopsis:'En una ciudad que nunca apaga sus luces, una detective escucha mensajes que todavía no han sido enviados.'},
  {id:7,  titulo:'Ciudad Sumergida',    tipo:'serie',    anio:2024, duracion:'1 temporada',  generos:['Ciencia ficción','Aventura'], tendencia:true,  hue:190,
   sinopsis:'Mientras el mar sube, una comunidad construye bajo las olas lo que la superficie ya no puede ofrecer.'},
  {id:9,  titulo:'Código Medianoche',   tipo:'serie',    anio:2022, duracion:'4 temporadas', generos:['Acción','Misterio'],          tendencia:true,  hue:275,
   sinopsis:'Cada noche a las 00:00 llega un mensaje cifrado. Una analista tiene hasta el amanecer para detener lo que anuncia.'},
  {id:11, titulo:'Nodo 9',              tipo:'serie',    anio:2026, duracion:'1 temporada',  generos:['Ciencia ficción','Thriller'], tendencia:true,  hue:140,
   sinopsis:'Un técnico de redes encuentra un servidor que responde antes de que le envíen la pregunta.'},
  {id:14, titulo:'Mundos Paralelos',    tipo:'serie',    anio:2021, duracion:'3 temporadas', generos:['Ciencia ficción','Drama'],    tendencia:false, hue:320,
   sinopsis:'Una familia descubre que el sótano de su casa conecta con otras versiones de su propia vida.'},
  {id:16, titulo:'Línea Roja',          tipo:'serie',    anio:2025, duracion:'2 temporadas', generos:['Acción','Drama'],             tendencia:false, hue:5,
   sinopsis:'Una unidad de rescate urbano vive cada turno en el límite entre el deber y la supervivencia.'},
  {id:22, titulo:'Turno Doble', tipo:'serie', anio:2024, duracion:'2 temporadas', generos:['Comedia'], tendencia:false, hue:80,
   sinopsis:'Dos enfermeras con horarios opuestos comparten taquilla, secretos y una guardia que nunca termina.'},
  {id:23, titulo:'Casa de Cartón', tipo:'serie', anio:2022, duracion:'3 temporadas', generos:['Comedia','Drama'], tendencia:false, hue:120,
   sinopsis:'Una familia numerosa reforma su casa mientras todo lo demás se desmorona, con mucho humor.'},
  {id:24, titulo:'Rumbo al Sur', tipo:'serie', anio:2025, duracion:'1 temporada', generos:['Aventura','Drama'], tendencia:false, hue:200,
   sinopsis:'Cinco desconocidos comparten velero hasta el fin del mundo y descubren de qué huía cada uno.'},
  {id:25, titulo:'Los Vecinos del 5B', tipo:'serie', anio:2023, duracion:'2 temporadas', generos:['Misterio','Comedia'], tendencia:false, hue:150,
   sinopsis:'Cuando desaparece el portero, el edificio entero se convierte en un reparto de sospechosos.'}
];

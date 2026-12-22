/* ==========================================================
   EduFilm+ · datos de películas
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
window.EDUFILM.peliculas = [
  {id:1,  titulo:'Horizonte Cero',      tipo:'pelicula', anio:2024, duracion:'1 h 58 min',   generos:['Ciencia ficción','Aventura'], tendencia:true,  hue:215,
   sinopsis:'Cuando una señal imposible llega desde el borde del sistema solar, una ingeniera de comunicaciones tiene setenta y dos horas para descifrarla.',
   trailer:'aqz-KE-bpKQ' /* ejemplo de <iframe> con YouTube: "Big Buck Bunny", Blender Foundation */},
  {id:3,  titulo:'Pulso de Acero',      tipo:'pelicula', anio:2022, duracion:'2 h 04 min',   generos:['Acción'],                     tendencia:true,  hue:28,
   sinopsis:'Un exmecánico de carreras vuelve al circuito clandestino para saldar una deuda que no es suya.'},
  {id:5,  titulo:'Cazadores de Humo',   tipo:'pelicula', anio:2021, duracion:'1 h 47 min',   generos:['Acción','Thriller'],          tendencia:true,  hue:18,
   sinopsis:'Un equipo de bomberos forestales sospecha que los incendios de esta temporada no son accidentales.'},
  {id:6,  titulo:'Órbita Quebrada',     tipo:'pelicula', anio:2025, duracion:'2 h 11 min',   generos:['Ciencia ficción','Drama'],    tendencia:true,  hue:250,
   sinopsis:'Tras un fallo en la estación, dos astronautas deben decidir quién de los dos regresa a la Tierra.'},
  {id:8,  titulo:'Filo de Tormenta',    tipo:'pelicula', anio:2023, duracion:'1 h 53 min',   generos:['Acción','Aventura'],          tendencia:true,  hue:205,
   sinopsis:'Una expedición de rescate cruza un glaciar en plena tormenta para llegar antes que el deshielo.'},
  {id:10, titulo:'La Última Estación',  tipo:'pelicula', anio:2020, duracion:'1 h 39 min',   generos:['Drama','Misterio'],           tendencia:true,  hue:160,
   sinopsis:'Un tren nocturno, doce pasajeros y una parada que no figura en ningún mapa.'},
  {id:12, titulo:'Rutas del Desierto',  tipo:'pelicula', anio:2022, duracion:'2 h 01 min',   generos:['Aventura','Acción'],          tendencia:true,  hue:36,
   sinopsis:'Dos hermanos cruzan el desierto en una camioneta prestada, tras un mapa que quizá nunca existió.'},
  {id:13, titulo:'Sombra Cobalto',      tipo:'pelicula', anio:2024, duracion:'1 h 44 min',   generos:['Acción','Thriller'],          tendencia:false, hue:225,
   sinopsis:'Una exespía acepta un último encargo en un puerto donde todos conocen su nombre.'},
  {id:15, titulo:'Radar Fantasma',      tipo:'pelicula', anio:2023, duracion:'1 h 56 min',   generos:['Ciencia ficción','Thriller'], tendencia:false, hue:175,
   sinopsis:'Un controlador aéreo ve en pantalla un vuelo que, según los registros, despegó hace treinta años.'},
  {id:17, titulo:'Archivo Lunar',       tipo:'pelicula', anio:2026, duracion:'2 h 08 min',   generos:['Ciencia ficción','Misterio'], tendencia:false, hue:240,
   sinopsis:'Un archivista de la base lunar halla grabaciones de una misión que oficialmente nunca ocurrió.'},
  {id:18, titulo:'Vendaval',            tipo:'pelicula', anio:2019, duracion:'1 h 42 min',   generos:['Acción','Comedia'],           tendencia:false, hue:48,
   sinopsis:'Un doble de acción retirado vuelve al set cuando alguien sabotea la película de su vida.'},
  {id:19, titulo:'Cuentas Pendientes', tipo:'pelicula', anio:2023, duracion:'1 h 36 min', generos:['Comedia','Drama'], tendencia:false, hue:95,
   sinopsis:'Tres amigas de la universidad se reúnen veinte años después para saldar una apuesta que nadie recordaba.'},
  {id:20, titulo:'Tinta y Cenizas', tipo:'pelicula', anio:2021, duracion:'1 h 58 min', generos:['Drama'], tendencia:false, hue:330,
   sinopsis:'Una escritora vuelve al pueblo que retrató en su novela y descubre que allí nadie se lo perdonó.'},
  {id:21, titulo:'Plan B para Dos', tipo:'pelicula', anio:2025, duracion:'1 h 33 min', generos:['Comedia','Aventura'], tendencia:false, hue:60,
   sinopsis:'Una pareja pierde el vuelo de su luna de miel y improvisa la ruta más caótica posible.'},
  {id:26, titulo:'La gran aventura de Billy y Mandy contra el coco', tipo:'pelicula', anio:2007, duracion:'80 min',
   generos:['Animación','Comedia','Aventura','Fantasía'], tendencia:true, hue:160,
   sinopsis:'Tras perder sus poderes por culpa del Coco, Puro Hueso, Billy, Mandy e Irwin compiten contra él y sus piratas monstruosos para alcanzar la Mano del Terror antes de que domine el mundo.',
   drive:'https://drive.google.com/file/d/1HMKu8hr-n97SmkkFqq4-5I8vWsayLffv/view?usp=drive_link'}
];

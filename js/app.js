(() => {
'use strict';

/* ==========================================================
   1. DATOS DE EJEMPLO
   ----------------------------------------------------------
   Los títulos viven en data/peliculas.js y data/series.js.
   - video:   URL de un .mp4 propio (si se omite, usa VIDEO_DEMO).
   - drive:   enlace (o ID) de un archivo de Google Drive compartido como
              "Cualquier persona con el enlace"; se reproduce con el visor de Drive.
   - trailer: ID de un video de YouTube (si existe, se usa <iframe>).
   - hue:     tono (0-360) con el que se genera la portada SVG.
   ========================================================== */

// Video de muestra de dominio público (licencia CC0, MDN).
const VIDEO_DEMO = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

// El catálogo se carga desde data/peliculas.js y data/series.js
const DATOS = window.EDUFILM || {};
const CATALOGO = [...(DATOS.peliculas || []), ...(DATOS.series || [])];

// Cada página (<body data-pagina="...">) muestra su propia vista.
const PAGINA = document.body.dataset.pagina || 'inicio';   // inicio | peliculas | series | lista
const DESTACADOS = {inicio: 1, peliculas: 1, series: 2, lista: 1};   // título del hero por página
const DESTACADO_ID = DESTACADOS[PAGINA] || 1;
const LISTA_INICIAL = [3, 7];    // Mi Lista de ejemplo la primera vez que se abre la app
// Categorías en el orden en que aparecen como filas (Películas, Series y Mi Lista)
const GENEROS = ['Acción', 'Ciencia ficción', 'Aventura', 'Thriller', 'Misterio', 'Drama', 'Comedia', 'Animación', 'Fantasía'];

const PERFILES = [
  {id:'lucia',    nombre:'Lucía',    color:'#10b981'},
  {id:'mateo',    nombre:'Mateo',    color:'#3b82f6'},
  {id:'invitado', nombre:'Invitado', color:'#6c63ff'}
];

/* Filas del inicio. "filtro" decide qué títulos entran en cada una. */
const FILAS = [
  {id:'tendencias', titulo:'Tendencias ahora', filtro:t => t.tendencia},
  {id:'accion',     titulo:'Acción',           filtro:t => t.generos.includes('Acción')},
  {id:'scifi',      titulo:'Ciencia ficción',  filtro:t => t.generos.includes('Ciencia ficción')},
  {id:'milista',    titulo:'Mi Lista',         filtro:t => estado.lista.has(t.id)}
];

/* ==========================================================
   2. UTILIDADES Y ESTADO
   ========================================================== */
const $ = (sel, raiz = document) => raiz.querySelector(sel);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Quita acentos y pasa a minúsculas para que "accion" encuentre "Acción".
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const porId = id => CATALOGO.find(t => t.id === id);

// Acepta el enlace completo de Drive (.../file/d/ID/view, ...?id=ID) o el ID solo, y devuelve el ID.
const idDrive = txt => {
  const s = String(txt).trim();
  const m = s.match(/\/d\/([\w-]+)/) || s.match(/[?&]id=([\w-]+)/);
  return m ? m[1] : s;
};

// localStorage puede fallar (modo privado, bloqueo de cookies): siempre dentro de try/catch.
const leer = k => { try { return localStorage.getItem(k); } catch { return null; } };
const escribir = (k, v) => { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } };

const CLAVE_PERFIL = 'edufilm:perfil';
const CLAVE_LISTA  = 'edufilm:lista:';   // se completa con el id del perfil

const estado = {
  vista: PAGINA,
  busqueda: '',
  perfil: leer(CLAVE_PERFIL) || PERFILES[0].id,
  lista: new Set()
};
if (!PERFILES.some(p => p.id === estado.perfil)) estado.perfil = PERFILES[0].id;

/* Mi Lista se guarda por perfil: cada perfil simulado tiene la suya. */
function cargarLista() {
  const crudo = leer(CLAVE_LISTA + estado.perfil);
  let ids;
  try { ids = crudo === null ? LISTA_INICIAL : JSON.parse(crudo); } catch { ids = LISTA_INICIAL; }
  if (!Array.isArray(ids)) ids = LISTA_INICIAL;
  estado.lista = new Set(ids.filter(id => porId(id)));
}
function guardarLista() {
  escribir(CLAVE_LISTA + estado.perfil, JSON.stringify([...estado.lista]));
}

/* ==========================================================
   3. PORTADAS GENERADAS (SVG en data URI)
   ----------------------------------------------------------
   No dependen de ningún servidor: nunca se rompen por enlaces
   caídos. Si una imagen fallara, la tarjeta muestra el título.
   ========================================================== */
const cacheArte = new Map();
function arte(t, w = 640, h = 360, conTitulo = true) {
  const clave = `${t.id}-${w}-${conTitulo}`;
  if (cacheArte.has(clave)) return cacheArte.get(clave);

  let semilla = t.id * 7919 + 13;                       // aleatorio repetible por título
  const azar = () => { semilla = (semilla * 9301 + 49297) % 233280; return semilla / 233280; };
  const h2 = (t.hue + 50) % 360;

  let formas = '';
  for (let i = 0; i < 7; i++) {
    const x = azar() * w, y = azar() * h, r = (0.08 + azar() * 0.3) * w;
    formas += `<circle cx="${x|0}" cy="${y|0}" r="${r|0}" fill="hsl(${(t.hue + azar() * 70)|0} 75% ${(30 + azar() * 30)|0}%)" opacity=".28"/>`;
  }
  formas += `<path d="M0 ${h*.78|0} Q ${w*.3|0} ${h*.6|0} ${w*.55|0} ${h*.76|0} T ${w} ${h*.7|0} V ${h} H0Z" fill="hsl(${h2} 60% 8%)" opacity=".75"/>`;
  const texto = conTitulo
    ? `<text x="${w*.05|0}" y="${h*.9|0}" font-family="Segoe UI,Arial,sans-serif" font-weight="800" font-size="${h*.11|0}" letter-spacing="-1" fill="#fff" fill-opacity=".92">${esc(t.titulo)}</text>`
    : '';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice">`
    + `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${t.hue} 65% 30%)"/><stop offset="1" stop-color="hsl(${h2} 70% 11%)"/></linearGradient></defs>`
    + `<rect width="100%" height="100%" fill="url(#g)"/>${formas}${texto}</svg>`;

  const uri = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  cacheArte.set(clave, uri);
  return uri;
}

/* ==========================================================
   4. CONSTRUCCIÓN DE TARJETAS Y FILAS
   ========================================================== */
function construirTarjeta(t) {
  const card = document.createElement('article');
  card.className = 'card';

  // Botón principal: abre el modal. Detrás de la imagen queda un degradado + título como respaldo.
  const abrir = document.createElement('button');
  abrir.type = 'button';
  abrir.className = 'card-abrir';
  abrir.dataset.abrir = t.id;
  abrir.setAttribute('aria-label', `${t.titulo}: ver detalles`);
  abrir.style.background = `linear-gradient(135deg,hsl(${t.hue} 60% 28%),hsl(${(t.hue + 50) % 360} 60% 12%))`;

  const respaldo = document.createElement('span');
  respaldo.className = 'card-fallback';
  respaldo.textContent = t.titulo;

  const img = new Image();
  img.src = arte(t);
  img.alt = '';
  img.loading = 'lazy';
  img.decoding = 'async';
  img.addEventListener('error', () => img.remove());   // si falla, se ve el respaldo

  const info = document.createElement('span');
  info.className = 'card-info';
  info.innerHTML = `<span class="ct">${esc(t.titulo)}</span><span class="cs"><span>${t.anio}</span><span>${esc(t.generos[0])}</span></span>`;

  abrir.append(respaldo, img, info);

  // Botón rápido de Mi Lista (hermano del botón principal para no anidar botones).
  const lista = document.createElement('button');
  lista.type = 'button';
  lista.className = 'btn-lista';
  lista.dataset.lista = t.id;

  card.append(abrir, lista);
  return card;
}

function construirFila(def, items) {
  const sec = document.createElement('section');
  sec.className = 'fila';
  sec.id = 'fila-' + def.id;
  sec.setAttribute('aria-label', def.titulo);

  const h2 = document.createElement('h2');
  h2.textContent = def.titulo;
  sec.appendChild(h2);

  if (!items.length) {
    const p = document.createElement('p');
    p.className = 'vacio';
    p.textContent = 'Tu lista está vacía. Pulsa el botón + de cualquier título para guardarlo aquí.';
    sec.appendChild(p);
    return sec;
  }

  const envol = document.createElement('div');
  envol.className = 'fila-envol';
  envol.innerHTML = '<button class="flecha izq" aria-label="Desplazar a la izquierda">‹</button>'
                  + '<button class="flecha der" aria-label="Desplazar a la derecha">›</button>';
  const pista = document.createElement('div');
  pista.className = 'pista';
  items.forEach(t => pista.appendChild(construirTarjeta(t)));
  envol.insertBefore(pista, envol.lastChild);
  sec.appendChild(envol);
  return sec;
}

/* ==========================================================
   5. RENDERIZADO SEGÚN VISTA Y BÚSQUEDA
   ========================================================== */
function itemsVista() {
  if (estado.vista === 'peliculas') return CATALOGO.filter(t => t.tipo === 'pelicula');
  if (estado.vista === 'series')    return CATALOGO.filter(t => t.tipo === 'serie');
  return CATALOGO;
}

function render() {
  const cont = $('#contenido');
  const q = estado.busqueda.trim();
  const buscando = q.length > 0;
  const verHero = !buscando && estado.vista !== 'lista';

  $('#hero').hidden = !verHero;
  cont.classList.toggle('con-hero', verHero);

  // Estado activo de los enlaces de navegación
  document.querySelectorAll('.nav-links a').forEach(b => {
    const activo = !buscando && b.dataset.pagina === PAGINA;
    b.classList.toggle('activo', activo);
    if (activo) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });

  cont.replaceChildren();

  if (buscando) {
    // --- Resultados de búsqueda por título, género o tipo ---
    const nq = norm(q);
    const res = CATALOGO.filter(t => {
      const tipo = t.tipo === 'serie' ? 'serie series' : 'pelicula peliculas';
      return norm([t.titulo, tipo, ...t.generos].join(' ')).includes(nq);
    });
    const h = document.createElement('h2');
    h.className = 'titulo-vista';
    h.textContent = `Resultados para «${q}»`;
    cont.appendChild(h);
    if (res.length) {
      const grid = document.createElement('div');
      grid.className = 'rejilla';
      res.forEach(t => grid.appendChild(construirTarjeta(t)));
      cont.appendChild(grid);
    } else {
      const p = document.createElement('p');
      p.className = 'vacio';
      p.textContent = `No hay títulos para «${q}». Prueba con otro título o con un género, por ejemplo Acción.`;
      cont.appendChild(p);
    }
  } else if (estado.vista === 'lista') {
    // --- Vista Mi Lista a pantalla completa ---
    const h = document.createElement('h1');
    h.className = 'titulo-vista';
    h.textContent = 'Mi Lista';
    cont.appendChild(h);
    const guardados = CATALOGO.filter(t => estado.lista.has(t.id));
    if (guardados.length) {
      // Agrupa por categoría principal (el primer género de cada título)
      GENEROS.forEach(g => {
        const items = guardados.filter(t => t.generos[0] === g);
        if (items.length) cont.appendChild(construirFila({id: 'cat-' + norm(g).replace(/ /g, '-'), titulo: g}, items));
      });
    } else {
      const p = document.createElement('p');
      p.className = 'vacio';
      p.textContent = 'Todavía no has guardado nada. Pulsa el botón + de cualquier título para añadirlo.';
      cont.appendChild(p);
    }
  } else {
    // --- Filas por categoría (Inicio, Películas, Series) ---
    if (PAGINA === 'inicio') {
      FILAS.forEach(def => {
        const items = CATALOGO.filter(def.filtro);
        if (items.length || def.id === 'milista') cont.appendChild(construirFila(def, items));
      });
    } else {
      // Películas / Series: "Tendencias" y después una fila por categoría
      const base = itemsVista();
      const filas = [{id: 'tendencias', titulo: 'Tendencias', filtro: t => t.tendencia}]
        .concat(GENEROS.map(g => ({id: 'cat-' + norm(g).replace(/ /g, '-'), titulo: g, filtro: t => t.generos.includes(g)})));
      filas.forEach(def => {
        const items = base.filter(def.filtro);
        if (items.length) cont.appendChild(construirFila(def, items));
      });
    }
  }
  sincronizarBotones();
}

/* Reconstruye solo la fila Mi Lista (conserva la posición del resto de filas). */
function actualizarFilaMiLista() {
  const vieja = $('#fila-milista');
  if (!vieja) return;
  const def = FILAS.find(f => f.id === 'milista');
  const scroll = vieja.querySelector('.pista')?.scrollLeft || 0;
  const nueva = construirFila(def, itemsVista().filter(def.filtro));
  vieja.replaceWith(nueva);
  const pista = nueva.querySelector('.pista');
  if (pista) pista.scrollLeft = scroll;
}

/* ==========================================================
   6. MI LISTA (añadir / quitar)
   ========================================================== */
function pintarBotonLista(btn) {
  const id = Number(btn.dataset.lista);
  const t = porId(id);
  if (!t) return;
  const en = estado.lista.has(id);
  btn.setAttribute('aria-pressed', String(en));
  if (btn.classList.contains('btn-lista')) {          // botón redondo de la tarjeta
    btn.textContent = en ? '✓' : '+';
    const txt = (en ? 'Quitar de Mi Lista: ' : 'Añadir a Mi Lista: ') + t.titulo;
    btn.setAttribute('aria-label', txt);
    btn.title = en ? 'Quitar de Mi Lista' : 'Añadir a Mi Lista';
  } else {                                            // botones grandes (hero y modal)
    btn.querySelector('.ico').textContent = en ? '✓' : '+';
    btn.querySelector('.txt').textContent = en ? 'Quitar de Mi Lista' : 'Añadir a Mi Lista';
  }
}
function sincronizarBotones() {
  document.querySelectorAll('[data-lista]').forEach(pintarBotonLista);
}

function alternarLista(id) {
  const t = porId(id);
  if (!t) return;
  const añadir = !estado.lista.has(id);
  if (añadir) estado.lista.add(id); else estado.lista.delete(id);
  guardarLista();
  sincronizarBotones();
  if (!estado.busqueda.trim()) {
    if (estado.vista === 'lista') render(); else actualizarFilaMiLista();
  }
  sincronizarBotones();
  avisar(añadir ? `«${t.titulo}» se añadió a Mi Lista` : `«${t.titulo}» se quitó de Mi Lista`);
}

let temporizadorAviso;
function avisar(texto) {
  const el = $('#toast');
  el.textContent = texto;
  el.classList.add('visible');
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => el.classList.remove('visible'), 2200);
}

/* ==========================================================
   7. HERO
   ========================================================== */
function crearMeta(contenedor, valores) {
  contenedor.replaceChildren(...valores.map(v => {
    const s = document.createElement('span');
    s.textContent = v;
    return s;
  }));
}

function pintarHero() {
  const t = porId(DESTACADO_ID);
  $('#hero').style.backgroundImage = `url("${arte(t, 1600, 900, false)}")`;
  $('#hero-titulo').textContent = t.titulo;
  crearMeta($('#hero-meta'), [String(t.anio), t.duracion, t.generos.join(', ')]);
  $('#hero-sinopsis').textContent = t.sinopsis;
  $('#hero-play').dataset.abrir = t.id;
  $('#hero-play').dataset.reproducir = '1';
  $('#hero-info').dataset.abrir = t.id;
  $('#hero-lista').dataset.lista = t.id;
}

/* ==========================================================
   8. MODAL DE DETALLE Y REPRODUCTOR
   ========================================================== */
const modal = $('#modal');
const player = $('#m-player');
let itemModal = null;
let focoPrevio = null;

function abrirModal(id, reproducir = false) {
  const t = porId(id);
  if (!t) return;
  itemModal = t;
  focoPrevio = document.activeElement;

  $('#m-titulo').textContent = t.titulo;
  crearMeta($('#m-meta'), [String(t.anio), t.duracion, t.tipo === 'serie' ? 'Serie' : 'Película']);
  $('#m-sinopsis').textContent = t.sinopsis;
  $('#m-generos').textContent = t.generos.join(', ');
  $('#m-lista').dataset.lista = t.id;
  pintarBotonLista($('#m-lista'));

  if (t.trailer && !reproducir) montarTrailer(t); else mostrarPortada(t);

  modal.classList.add('abierto');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('sin-scroll');
  modal.scrollTop = 0;
  $('#m-cerrar').focus();
  if (reproducir) verPelicula(t);
}

function cerrarModal() {
  if (!modal.classList.contains('abierto')) return;
  modal.classList.remove('abierto');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('sin-scroll');
  player.replaceChildren();                // al vaciarlo se detiene el video / iframe
  itemModal = null;
  if (focoPrevio && document.contains(focoPrevio)) focoPrevio.focus();
}

/* Portada con botón de play: el video (o YouTube) solo se carga al pulsar. */
function mostrarPortada(t) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'm-poster';
  b.setAttribute('aria-label', 'Reproducir ' + t.titulo);
  b.innerHTML = `<img src="${arte(t, 1280, 720, false)}" alt=""><span class="play"><svg viewBox="0 0 24 24" width="36" height="36" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="#fff"/></svg></span>`;
  b.addEventListener('click', () => verPelicula(t));
  player.replaceChildren(b);
}

function montarTrailer(t, destino = player) {
    // Tráiler embebido (youtube-nocookie evita cookies hasta que se reproduce).
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(t.trailer)}?autoplay=1&rel=0`;
    f.title = 'Tráiler de ' + t.titulo;
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    destino.replaceChildren(f);
}

/* Pantalla completa para la película (los estilos van aquí para no tocar los HTML). */
const estiloCine = document.createElement('style');
estiloCine.textContent = '.cine{position:fixed;inset:0;z-index:150;display:flex;flex-direction:column;background:#000}'
  + '.cine-volver{align-self:flex-start;padding:12px 18px;font-weight:700;color:#fff}'
  + '.cine-video{position:relative;flex:1}'
  + '.cine-video iframe,.cine-video video{position:absolute;inset:0;width:100%;height:100%;border:0}';
document.head.appendChild(estiloCine);

let cine = null;
function verPelicula(t) {
  cerrarCine();
  player.replaceChildren();               // detiene el tráiler
  cine = document.createElement('div');
  cine.className = 'cine';
  cine.innerHTML = '<button type="button" class="cine-volver">← Volver</button><div class="cine-video"></div>';
  cine.querySelector('.cine-volver').addEventListener('click', e => {
    e.stopPropagation();
    cerrarCine();
    mostrarPortada(t);
  });
  document.body.appendChild(cine);
  montarPelicula(t, cine.querySelector('.cine-video'));
  cine.querySelector('.cine-volver').focus();
}
function cerrarCine() {
  if (cine) cine.remove();
  cine = null;
}

function montarPelicula(t, destino) {
  if (!t.drive && !t.video && t.trailer) return montarTrailer(t, destino);
  if (t.drive) {
    // Visor de Google Drive: el archivo tiene que estar compartido con "Cualquier persona con el enlace".
    const f = document.createElement('iframe');
    f.src = `https://drive.google.com/file/d/${encodeURIComponent(idDrive(t.drive))}/preview`;
    f.title = 'Reproductor de ' + t.titulo;
    f.allow = 'autoplay; fullscreen';
    f.allowFullscreen = true;
    destino.replaceChildren(f);
    return;
  }
  // Video HTML5 propio (o el de muestra).
  const v = document.createElement('video');
  v.controls = true;
  v.playsInline = true;
  v.preload = 'metadata';
  v.poster = arte(t, 1280, 720, false);
  v.src = t.video || VIDEO_DEMO;
  v.addEventListener('error', () => {
    const e = document.createElement('div');
    e.className = 'm-error';
    e.textContent = 'No se pudo cargar el video. Revisa tu conexión o cambia la URL del video en el catálogo.';
    destino.replaceChildren(e);
  });
  destino.replaceChildren(v);
  v.play().catch(() => { /* el navegador puede bloquear la reproducción automática */ });
}

/* ==========================================================
   9. PERFILES
   ========================================================== */
function pintarPerfil() {
  const p = PERFILES.find(x => x.id === estado.perfil);
  const av = $('#avatar');
  av.textContent = p.nombre[0];
  av.style.background = p.color;
  const menu = $('#perfil-menu');
  menu.replaceChildren();
  PERFILES.forEach(x => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.perfil = x.id;
    b.setAttribute('role', 'menuitemradio');
    b.setAttribute('aria-checked', String(x.id === estado.perfil));
    b.innerHTML = `<span class="avatar" style="background:${x.color}">${esc(x.nombre[0])}</span>${esc(x.nombre)}`;
    menu.appendChild(b);
  });
}
function alternarMenuPerfil(abrir) {
  const menu = $('#perfil-menu');
  const abierto = abrir ?? !menu.classList.contains('abierto');
  menu.classList.toggle('abierto', abierto);
  $('#perfil-btn').setAttribute('aria-expanded', String(abierto));
}

/* ==========================================================
   10. EVENTOS
   ========================================================== */
document.addEventListener('click', e => {
  const t = e.target;

  // Clic en el fondo oscuro del modal (fuera de la caja) → cerrar
  if (t === modal) return cerrarModal();
  if (t.closest('#m-cerrar')) return cerrarModal();
  if (t.closest('#m-reproducir') && itemModal) return verPelicula(itemModal);

  const bLista = t.closest('[data-lista]');
  if (bLista) return alternarLista(Number(bLista.dataset.lista));

  const bAbrir = t.closest('[data-abrir]');
  if (bAbrir) return abrirModal(Number(bAbrir.dataset.abrir), bAbrir.dataset.reproducir === '1');

  const flecha = t.closest('.flecha');
  if (flecha) {
    const pista = flecha.parentElement.querySelector('.pista');
    const dir = flecha.classList.contains('izq') ? -1 : 1;
    return pista.scrollBy({left: dir * pista.clientWidth * 0.85, behavior: 'smooth'});
  }

  const bPerfil = t.closest('[data-perfil]');
  if (bPerfil) {
    estado.perfil = bPerfil.dataset.perfil;
    escribir(CLAVE_PERFIL, estado.perfil);
    cargarLista();
    pintarPerfil();
    alternarMenuPerfil(false);
    render();
    sincronizarBotones();
    return avisar('Perfil: ' + PERFILES.find(p => p.id === estado.perfil).nombre);
  }

  if (t.closest('#perfil-btn')) return alternarMenuPerfil();
  if (!t.closest('.perfil')) alternarMenuPerfil(false);   // clic fuera del menú
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (cine) { cerrarCine(); if (itemModal) mostrarPortada(itemModal); return; }
    if (modal.classList.contains('abierto')) cerrarModal();
    else alternarMenuPerfil(false);
    return;
  }
  // Mantiene el foco dentro del modal mientras está abierto
  if (e.key === 'Tab' && !cine && modal.classList.contains('abierto')) {
    const f = [...modal.querySelectorAll('button, iframe, video[controls]')].filter(el => el.offsetParent !== null);
    if (!f.length) return;
    const primero = f[0], ultimo = f[f.length - 1];
    if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
  }
});

// Búsqueda en tiempo real: se actualiza en cada pulsación de tecla.
$('#q').addEventListener('input', e => {
  estado.busqueda = e.target.value;
  render();
});

// La barra superior se oscurece al bajar.
const nav = $('#nav');
const ajustarNav = () => nav.classList.toggle('solida', window.scrollY > 20);
window.addEventListener('scroll', ajustarNav, {passive: true});

/* ==========================================================
   11. ARRANQUE
   ========================================================== */
cargarLista();
pintarPerfil();
pintarHero();
render();
ajustarNav();
})();

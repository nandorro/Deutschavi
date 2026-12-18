// Navegación (por #/ruta), pantalla de inicio y cabecera común.
const ECG = '<svg viewBox="0 0 400 26" preserveAspectRatio="none" aria-hidden="true"><polyline fill="none" stroke="#fff" ' +
  'stroke-width="2" stroke-linejoin="round" points="0,13 90,13 100,13 108,4 116,22 124,13 170,13 180,13 188,2 198,24 ' +
  '208,13 300,13 310,13 318,6 326,20 334,13 400,13"/></svg>';

// Cabecera de cada juego (con enlace para volver al inicio)
function cabecera(titulo, subtitulo) {
  return `<a class="volver" href="#/">← Inicio</a>
    <header class="cabecera"><h1><span class="cruz">✚</span>${U.esc(titulo)}</h1><p>${U.esc(subtitulo)}</p>${ECG}</header>`;
}

const JUEGOS = [
  { id: "weihnachten", titulo: "Weihnachten", icono: "🎄", externo: "https://nandorro.github.io/Kreuzwortratsel/",
    texto: "Finde 22 Wörter. Lies jeden Tag eine Geschichte. · Sopa de letras con 22 palabras y calendario de Adviento (una puerta nueva cada día) que desde el 25 de diciembre pasa a ser el Weihnachtskalender (oro y plata, cuentos famosos en alemán B2). Con pistas, villancicos y, en la 4.ª vela, dulces típicos con fotos." },
  { id: "numeros", titulo: "Números", icono: "🔢", texto: "Te aparece una cifra y la escribes en alemán. Si fallas, verás en rojo las letras que se te escaparon." },
  { id: "verbos", titulo: "Verbos separables", icono: "🧩", texto: "Completa la frase con el prefijo que se va al final (aufstehen → ich stehe … auf)." },
  { id: "frases", titulo: "Frases desordenadas", icono: "🧵", texto: "Ordena las palabras para formar la frase correcta (¡y recuerda dónde va el verbo!)." },
  { id: "mayusculas", titulo: "¿Qué mayúscula falta?", icono: "🔠", texto: "En alemán todos los sustantivos llevan mayúscula. ¿Sabes cuáles?" },
  { id: "auxiliar", titulo: "¿Sein o haben?", icono: "⚖️", texto: "Elige el auxiliar del Perfekt: ¿fahren va con sein o con haben?", semana: 4 },
  { id: "perfekt", titulo: "El Perfekt en una frase", icono: "⏪", texto: "Dado el infinitivo, escribe el Perfekt: auxiliar en posición 2 y Partizip II al final.", semana: 4 },
  { id: "hora", titulo: "La hora", icono: "🕐", texto: "Te sale una hora y la dices en alemán: formal (14:30) o coloquial (halb drei).", semana: 4 },
  { id: "conjugar", titulo: "Conjuga el verbo", icono: "🗣️", texto: "Escribe la forma correcta de können, müssen, mögen, möchten… y de war / hatte.", semana: 4 },
  { id: "modales", titulo: "El verbo modal en la frase", icono: "🧰", texto: "Elige el modal que falta en la frase y aprende qué expresa cada uno.", semana: 4 },
  { id: "frecuencia", titulo: "Wie oft? (frecuencia)", icono: "🔁", texto: "einmal, zweimal, pro Woche, im Monat, jeden Tag… Todos los grupos de expresiones de frecuencia del Tema 3.", semana: 4 },
  { id: "seinhaben", titulo: "Sein, haben, war, hatte", icono: "🔀", texto: "Combina bin, habe, war y hatte en frases: ¿presente o pasado, sein o haben?", semana: 4 },
  { id: "participios", titulo: "Participios por grupos", icono: "🧬", texto: "Los verbos que forman el Partizip II igual, juntos: ge-…-t, sin ge-, ei → ie, cambio a o…", semana: 4 },
  { id: "modalinf", titulo: "Modal + infinitivo", icono: "🧱", texto: "El modal en la posición 2 y el infinitivo al final, en frases y en preguntas.", semana: 4 },
  { id: "comosedice", titulo: "¿Cómo se dice?", icono: "🍽️", texto: "Vocabulario y frases del restaurante, la ciudad y el transporte: del español al alemán y al revés.", semana: 5 },
  { id: "aduso", titulo: "Aduso", icono: "🎯", texto: "¿Dónde va el verbo: posición 1 o 2? Con adverbios de tiempo y de lugar, preguntas y órdenes.", semana: 5 },
  { id: "tekamolo", titulo: "TeKaMoLo", icono: "🧩", texto: "Ordena los bloques de tiempo, causa, modo y lugar. Si aciertas… ¡TEKAMOLO!", semana: 5 },
  { id: "vocabulario", titulo: "Vocabulario: artículo y plural", icono: "🍽️", texto: "Bebidas, restaurante, ciudad y transporte: ¿der, die o das? ¿Cuál es el plural?", semana: 5 },
];

function inicio(el) {
  el.innerHTML = `<header class="cabecera"><h1><span class="cruz">✚</span>Deutschavi</h1>
      <p>Alemán A1 para estudiantes de Medicina</p>${ECG}</header>
    <h2>Guten Tag! Wie geht es dir?</h2>
    <p>Bienvenido/a a tu consulta de alemán. Aquí practicarás con calma lo que ya has visto en clase:
       cada ejercicio sale del temario, sin sorpresas. Equivocarse forma parte del tratamiento. ¡Ánimo!</p>
    <div class="aviso-info">🩺 Contenido desbloqueado: <b>semana ${SEMANA_ACTUAL}</b>.
       Cada semana se añade material nuevo a medida que avanzáis.</div>` +
    JUEGOS.filter((j) => (j.semana || 1) <= SEMANA_ACTUAL).map((j) => `<a class="juego${j.externo ? " navidad" : ""}" href="${j.externo || "#/" + j.id}"${j.externo ? ' target="_blank" rel="noopener"' : ""}>
        ${Iconos.ficha(j.id, j.icono)}
        <span><b>${U.esc(j.titulo)}</b><br><span class="texto">${U.esc(j.texto)}</span></span>
        <span class="flecha">›</span></a>`).join("") +
    `<p class="nota centro">Bis bald! — ¡Hasta pronto!</p>` +
    (Registro.activo() && Registro.nombre()
      ? `<p class="nota centro">Entras como <b>${U.esc(Registro.nombre())}</b> · <a href="#/" id="cambiar-nombre">cambiar</a></p>` : "") +
    `<div class="acciones-sesion"><button class="btn" id="recargar">↻ Recargar</button>` +
    `<button class="btn" id="cerrar-sesion">Cerrar sesión</button></div>`;
  const cambiar = el.querySelector("#cambiar-nombre");
  if (cambiar) cambiar.onclick = (e) => { e.preventDefault(); Registro.pedirNombre().then(() => inicio(el)); };
  el.querySelector("#recargar").onclick = recargar;
  el.querySelector("#cerrar-sesion").onclick = async () => {
    if (!confirm("¿Cerrar sesión? Se olvidará tu nombre en este dispositivo (tu marcador se conserva).")) return;
    await Registro.cerrarSesion();
    inicio(el);
  };
}

// Recargar: descarta la copia guardada para traer siempre la última versión
async function recargar() {
  try {
    if (navigator.serviceWorker) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((r) => r.unregister()));
    }
    if (window.caches) await Promise.all((await caches.keys()).map((k) => caches.delete(k)));
  } catch (e) { /* si algo falla, se recarga igualmente */ }
  location.reload();
}

function navegar() {
  const main = document.getElementById("app");
  const id = (location.hash || "#/").replace(/^#\/?/, "");
  const juego = JUEGOS.find((j) => j.id === id && !j.externo && (j.semana || 1) <= SEMANA_ACTUAL);
  if (juego) { Registro.evento("juego", juego.titulo); Juegos[juego.id].iniciar(main); } else inicio(main);
  window.scrollTo(0, 0);
}
// Primero el registro (pide el nombre si está activado) y después se muestra la app
Registro.iniciar().then(() => {
  window.addEventListener("hashchange", navegar);
  navegar();
});

// Instalable en la pantalla de inicio y utilizable sin conexión
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => { /* sin SW: sigue funcionando */ });
}

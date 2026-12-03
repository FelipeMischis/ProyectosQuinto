/* Arma la galería a partir de js/proyectos.js. No hace falta editar este archivo. */
const grilla = document.querySelector("#project-grid");
const contador = document.querySelector("#project-count");

// Todo el texto se inserta con textContent: así nada de lo que se escriba en
// proyectos.js puede romper la página (ni siquiera el símbolo "</>").
function el(etiqueta, clase, texto) {
  const nodo = document.createElement(etiqueta);
  if (clase) nodo.className = clase;
  if (texto !== undefined) nodo.textContent = texto;
  return nodo;
}

function esUrlValida(url) {
  try { return new URL(url).protocol === "https:"; } catch { return false; }
}

function crearTarjeta(p) {
  const valido = esUrlValida(p.url);
  const tarjeta = el("article", "project-card");

  const portada = el("div", "project-cover");
  portada.style.background = p.cover;
  const simbolo = el("span", "cover-symbol", p.simbolo);
  simbolo.setAttribute("aria-hidden", "true");
  portada.append(el("span", "cover-number", `PROYECTO ${String(p.n).padStart(2, "0")}`), simbolo);

  const enlace = el(valido ? "a" : "span", valido ? "visit-link" : "visit-link is-pending",
                    valido ? "Visitar sitio " : "Próximamente");
  if (valido) {
    enlace.href = p.url;
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";
    enlace.setAttribute("aria-label", `Visitar ${p.titulo}, de ${p.nombre} (se abre en una pestaña nueva)`);
    const flecha = el("span", "", "↗");
    flecha.setAttribute("aria-hidden", "true");
    enlace.append(flecha);
  }

  const abajo = el("div", "project-bottom");
  abajo.append(el("span", "student-name", p.nombre), enlace);

  const info = el("div", "project-info");
  info.append(el("h3", "", p.titulo), abajo);

  tarjeta.append(portada, info);
  return tarjeta;
}

// Se numera según la posición original.
const lista = proyectos
  .map((p, i) => ({ ...p, n: i + 1 }))
  .filter((p) => !(OCULTAR_PENDIENTES && !esUrlValida(p.url)));

function mostrar() {
  if (lista.length) {
    grilla.replaceChildren(...lista.map(crearTarjeta));
  } else {
    grilla.replaceChildren(el("p", "empty-state", "Pronto vas a ver acá los proyectos de la clase."));
  }
  const n = String(lista.length).padStart(2, "0");
  contador.textContent = `${n} ${lista.length === 1 ? "PROYECTO DESTACADO" : "PROYECTOS DESTACADOS"}`;
}

document.querySelectorAll("[data-anio]").forEach((n) => { n.textContent = new Date().getFullYear(); });
mostrar();

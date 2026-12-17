/* =========================================================
   TITAROSCA SL — script
   ---------------------------------------------------------
   ✏️  TODO LO QUE TIENES QUE EDITAR ESTÁ EN ESTE PRIMER BLOQUE.
       Cambia los textos, añade miembros, fotos y redes.
       El resto del archivo ya se encarga de dibujarlo en la web.
   ========================================================= */

const CLAN = {
  // Liga en la que está el clan ahora mismo
  liga: "Cristal 3",

  // Frase debajo del nombre en el inicio
  lema: "Disciplina, estrategia y ambición. Cada ataque cuenta.",

  // Párrafos de "Quiénes somos" (cada texto entre comillas es un párrafo)
  quienesSomos: [
    "Titarosca SL es un clan de Clash of Clans que aspira a la gloria. No nos conformamos con participar: buscamos la excelencia en cada guerra, en cada ataque y en cada temporada.",
    "Nuestra fuerza está en la constancia. Planificamos los ataques, donamos las tropas que hacen falta y nos exigimos mejorar día a día, porque la victoria del clan está por encima de la de cualquiera de nosotros.",
    "Buscamos jugadores comprometidos, activos y con hambre de subir. Si compartes esa ambición, aquí tienes un sitio.",
  ],

  // Enlace para abrir el clan en el juego.
  // Cámbialo por el tuyo: en el juego, abre el perfil del clan → Compartir → Copiar enlace.
  enlaceClan: "#redes",

  // ---------- MIEMBROS ----------
  // Escribe los nombres entre comillas, separados por comas, dentro de cada rango.
  // Para cambiar a alguien de rango, mueve su nombre a otra lista.
  miembros: {
    "Líder": ["rogerauskas"],
    "Colíder": ["Albaricoque", "Jony"],
    "Veterano": [
      "Veterano 1", "Veterano 2", "Veterano 3", "Veterano 4", "Veterano 5",
      "Veterano 6", "Veterano 7", "Veterano 8", "Veterano 9", "Veterano 10",
    ],
    "Miembro": [
      "Miembro 1",  "Miembro 2",  "Miembro 3",  "Miembro 4",  "Miembro 5",
      "Miembro 6",  "Miembro 7",  "Miembro 8",  "Miembro 9",  "Miembro 10",
      "Miembro 11", "Miembro 12", "Miembro 13", "Miembro 14", "Miembro 15",
      "Miembro 16", "Miembro 17", "Miembro 18", "Miembro 19", "Miembro 20",
      "Miembro 21", "Miembro 22", "Miembro 23", "Miembro 24", "Miembro 25",
      "Miembro 26", "Miembro 27", "Miembro 28", "Miembro 29", "Miembro 30",
      "Miembro 31", "Miembro 32", "Miembro 33", "Miembro 34", "Miembro 35",
      "Miembro 36", "Miembro 37",
    ],
  },

  // ---------- TITAROSCA GENUINE ----------
  // estado: lo que sale en la etiqueta de la tarjeta
  genuine: {
    estado: "Clan secundario",
    titulo: "Todos compiten, nadie se queda atrás",
    texto: [
      "Titarosca Genuine es el clan secundario de Titarosca SL. Lo activamos durante la Liga de Guerra de Clanes, cuando en el clan principal solo puede luchar una parte de los integrantes.",
      "Gracias a él, todos los miembros pueden disputar sus batallas y conseguir medallas y bonus de liga, mientras el clan principal mantiene en guerra a su mejor alineación y no pone en riesgo el ascenso.",
    ],
  },

  // ---------- GALERÍA ----------
  // Guarda las fotos en una carpeta "fotos" junto a index.html y ponlas aquí.
  // Ejemplo: { archivo: "fotos/victoria.jpg", texto: "Ascenso a Cristal 3" },
  galeria: [],

  // ---------- REDES ----------
  // tipo: "discord", "tiktok", "instagram", "clan" u "otra"
  // Deja enlace: "" en las que no tengáis y no saldrán.
  redes: [
    { tipo: "clan",      nombre: "Clash of Clans", texto: "Busca Titarosca SL en el juego", enlace: "" },
    { tipo: "discord",   nombre: "Discord",        texto: "Habla con nosotros",            enlace: "" },
    { tipo: "tiktok",    nombre: "TikTok",         texto: "Nuestros mejores ataques",      enlace: "https://www.tiktok.com/@titarosca4" },
    { tipo: "instagram", nombre: "Instagram",      texto: "Fotos del clan",                enlace: "https://www.instagram.com/titarosca.sl/" },
  ],
};

/* =========================================================
   A partir de aquí no hace falta tocar nada
   ========================================================= */

const $ = (selector) => document.querySelector(selector);

// Evita que un texto con símbolos raros rompa el HTML
const limpiar = (texto) =>
  String(texto).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const vacio = (mensaje) => `<p class="vacio">${mensaje}</p>`;

/* ---------- Modo oscuro / claro ---------- */
function iniciarTema() {
  $("#boton-tema").addEventListener("click", () => {
    const nuevo = document.documentElement.dataset.tema === "oscuro" ? "claro" : "oscuro";
    document.documentElement.dataset.tema = nuevo;
    try { localStorage.setItem("tema", nuevo); } catch (e) { /* sin almacenamiento: no pasa nada */ }
  });
}

/* ---------- Menú del móvil ---------- */
function iniciarMenu() {
  const menu = $("#menu");
  const boton = $("#boton-menu");

  boton.addEventListener("click", () => {
    const abierto = menu.classList.toggle("abierto");
    boton.setAttribute("aria-expanded", abierto);
  });

  // Al pulsar un enlace, se cierra el menú
  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      menu.classList.remove("abierto");
      boton.setAttribute("aria-expanded", "false");
    })
  );

  // Marca en el menú la sección que estás viendo
  const enlaces = [...menu.querySelectorAll("a")];
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        enlaces.forEach((a) => a.classList.toggle("activo", a.hash === "#" + e.target.id));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  document.querySelectorAll("main section").forEach((s) => observador.observe(s));
}

/* ---------- Inicio y Quiénes somos ---------- */
function pintarTextos() {
  $("#lema").textContent = CLAN.lema;
  $("#liga-dato").textContent = CLAN.liga;
  $("#texto-quienes").innerHTML = CLAN.quienesSomos.map((p) => `<p>${limpiar(p)}</p>`).join("");
  $("#total-miembros").textContent = todosLosMiembros().length;
  $("#total-mandos").textContent = (CLAN.miembros["Líder"] || []).length + (CLAN.miembros["Colíder"] || []).length;
  $("#anio").textContent = new Date().getFullYear();

  const unirse = $("#boton-unirse");
  unirse.href = CLAN.enlaceClan || "#redes";
  if (/^https?:/.test(CLAN.enlaceClan)) {
    unirse.target = "_blank";
    unirse.rel = "noopener";
  }
}

/* ---------- Miembros: tarjeta desplegable agrupada por rangos ---------- */
const RANGOS = [
  { nombre: "Líder",    plural: "Líder" },
  { nombre: "Colíder",  plural: "Colíderes" },
  { nombre: "Veterano", plural: "Veteranos" },
  { nombre: "Miembro",  plural: "Miembros" },
];

// Junta todas las listas de rangos en una sola
function todosLosMiembros() {
  return RANGOS.flatMap((r) => CLAN.miembros[r.nombre] || []);
}

function pintarMiembros() {
  const total = todosLosMiembros().length;
  $("#resumen-plantilla").textContent =
    `${total} ${total === 1 ? "miembro" : "miembros"} · pulsa para ver los rangos`;

  if (!total) {
    $("#lista-miembros").innerHTML = vacio("Aún no hay miembros. Añádelos en <code>script.js</code> → <code>miembros</code>.");
    return;
  }

  $("#lista-miembros").innerHTML = RANGOS
    .map((r) => {
      const grupo = CLAN.miembros[r.nombre] || [];
      if (!grupo.length) return "";
      return `
        <div class="grupo" data-rango="${r.nombre}">
          <h3>${r.plural} <span>${grupo.length}</span></h3>
          <ul>
            ${grupo
              .map((nombre) => `
                <li>
                  <span class="avatar" aria-hidden="true">${limpiar(String(nombre).trim().charAt(0).toUpperCase() || "?")}</span>
                  <span class="nombre">${limpiar(nombre)}</span>
                  <span class="rango">${r.nombre}</span>
                </li>`)
              .join("")}
          </ul>
        </div>`;
    })
    .join("");
}

/* ---------- Titarosca Genuine ---------- */
function pintarGenuine() {
  const g = CLAN.genuine;
  $("#genuine-estado").textContent = g.estado;
  $("#genuine-estado").hidden = !g.estado;
  $("#genuine-titulo").textContent = g.titulo;
  $("#genuine-texto").innerHTML = g.texto.map((p) => `<p>${limpiar(p)}</p>`).join("");
}

/* ---------- Galería con visor ---------- */
let fotoActual = 0;

function pintarGaleria() {
  if (!CLAN.galeria.length) {
    $("#lista-galeria").innerHTML = vacio("Aún no hay fotos. Mételas en la carpeta <code>fotos</code> y añádelas en <code>script.js</code> → <code>galeria</code>.");
    return;
  }

  $("#lista-galeria").innerHTML = CLAN.galeria
    .map((f, i) => `
      <button class="foto" data-indice="${i}" aria-label="Ver foto: ${limpiar(f.texto || "")}">
        <img src="${limpiar(f.archivo)}" alt="${limpiar(f.texto || "")}" loading="lazy">
      </button>`)
    .join("");

  $("#lista-galeria").addEventListener("click", (e) => {
    const foto = e.target.closest(".foto");
    if (foto) abrirVisor(Number(foto.dataset.indice));
  });

  $("#visor-cerrar").addEventListener("click", cerrarVisor);
  $("#visor-anterior").addEventListener("click", () => moverVisor(-1));
  $("#visor-siguiente").addEventListener("click", () => moverVisor(1));
  $("#visor").addEventListener("click", (e) => { if (e.target.id === "visor") cerrarVisor(); });

  document.addEventListener("keydown", (e) => {
    if ($("#visor").hidden) return;
    if (e.key === "Escape") cerrarVisor();
    if (e.key === "ArrowLeft") moverVisor(-1);
    if (e.key === "ArrowRight") moverVisor(1);
  });
}

function abrirVisor(indice) {
  fotoActual = indice;
  const f = CLAN.galeria[indice];
  $("#visor-imagen").src = f.archivo;
  $("#visor-imagen").alt = f.texto || "";
  $("#visor-texto").textContent = f.texto || "";
  $("#visor").hidden = false;
  document.body.style.overflow = "hidden";
}

function moverVisor(paso) {
  const total = CLAN.galeria.length;
  abrirVisor((fotoActual + paso + total) % total);
}

function cerrarVisor() {
  $("#visor").hidden = true;
  document.body.style.overflow = "";
}

/* ---------- Redes sociales ---------- */
const ICONOS = {
  clan:      '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M9 12l2 2 4-4"/>',
  discord:   '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M9 11h.01M15 11h.01"/>',
  tiktok:    '<path d="M9 18V6l11-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  otra:      '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
};

function pintarRedes() {
  const conEnlace = CLAN.redes.filter((r) => r.enlace);
  // Mientras no haya ningún enlace, se enseñan todas como ejemplo
  const lista = conEnlace.length ? conEnlace : CLAN.redes;

  $("#lista-redes").innerHTML = lista
    .map((r) => `
      <a class="red tarjeta" href="${limpiar(r.enlace || "#redes")}" ${r.enlace ? 'target="_blank" rel="noopener"' : ""}>
        <span class="red__icono"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONOS[r.tipo] || ICONOS.otra}</svg></span>
        <span><strong>${limpiar(r.nombre)}</strong><span>${limpiar(r.enlace ? r.texto : "Enlace pendiente")}</span></span>
      </a>`)
    .join("");
}

/* ---------- Arranque ---------- */
iniciarTema();
iniciarMenu();
pintarTextos();
pintarMiembros();
pintarGenuine();
pintarGaleria();
pintarRedes();

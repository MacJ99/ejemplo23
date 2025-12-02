// Datos base (puedes ampliar y editar libremente)
const trastornos = [
  {
    id: "depresion",
    nombre: "Depresión",
    categoria: "animo",
    portada: "https://images.unsplash.com/photo-1521185496955-15097b20c5fe?q=80&w=1600&auto=format&fit=crop",
    resumen: "Estado de ánimo bajo y pérdida de interés. Información general para comprender y acompañar.",
    puntos: [
      "Puede impactar el sueño, el apetito y la energía.",
      "Acompañamiento y apoyo social son valiosos.",
      "Consultar profesionales si los síntomas persisten."
    ],
    referencias: ["Novela contemporánea", "Ensayo cultural", "Cine de autor"],
    colores: "bg-primary"
  },
  {
    id: "ansiedad_generalizada",
    nombre: "Ansiedad generalizada",
    categoria: "ansiedad",
    portada: "https://images.unsplash.com/photo-1526758092201-3f84f59a2e6b?q=80&w=1600&auto=format&fit=crop",
    resumen: "Preocupación frecuente y tensión. Mirada cultural y cotidiana.",
    puntos: [
      "Puede involucrar inquietud y tensión muscular.",
      "Respiración, pausas y hábitos pueden ayudar.",
      "Buscar orientación profesional si interfiere significativamente."
    ],
    referencias: ["Podcast testimonial", "Pieza teatral", "Artículo divulgativo"],
    colores: "bg-info"
  },
  {
    id: "trastorno_bipolar",
    nombre: "Trastorno bipolar",
    categoria: "animo",
    portada: "https://images.unsplash.com/photo-1519681393784-9d34e61be5c8?q=80&w=1600&auto=format&fit=crop",
    resumen: "Oscilaciones importantes del estado de ánimo. Enfoque respetuoso y sin estigmas.",
    puntos: [
      "Momentos de mucha energía y otros de baja.",
      "Red de apoyo y seguimiento profesional son clave.",
      "Evitar estereotipos y simplificaciones."
    ],
    referencias: ["Memorias", "Cortometraje", "Entrevistas"],
    colores: "bg-warning"
  },
  {
    id: "tept",
    nombre: "Duelo y trauma (TEPT)",
    categoria: "duelo_trauma",
    portada: "https://images.unsplash.com/photo-1513569771920-c9e1d31714af?q=80&w=1600&auto=format&fit=crop",
    resumen: "Respuestas tras experiencias difíciles. Mirada ética y de cuidado.",
    puntos: [
      "Recuerdos intrusivos y activación fisiológica.",
      "Espacios seguros y acompañamiento respetuoso.",
      "Atención profesional especializada."
    ],
    referencias: ["Documental", "Proyecto social", "Crónica periodística"],
    colores: "bg-danger"
  },
  {
    id: "toc",
    nombre: "Trastorno obsesivo-compulsivo (TOC)",
    categoria: "ansiedad",
    portada: "https://images.unsplash.com/photo-1534274988761-85f9b1c86eed?q=80&w=1600&auto=format&fit=crop",
    resumen: "Pensamientos intrusivos y rituales. Contextualización educativa.",
    puntos: [
      "Los rituales pueden aliviar momentáneamente la ansiedad.",
      "Evitar caricaturas y bromas que estigmatizan.",
      "Orientación profesional si afecta la vida cotidiana."
    ],
    referencias: ["Ensayo", "Serie documental", "Podcast educativo"],
    colores: "bg-secondary"
  },
  {
    id: "tdah",
    nombre: "TDAH",
    categoria: "neurodesarrollo",
    portada: "https://images.unsplash.com/photo-1520975708797-3bd54f5bcb96?q=80&w=1600&auto=format&fit=crop",
    resumen: "Atención, impulsividad y energía. Mirada integral.",
    puntos: [
      "Estrategias de organización y apoyos visuales ayudan.",
      "Valorar la diversidad de estilos de aprendizaje.",
      "Orientación profesional para planes personalizados."
    ],
    referencias: ["Guía práctica", "Proyecto escolar", "Charla TED"],
    colores: "bg-success"
  },
  {
    id: "esquizofrenia",
    nombre: "Experiencias psicóticas",
    categoria: "psicosis",
    portada: "https://images.unsplash.com/photo-1527609457431-3b90a8c443f5?q=80&w=1600&auto=format&fit=crop",
    resumen: "Experiencias inusuales de percepción y pensamiento. Enfoque humanista.",
    puntos: [
      "Evitar sensacionalismo; priorizar el respeto.",
      "Apoyos comunitarios y atención profesional.",
      "Historias que amplían la comprensión."
    ],
    referencias: ["Testimonios", "Archivo sonoro", "Obra artística"],
    colores: "bg-dark text-white"
  },
  {
    id: "alimentacion",
    nombre: "Relación con la alimentación",
    categoria: "alimentacion",
    portada: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1600&auto=format&fit=crop",
    resumen: "Cuidado del cuerpo y la mente. Mirada sensible.",
    puntos: [
      "Evitar comparativas y juicios.",
      "Acompañamiento profesional especializado.",
      "Construir rutinas de apoyo."
    ],
    referencias: ["Ensayo visual", "Corto animado", "Entrevista"],
    colores: "bg-danger"
  },
  {
    id: "adicciones",
    nombre: "Adicciones y hábitos",
    categoria: "adicciones",
    portada: "https://images.unsplash.com/photo-1511296265589-376f455720fc?q=80&w=1600&auto=format&fit=crop",
    resumen: "Vinculación compleja con sustancias o conductas. Mirada social.",
    puntos: [
      "Redes de apoyo y reducción de daños.",
      "Contextos socioeconómicos y culturales importan.",
      "Atención profesional y comunitaria."
    ],
    referencias: ["Crónica social", "Estudio de caso", "Cine documental"],
    colores: "bg-warning"
  },
  {
    id: "rasgos_personalidad",
    nombre: "Rasgos de personalidad",
    categoria: "personalidad",
    portada: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop",
    resumen: "Diversidad de patrones y estilos. Enfoque no estigmatizante.",
    puntos: [
      "Explorar sin etiquetar apresuradamente.",
      "Relaciones y contextos influyen.",
      "Orientación profesional si hay malestar significativo."
    ],
    referencias: ["Libro divulgativo", "Serie de entrevistas", "Obra de teatro"],
    colores: "bg-secondary"
  }
];

const episodios = [
  { id: 1, titulo: "Episodio 1: ¿Qué es la salud emocional?", src: "https://cdn.pixabay.com/download/audio/2022/10/25/audio_0e4f1a.mp3?filename=calm-podcast-intro-124988.mp3", desc: "Puentes entre lo cotidiano y lo profesional. Lenguaje claro y cercano." },
  { id: 2, titulo: "Episodio 2: Ansiedad en la vida diaria", src: "https://cdn.pixabay.com/download/audio/2023/02/24/audio_6aa8bd.mp3?filename=ambient-meditation-139932.mp3", desc: "Estrategias generales y reflexiones culturales." },
  { id: 3, titulo: "Episodio 3: Duelo y memoria", src: "https://youtu.be/30Kgi9MDVK4", desc: "Acompañamiento y rituales comunitarios." }
];

const frases = [
  { texto: "Hablar de lo que sentimos puede ser un acto de cuidado.", autor: "Comunidad", tema: "acompañamiento" },
  { texto: "No hay salud sin salud emocional.", autor: "Reflexión colectiva", tema: "integralidad" },
  { texto: "Tu experiencia merece respeto y escucha.", autor: "Comunidad", tema: "dignidad" },
  { texto: "La empatía es un puente que reduce estigmas.", autor: "Comunidad", tema: "empatía" },
  { texto: "Pedir ayuda también es una forma de valentía.", autor: "Comunidad", tema: "apoyo" }
];

const posters = [
  { titulo: "Portada — Ansiedad", img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop", categoria: "ansiedad" },
  { titulo: "Portada — Estado de ánimo", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac61f7?q=80&w=1600&auto=format&fit=crop", categoria: "animo" },
  { titulo: "Portada — Duelo y trauma", img: "https://images.unsplash.com/photo-1482192505345-5655af888cc4?q=80&w=1600&auto=format&fit=crop", categoria: "duelo_trauma" },
  { titulo: "Portada — Neurodesarrollo", img: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1600&auto=format&fit=crop", categoria: "neurodesarrollo" },
  { titulo: "Portada — Psicosis", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop", categoria: "psicosis" }
];

const referencias = [
  { tipo: "Libro", titulo: "La habitación propia", detalle: "Miradas íntimas sobre cuidado emocional." },
  { tipo: "Película", titulo: "Lazos invisibles", detalle: "Relaciones y apoyo en tiempos complejos." },
  { tipo: "Proyecto", titulo: "Memorias comunitarias", detalle: "Archivo vivo de testimonios." },
  { tipo: "Podcast", titulo: "Escucha y cuidado", detalle: "Conversaciones respetuosas y accesibles." }
];

const historias = [
  { fecha: "2018", titulo: "Mudanza y cambios", texto: "Aprender nuevas rutinas, reconocer la nostalgia y construir redes.", etiqueta: "transición" },
  { fecha: "2020", titulo: "Pausas y resiliencia", texto: "Descubrir espacios creativos para procesar experiencias difíciles.", etiqueta: "resiliencia" },
  { fecha: "2022", titulo: "Vínculos y comunidad", texto: "Acompañarnos desde la escucha y el respeto mutuo.", etiqueta: "comunidad" },
  { fecha: "2024", titulo: "Cuidar y ser cuidado", texto: "Equilibrar responsabilidades y descanso.", etiqueta: "equilibrio" }
];

// Utilidades DOM
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// Render: Trastornos
function renderTrastornos(lista){
  const grid = $("#gridTrastornos");
  grid.innerHTML = "";
  lista.forEach(t => {
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-lg-4";
    col.innerHTML = `
      <div class="card shadow-sm h-100">
        <div class="cover" style="background-image:url('${t.portada}')"></div>
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="badge ${t.colores}">${t.categoria.replace('_',' ')}</span>
            <button class="btn btn-sm btn-outline-primary" data-id="${t.id}" data-action="detalle"><i class="bi bi-info-circle"></i> Detalle</button>
          </div>
          <h3 class="h5 fw-600 mb-2">${t.nombre}</h3>
          <p class="text-muted mb-3">${t.resumen}</p>
          <div class="d-flex gap-2 flex-wrap">
            ${t.referencias.map(r => `<span class="badge text-bg-light">${r}</span>`).join("")}
          </div>
        </div>
      </div>
    `;
    grid.appendChild(col);
  });
}

// Modal detalle
function openDetalle(id){
  const t = trastornos.find(x => x.id === id);
  if(!t) return;
  $("#modalTrastornoLabel").textContent = t.nombre;
  $("#trastornoContent").innerHTML = `
    <div class="row g-3">
      <div class="col-12 col-md-6">
        <div class="cover tall" style="background-image:url('${t.portada}')"></div>
      </div>
      <div class="col-12 col-md-6">
        <h4 class="fw-600">Descripción general</h4>
        <p>${t.resumen}</p>
        <h5 class="mt-3 fw-600">Ideas clave</h5>
        <ul class="list-unstyled">
          ${t.puntos.map(p => `<li class="mb-1"><i class="bi bi-dot"></i> ${p}</li>`).join("")}
        </ul>
        <h6 class="mt-3 fw-600">Referencias culturales</h6>
        <div class="d-flex gap-2 flex-wrap">
          ${t.referencias.map(r => `<span class="badge text-bg-secondary">${r}</span>`).join("")}
        </div>
      </div>
    </div>
  `;
  const modal = new bootstrap.Modal($("#modalTrastorno"));
  modal.show();
}

// Filtros
function applyFilters(){
  const cat = $("#filterCategory").value;
  const filtered = cat === "all" ? trastornos : trastornos.filter(t => t.categoria === cat);
  renderTrastornos(filtered);
}

// Reset
function resetFilters(){
  $("#filterCategory").value = "all";
  renderTrastornos(trastornos);
}

// Podcast
let currentIndex = 0;
function renderPodcast(){
  const list = $("#episodeList");
  list.innerHTML = "";
  episodios.forEach((ep, idx) => {
    const item = document.createElement("button");
    item.className = "list-group-item list-group-item-action" + (idx===currentIndex ? " active" : "");
    item.textContent = ep.titulo;
    item.setAttribute("data-idx", idx);
    item.addEventListener("click", () => setEpisode(idx));
    list.appendChild(item);
  });
  setEpisode(currentIndex);
}
function setEpisode(idx){
  currentIndex = idx;
  $("#currentEpisodeTitle").textContent = episodios[idx].titulo;
  $("#currentEpisodeDesc").textContent = episodios[idx].desc;
  $("#audioSource").src = episodios[idx].src;
  $("#audioPlayer").load();
  $$("#episodeList .list-group-item").forEach((el, i) => {
    el.classList.toggle("active", i===idx);
  });
}
function nextEpisode(){
  const next = (currentIndex + 1) % episodios.length;
  setEpisode(next);
}
function prevEpisode(){
  const prev = (currentIndex - 1 + episodios.length) % episodios.length;
  setEpisode(prev);
}

// Frases
function renderFrases(){
  const grid = $("#gridFrases");
  grid.innerHTML = "";
  frases.forEach(f => {
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-lg-4";
    col.innerHTML = `
      <div class="card quote-card shadow-sm h-100">
        <div class="card-body">
          <div class="quote-mark">“</div>
          <p class="mb-2">${f.texto}</p>
          <div class="d-flex justify-content-between align-items-center">
            <span class="badge text-bg-light">${f.tema}</span>
            <span class="text-muted small">— ${f.autor}</span>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(col);
  });
}

// Carteles (carousel + grid)
function renderPosters(){
  const carousel = $("#carouselPosters");
  carousel.innerHTML = "";
  posters.forEach((p, idx) => {
    const item = document.createElement("div");
    item.className = "carousel-item" + (idx===0 ? " active" : "");
    item.innerHTML = `
      <div class="slide-bg" style="background-image:url('${p.img}')">
        <div class="h-100 d-flex align-items-end">
          <div class="p-3 p-md-4 text-white">
            <h3 class="h5 fw-600">${p.titulo}</h3>
            <span class="badge text-bg-dark">${p.categoria.replace('_',' ')}</span>
          </div>
        </div>
      </div>
    `;
    carousel.appendChild(item);
  });

  const grid = $("#gridPosters");
  grid.innerHTML = "";
  posters.forEach(p => {
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-lg-4";
    col.innerHTML = `
      <div class="card poster-card shadow-sm h-100">
        <div class="cover tall" style="background-image:url('${p.img}')"></div>
        <div class="card-body">
          <h3 class="h6 fw-600">${p.titulo}</h3>
          <span class="badge text-bg-secondary">${p.categoria.replace('_',' ')}</span>
        </div>
      </div>
    `;
    grid.appendChild(col);
  });
}

// Historias (timeline)
function renderHistorias(){
  const tl = $("#timelineHistorias");
  tl.innerHTML = "";
  historias.forEach(h => {
    const item = document.createElement("div");
    item.className = "timeline-item";
    item.innerHTML = `
      <div class="card">
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="badge text-bg-light">${h.fecha}</span>
            <span class="badge text-bg-primary">${h.etiqueta}</span>
          </div>
          <h4 class="h6 fw-600">${h.titulo}</h4>
          <p class="text-muted mb-0">${h.texto}</p>
        </div>
      </div>
    `;
    tl.appendChild(item);
  });
}

// Referencias
function renderReferencias(){
  const grid = $("#gridReferencias");
  grid.innerHTML = "";
  referencias.forEach(r => {
    const col = document.createElement("div");
    col.className = "col-12 col-sm-6";
    col.innerHTML = `
      <div class="d-flex align-items-start gap-2">
        <i class="bi bi-bookmark"></i>
        <div>
          <strong>${r.tipo}:</strong> ${r.titulo}
          <div class="text-white-50 small">${r.detalle}</div>
        </div>
      </div>
    `;
    grid.appendChild(col);
  });
}

// Búsqueda global (simple)
function searchGlobal(term){
  const q = term.trim().toLowerCase();
  const out = [];
  if(!q) return out;

  trastornos.forEach(t => {
    if([t.nombre, t.resumen, t.categoria].join(" ").toLowerCase().includes(q)){
      out.push({ tipo:"Trastorno", titulo:t.nombre, ref:"#trastornos", id:t.id });
    }
  });
  episodios.forEach(ep => {
    if([ep.titulo, ep.desc].join(" ").toLowerCase().includes(q)){
      out.push({ tipo:"Podcast", titulo:ep.titulo, ref:"#podcast" });
    }
  });
  frases.forEach(f => {
    if([f.texto, f.tema].join(" ").toLowerCase().includes(q)){
      out.push({ tipo:"Frase", titulo:f.texto.slice(0,80)+"...", ref:"#frases" });
    }
  });
  posters.forEach(p => {
    if([p.titulo, p.categoria].join(" ").toLowerCase().includes(q)){
      out.push({ tipo:"Cartel", titulo:p.titulo, ref:"#carteles" });
    }
  });
  historias.forEach(h => {
    if([h.titulo, h.texto, h.etiqueta].join(" ").toLowerCase().includes(q)){
      out.push({ tipo:"Historia", titulo:h.titulo, ref:"#historias" });
    }
  });
  return out;
}

function renderSearchResults(items){
  const box = $("#searchResults");
  if(items.length === 0){
    box.innerHTML = `<div class="alert alert-warning mb-0">No se encontraron resultados. Prueba con otra palabra clave.</div>`;
    return;
  }
  box.innerHTML = `
    <div class="list-group">
      ${items.map(i => `
        <a class="list-group-item list-group-item-action" href="${i.ref}">
          <div class="d-flex justify-content-between">
            <strong>${i.titulo}</strong>
            <span class="badge text-bg-secondary">${i.tipo}</span>
          </div>
        </a>
      `).join("")}
    </div>
  `;
}

// Participa (validación mínima)
function setupParticipa(){
  const form = $("#formParticipa");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = $("#nombreParticipa").value.trim();
    const aporte = $("#aporteParticipa").value.trim();
    const msg = $("#participaMsg");
    if(!nombre || !aporte){
      msg.textContent = "Por favor, completa ambos campos.";
      msg.className = "text-danger";
      return;
    }
    msg.textContent = "¡Gracias por compartir! Revisaremos tu aporte.";
    msg.className = "text-success";
    form.reset();
  });
}

// Eventos
document.addEventListener("DOMContentLoaded", () => {
  renderTrastornos(trastornos);
  renderPodcast();
  renderFrases();
  renderPosters();
  renderHistorias();
  renderReferencias();
  setupParticipa();

  // Filtros
  $("#filterCategory").addEventListener("change", applyFilters);
  $("#resetFilters").addEventListener("click", resetFilters);

  // Detalle
  $("#gridTrastornos").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action='detalle']");
    if(!btn) return;
    const id = btn.getAttribute("data-id");
    openDetalle(id);
  });

  // Podcast controls
  $("#nextEpisode").addEventListener("click", nextEpisode);
  $("#prevEpisode").addEventListener("click", prevEpisode);

  // Búsqueda
  $("#searchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const term = $("#searchInput").value;
    const results = searchGlobal(term);
    renderSearchResults(results);
  });
});

/* ============================================================
   EDITA SOLO ESTA PARTE: todos los textos y archivos de la página
   ============================================================ */
const CONFIG = {
  nombres: "Diego & Are",
  fecha: "18 de diciembre de 2026",
  frasePortada: "Un año contigo, y apenas empieza.",   // ← cámbiala

  saludo: "Mi querida Are,",
  carta: [                                              // un texto por párrafo
    "Escribe aquí el primer párrafo de tu carta.",
    "Segundo párrafo: un recuerdo que te marcó de este año.",
    "Tercer párrafo: lo que más admiras de ella.",
    "Cuarto párrafo: lo que sientes hoy.",
    "Quinto párrafo: lo que le deseas para el año que viene."
  ],
  firma: "Con todo mi cariño, Diego",

  cancion: {
    titulo: "Counting it all",
    audio: "assets/audio/counting-it-all.wav",
    portada: "assets/img/portada-disco.jpg"            // foto cuadrada de ustedes
  },

  // 6 a 8 fotos. "fecha" es opcional: déjala vacía ("") si no quieres texto.
  fotos: [
    { src: "assets/img/foto1.jpg", fecha: "" },
    { src: "assets/img/foto2.jpg", fecha: "" },
    { src: "assets/img/foto3.jpg", fecha: "" },
    { src: "assets/img/foto4.jpg", fecha: "" },
    { src: "assets/img/foto5.jpg", fecha: "" },
    { src: "assets/img/foto6.jpg", fecha: "" }
  ],

  fraseFinal: "Escribe aquí tu frase final.",
  mensajeFinal: "Feliz primer aniversario, Are."
};
/* ============================================================
   A partir de aquí no hace falta tocar nada
   ============================================================ */
const $ = id => document.getElementById(id);
const reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;

$("nombres").textContent = CONFIG.nombres;
$("fecha").textContent = CONFIG.fecha;
$("frase").textContent = CONFIG.frasePortada;
$("saludo").textContent = CONFIG.saludo;
$("firma").textContent = CONFIG.firma;
$("titulo").textContent = "“" + CONFIG.cancion.titulo + "”";
$("fraseFinal").textContent = CONFIG.fraseFinal;
$("mensajeFinal").textContent = CONFIG.mensajeFinal;

CONFIG.carta.forEach(t => {
  const p = document.createElement("p");
  p.textContent = t;
  p.className = "reveal";
  $("textoCarta").appendChild(p);
});
$("firma").classList.add("reveal");

CONFIG.fotos.forEach((f, i) => {
  const fig = document.createElement("figure");
  fig.className = "polaroid reveal";
  fig.style.setProperty("--giro", (i % 2 ? 2.2 : -2.2) + "deg");
  const img = new Image();
  img.src = f.src; img.alt = "Foto " + (i + 1); img.loading = "lazy";
  img.onerror = () => { img.remove(); fig.classList.add("vacia"); };
  fig.appendChild(img);
  if (f.fecha) { const c = document.createElement("figcaption"); c.textContent = f.fecha; fig.appendChild(c); }
  $("galeria").appendChild(fig);
});

/* Apertura del regalo */
$("abrir").addEventListener("click", () => {
  const portada = $("portada");
  portada.classList.add("sale");
  setTimeout(() => {
    portada.hidden = true;
    $("contenido").hidden = false;
    window.scrollTo(0, 0);
    observar();
  }, reducir ? 0 : 900);
});

/* Aparición suave al hacer scroll */
function observar() {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); }
  }), { threshold: 0.2 });
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = reducir ? "0s" : (i % 4) * 0.12 + "s";
    io.observe(el);
  });
}

/* Reproductor */
const audio = $("audio"), vinilo = $("vinilo"), play = $("play");
audio.src = CONFIG.cancion.audio;
$("etiqueta").style.backgroundImage = `url("${CONFIG.cancion.portada}")`;
const girar = on => { vinilo.classList.toggle("girando", on); play.textContent = on ? "Pausar" : "Reproducir"; };
play.addEventListener("click", () => audio.paused ? audio.play() : audio.pause());
$("reiniciar").addEventListener("click", () => { audio.currentTime = 0; audio.play(); });
audio.addEventListener("play", () => girar(true));
audio.addEventListener("pause", () => girar(false));
audio.addEventListener("ended", () => girar(false));

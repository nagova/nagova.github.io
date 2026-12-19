/*
  works.js — todo el contenido del sitio vive aquí.
  Para agregar un trabajo, copia un bloque { ... } y cambia los campos.
  Los campos vacíos ("" o []) no se muestran.

  project: shape-m | funmap | magma | panini | tampos | bio | optics | iteso
  status:  published | review | preprint | thesis
  links:   [{ label: "DOI", url: "https://..." }, ...]
*/

window.PROJECTS = {
  "shape-m": { name: "SHAPE-M", color: "#8E3AA0" },
  funmap:    { name: "FunMaP",  color: "#E68B40" },
  magma:     { name: "MagMa",   color: "#C2361A" },
  panini:    { name: "PANINI",  color: "#7062C5" },
  tampos:    { name: "TAMP-OS", color: "#684984" },
  bio:       { name: { es: "Biomateriales", en: "Biomaterials" }, color: "#CC6030" },
  optics:    { name: { es: "Óptica", en: "Optics" }, color: "#8A847A" },
  iteso:     { name: { es: "Nanotecnología ambiental", en: "Environmental nanotechnology" }, color: "#4F8A6E" }
};

/* Trabajos publicados, en revisión y tesis */
window.WORKS = [
  {
    project: "tampos",
    status: "published",
    title: "TAMP-OS: An Open-Source Workflow for Tactile 3D-Printable Lithographs",
    venue: "Integrative and Comparative Biology",
    year: "2026",
    abstract: {
      es: "Flujo de trabajo de código abierto que convierte imágenes de microscopía en litografías táctiles imprimibles en 3D, con resolución, altura de relieve y suavizado ajustables. Se validó en varias impresoras comerciales y se publica en GitHub con una guía paso a paso.",
      en: "An open-source workflow that turns microscopy images into 3D-printable tactile lithographs, with adjustable resolution, relief height and blur. It was validated on several commercial printers and is available on GitHub with a step-by-step guide."
    },
    links: [
      { label: "DOI", url: "https://doi.org/10.1093/icb/icag071" },
      { label: "GitHub", url: "https://github.com/nagova/tamp-os" }
    ]
  },
  {
    project: "bio",
    status: "preprint",
    title: "Hair is a functionally graded composite, not a uniform fiber",
    venue: "arXiv:2607.22023",
    year: "2026",
    abstract: {
      es: "El pelo corporal y los bigotes del gato doméstico cambian de estructura a lo largo de su longitud: una pared externa de queratina en capas, gránulos de unos 250 nm en la corteza y canales longitudinales de gránulos que se correlacionan con las propiedades mecánicas locales. El pelo se comporta como un compuesto con gradientes funcionales, no como una fibra uniforme.",
      en: "Domestic cat body hairs and whiskers change in structure along their length: a layered keratin outer wall, ~250 nm granules in the cortex and longitudinal granule channels that correlate with local mechanical properties. Hair behaves as a functionally graded composite rather than a uniform fiber."
    },
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2607.22023" }
    ]
  },
  {
    project: "funmap",
    status: "preprint",
    title: "Decoupling size from magnetism: a length-scale boundary for curvature control in micrometer FePt Janus particles",
    venue: "arXiv:2605.12283",
    year: "2026",
    abstract: {
      es: "Estudiamos capas de FePt depositadas sobre esferas de SiO₂ de 3 a 10 µm y recocidas a 500 °C. A esta escala, la curvatura no modifica directamente la inversión de la magnetización: su efecto se da a través de la difusión durante el recocido.",
      en: "We study FePt caps deposited on 3–10 µm SiO₂ spheres and annealed at 500 °C. At this scale, curvature does not alter magnetization reversal directly; its effect arises through diffusion during annealing."
    },
    links: [ { label: "arXiv", url: "https://arxiv.org/abs/2605.12283" } ]
  },
  {
    project: "optics",
    status: "published",
    title: "Particle swarm optimization of nanoantenna-based infrared detectors",
    venue: "Optics Express 26(22)",
    year: "2018",
    abstract: {
      es: "Diseño de nanoantenas dipolo escalonadas acopladas a microbolómetros para detectar radiación infrarroja a 10.6 µm. Un algoritmo de enjambre de partículas ajusta la geometría para igualar la impedancia de la antena y el bolómetro, y reduce las pérdidas por reflexión con mayor precisión que los métodos de líneas de transmisión.",
      en: "Design of tapered dipole nanoantennas coupled to micro-bolometers for infrared sensing at 10.6 µm. A particle swarm algorithm tunes the geometry to match the impedance of antenna and bolometer, reducing return losses more accurately than transmission-line matching."
    },
    links: [ { label: "DOI", url: "https://doi.org/10.1364/OE.26.028484" } ]
  },
  {
    project: "iteso",
    status: "thesis",
    title: "Implementación de un filtro de semilla de Moringa oleifera y adsorbentes metálicos nanoestructurados para la remoción de arsénico del agua",
    venue: "ITESO",
    year: "2019",
    abstract: {
      es: "Evaluamos dos estrategias para retirar arsénico del agua: un filtro de semilla molida de Moringa oleifera y nanopartículas magnéticas funcionalizadas. Las nanopartículas alcanzaron una capacidad de adsorción mucho mayor que la del filtro de semilla.",
      en: "We evaluated two approaches to removing arsenic from water: a filter of ground Moringa oleifera seed and functionalized magnetic nanoparticles. The nanoparticles reached a much higher adsorption capacity than the seed filter."
    },
    links: [ { label: { es: "Repositorio ITESO", en: "ITESO repository" }, url: "https://rei.iteso.mx/handle/11117/8023" } ]
  },
  {
    project: "iteso",
    status: "thesis",
    title: "Estandarización de técnicas para la selección de células del sistema inmune de Eisenia fetida",
    venue: "ITESO",
    year: "2019",
    abstract: {
      es: "Estandarizamos la extracción de células inmunes del fluido celómico de la lombriz Eisenia fetida y la separación de granulocitos y linfocitos mediante un gradiente de Ficoll, como base para estudios in vitro más precisos de toxicidad de nanomateriales.",
      en: "We standardized the extraction of immune cells from the coelomic fluid of the earthworm Eisenia fetida and the separation of granulocytes from lymphocytes with a Ficoll gradient, as a basis for more precise in vitro nanomaterial toxicity studies."
    },
    links: [ { label: { es: "Repositorio ITESO", en: "ITESO repository" }, url: "https://rei.iteso.mx/handle/11117/8340" } ]
  }
];

/* Proyectos en desarrollo */
window.DEVELOPING = [
  {
    project: "shape-m",
    lead: true,
    title: { es: "Fase, forma y tiempo en el magnetismo a nanoescala",
             en: "Phase, shape and time in nanoscale magnetism" },
    text: {
      es: "Cómo la curvatura determina la competencia entre el ordenamiento químico (A1 → L1₀) y el dewetting durante el recocido de películas de FePt, y cómo esa competencia define sus propiedades magnéticas. Incluye Ni como sistema de control y una extensión hacia la escala submicrométrica.",
      en: "How curvature governs the competition between chemical ordering (A1 → L1₀) and dewetting during the annealing of FePt films, and how that competition sets their magnetic properties. Includes Ni as a control system and an extension to the submicrometer scale."
    },
    parts: ["funmap", "panini"]
  },
  {
    project: "panini",
    title: { es: "Simulación micromagnética y experimento en geometrías curvas",
             en: "Micromagnetic simulation and experiment on curved geometries" },
    text: {
      es: "Simulación micromagnética basada en Ubermag/OOMMF, con interfaz gráfica, registro de materiales y estimador de malla, acompañada de experimentos y caracterización de capas sobre esferas, alambres y películas onduladas.",
      en: "Micromagnetic simulation built on Ubermag/OOMMF, with a graphical interface, a material registry and a mesh estimator, paired with experiments and characterization of caps on spheres, wires and wavy films."
    }
  },
  {
    project: "magma",
    title: { es: "Volumen y forma de Wulff de cristales a partir de imágenes SEM",
             en: "Crystal volume and Wulff shape from SEM images" },
    text: {
      es: "Flujo de análisis que parte de imágenes SEM para calcular el volumen de cada cristal y compararlo con su forma de Wulff.",
      en: "An analysis workflow that starts from SEM images to compute each crystal's volume and compare it with its Wulff shape."
    }
  },
  {
    project: "bio",
    title: { es: "Cerdas rictales: gradientes de rigidez para el tacto y la ecolocación",
             en: "Rictal bristles: stiffness gradients for touch and echolocation" },
    text: {
      es: "Gradientes de rigidez opuestos en las cerdas rictales de aves, estudiados con micro-CT, caracterización mecánica y simulación por elementos finitos.",
      en: "Opposing stiffness gradients in avian rictal bristles, studied through micro-CT, mechanical characterization and finite-element simulation."
    }
  }
];

/* Charlas y pósters próximos */
window.TALKS = [
  { date: "2027-01-05", kind: { es: "Charla", en: "Talk" }, project: "bio",
    title: "Opposing stiffness gradients tune rictal bristles for touch and echolocation",
    where: "SICB 2027 · Pittsburgh" },
  { date: "2027-01-06", kind: { es: "Póster", en: "Poster" }, project: "tampos",
    title: "TAMP-OS: an open-source workflow for tactile 3D-printable lithographs",
    where: "SICB 2027 · Pittsburgh" }
];

/* Divulgación: un solo párrafo */
window.OUTREACH = {
  es: "Hago divulgación de ciencia de materiales para públicos no especialistas, sobre todo estudiantes de preparatoria y universidad. Desarrollo animaciones interactivas y materiales visuales que explican técnicas de fabricación y caracterización a nanoescala, doy pláticas y talleres, y colaboro en visitas y programas que acercan a estudiantes a la investigación.",
  en: "I do materials science outreach for non-specialist audiences, especially high-school and university students. I develop interactive animations and visual materials that explain nanoscale fabrication and characterization techniques, give talks and workshops, and contribute to visits and programs that bring students closer to research."
};

window.LINKS = [
  { name: "Google Scholar", handle: { es: "publicaciones", en: "publications" }, url: "https://scholar.google.com/citations?user=GEeZ_gwAAAAJ&hl=es" },
  { name: "ORCID", handle: "0009-0001-7689-1896", url: "https://orcid.org/0009-0001-7689-1896" },
  { name: "GitHub", handle: "@nagova", url: "https://github.com/nagova/" },
  { name: "LinkedIn", handle: "/in/nagova", url: "https://www.linkedin.com/in/nagova/" },
  { name: "CSF Materials", handle: "is.mpg.de/materials", url: "https://is.mpg.de/materials" }
];

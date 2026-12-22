/*
  works.js — todo el contenido del sitio vive aquí.
  Para agregar un trabajo, copia un bloque { ... } y cambia los campos.
  Los campos vacíos ("" o []) no se muestran.

  theme:   accessibility | magnetic | bio | photonics | environment
  project: etiqueta corta del proyecto (TAMP-OS, FunMaP, ...) o "" si no aplica
  thumb:   ruta a una imagen cuadrada en img/ o el nombre de un símbolo:
           sym:hair | sym:antenna | sym:water | sym:cells
  status:  published | review | preprint | thesis
  links:   [{ label: "DOI", url: "https://..." }, ...]
*/

/* Foto y figura del encabezado. Deja "" para no mostrarlas. */
window.PROFILE = {
  photo: "img/natalia.jpg",
  photoAlt: { es: "Natalia González Vázquez", en: "Natalia González Vázquez" },
  janus: "img/janus.jpg",          /* figura sola si no hay foto */
  janusBadge: "img/janus_badge.jpg", /* círculo en la esquina cuando sí hay foto */
  janusAlt: { es: "Partícula Janus con los colores de la bandera de México", en: "Janus particle in the colors of the Mexican flag" }
};

window.THEMES = {
  accessibility: { name: { es: "Accesibilidad", en: "Accessibility" }, color: "#7062C5" },
  magnetic:      { name: { es: "Materiales magnéticos", en: "Magnetic materials" }, color: "#E68B40" },
  bio:           { name: { es: "Biomateriales", en: "Biomaterials" }, color: "#B5358C" },
  photonics:     { name: { es: "Fotónica", en: "Photonics" }, color: "#C9A227" },
  environment:   { name: { es: "Nanotecnología ambiental", en: "Environmental nanotechnology" }, color: "#4F8A6E" }
};

/* Trabajos publicados, en revisión y tesis */
window.WORKS = [
  {
    theme: "accessibility", project: "TAMP-OS", thumb: "img/tampos.jpg",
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
    theme: "bio", project: "", thumb: "sym:hair",
    status: "preprint",
    title: "Hair is a functionally graded composite, not a uniform fiber",
    venue: "arXiv:2607.22023",
    year: "2026",
    abstract: {
      es: "El pelo corporal y los bigotes del gato doméstico cambian de estructura a lo largo de su longitud: una pared externa de queratina en capas, gránulos de unos 250 nm en la corteza y canales longitudinales de gránulos que se correlacionan con las propiedades mecánicas locales. El pelo se comporta como un compuesto con gradientes funcionales, no como una fibra uniforme.",
      en: "Domestic cat body hairs and whiskers change in structure along their length: a layered keratin outer wall, ~250 nm granules in the cortex and longitudinal granule channels that correlate with local mechanical properties. Hair behaves as a functionally graded composite rather than a uniform fiber."
    },
    links: [ { label: "arXiv", url: "https://arxiv.org/abs/2607.22023" } ]
  },
  {
    theme: "magnetic", project: "FunMaP", thumb: "img/funmap.jpg",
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
    theme: "photonics", project: "", thumb: "sym:antenna",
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
    theme: "environment", project: "", thumb: "sym:water",
    status: "thesis",
    title: { es: "Implementación de un filtro de semilla de Moringa oleifera y adsorbentes metálicos nanoestructurados para la remoción de arsénico del agua",
             en: "Implementation of a Moringa oleifera seed filter and nanostructured metallic adsorbents for arsenic removal from water" },
    venue: "ITESO",
    year: "2019",
    abstract: {
      es: "Evaluamos dos estrategias para retirar arsénico del agua: un filtro de semilla molida de Moringa oleifera y nanopartículas magnéticas funcionalizadas. Las nanopartículas alcanzaron una capacidad de adsorción mucho mayor que la del filtro de semilla.",
      en: "We evaluated two approaches to removing arsenic from water: a filter of ground Moringa oleifera seed and functionalized magnetic nanoparticles. The nanoparticles reached a much higher adsorption capacity than the seed filter."
    },
    links: [ { label: { es: "Repositorio ITESO", en: "ITESO repository" }, url: "https://rei.iteso.mx/handle/11117/8023" } ]
  },
  {
    theme: "environment", project: "", thumb: "sym:cells",
    status: "thesis",
    title: { es: "Estandarización de técnicas para la selección de células del sistema inmune de Eisenia fetida",
             en: "Standardization of techniques for selecting immune system cells of Eisenia fetida" },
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
    theme: "magnetic", project: "SHAPE-M", thumb: "img/shapem.jpg",
    lead: true,
    title: { es: "Fase, forma y tiempo en el magnetismo a nanoescala",
             en: "Phase, shape and time in nanoscale magnetism" },
    text: {
      es: "Cómo la curvatura determina la competencia entre el ordenamiento químico (A1 → L1₀) y el dewetting durante el recocido de películas de FePt, y cómo esa competencia define sus propiedades magnéticas. Incluye Ni como sistema de control y una extensión hacia la escala submicrométrica.",
      en: "How curvature governs the competition between chemical ordering (A1 → L1₀) and dewetting during the annealing of FePt films, and how that competition sets their magnetic properties. Includes Ni as a control system and an extension to the submicrometer scale."
    },
    parts: ["FunMaP", "PANINI"]
  },
  {
    theme: "magnetic", project: "PANINI", thumb: "img/panini.jpg",
    title: { es: "Simulación micromagnética y experimento en geometrías curvas",
             en: "Micromagnetic simulation and experiment on curved geometries" },
    text: {
      es: "Simulación micromagnética basada en Ubermag/OOMMF, con interfaz gráfica, registro de materiales y estimador de malla, acompañada de experimentos y caracterización de capas sobre esferas, alambres y películas onduladas.",
      en: "Micromagnetic simulation built on Ubermag/OOMMF, with a graphical interface, a material registry and a mesh estimator, paired with experiments and characterization of caps on spheres, wires and wavy films."
    }
  },
  {
    theme: "magnetic", project: "MagMa", thumb: "img/magma.jpg",
    title: { es: "Volumen y forma de Wulff de cristales a partir de imágenes SEM",
             en: "Crystal volume and Wulff shape from SEM images" },
    text: {
      es: "Flujo de análisis que parte de imágenes SEM para calcular el volumen de cada cristal y compararlo con su forma de Wulff.",
      en: "An analysis workflow that starts from SEM images to compute each crystal's volume and compare it with its Wulff shape."
    }
  },
  {
    theme: "bio", project: "", thumb: "img/rictal.jpg",
    title: { es: "Cerdas rictales: gradientes de rigidez para el tacto y la ecolocación",
             en: "Rictal bristles: stiffness gradients for touch and echolocation" },
    text: {
      es: "Gradientes de rigidez opuestos en las cerdas rictales del guácharo y del cuervo, estudiados con micro-CT, caracterización mecánica y simulación por elementos finitos.",
      en: "Opposing stiffness gradients in the rictal bristles of oilbirds and crows, studied through micro-CT, mechanical characterization and finite-element simulation."
    }
  }
];

/* Charlas y pósters. Se ordenan solas en próximas y pasadas según la fecha.
   date: "AAAA-MM-DD" o "AAAA-MM" si no sabes el día */
window.TALKS = [
  { date: "2027-01-05", kind: { es: "Charla", en: "Talk" }, theme: "bio",
    title: "Opposing stiffness gradients tune rictal bristles for touch and echolocation",
    where: "SICB 2027 · Pittsburgh" },
  { date: "2027-01-06", kind: { es: "Póster", en: "Poster" }, theme: "accessibility",
    title: "TAMP-OS: an open-source workflow for tactile 3D-printable lithographs",
    where: "SICB 2027 · Pittsburgh" },
  { date: "2026-05", kind: { es: "Póster", en: "Poster" }, theme: "magnetic",
    title: { es: "FunMaP: partículas Janus de FePt sobre esferas de SiO₂", en: "FunMaP: FePt Janus particles on SiO₂ spheres" },
    where: "E-MRS Spring Meeting 2026 · Strasbourg" }
];

/* Colaboradores. tags: claves de THEMES y/o nombres de proyecto */
window.COLLABORATORS = [
  { name: "Andrew K. Schulz", where: { es: "Departamento de Inteligencia Háptica, MPI-IS", en: "Haptic Intelligence Department, MPI-IS" },
    tags: ["bio", "magnetic", "accessibility"] },
  { name: "Gunther Richter", where: { es: "CSF Materials, MPI-IS", en: "Materials CSF, MPI-IS" },
    tags: ["bio", "magnetic", "accessibility"] },
  { name: "Robert Faulkner", where: { es: "CSF Robotics, MPI-IS", en: "Robotics CSF, MPI-IS" },
    tags: ["accessibility", "TAMP-OS"] }
];

/* Divulgación: un solo párrafo */
window.OUTREACH = {
  es: "Hago divulgación de ciencia de materiales para públicos no especialistas, sobre todo estudiantes de preparatoria y universidad. Desarrollo animaciones interactivas y materiales visuales que explican técnicas de fabricación y caracterización a nanoescala, doy pláticas y talleres, y colaboro en visitas y programas que acercan a estudiantes a la investigación.",
  en: "I do materials science outreach for non-specialist audiences, especially high-school and university students. I develop interactive animations and visual materials that explain nanoscale fabrication and characterization techniques, give talks and workshops, and contribute to visits and programs that bring students closer to research."
};

/* icon: scholar | orcid | github | linkedin | institute */
window.LINKS = [
  { name: "Google Scholar", icon: "scholar", url: "https://scholar.google.com/citations?user=GEeZ_gwAAAAJ&hl=es" },
  { name: "ORCID", icon: "orcid", url: "https://orcid.org/0009-0001-7689-1896" },
  { name: "GitHub", icon: "github", url: "https://github.com/nagova/" },
  { name: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/nagova/" },
  { name: "CSF Materials", icon: "institute", url: "https://is.mpg.de/materials" }
];

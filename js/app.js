/* ==========================================================================
   EPP INDUSTRIAL TULUÁ — APP MULTI-PÁGINA, PDF EN NUEVA PESTAÑA Y MODO OSCURO
   ========================================================================== */

const WHATSAPP_NUMBER = '573175852934';
const THEME_STORAGE_KEY = 'epp_tulua_theme';

const FALLBACK_SVG = (label) =>
  `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="220" viewBox="0 0 300 220">
      <rect width="300" height="220" rx="14" fill="#FFF7E6"/>
      <circle cx="150" cy="84" r="34" fill="#FFB100"/>
      <path d="M150 64l17 8v11c0 12-7 20-17 24-10-4-17-12-17-24V72l17-8z" fill="#111111"/>
      <text x="150" y="152" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#111111" text-anchor="middle">${label.slice(0, 26)}</text>
      <text x="150" y="172" font-family="Arial, sans-serif" font-size="11" fill="#666666" text-anchor="middle">EPP Industrial Tuluá</text>
    </svg>`
  )}`;

const IMG = {
  /* 12 imágenes originales (1 por categoría) */
  gafas: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/GAFAS-SEGURIDAD-INDUSTRIAL.jpg',
  casco: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/CASCO-SEGURIDAD-INDUSTRIAL.jpg',
  auditiva: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/AUDIFONOS-SEGURIDAD-INDUSTRIAL.jpg',
  respiratoria: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/RESPIRADORES-SEGURIDAD-INDUSTRIAL.jpg',
  guantes: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/GUANTES-SEGURIDAD-INDUSTRIAL.jpg',
  botas: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/BOTAS-SEGURIDAD-INDUSTRIAL.jpg',
  arnes: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/ARNES-SEGURIDAD-INDUSTRIAL.jpg',
  careta: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/CARETA-SEGURIDAD-INDUSTRIAL.jpg',
  traje: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/TRAJE-SEGURIDAD-INDUSTRIAL.jpg',
  faja: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/FAJAS-SEGURIDAD.png',
  botiquin: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/BOTIQUIN-SEGURIDAD.jpg',
  senalizacion: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/SENALIZACION-SEGURIDAD-INDUSTRIAL.jpg',

  /* 14 imágenes únicas por producto adicional (estudio fondo blanco) */
  gafaOscura: 'img/gafa-oscura.jpg',
  gafaAf: 'img/gafa-af.jpg',
  monogafa: 'img/monogafa-hermetica.jpg',
  gafaAmbar: 'img/gafa-ambar.jpg',
  gafaEspejada: 'img/gafa-espejada.jpg',
  cascoTipo2: 'img/casco-tipo2.jpg',
  cascoVentilado: 'img/casco-ventilado.jpg',
  orejeraCasco: 'img/orejera-casco.svg',
  mascarillaN95: 'img/mascarilla-n95.jpg',
  guanteAnticorte: 'img/guante-anticorte.jpg',
  botaPvc: 'img/bota-pvc.jpg',
  eslingaY: 'img/eslinga-y.jpg',
  caretaSoldar: 'img/careta-soldar.jpg',
  overolTyvek: 'img/overol-tyvek.jpg'
};

const CATEGORIES = [
  { id: 'craneal', name: 'Protección de cabeza', brand: 'ARMADURA', brandClass: 'armadura', image: IMG.casco },
  { id: 'auditiva', name: 'Protección auditiva', brand: 'STEELPRO', brandClass: 'steelpro', image: IMG.auditiva },
  { id: 'visual', name: 'Protección visual', brand: 'SOSEGA', brandClass: 'sosega', image: IMG.gafas },
  { id: 'facial', name: 'Protección facial', brand: 'SOSEGA', brandClass: 'sosega', image: IMG.careta },
  { id: 'respiratoria', name: 'Protección respiratoria', brand: '3M', brandClass: '3m', image: IMG.respiratoria },
  { id: 'manual', name: 'Protección manual', brand: 'STEELPRO', brandClass: 'steelpro', image: IMG.guantes },
  { id: 'corporal', name: 'Protección corporal', brand: 'DUPONT', brandClass: 'dupont', image: IMG.traje },
  { id: 'calzado', name: 'Protección calzado', brand: 'WESTLAND', brandClass: 'westland', image: IMG.botas },
  { id: 'alturas', name: 'Protección de alturas', brand: 'ARSEG', brandClass: 'arseg', image: IMG.arnes },
  { id: 'sacrolumbar', name: 'Protección sacrolumbar', brand: 'ARSEG', brandClass: 'arseg', image: IMG.faja },
  { id: 'auxilios', name: 'Primeros auxilios', brand: 'EPPIT', brandClass: 'eppit', image: IMG.botiquin },
  { id: 'senalizacion', name: 'Línea señalización', brand: 'EPPIT', brandClass: 'eppit', image: IMG.senalizacion }
];

const HOME_SERVICES = [
  {
    name: 'Soldadura',
    price: 135000,
    unit: 'kit',
    cover: true,
    image: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/SOLDADURA-SEGURIDAD-INDUSTRIAL.jpg'
  },
  {
    name: 'Recarga de extintores',
    price: 45000,
    unit: 'recarga',
    cover: false,
    image: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/EXTINTOR-SEGURIDAD.jpg'
  },
  {
    name: 'Asesoría e implantación en SG-SST',
    price: 480000,
    unit: 'servicio',
    cover: true,
    image: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/Asesoria-STT.jpg'
  },
  {
    name: 'Curso de alturas',
    price: 180000,
    unit: 'persona',
    cover: true,
    image: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/CURSO-ALTURAS-1024x692.jpg'
  },
  {
    name: 'Certificación de equipos de alturas',
    price: 55000,
    unit: 'equipo',
    cover: false,
    image: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/EQUIPO-ALTURAS.jpg'
  }
];

const SUPPLIERS = [
  { name: 'Armadura', src: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/7-150x150.jpg' },
  { name: 'Sosega', src: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/9-150x150.jpg' },
  { name: '3M', src: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/11-150x150.jpg' },
  { name: 'Protecta', src: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/6-150x150.jpg' },
  { name: 'Hypertherm', src: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/EPP-LOGO1-13.png' },
  { name: 'Petzl', src: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/EPP-LOGO1-05.png' },
  { name: 'DeWalt', src: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/EPP-LOGO1-06.png' },
  { name: 'Parker', src: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/EPP-LOGO1-07.png' },
  { name: 'Bosch', src: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/EPP-LOGO1-08.png' },
  { name: 'DeltaPlus', src: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/EPP-LOGO1-09.png' },
  { name: 'Weiler', src: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/EPP-LOGO1-10.png' },
  { name: 'ESAB', src: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/EPP-LOGO1-11.png' },
  { name: 'Tweco', src: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/EPP-LOGO1-12.png' },
  { name: 'Stanley', src: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/EPP-LOGO1-16.png' },
  { name: 'Steelpro', src: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/EPP-LOGO1-14.png' },
  { name: 'Inweld', src: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/EPP-LOGO1-15.png' }
];

/* Todos los productos tienen su propia imagen única */
const PRODUCTS = [
  /* ==================== PROTECCIÓN VISUAL (6 imágenes únicas) ==================== */
  {
    id: 'gafa-classic-clara-sosega',
    category: 'visual',
    name: 'GAFA CLASSIC SENCILLA CLARA SIN ANTIEMPAÑANTE SOSEGA',
    brand: 'SOSEGA',
    brandClass: 'sosega',
    cert: 'Certificación ANSI Z87.1',
    price: 12500,
    unit: 'c/u',
    image: IMG.gafas,
    description:
      'Las gafas Classic clara ofrecen protección frontal y lateral contra impactos moderados, chispas, partículas y rayos ultravioleta. Cuentan con lentes antirrayaduras, pueden utilizarse sobre lentes recetados y permiten ventilación continua.',
    specs: [
      'Material del lente: policarbonato óptico de alta resistencia.',
      'Protección lateral integrada con ventilación indirecta.',
      'Compatibles como sobrelente sobre gafas formuladas.',
      'Filtro UV 99.9% según norma ANSI Z87.1.'
    ]
  },
  {
    id: 'gafa-classic-oscura-sosega',
    category: 'visual',
    name: 'GAFA CLASSIC OSCURA ANTIRRAYADURA CON FILTRO UV SOSEGA',
    brand: 'SOSEGA',
    brandClass: 'sosega',
    cert: 'Certificación ANSI Z87.1',
    price: 14500,
    unit: 'c/u',
    image: IMG.gafaOscura,
    description:
      'Gafa de seguridad con lente oscuro humo ideal para trabajos a la intemperie y alta exposición solar. Reduce el deslumbramiento protegiendo contra partículas proyectadas e impactos moderados.',
    specs: [
      'Lente oscuro humo con tratamiento antirrayadura.',
      'Bloqueo de radiación UV al 99.9%.',
      'Diseño envolvente liviano para jornadas prolongadas.'
    ]
  },
  {
    id: 'gafa-antiempanante-af-sosega',
    category: 'visual',
    name: 'GAFA DE SEGURIDAD CLARA CON ANTIEMPAÑANTE AF SOSEGA',
    brand: 'SOSEGA',
    brandClass: 'sosega',
    cert: 'Certificación ANSI Z87.1+',
    price: 18900,
    unit: 'c/u',
    image: IMG.gafaAf,
    description:
      'Diseñada para ambientes húmedos o con cambios bruscos de temperatura. Su recubrimiento antiempañante mantiene una visión nítida sin sacrificar la resistencia al impacto.',
    specs: [
      'Recubrimiento antiempañante (Anti-Fog) y antirrayadura.',
      'Puente nasal suave de silicona antideslizante.',
      'Patillas ergonómicas flexibles de ajuste seguro.'
    ]
  },
  {
    id: 'monogafa-hermetica-sosega',
    category: 'visual',
    name: 'MONOGAFA DE SEGURIDAD SELLO HERMÉTICO ANTIEMPAÑANTE SOSEGA',
    brand: 'SOSEGA',
    brandClass: 'sosega',
    cert: 'Certificación ANSI Z87.1 D3/D4',
    price: 29500,
    unit: 'c/u',
    image: IMG.monogafa,
    description:
      'Monogafa en PVC flexible con ventilación indirecta y banda elástica graduable. Protege contra salpicaduras de líquidos químicos, polvo fino y partículas en suspensión.',
    specs: [
      'Cuerpo en PVC suave que sella cómodamente al rostro.',
      'Apta para uso simultáneo con respiradores media cara.',
      'Lente panorámico de policarbonato antiempañante.'
    ]
  },
  {
    id: 'gafa-ambar-baja-luz-steelpro',
    category: 'visual',
    name: 'GAFA LENTE ÁMBAR ALTA DEFINICIÓN BAJA LUMINOSIDAD STEELPRO',
    brand: 'STEELPRO',
    brandClass: 'steelpro',
    cert: 'Certificación ANSI Z87.1',
    price: 16500,
    unit: 'c/u',
    image: IMG.gafaAmbar,
    description:
      'Lente color ámbar que incrementa el contraste visual en zonas de poca iluminación, bodegas, túneles o trabajos nocturnos, ofreciendo protección frontal y lateral.',
    specs: [
      'Mejora la visibilidad y contraste en entornos con baja luz.',
      'Policarbonato liviano resistente a impactos de alta velocidad.',
      'Tratamiento antiestático y filtro UV.'
    ]
  },
  {
    id: 'gafa-indoor-outdoor-3m',
    category: 'visual',
    name: 'GAFA ESPEJADA INDOOR / OUTDOOR PROTECCIÓN UV 3M',
    brand: '3M',
    brandClass: '3m',
    cert: 'Certificación ANSI Z87.1-2020',
    price: 24000,
    unit: 'c/u',
    image: IMG.gafaEspejada,
    description:
      'Gafa espejada versátil para operarios que transitan continuamente entre interiores y exteriores. Reduce el brillo solar sin oscurecer la vista en espacios cerrados.',
    specs: [
      'Lente espejado claro de transición interior/exterior.',
      'Patillas con tecnología de difusión de presión.',
      'Peso ultraliviano de solo 22 gramos.'
    ]
  },

  /* ==================== PROTECCIÓN DE CABEZA (3 imágenes únicas) ==================== */
  {
    id: 'casco-dielectrico-armadura',
    category: 'craneal',
    name: 'CASCO DE SEGURIDAD TIPO I CLASE E CON RATCHET ARMADURA',
    brand: 'ARMADURA',
    brandClass: 'armadura',
    cert: 'Certificación ANSI Z89.1 / NTC 1523',
    price: 38000,
    unit: 'c/u',
    image: IMG.casco,
    description:
      'Casco dieléctrico fabricado en polietileno de alta densidad (HDPE) con suspensión de 4 puntos y ajuste tipo ratchet. Resiste tensiones eléctricas de hasta 20.000 voltios.',
    specs: [
      'Tipo I Clase E (dieléctrico hasta 20.000 V).',
      'Suspensión textil con perilla ratchet y banda antisudor.',
      'Ranuras laterales universales para protectores auditivos y caretas.'
    ]
  },
  {
    id: 'casco-tipo-2-alturas-armadura',
    category: 'craneal',
    name: 'CASCO TIPO II PARA TRABAJO EN ALTURAS CON BARBUQUEJO ARMADURA',
    brand: 'ARMADURA',
    brandClass: 'armadura',
    cert: 'Certificación ANSI Z89.1 Tipo II',
    price: 78000,
    unit: 'c/u',
    image: IMG.cascoTipo2,
    description:
      'Casco con protección contra impactos superiores y laterales, equipado con espuma interna de poliestireno y barbuquejo de 4 puntos certificado para trabajo seguro en alturas.',
    specs: [
      'Absorción de energía en impactos frontales, laterales y traseros.',
      'Barbuquejo de 4 puntos con mentonera siliconada.',
      'Ideal para construcción, telecomunicaciones y rescate.'
    ]
  },
  {
    id: 'casco-ventilado-obra-steelpro',
    category: 'craneal',
    name: 'CASCO DE SEGURIDAD VENTILADO TIPO I CLASE C STEELPRO',
    brand: 'STEELPRO',
    brandClass: 'steelpro',
    cert: 'Certificación ANSI Z89.1 Clase C',
    price: 44000,
    unit: 'c/u',
    image: IMG.cascoVentilado,
    description:
      'Casco liviano con rejillas superiores de ventilación que disminuyen la acumulación de calor en climas cálidos como el Valle del Cauca.',
    specs: [
      'Diseño ergonómico con ventilación superior continua.',
      'Ajuste por cremallera (ratchet) de fácil manejo con guantes.',
      'Disponible en amarillo, blanco, azul, rojo y verde.'
    ]
  },

  /* ==================== PROTECCIÓN AUDITIVA (2 imágenes únicas) ==================== */
  {
    id: 'orejera-copa-dielectrica-steelpro',
    category: 'auditiva',
    name: 'PROTECTOR AUDITIVO TIPO COPA DIELÉCTRICO NRR 27 dB STEELPRO',
    brand: 'STEELPRO',
    brandClass: 'steelpro',
    cert: 'Certificación ANSI S3.19',
    price: 45000,
    unit: 'c/u',
    image: IMG.auditiva,
    description:
      'Orejera de diadema acolchada sin componentes metálicos expuestos, diseñada para atenuar niveles altos de ruido en plantas industriales y obras civiles.',
    specs: [
      'Nivel de reducción de ruido (NRR): 27 dB.',
      'Copas en ABS de alto impacto con almohadillas reemplazables.',
      'Construcción 100% dieléctrica.'
    ]
  },
  {
    id: 'orejera-acoplable-casco-3m',
    category: 'auditiva',
    name: 'PROTECTOR AUDITIVO TIPO COPA ACOPLABLE A CASCO 3M',
    brand: '3M',
    brandClass: '3m',
    cert: 'Certificación ANSI S3.19 / EN 352',
    price: 68000,
    unit: 'par',
    image: IMG.orejeraCasco,
    description:
      'Orejeras de acople universal para cascos de seguridad con 3 posiciones de descanso y alta atenuación para entornos de ruido continuo.',
    specs: [
      'Compatible con ranura estándar de cascos Armadura y Steelpro.',
      'NRR de 25 dB con sellado uniforme y cómodo.',
      'Fácil pivoteo a posición de descanso cuando no se usa.'
    ]
  },

  /* ==================== PROTECCIÓN RESPIRATORIA (2 imágenes únicas) ==================== */
  {
    id: 'respirador-media-cara-3m',
    category: 'respiratoria',
    name: 'RESPIRADOR MEDIA CARA SILICONA SERIE 6200 + FILTROS 3M',
    brand: '3M',
    brandClass: '3m',
    cert: 'Certificación NIOSH P100',
    price: 89000,
    unit: 'kit',
    image: IMG.respiratoria,
    description:
      'Respirador reutilizable media cara en elastómero hipoalergénico compatible con cartuchos para vapores orgánicos, gases ácidos y filtros de partículas.',
    specs: [
      'Válvula de exhalación Cool Flow que reduce calor y humedad.',
      'Ajuste de arnés de cabeza de 4 puntos de fácil colocación.',
      'Incluye par de filtros P100 o cartuchos según necesidad.'
    ]
  },
  {
    id: 'mascarilla-n95-caja-3m',
    category: 'respiratoria',
    name: 'RESPIRADOR DESECHABLE N95 MATERIAL PARTICULADO (CAJA x20) 3M',
    brand: '3M',
    brandClass: '3m',
    cert: 'Certificación NIOSH N95',
    price: 64000,
    unit: 'caja x20',
    image: IMG.mascarillaN95,
    description:
      'Mascarillas con eficiencia de filtración mínima del 95% frente a polvos, neblinas y partículas no aceitosas en obra, carpintería y agroindustria.',
    specs: [
      'Clip nasal metálico moldeable con espuma interna suave.',
      'Doble banda elástica de sujeción firme.',
      'Presentación económica en caja por 20 unidades.'
    ]
  },

  /* ==================== PROTECCIÓN MANUAL (2 imágenes únicas) ==================== */
  {
    id: 'guante-vaqueta-reforzado-steelpro',
    category: 'manual',
    name: 'GUANTE DE VAQUETA INGENIERO REFORZADO EN PALMA STEELPRO',
    brand: 'STEELPRO',
    brandClass: 'steelpro',
    cert: 'Certificación EN 388',
    price: 22000,
    unit: 'par',
    image: IMG.guantes,
    description:
      'Fabricado en cuero vaqueta suave y resistente para manipulación de herramientas, cargas pesadas, metalmecánica y mantenimiento industrial.',
    specs: [
      'Cuero natural flexible de gran durabilidad.',
      'Refuerzo en palma y puño elastizado de ajuste cómodo.',
      'Alta resistencia al desgarro y punción.'
    ]
  },
  {
    id: 'guante-anticorte-nivel5-steelpro',
    category: 'manual',
    name: 'GUANTE ANTICORTE NIVEL 5 RECUBIERTO EN POLIURETANO STEELPRO',
    brand: 'STEELPRO',
    brandClass: 'steelpro',
    cert: 'Certificación EN 388:2016',
    price: 18500,
    unit: 'par',
    image: IMG.guanteAnticorte,
    description:
      'Tejido en fibra HPPE de alta resistencia al corte con palma recubierta en poliuretano que ofrece excelente agarre en seco y manipulación precisa.',
    specs: [
      'Resistencia máxima al corte y abrasión en manejo de láminas y vidrio.',
      'Dorso ventilado que evita sudoración excesiva.',
      'Tallas disponibles: S, M, L y XL.'
    ]
  },

  /* ==================== PROTECCIÓN CALZADO (2 imágenes únicas) ==================== */
  {
    id: 'bota-dielectrica-composite-westland',
    category: 'calzado',
    name: 'BOTA DE SEGURIDAD DIELÉCTRICA PUNTERA COMPOSITE WESTLAND',
    brand: 'WESTLAND',
    brandClass: 'westland',
    cert: 'Certificación ASTM F2413 / NTC 2396',
    price: 145000,
    unit: 'par',
    image: IMG.botas,
    description:
      'Bota industrial en cuero graso hidrofugado con puntera de composite liviana (200 Joules), suela bidensidad antideslizante y protección dieléctrica.',
    specs: [
      'Suela resistente a hidrocarburos, aceites y abrasión.',
      'Puntera no metálica que no transmite frío ni electricidad.',
      'Tallas disponibles del 35 al 45.'
    ]
  },
  {
    id: 'bota-pvc-puntera-acero-westland',
    category: 'calzado',
    name: 'BOTA CAÑA ALTA PVC IMPERMEABLE PUNTERA DE ACERO WESTLAND',
    brand: 'WESTLAND',
    brandClass: 'westland',
    cert: 'Certificación ASTM F2413',
    price: 68000,
    unit: 'par',
    image: IMG.botaPvc,
    description:
      'Bota 100% impermeable inyectada en PVC de alta flexibilidad con labrado antideslizante para labores húmedas, agricultura, lavado y construcción.',
    specs: [
      'Puntera de acero resistente a impacto y compresión.',
      'Forro interno textil de secado rápido.',
      'Suela de gran tracción sobre barro y superficies lisas.'
    ]
  },

  /* ==================== PROTECCIÓN DE ALTURAS (2 imágenes únicas) ==================== */
  {
    id: 'arnes-4-argollas-arseg',
    category: 'alturas',
    name: 'ARNÉS MULTIPROPÓSITO CUERPO COMPLETO 4 ARGOLLAS ARSEG',
    brand: 'ARSEG',
    brandClass: 'arseg',
    cert: 'Certificación ANSI Z359.11 / Res. 4272',
    price: 240000,
    unit: 'und',
    image: IMG.arnes,
    description:
      'Arnés en reata de poliéster de alta tenacidad con 4 argollas en D (dorsal, pectoral y 2 laterales de posicionamiento) y testigo de impacto.',
    specs: [
      'Capacidad máxima con herramientas: 140 kg (310 lb).',
      'Herrajes en acero forjado con resistencia de 5.000 lbf.',
      'Incluye etiqueta protegida con trazabilidad para inspección anual.'
    ]
  },
  {
    id: 'eslinga-y-absorbedor-arseg',
    category: 'alturas',
    name: 'ESLINGA EN Y CON ABSORBEDOR DE ENERGÍA GANCHOS 2¼" ARSEG',
    brand: 'ARSEG',
    brandClass: 'arseg',
    cert: 'Certificación ANSI Z359.13',
    price: 165000,
    unit: 'und',
    image: IMG.eslingaY,
    description:
      'Eslinga doble terminal con paquete absorbedor de energía que reduce la fuerza de detención de caída por debajo de 900 lbf. Longitud máxima de 1.80 metros.',
    specs: [
      'Dos ganchos estructureros de doble seguro (apertura 2¼").',
      'Reata resistente a abrasión y rayos UV.',
      'Apta para desplazamiento 100% conectado en estructuras.'
    ]
  },

  /* ==================== PROTECCIÓN FACIAL (2 imágenes únicas) ==================== */
  {
    id: 'careta-esmerilar-sosega',
    category: 'facial',
    name: 'CARETA PARA ESMERILAR VISOR POLICARBONATO + CABEZAL SOSEGA',
    brand: 'SOSEGA',
    brandClass: 'sosega',
    cert: 'Certificación ANSI Z87.1+',
    price: 42000,
    unit: 'c/u',
    image: IMG.careta,
    description:
      'Protector facial completo con visor transparente de policarbonato ribeteado y cabezal graduable con ratchet para esmerilado, corte y manejo de sustancias.',
    specs: [
      'Visor intercambiable de alta claridad óptica.',
      'Cabezal ergonómico con ajuste de altura y circunferencia.',
      'Protección contra salpicaduras y proyección de partículas.'
    ]
  },
  {
    id: 'careta-soldar-fotosensible-sosega',
    category: 'facial',
    name: 'CARETA PARA SOLDAR FOTOSENSIBLE AUTOMÁTICA DIN 9-13 SOSEGA',
    brand: 'SOSEGA',
    brandClass: 'sosega',
    cert: 'Certificación ANSI Z87.1 / EN 379',
    price: 135000,
    unit: 'c/u',
    image: IMG.caretaSoldar,
    description:
      'Careta electrónica con celda solar y oscurecimiento automático en milisegundos, diseñada para procesos de soldadura MIG, TIG y electrodo revestido.',
    specs: [
      'Regulación externa de sombra DIN 9 a DIN 13 y modo esmeril.',
      'Carcasa en poliamida resistente al calor y chispas.',
      'Cabezal acolchado con perilla de ajuste rápido.'
    ]
  },

  /* ==================== PROTECCIÓN CORPORAL (2 imágenes únicas) ==================== */
  {
    id: 'traje-impermeable-pvc-industrial',
    category: 'corporal',
    name: 'TRAJE IMPERMEABLE INDUSTRIAL 2 PIEZAS PVC AMARILLO REFLECTIVO',
    brand: 'EPPIT',
    brandClass: 'eppit',
    cert: 'Norma Alta Visibilidad Industrial',
    price: 62000,
    unit: 'und',
    image: IMG.traje,
    description:
      'Conjunto de chaqueta con capucha y pantalón en PVC calibre industrial con costuras termoselladas y bandas reflectivas para labores bajo lluvia.',
    specs: [
      '100% impermeable con refuerzo en zonas de mayor desgaste.',
      'Cinta reflectiva de 2 pulgadas en pecho, espalda y piernas.',
      'Ideal para obra civil, agroindustria y brigadas.'
    ]
  },
  {
    id: 'overol-tyvek-dupont',
    category: 'corporal',
    name: 'OVEROL DESECHABLE CON CAPUCHA PROTECCIÓN QUÍMICA TYVEK DUPONT',
    brand: 'DUPONT',
    brandClass: 'dupont',
    cert: 'Certificación EN ISO 13982 Tipo 5/6',
    price: 58000,
    unit: 'und',
    image: IMG.overolTyvek,
    description:
      'Traje protector transpirable en fibra de polietileno de alta densidad contra partículas finas, polvos peligrosos y salpicaduras leves de químicos y pinturas.',
    specs: [
      'Cremallera frontal con solapa autoadhesiva de sellado.',
      'Elástico en capucha, puños, cintura y tobillos.',
      'Tallas disponibles: M, L, XL y XXL.'
    ]
  },

  /* ==================== PROTECCIÓN SACROLUMBAR ==================== */
  {
    id: 'faja-lumbar-ergonomica-arseg',
    category: 'sacrolumbar',
    name: 'FAJA SACROLUMBAR ERGONÓMICA CON TIRANTES Y VARILLAS ARSEG',
    brand: 'ARSEG',
    brandClass: 'arseg',
    cert: 'Ergonomía Laboral Industrial',
    price: 48000,
    unit: 'und',
    image: IMG.faja,
    description:
      'Faja elástica con soporte lumbar rígido, doble banda de ajuste en velcro y tirantes graduables para labores de levantamiento y manipulación de cargas.',
    specs: [
      '4 varillas estabilizadoras posteriores antideformables.',
      'Banda elástica transpirable de ajuste cómodo.',
      'Tallas disponibles: S, M, L, XL y XXL.'
    ]
  },

  /* ==================== PRIMEROS AUXILIOS ==================== */
  {
    id: 'botiquin-tipo-a-dotado',
    category: 'auxilios',
    name: 'BOTIQUÍN TIPO A DOTADO REGLAMENTARIO RES. 0705',
    brand: 'EPPIT',
    brandClass: 'eppit',
    cert: 'Resolución 0705 / SG-SST',
    price: 95000,
    unit: 'kit',
    image: IMG.botiquin,
    description:
      'Botiquín portátil o de pared completamente dotado con insumos médicos vigentes y registro INVIMA para empresas, comercios y vehículos.',
    specs: [
      'Incluye gasas, vendas elásticas, antisépticos, guantes y tijera trauma.',
      'Estuche en lona resistente o gabinete metálico.',
      'Cumple requisitos de inspección SG-SST.'
    ]
  },

  /* ==================== LÍNEA SEÑALIZACIÓN ==================== */
  {
    id: 'cono-vial-reflectivo-70cm',
    category: 'senalizacion',
    name: 'CONO VIAL FLEXIBLE PVC 70 CM CON CUELLO REFLECTIVO',
    brand: 'EPPIT',
    brandClass: 'eppit',
    cert: 'Norma NTC 1461 / INVÍAS',
    price: 34000,
    unit: 'und',
    image: IMG.senalizacion,
    description:
      'Cono de señalización en PVC flexible de alta visibilidad con base pesada antivuelco y collarín reflectivo grado ingeniería para obra y tránsito.',
    specs: [
      'Color naranja fluorescente con protección UV.',
      'Base cuadrada estable resistente al viento.',
      'Complementable con señalética fotoluminiscente y cinta de peligro.'
    ]
  }
];

/* ==========================================================================
   ESTADO Y UTILIDADES
   ========================================================================== */
const copFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0
});

function formatCOP(value) {
  return copFormatter.format(value || 0);
}

function normalizeText(str) {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function buildWhatsAppLink(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

const state = {
  search: '',
  sort: 'featured'
};

/* ==========================================================================
   MODO OSCURO PERSISTENTE ENTRE TODAS LAS PANTALLAS
   ========================================================================== */
const MOON_ICON = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const SUN_ICON = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  document.querySelectorAll('.theme-toggle-btn').forEach((btn) => {
    btn.innerHTML = isDark ? SUN_ICON : MOON_ICON;
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    btn.title = isDark ? 'Modo claro' : 'Modo oscuro';
  });
}

function initThemeToggle() {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));

  document.querySelectorAll('.theme-toggle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      localStorage.setItem(THEME_STORAGE_KEY, next);
      applyTheme(next);
    });
  });
}

/* ==========================================================================
   POPUP EXACTO DEL FIGMA (ÉXITO Y ERROR)
   ========================================================================== */
function showFigmaAlert(title, message, options = {}) {
  const { type = 'success', autoCloseMs = 5500 } = options;
  const stack = document.getElementById('figmaAlertStack');
  if (!stack) return;
  const box = document.createElement('div');
  box.className = `figma-alert-box${type === 'error' ? ' figma-alert-box--error' : ''}`;
  box.setAttribute('role', type === 'error' ? 'alert' : 'status');
  box.innerHTML = `
    <button type="button" class="figma-alert-close" aria-label="Cerrar aviso">×</button>
    <h4>${title}</h4>
    <p>${message}</p>
  `;
  const removeBox = () => {
    box.style.opacity = '0';
    box.style.transform = 'translateY(-8px)';
    box.style.transition = 'all 0.2s ease';
    setTimeout(() => box.remove(), 220);
  };
  box.querySelector('.figma-alert-close').addEventListener('click', removeBox);
  stack.appendChild(box);
  if (autoCloseMs > 0) setTimeout(removeBox, autoCloseMs);
}

/* ==========================================================================
   GENERADOR DE PDF REAL (PDF 1.4 NATIVO) + VISUALIZACIÓN EN NUEVA PESTAÑA + ERROR
   ========================================================================== */
function encodePdfWinAnsi(text) {
  let out = '';
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if (text[i] === '\\' || text[i] === '(' || text[i] === ')') {
      out += '\\' + text[i];
    } else if (code >= 32 && code <= 126) {
      out += text[i];
    } else if (code >= 160 && code <= 255) {
      out += '\\' + code.toString(8).padStart(3, '0');
    } else if (code === 8211 || code === 8212) {
      out += '-';
    } else if (code === 8226) {
      out += '*';
    } else {
      out += ' ';
    }
  }
  return out;
}

function wrapPdfLines(text, maxChars) {
  const words = (text || '').split(/\s+/);
  const lines = [];
  let current = '';
  words.forEach((word) => {
    if (!current) {
      current = word;
    } else if ((current + ' ' + word).length <= maxChars) {
      current += ' ' + word;
    } else {
      lines.push(current);
      current = word;
    }
  });
  if (current) lines.push(current);
  return lines;
}

function buildProductPdfBlob(product) {
  if (!product || !product.name) {
    throw new Error('Datos del producto incompletos para generar el PDF.');
  }

  const ops = [];
  // Franja superior amarilla de marca (#FFB100 -> 1.0 0.694 0.0)
  ops.push('1 0.694 0 rg 0 755 612 87 re f');
  // Título del encabezado
  ops.push('0.08 0.07 0.03 rg');
  ops.push('BT /F2 18 Tf 48 805 Td (EPP INDUSTRIAL TULUA) Tj ET');
  ops.push('BT /F1 11 Tf 48 784 Td (FICHA TECNICA OFICIAL DE PRODUCTO) Tj ET');
  ops.push(`BT /F2 12 Tf 470 795 Td (${encodePdfWinAnsi(product.brand)}) Tj ET`);

  // Título del producto
  let y = 716;
  const titleLines = wrapPdfLines(product.name, 48);
  ops.push('0.05 0.05 0.05 rg');
  titleLines.forEach((line) => {
    ops.push(`BT /F2 16 Tf 48 ${y} Td (${encodePdfWinAnsi(line)}) Tj ET`);
    y -= 22;
  });

  // Caja de certificación y precio
  y -= 10;
  ops.push(`1 0.969 0.902 rg 48 ${y - 44} 516 50 re f`);
  ops.push(`0.949 0.788 0.42 RG 1 w 48 ${y - 44} 516 50 re S`);
  ops.push('0.08 0.08 0.08 rg');
  ops.push(`BT /F2 11 Tf 62 ${y - 14} Td (${encodePdfWinAnsi('Norma / Certificacion: ' + product.cert)}) Tj ET`);
  const priceText = `Precio referencial de mercado: ${formatCOP(product.price).replace(/\u00A0/g, ' ')} COP (${product.unit})`;
  ops.push(`BT /F1 11 Tf 62 ${y - 32} Td (${encodePdfWinAnsi(priceText)}) Tj ET`);
  y -= 74;

  // Descripción
  ops.push('0.08 0.08 0.08 rg');
  ops.push(`BT /F2 13 Tf 48 ${y} Td (Descripcion general) Tj ET`);
  y -= 20;
  ops.push('0.2 0.2 0.2 rg');
  wrapPdfLines(product.description, 82).forEach((line) => {
    ops.push(`BT /F1 11 Tf 48 ${y} Td (${encodePdfWinAnsi(line)}) Tj ET`);
    y -= 16;
  });

  // Especificaciones técnicas
  y -= 18;
  ops.push('0.08 0.08 0.08 rg');
  ops.push(`BT /F2 13 Tf 48 ${y} Td (Especificaciones y caracteristicas) Tj ET`);
  y -= 20;
  ops.push('0.2 0.2 0.2 rg');
  (product.specs || []).forEach((spec) => {
    wrapPdfLines('- ' + spec, 80).forEach((line) => {
      ops.push(`BT /F1 11 Tf 54 ${y} Td (${encodePdfWinAnsi(line)}) Tj ET`);
      y -= 16;
    });
    y -= 4;
  });

  // Línea separadora y pie de página con dirección única
  ops.push('0.85 0.83 0.78 RG 1 w 48 110 m 564 110 l S');
  ops.push('0.08 0.08 0.08 rg');
  ops.push('BT /F2 11 Tf 48 90 Td (EPP Industrial Tulua - Tu seguridad en nuestras manos) Tj ET');
  ops.push('0.35 0.35 0.35 rg');
  ops.push(`BT /F1 10 Tf 48 72 Td (${encodePdfWinAnsi('Direccion: Cra. 27 A No. 34 - 18, Barrio Av. Cali - Tulua, Valle')}) Tj ET`);
  ops.push('BT /F1 10 Tf 48 56 Td (WhatsApp / Tel: +57 317 585 2934  |  Correo: eppindustrialtulua@gmail.com) Tj ET');
  ops.push('BT /F1 9 Tf 48 40 Td (Instagram: @eppindustrialtulua  |  Facebook: /eppindustrialtulua) Tj ET');

  const streamContent = ops.join('\n');

  // Construcción binaria estándar PDF 1.4 con tabla xref exacta
  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach((obj) => {
    offsets.push(pdf.length);
    pdf += obj;
  });

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const bytes = new Uint8Array(pdf.length);
  for (let i = 0; i < pdf.length; i++) {
    bytes[i] = pdf.charCodeAt(i) & 0xff;
  }
  return new Blob([bytes], { type: 'application/pdf' });
}

function openProductPdfInNewTab(product) {
  try {
    if (typeof Blob === 'undefined' || typeof URL === 'undefined' || !URL.createObjectURL) {
      throw new Error('Tu navegador no soporta la visualización de archivos PDF generados.');
    }

    const pdfBlob = buildProductPdfBlob(product);
    if (!pdfBlob || pdfBlob.size === 0) {
      throw new Error('El archivo PDF no se pudo generar correctamente.');
    }

    const pdfUrl = URL.createObjectURL(pdfBlob);
    const pdfWindow = window.open(pdfUrl, '_blank');

    if (!pdfWindow || pdfWindow.closed || typeof pdfWindow.closed === 'undefined') {
      URL.revokeObjectURL(pdfUrl);
      showFigmaAlert(
        '¡No pudimos visualizar el PDF!',
        'Tu navegador bloqueó la nueva pestaña o no pudo abrir el visor de PDF. Permite las ventanas emergentes e inténtalo nuevamente.',
        { type: 'error', autoCloseMs: 7500 }
      );
      return false;
    }

    try {
      pdfWindow.opener = null;
    } catch {}

    showFigmaAlert(
      '¡Ficha técnica lista en PDF!',
      `Abrimos la ficha técnica en PDF de ${product.name} en una nueva pestaña.`,
      { type: 'success', autoCloseMs: 4500 }
    );

    setTimeout(() => URL.revokeObjectURL(pdfUrl), 300000);
    return true;
  } catch (err) {
    showFigmaAlert(
      '¡Error al visualizar la ficha técnica!',
      'No fue posible abrir el archivo PDF en este momento. Por favor intenta nuevamente o solicítala por WhatsApp.',
      { type: 'error', autoCloseMs: 7500 }
    );
    return false;
  }
}

/* ==========================================================================
   COMPONENTES GLOBALES COMPARTIDOS (Alertas Figma y Botón Flotante WhatsApp)
   ========================================================================== */
function injectGlobalUI() {
  const html = `
    <div class="figma-alert-stack" id="figmaAlertStack" aria-live="polite"></div>

    <a
      href="${buildWhatsAppLink('Hola EPP Industrial Tuluá, necesito asesoría sobre sus elementos de protección personal.')}"
      target="_blank"
      rel="noopener noreferrer"
      class="wa-float-figma"
      aria-label="Escribir por WhatsApp a EPP Industrial Tuluá"
    >
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
      </svg>
    </a>
  `;
  document.body.insertAdjacentHTML('beforeend', html);
}

/* ==========================================================================
   PÁGINA PRINCIPAL (index.html)
   ========================================================================== */
function initHomePage() {
  const linesGrid = document.getElementById('homeLinesGrid');
  if (linesGrid) {
    linesGrid.innerHTML = CATEGORIES.map((cat) => {
      const items = PRODUCTS.filter((p) => p.category === cat.id);
      const minPrice = items.length ? Math.min(...items.map((p) => p.price)) : 0;
      return `
        <a href="categoria.html?cat=${cat.id}" class="circle-item" aria-label="Ver productos de ${cat.name}">
          <div class="circle-frame">
            <img
              src="${cat.image}"
              alt="${cat.name}"
              loading="lazy"
              onerror="this.onerror=null; this.src='${FALLBACK_SVG(cat.name)}';"
            />
          </div>
          <span class="circle-label">${cat.name}</span>
          <span class="circle-price-hint">Desde ${formatCOP(minPrice)}</span>
        </a>
      `;
    }).join('');
  }

  const srvRow3 = document.getElementById('homeServicesRow3');
  const srvRow2 = document.getElementById('homeServicesRow2');
  const renderCircleService = (srv) => `
    <a href="contacto.html?tema=${encodeURIComponent(srv.name)}" class="circle-item" aria-label="Consultar sobre ${srv.name}">
      <div class="circle-frame ${srv.cover ? 'circle-frame--cover' : ''}">
        <img
          src="${srv.image}"
          alt="${srv.name}"
          loading="lazy"
          onerror="this.onerror=null; this.src='${FALLBACK_SVG(srv.name)}';"
        />
      </div>
      <span class="circle-label">${srv.name}</span>
      <span class="circle-price-hint">Desde ${formatCOP(srv.price)}</span>
    </a>
  `;

  if (srvRow3) srvRow3.innerHTML = HOME_SERVICES.slice(0, 3).map(renderCircleService).join('');
  if (srvRow2) srvRow2.innerHTML = HOME_SERVICES.slice(3, 5).map(renderCircleService).join('');

  const suppliersGrid = document.getElementById('homeSuppliersGrid');
  if (suppliersGrid) {
    suppliersGrid.innerHTML = SUPPLIERS.map(
      (sup) => `
      <div class="supplier-logo-box">
        <img
          src="${sup.src}"
          alt="Proveedor ${sup.name}"
          loading="lazy"
          onerror="this.onerror=null; this.parentElement.innerHTML='<span style=&quot;font-size:0.78rem;font-weight:800;color:#444;&quot;>${sup.name}</span>';"
        />
      </div>
    `
    ).join('');
  }
}

/* ==========================================================================
   CATEGORÍAS DE PRODUCTOS (categorias.html)
   ========================================================================== */
function initCategoriesPage() {
  const grid = document.getElementById('categoriesGrid');
  if (!grid) return;

  grid.innerHTML = CATEGORIES.map((cat) => {
    const itemsInCat = PRODUCTS.filter((p) => p.category === cat.id);
    const minPrice = Math.min(...itemsInCat.map((p) => p.price));
    return `
      <a href="categoria.html?cat=${cat.id}" class="figma-card" aria-label="Ver categoría ${cat.name}">
        <div class="card-image-stage">
          <img
            class="product-photo"
            src="${cat.image}"
            alt="${cat.name}"
            loading="lazy"
            onerror="this.onerror=null; this.src='${FALLBACK_SVG(cat.name)}';"
          />
          <span class="brand-mark brand-mark--${cat.brandClass}">${cat.brand}</span>
        </div>
        <h2 class="category-card-title">${cat.name}</h2>
        <span class="category-card-meta">${itemsInCat.length} producto${itemsInCat.length === 1 ? '' : 's'} • Desde ${formatCOP(minPrice)}</span>
      </a>
    `;
  }).join('');
}

/* ==========================================================================
   PRODUCTOS POR CATEGORÍA (categoria.html)
   ========================================================================== */
function renderCategoryProducts(activeCat) {
  const grid = document.getElementById('categoryProductsGrid');
  if (!grid) return;

  const q = normalizeText(state.search.trim());
  let list = activeCat === 'all' ? [...PRODUCTS] : PRODUCTS.filter((p) => p.category === activeCat);

  if (q) {
    list = list.filter((p) =>
      normalizeText(`${p.name} ${p.brand} ${p.cert} ${p.description}`).includes(q)
    );
  }

  if (state.sort === 'price-asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (state.sort === 'price-desc') {
    list.sort((a, b) => b.price - a.price);
  }

  const counter = document.getElementById('categoryCountLabel');
  if (counter) {
    counter.textContent = `${list.length} producto${list.length === 1 ? '' : 's'} disponible${list.length === 1 ? '' : 's'}`;
  }

  if (list.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; background:var(--surface-white); padding:44px 20px; border-radius:16px; border:1px solid var(--border-card);">
        <h3 style="margin-bottom:8px;">No encontramos productos con ese criterio</h3>
        <p style="color:var(--text-muted); margin-bottom:16px;">Prueba con otra palabra o cambia de categoría.</p>
        <button type="button" class="btn-figma btn-figma-sm" id="resetCatSearch">Ver todos</button>
      </div>
    `;
    document.getElementById('resetCatSearch')?.addEventListener('click', () => {
      state.search = '';
      const input = document.getElementById('catSearchInput');
      if (input) input.value = '';
      renderCategoryProducts(activeCat);
    });
    return;
  }

  grid.innerHTML = list
    .map(
      (p) => `
      <article class="figma-card">
        <div class="card-image-stage">
          <img
            class="product-photo"
            src="${p.image}"
            alt="${p.name}"
            loading="lazy"
            onerror="this.onerror=null; this.src='${FALLBACK_SVG(p.name)}';"
          />
          <span class="brand-mark brand-mark--${p.brandClass}">${p.brand}</span>
        </div>
        <h2 class="product-card-title">${p.name}</h2>
        <div class="product-card-price">${formatCOP(p.price)} <span>/ ${p.unit}</span></div>
        <div class="product-card-actions">
          <a href="producto.html?id=${p.id}" class="btn-figma btn-figma-sm">Ver producto</a>
        </div>
      </article>
    `
    )
    .join('');
}

function initCategoryPage() {
  const grid = document.getElementById('categoryProductsGrid');
  if (!grid) return;

  const params = new URLSearchParams(window.location.search);
  const catId = params.get('cat') || 'visual';
  const catObj = CATEGORIES.find((c) => c.id === catId);
  const activeCat = catObj ? catObj.id : 'all';

  const titleEl = document.getElementById('categoryTitle');
  const crumbEl = document.getElementById('categoryBreadcrumb');
  const catSelect = document.getElementById('categoryFilterSelect');

  if (titleEl) titleEl.textContent = catObj ? catObj.name : 'Todos los productos';
  if (crumbEl) crumbEl.textContent = catObj ? catObj.name : 'Todos los productos';
  document.title = `${catObj ? catObj.name : 'Catálogo'} | EPP Industrial Tuluá`;

  if (catSelect) {
    catSelect.innerHTML =
      `<option value="all">Todas las categorías</option>` +
      CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('');
    catSelect.value = activeCat;
    catSelect.addEventListener('change', (e) => {
      const next = e.target.value;
      const nextObj = CATEGORIES.find((c) => c.id === next);
      if (titleEl) titleEl.textContent = nextObj ? nextObj.name : 'Todos los productos';
      if (crumbEl) crumbEl.textContent = nextObj ? nextObj.name : 'Todos los productos';
      renderCategoryProducts(next);
    });
  }

  const searchInput = document.getElementById('catSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      renderCategoryProducts(catSelect ? catSelect.value : activeCat);
    });
  }

  const sortSelect = document.getElementById('catSortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderCategoryProducts(catSelect ? catSelect.value : activeCat);
    });
  }

  renderCategoryProducts(activeCat);
}

/* ==========================================================================
   DETALLE DE PRODUCTO (producto.html — VISOR PDF EN NUEVA PESTAÑA + ERROR)
   ========================================================================== */
function initProductDetailPage() {
  const container = document.getElementById('productDetailRoot');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const prodId = params.get('id') || 'gafa-classic-clara-sosega';
  const product = PRODUCTS.find((p) => p.id === prodId) || PRODUCTS[0];
  const catObj = CATEGORIES.find((c) => c.id === product.category);

  document.title = `${product.name} | EPP Industrial Tuluá`;

  const catCrumb = document.getElementById('detailCatCrumb');
  const prodCrumb = document.getElementById('detailProdCrumb');
  if (catCrumb && catObj) {
    catCrumb.textContent = catObj.name;
    catCrumb.href = `categoria.html?cat=${catObj.id}`;
  }
  if (prodCrumb) prodCrumb.textContent = product.name;

  container.innerHTML = `
    <div class="detail-visual">
      <img
        src="${product.image}"
        alt="${product.name}"
        onerror="this.onerror=null; this.src='${FALLBACK_SVG(product.name)}';"
      />
      <span class="brand-mark brand-mark--${product.brandClass} detail-brand-mark">${product.brand}</span>
    </div>

    <div class="detail-info">
      <h1>${product.name}</h1>
      <p class="detail-description">${product.description}</p>

      <div class="cert-pill">
        <span class="cert-dot" aria-hidden="true"></span>
        <span>${product.cert}</span>
      </div>

      <div class="detail-price-bar">
        <div class="detail-price-main">
          <strong>${formatCOP(product.price)}</strong>
          <span>Precio referencial de mercado (${product.unit} • COP)</span>
        </div>
      </div>

      <div class="detail-cta-group">
        <button type="button" class="btn-figma btn-figma-lg" id="downloadTechSheetBtn">
          Ver ficha técnica (PDF)
        </button>
      </div>
    </div>
  `;

  document.getElementById('downloadTechSheetBtn').addEventListener('click', () => {
    openProductPdfInNewTab(product);
  });

  const relatedGrid = document.getElementById('relatedProductsGrid');
  if (relatedGrid) {
    const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);
    const list = related.length > 0 ? related : PRODUCTS.slice(0, 3);
    relatedGrid.innerHTML = list
      .map(
        (p) => `
        <article class="figma-card">
          <div class="card-image-stage">
            <img class="product-photo" src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.onerror=null; this.src='${FALLBACK_SVG(p.name)}';" />
            <span class="brand-mark brand-mark--${p.brandClass}">${p.brand}</span>
          </div>
          <h3 class="product-card-title">${p.name}</h3>
          <div class="product-card-price">${formatCOP(p.price)} <span>/ ${p.unit}</span></div>
          <div class="product-card-actions">
            <a href="producto.html?id=${p.id}" class="btn-figma btn-figma-sm">Ver producto</a>
          </div>
        </article>
      `
      )
      .join('');
  }
}

/* ==========================================================================
   CONTACTO (contacto.html)
   ========================================================================== */
function initContactPage() {
  const form = document.getElementById('figmaContactForm');
  if (!form) return;

  const msgInput = document.getElementById('fMessage');
  const params = new URLSearchParams(window.location.search);
  const tema = params.get('tema');
  if (tema && msgInput) {
    msgInput.value = `Hola, deseo recibir información y disponibilidad sobre: ${tema}.`;
  }

  document.getElementById('copyEmailBtn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('eppindustrialtulua@gmail.com');
    } catch {}
    showFigmaAlert('Correo copiado', 'eppindustrialtulua@gmail.com fue copiado al portapapeles.', {
      type: 'success',
      autoCloseMs: 3000
    });
  });

  const nameInput = document.getElementById('fName');
  const emailInput = document.getElementById('fEmail');
  const errName = document.getElementById('errName');
  const errEmail = document.getElementById('errEmail');
  const errMsg = document.getElementById('errMessage');

  function validateField(input, errEl, checkFn, emptyMsg, invalidMsg) {
    const val = input.value.trim();
    if (!val) {
      input.classList.add('has-error');
      errEl.textContent = emptyMsg;
      errEl.classList.add('visible');
      return false;
    }
    if (checkFn && !checkFn(val)) {
      input.classList.add('has-error');
      errEl.textContent = invalidMsg;
      errEl.classList.add('visible');
      return false;
    }
    input.classList.remove('has-error');
    errEl.classList.remove('visible');
    return true;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  [nameInput, emailInput, msgInput].forEach((el) => {
    el.addEventListener('input', () => {
      el.classList.remove('has-error');
      if (el === nameInput) errName.classList.remove('visible');
      if (el === emailInput) errEmail.classList.remove('visible');
      if (el === msgInput) errMsg.classList.remove('visible');
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const okName = validateField(nameInput, errName, (v) => v.length >= 2, 'Este campo es obligatorio', 'Ingresa un nombre válido.');
    const okEmail = validateField(emailInput, errEmail, (v) => emailRegex.test(v), 'Este campo es obligatorio', 'Ingresa un correo electrónico válido.');
    const okMsg = validateField(msgInput, errMsg, (v) => v.length >= 5, 'Este campo es obligatorio', 'Escribe un mensaje más detallado.');

    if (!okName || !okEmail || !okMsg) {
      showFigmaAlert(
        '¡No pudimos enviar tu solicitud!',
        'Verifica tu información e inténtalo nuevamente.',
        { type: 'error' }
      );
      return;
    }

    showFigmaAlert(
      '¡Gracias por contactarnos!',
      'Hemos recibido tu mensaje. Nos comunicaremos contigo a través de tu correo electrónico en un plazo de 1 a 3 días hábiles.',
      { type: 'success' }
    );
    form.reset();
  });

  document.getElementById('sendContactWhatsAppBtn')?.addEventListener('click', () => {
    const okName = validateField(nameInput, errName, (v) => v.length >= 2, 'Este campo es obligatorio', 'Ingresa un nombre válido.');
    const okEmail = validateField(emailInput, errEmail, (v) => emailRegex.test(v), 'Este campo es obligatorio', 'Ingresa un correo electrónico válido.');
    const okMsg = validateField(msgInput, errMsg, (v) => v.length >= 5, 'Este campo es obligatorio', 'Escribe un mensaje más detallado.');

    if (!okName || !okEmail || !okMsg) {
      showFigmaAlert(
        '¡No pudimos enviar tu solicitud!',
        'Verifica tu información e inténtalo nuevamente.',
        { type: 'error' }
      );
      return;
    }
    const text = `Hola EPP Industrial Tuluá:\n• Nombre: ${nameInput.value.trim()}\n• Correo: ${emailInput.value.trim()}\n\nMensaje:\n${msgInput.value.trim()}`;
    window.open(buildWhatsAppLink(text), '_blank', 'noopener,noreferrer');
  });
}

/* ==========================================================================
   BOLETÍN DE PROMOCIONES
   ========================================================================== */
function initNewsletter() {
  const form = document.getElementById('figmaNewsletterForm');
  if (!form) return;

  const input = document.getElementById('newsletterEmail');
  const errEl = document.getElementById('newsletterError');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  input.addEventListener('input', () => {
    input.classList.remove('has-error');
    errEl.classList.remove('visible');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value.trim();
    if (!val) {
      input.classList.add('has-error');
      errEl.textContent = 'Este campo es obligatorio';
      errEl.classList.add('visible');
      showFigmaAlert('¡No pudimos enviar tu solicitud!', 'Verifica tu información e inténtalo nuevamente.', {
        type: 'error'
      });
      return;
    }
    if (!emailRegex.test(val)) {
      input.classList.add('has-error');
      errEl.textContent = 'Ingresa un correo electrónico válido.';
      errEl.classList.add('visible');
      showFigmaAlert('¡No pudimos enviar tu solicitud!', 'Verifica tu información e inténtalo nuevamente.', {
        type: 'error'
      });
      return;
    }

    showFigmaAlert(
      '¡Gracias por suscribirte!',
      `Hemos registrado ${val} en el boletín de promociones de EPP Industrial Tuluá.`,
      { type: 'success' }
    );
    form.reset();
  });
}

/* ==========================================================================
   BOOTSTRAP GLOBAL
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  injectGlobalUI();
  initThemeToggle();
  initHomePage();
  initCategoriesPage();
  initCategoryPage();
  initProductDetailPage();
  initContactPage();
  initNewsletter();

  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav && mobileBtn) {
      mobileNav.classList.remove('open');
      mobileBtn.setAttribute('aria-expanded', 'false');
    }
  });
});

/* ==========================================================================
   EPP INDUSTRIAL TULUÁ — APP MULTI-PÁGINA FIEL AL FIGMA "ENTREGA 2 EPPIT"
   ========================================================================== */

const WHATSAPP_NUMBER = '573175852934';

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
  senalizacion: 'https://eppindustrialtulua.com/wp-content/uploads/2022/02/SENALIZACION-SEGURIDAD-INDUSTRIAL.jpg'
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
    name: 'Asesoría e implantación en SG - SST',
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

const PRODUCTS = [
  /* ==================== PROTECCIÓN VISUAL (6 referencias, 1ª exacta al Figma) ==================== */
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
      'Las gafas Classic clara ofrecen protección frontal y lateral contra impactos moderados, chispas, partículas y rayos ultravioleta. Las Gafas Classic cuentan con lentes antirayaduras, permiten ser utilizadas sobre lentes recetados, además permiten ventilación.',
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
    name: 'GAFA CLASSIC OSCURA ANTIRAYADURA CON FILTRO UV SOSEGA',
    brand: 'SOSEGA',
    brandClass: 'sosega',
    cert: 'Certificación ANSI Z87.1',
    price: 14500,
    unit: 'c/u',
    image: IMG.gafas,
    description:
      'Gafa de seguridad con lente oscuro ideal para trabajos a la intemperie y alta exposición solar. Reduce el deslumbramiento protegiendo contra partículas proyectadas e impactos moderados.',
    specs: [
      'Lente oscuro humo con tratamiento antirayadura.',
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
    image: IMG.gafas,
    description:
      'Diseñada para ambientes húmedos o con cambios bruscos de temperatura. Su recubrimiento antiempañante mantiene una visión nítida sin sacrificar la resistencia al impacto.',
    specs: [
      'Recubrimiento antiempañante (Anti-Fog) y antirayadura.',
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
    image: IMG.gafas,
    description:
      'Monogafa en PVC flexible con válvula de ventilación indirecta y banda elástica graduable. Protege contra salpicaduras de líquidos químicos, polvo fino y partículas.',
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
    image: IMG.gafas,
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
    image: IMG.gafas,
    description:
      'Gafa espejada versátil para operarios que transitan continuamente entre interiores y exteriores. Reduce el brillo sin oscurecer en espacios cerrados.',
    specs: [
      'Lente espejado claro de transición interior/exterior.',
      'Patillas con tecnología de difusión de presión.',
      'Peso ultraliviano de solo 22 gramos.'
    ]
  },

  /* ==================== PROTECCIÓN CRANEAL (ARMADURA) ==================== */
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
      'Casco dieléctrico fabricado en polietileno de alta densidad (HDPE) con suspensión de 4 puntos y ajuste tipo ratchet. Resiste tensiones eléctricas hasta 20.000 voltios.',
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
    image: IMG.casco,
    description:
      'Casco con protección contra impactos superiores y laterales, equipado con espuma interna de poliestireno y barbuquejo de 4 puntos certificado para trabajo en alturas.',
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
    image: IMG.casco,
    description:
      'Casco liviano con rejillas superiores de ventilación que disminuyen la acumulación de calor en climas cálidos como el Valle del Cauca.',
    specs: [
      'Diseño ergonómico con ventilación superior continua.',
      'Ajuste por cremallera (ratchet) de fácil manejo con guantes.',
      'Disponible en amarillo, blanco, azul, rojo y verde.'
    ]
  },

  /* ==================== PROTECCIÓN AUDITIVA ==================== */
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
    image: IMG.auditiva,
    description:
      'Orejeras de acople universal para cascos de seguridad con 3 posiciones de descanso y alta atenuación para entornos de ruido continuo.',
    specs: [
      'Compatible con ranura estándar de cascos Armadura y Steelpro.',
      'NRR de 25 dB con sellado uniforme y cómodo.',
      'Fácil pivoteo a posición de descanso cuando no se usa.'
    ]
  },

  /* ==================== PROTECCIÓN RESPIRATORIA ==================== */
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
    image: IMG.respiratoria,
    description:
      'Mascarillas con eficiencia de filtración mínima del 95% frente a polvos, neblinas y partículas no aceitosas en obra, carpintería y agroindustria.',
    specs: [
      'Clip nasal metálico moldeable con espuma interna suave.',
      'Doble banda elástica de sujeción firme.',
      'Presentación económica en caja por 20 unidades.'
    ]
  },

  /* ==================== PROTECCIÓN MANUAL ==================== */
  {
    id: 'guante-anticorte-nivel5-steelpro',
    category: 'manual',
    name: 'GUANTE ANTICORTE NIVEL 5 RECUBIERTO EN POLIURETANO STEELPRO',
    brand: 'STEELPRO',
    brandClass: 'steelpro',
    cert: 'Certificación EN 388:2016',
    price: 18500,
    unit: 'par',
    image: IMG.guantes,
    description:
      'Tejido en fibra HPPE de alta resistencia al corte con palma recubierta en poliuretano que ofrece excelente agarre en seco y manipulación precisa.',
    specs: [
      'Resistencia máxima al corte y abrasión en manejo de láminas y vidrio.',
      'Dorso ventilado que evita sudoración excesiva.',
      'Tallas disponibles: S, M, L y XL.'
    ]
  },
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

  /* ==================== PROTECCIÓN CALZADO ==================== */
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
    image: IMG.botas,
    description:
      'Bota 100% impermeable inyectada en PVC de alta flexibilidad con labrado antideslizante para labores húmedas, agricultura, lavado y construcción.',
    specs: [
      'Puntera de acero resistente a impacto y compresión.',
      'Forro interno textil de secado rápido.',
      'Suela de gran tracción sobre barro y superficies lisas.'
    ]
  },

  /* ==================== PROTECCIÓN DE ALTURAS ==================== */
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
    image: IMG.arnes,
    description:
      'Eslinga doble terminal con paquete absorbedor de energía que reduce la fuerza de detención de caída por debajo de 900 lbf. Longitud máxima de 1.80 metros.',
    specs: [
      'Dos ganchos estructureros de doble seguro (apertura 2¼").',
      'Reata resistente a abrasión y rayos UV.',
      'Apta para desplazamiento 100% conectado en estructuras.'
    ]
  },

  /* ==================== PROTECCIÓN FACIAL ==================== */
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
    image: IMG.careta,
    description:
      'Careta electrónica con celda solar y oscurecimiento automático en milisegundos, diseñada para procesos de soldadura MIG, TIG y electrodo revestido.',
    specs: [
      'Regulación externa de sombra DIN 9 a DIN 13 y modo esmeril.',
      'Carcasa en poliamida resistente al calor y chispas.',
      'Cabezal acolchado con perilla de ajuste rápido.'
    ]
  },

  /* ==================== PROTECCIÓN CORPORAL ==================== */
  {
    id: 'overol-tyvek-dupont',
    category: 'corporal',
    name: 'OVEROL DESECHABLE CON CAPUCHA PROTECCIÓN QUÍMICA TYVEK DUPONT',
    brand: 'DUPONT',
    brandClass: 'dupont',
    cert: 'Certificación EN ISO 13982 Tipo 5/6',
    price: 58000,
    unit: 'und',
    image: IMG.traje,
    description:
      'Traje protector transpirable en fibra de polietileno de alta densidad contra partículas finas, polvos peligrosos y salpicaduras leves de químicos y pinturas.',
    specs: [
      'Cremallera frontal con solapa autoadhesiva de sellado.',
      'Elástico en capucha, puños, cintura y tobillos.',
      'Tallas disponibles: M, L, XL y XXL.'
    ]
  },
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
   POPUP EXACTO DEL FIGMA #1 (CREMA CON BOTÓN X)
   ========================================================================== */
function showFigmaAlert(title, message, autoCloseMs = 5500) {
  const stack = document.getElementById('figmaAlertStack');
  if (!stack) return;
  const box = document.createElement('div');
  box.className = 'figma-alert-box';
  box.setAttribute('role', 'status');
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
   DESCARGA REAL DE FICHA TÉCNICA (BOTÓN DEL FIGMA #2)
   ========================================================================== */
function downloadTechSheet(product) {
  const htmlDoc = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Ficha Técnica - ${product.name}</title>
  <style>
    body { font-family: Arial, sans-serif; color: #111; max-width: 760px; margin: 36px auto; padding: 0 20px; line-height: 1.6; }
    .head { background: #FFB100; padding: 20px 24px; border-radius: 12px; display: flex; justify-content: space-between; align-items: center; }
    .head h1 { font-size: 18px; margin: 0; color: #111; }
    .badge { display: inline-block; border: 1px solid #FFB100; background: #FFF7E6; padding: 6px 14px; border-radius: 999px; font-weight: bold; font-size: 13px; margin: 12px 0; }
    .box { background: #F8F7F3; border: 1px solid #E5E0D5; border-radius: 12px; padding: 20px; margin-top: 20px; }
    ul { padding-left: 20px; }
    .footer { margin-top: 30px; font-size: 13px; color: #555; border-top: 1px solid #DDD; padding-top: 14px; }
  </style>
</head>
<body>
  <div class="head">
    <h1>EPP INDUSTRIAL TULUÁ — FICHA TÉCNICA</h1>
    <strong>${product.brand}</strong>
  </div>
  <h2>${product.name}</h2>
  <div class="badge">● ${product.cert}</div>
  <p><strong>Precio referencial de mercado:</strong> ${formatCOP(product.price)} COP (${product.unit})</p>
  <div class="box">
    <h3>Descripción del producto</h3>
    <p>${product.description}</p>
    <h3>Especificaciones técnicas</h3>
    <ul>${product.specs.map((s) => `<li>${s}</li>`).join('')}</ul>
  </div>
  <div class="footer">
    <strong>EPP Industrial Tuluá — Tu seguridad en nuestras manos</strong><br />
    Cra. 27 A No. 34-18, Barrio Av. Cali • Tuluá, Valle del Cauca<br />
    WhatsApp / Tel: +57 317 585 2934 • Correo: eppindustrialtulua@gmail.com
  </div>
</body>
</html>`;

  const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ficha-tecnica-${product.id}.html`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);

  showFigmaAlert(
    '¡Ficha técnica descargada!',
    `Se descargó la ficha técnica oficial de ${product.name} (${product.cert}).`
  );
}

/* ==========================================================================
   COMPONENTES GLOBALES COMPARTIDOS (Alertas Figma y Botón WhatsApp)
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
   PÁGINA PRINCIPAL (index.html — DISEÑO EXACTO DE LOS SCREENSHOTS CON INFO REAL)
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
   PANTALLA 1: CATEGORÍAS DE PRODUCTOS (categorias.html — FIGMA #4)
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
        <span class="category-card-meta">${itemsInCat.length} productos • Desde ${formatCOP(minPrice)}</span>
      </a>
    `;
  }).join('');
}

/* ==========================================================================
   PANTALLA 2: PRODUCTOS POR CATEGORÍA (categoria.html — FIGMA #3)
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
      <div style="grid-column:1/-1; text-align:center; background:#FFFFFF; padding:44px 20px; border-radius:16px;">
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
   PANTALLA 3: DETALLE DE PRODUCTO (producto.html — FIGMA #2)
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
          Descarga la ficha técnica
        </button>
      </div>
    </div>
  `;

  document.getElementById('downloadTechSheetBtn').addEventListener('click', () => {
    downloadTechSheet(product);
  });

  // Productos relacionados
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
   PANTALLA 4: CONTACTO + FORMULARIO DE AYUDA + POPUPS (contacto.html)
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

  // Botón copiar correo
  document.getElementById('copyEmailBtn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('eppindustrialtulua@gmail.com');
    } catch {}
    showFigmaAlert('Correo copiado', 'eppindustrialtulua@gmail.com fue copiado al portapapeles.', 3000);
  });

  // Validación exacta al Figma #5 + Popups exactos del Figma #1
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
        'Verifica tu información e inténtalo nuevamente.'
      );
      return;
    }

    showFigmaAlert(
      '¡Gracias por contactarnos!',
      'Hemos recibido tu mensaje. Nos comunicaremos contigo a través de tu correo electrónico en un plazo de 1 a 3 días hábiles.'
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
        'Verifica tu información e inténtalo nuevamente.'
      );
      return;
    }
    const text = `Hola EPP Industrial Tuluá:\n• Nombre: ${nameInput.value.trim()}\n• Correo: ${emailInput.value.trim()}\n\nMensaje:\n${msgInput.value.trim()}`;
    window.open(buildWhatsAppLink(text), '_blank', 'noopener,noreferrer');
  });
}

/* ==========================================================================
   BOLETÍN DE PROMOCIONES (FIGMA #5 INFERIOR)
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
      showFigmaAlert('¡No pudimos enviar tu solicitud!', 'Verifica tu información e inténtalo nuevamente.');
      return;
    }
    if (!emailRegex.test(val)) {
      input.classList.add('has-error');
      errEl.textContent = 'Ingresa un correo electrónico válido.';
      errEl.classList.add('visible');
      showFigmaAlert('¡No pudimos enviar tu solicitud!', 'Verifica tu información e inténtalo nuevamente.');
      return;
    }

    showFigmaAlert(
      '¡Gracias por suscribirte!',
      `Hemos registrado ${val} en el boletín de promociones de EPP Industrial Tuluá.`
    );
    form.reset();
  });
}

/* ==========================================================================
   BOOTSTRAP GLOBAL
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  injectGlobalUI();
  initHomePage();
  initCategoriesPage();
  initCategoryPage();
  initProductDetailPage();
  initContactPage();
  initNewsletter();

  // Menú móvil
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

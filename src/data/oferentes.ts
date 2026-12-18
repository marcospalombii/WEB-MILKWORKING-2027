export type OferenteRubro =
  | 'Producción primaria de leche – Tambo'
  | 'Procesamiento de leche – Industria';

export type OferenteCategory = 'Todos' | OferenteRubro;

export const RUBRO_TAMBO: OferenteRubro =
  'Producción primaria de leche – Tambo';
export const RUBRO_INDUSTRIA: OferenteRubro =
  'Procesamiento de leche – Industria';

export const OFERENTE_RUBROS: readonly OferenteRubro[] = [
  RUBRO_TAMBO,
  RUBRO_INDUSTRIA,
] as const;

export const OFERENTE_CATEGORIES: readonly OferenteCategory[] = [
  'Todos',
  RUBRO_TAMBO,
  RUBRO_INDUSTRIA,
] as const;

export interface OferenteCompany {
  id: string;
  numero: number;
  empresa: string;
  descripcion: string;
  webUrl?: string;
  webLabel?: string;
  categories: OferenteRubro[];
  logoSrc?: string;
  logoFileName?: string;
  logoScale?: number;
}

interface RawOferenteRecord {
  numero: number;
  empresa: string;
  tambo: boolean;
  industria: boolean;
  webRaw: string;
  descripcion: string;
  logoFile?: string;
}

const logoModules = import.meta.glob<string>(
  '../assets/logo_oferentes/*.{png,svg,webp,jpg,jpeg}',
  {
    eager: true,
    import: 'default',
  },
);

const LOGO_SCALE_OVERRIDES: Record<string, number> = {
  'Monge.png': 0.72,
};

const LOGO_BY_FILE_NAME = new Map<string, string>(
  Object.entries(logoModules).map(([path, src]) => [
    path.split('/').pop() ?? path,
    src,
  ]),
);

function parseWeb(raw: string): { webUrl?: string; webLabel?: string } {
  const cleaned = raw.trim();
  if (!cleaned || cleaned === '—' || cleaned === '-') return {};

  const webUrl = /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;
  const webLabel = cleaned
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/\/+$/, '');

  return { webUrl, webLabel };
}

function sanitizeDescription(raw: string): string {
  const cleaned = raw.trim();
  if (!cleaned || cleaned === '—' || cleaned === '-') return '';
  return cleaned;
}

const RAW_OFERENTES: readonly RawOferenteRecord[] = [
  {
    numero: 1,
    empresa: 'MAXIMO BAUDUCCO SACIF E I',
    tambo: true,
    industria: true,
    webRaw: 'https://bauduccosa.com.ar/',
    descripcion: 'Placa intercambiadoras de calor / Tanques refrigeradores',
    logoFile: 'Bauducco.png',
  },
  {
    numero: 2,
    empresa: 'CHIALVO S.A.',
    tambo: false,
    industria: true,
    webRaw: 'https://www.chialvoaceros.com.ar/',
    descripcion:
      'Accesorios y caños de acero inoxidable / Válvulas y sistemas de conducción de fluidos',
    logoFile: 'Chialvo.png',
  },
  {
    numero: 3,
    empresa: 'INDARGOM S.R.L.',
    tambo: true,
    industria: true,
    webRaw: 'https://indargom.com/',
    descripcion:
      'Equipamiento p/producción de leche (sist. de alimentación, equipo de ordeño, extractores, placa intercambiadoras de calor, tanques refrigeradores, otros)',
    logoFile: 'Indargom.png',
  },
  {
    numero: 4,
    empresa: 'ARGENTINO CIPOLATTI S.A. - PEON',
    tambo: true,
    industria: false,
    webRaw: 'https://www.ventapeon.com.ar/',
    descripcion: 'Electrocercas rurales p/manejo de rodeos',
    logoFile: 'Peon.png',
  },
  {
    numero: 5,
    empresa: 'FRAUTSCHI SACIFIA',
    tambo: false,
    industria: true,
    webRaw: 'https://frautschi.com.ar/',
    descripcion:
      'Válvulas y sistemas de conducción de fluidos / Unidad de limpieza CIP',
    logoFile: 'Frautschi.png',
  },
  {
    numero: 6,
    empresa: 'SIMES S.A.',
    tambo: false,
    industria: true,
    webRaw: 'https://simes-sa.com.ar/',
    descripcion:
      'Equipamiento p/procesamiento de dulce de leche / Equipamiento p/procesamiento de yogurt / Equipamiento p/procesamiento de helados',
    logoFile: 'Simes_logo_blanco.png',
  },
  {
    numero: 7,
    empresa: 'DESINMEC INGENIERIA S.A.',
    tambo: false,
    industria: true,
    webRaw: 'https://desinmec.com/',
    descripcion: 'Envasado / Finales de línea (empaque, paletizado y envoltura)',
    logoFile: 'Desinmec.png',
  },
  {
    numero: 8,
    empresa: 'INDALAC ARGENTINA S.A.',
    tambo: true,
    industria: true,
    webRaw: '',
    descripcion: 'Productos de higiene',
    logoFile: 'Indalac.png',
  },
  {
    numero: 9,
    empresa: 'BOMBADUR S.R.L.',
    tambo: false,
    industria: true,
    webRaw: 'https://www.bombadur.com.ar/',
    descripcion: 'Bombas p/refrigeración',
    logoFile: 'Bombadur.png',
  },
  {
    numero: 10,
    empresa: 'INTERMIA S.R.L.',
    tambo: false,
    industria: true,
    webRaw: 'https://intermia.com.ar/',
    descripcion:
      'Equipamiento p/refrigeración industrial (Bombas de recirculado, condensadores, compresores a tornillo y a pistón, separadores, evaporadores, recibidor, otros) / Cámaras frigoríficas p/almacenaje.',
    logoFile: 'Intermia.png',
  },
  {
    numero: 11,
    empresa: 'INDIV S.A.',
    tambo: true,
    industria: false,
    webRaw: 'https://indiv.com.ar/',
    descripcion:
      'Infraestructura y instalaciones para tambos (naves industriales: estructura de alma llena, reticulados, tinglados, cubiertas metálicas, hormigón, bretes, otros).',
    logoFile: 'Indiv.png',
  },
  {
    numero: 12,
    empresa: 'BESS',
    tambo: false,
    industria: true,
    webRaw: 'https://bess.com.ar/',
    descripcion: 'Equipamiento y moldes p/procesamiento de quesos',
    logoFile: 'Bess.png',
  },
  {
    numero: 13,
    empresa: 'ASEMA S.A.',
    tambo: true,
    industria: true,
    webRaw: 'https://asema.com.ar/',
    descripcion: 'Placa intercambiadoras de calor / Tanques refrigeradores',
    logoFile: 'Asem.png',
  },
  {
    numero: 14,
    empresa: 'TRATAMIENTOS EN AGUAS',
    tambo: true,
    industria: true,
    webRaw: 'https://tratamientosenaguas.com.ar/',
    descripcion: 'Serv. y equipamiento p/tratamientos de aguas',
    logoFile: 'Tratamientos_Aguas_nuevo.png',
  },
  {
    numero: 15,
    empresa: 'KUAL S.A.',
    tambo: false,
    industria: true,
    webRaw: 'https://kualsa.com/',
    descripcion: 'Moldes microperforados p/quesos',
    logoFile: 'Kual.png',
  },
  {
    numero: 16,
    empresa: 'RODEG S.A.',
    tambo: true,
    industria: false,
    webRaw: 'https://www.rodeg.com.ar/',
    descripcion: 'Equipamiento p/almacenaje y sistemas de alimentación',
    logoFile: 'Rodeg.png',
  },
  {
    numero: 17,
    empresa: 'ORDEÑADORAS LA GAVIOTA',
    tambo: true,
    industria: false,
    webRaw: 'https://la-gaviota.com.ar/',
    descripcion:
      'Equipamiento p/producción de leche (sist. de alimentación, equipo de ordeño, extractores, placa intercambiadoras de calor, otros)',
    logoFile: 'La_Gaviota.png',
  },
  {
    numero: 18,
    empresa: 'FOOD SOLUTION S.A.',
    tambo: false,
    industria: true,
    webRaw: 'https://www.fssa.com.ar/',
    descripcion: 'Cultivos lácticos / Envasado',
    logoFile: 'Food_Solutions.png',
  },
  {
    numero: 19,
    empresa: 'AFV INDUSTRIAL S.A.',
    tambo: false,
    industria: true,
    webRaw: 'https://www.afvindustrial.com/',
    descripcion: 'Equipos de aspiración, filtrado y Ventilación',
    logoFile: 'AFV_Industrial.png',
  },
  {
    numero: 20,
    empresa: 'CHAVARINI EQUIPOS S.R.L',
    tambo: false,
    industria: true,
    webRaw: 'https://www.chavariniequipos.com.ar/',
    descripcion: 'Envasado / Finales de línea (empaque, paletizado y envoltura)',
    logoFile: 'Chavarini.png',
  },
  {
    numero: 21,
    empresa: 'LCGI S.A.',
    tambo: false,
    industria: true,
    webRaw: 'https://lcgi.com.ar/',
    descripcion: 'Serv. de calibración de equipamientos p/medicion en lacteos',
    logoFile: 'CCG.png',
  },
  {
    numero: 22,
    empresa: 'PLÁSTICOS RAFAELA S.A.',
    tambo: false,
    industria: true,
    webRaw: 'https://plasticosrafaela.com/',
    descripcion:
      'Moldes microperforados p/quesos / Faceras y placas de acidificación',
    logoFile: 'Plasticos_Rafaela.png',
  },
  {
    numero: 23,
    empresa: 'PRIMO & CIA S.A.',
    tambo: false,
    industria: true,
    webRaw: 'https://primoycia.com.ar/',
    descripcion: 'Equipamiento y moldes p/procesamiento de quesos / Envasado',
    logoFile: 'Primo.png',
  },
  {
    numero: 24,
    empresa: 'LABORATORIOS BAHER S.A.',
    tambo: true,
    industria: true,
    webRaw: 'https://www.laboratoriosbaher.com.ar/',
    descripcion: 'Productos de higiene',
    logoFile: 'Baher.png',
  },
  {
    numero: 25,
    empresa: 'DIAGRAMMA S.A.',
    tambo: false,
    industria: true,
    webRaw: 'https://diagramma.com.ar/',
    descripcion: 'Cultivos lácticos',
    logoFile: 'Diagramma.png',
  },
  {
    numero: 26,
    empresa: 'MONGE Construcciones S.A.',
    tambo: false,
    industria: true,
    webRaw: 'https://mongesa.com.ar/',
    descripcion: '',
    logoFile: 'Monge.png',
  },
  {
    numero: 27,
    empresa: 'ARINCO Obras de Ingenieria',
    tambo: false,
    industria: true,
    webRaw: 'https://arinco.com.ar/',
    descripcion:
      'Ejecución de Obras Civiles, Movimiento de Suelos y Pilotaje para grandes obras Agroindustriales.',
    logoFile: 'Arinco.png',
  },
  {
    numero: 28,
    empresa: 'MAFEK.ING Tambos llave en mano',
    tambo: true,
    industria: true,
    webRaw: '',
    descripcion:
      'PROYECTOS LLAVE EN MANO DE TAMBOS E INDUSTRIAS. Ingeniería civil, industrial y ambiental. Ingeniería de Sistemas Agénticos de IA, Modelado y Ciencia de Datos para el soporte de decisiones.',
    logoFile: 'Mafek.png',
  },
  {
    numero: 29,
    empresa: 'BISIGNANO S.A.',
    tambo: false,
    industria: true,
    webRaw: 'http://bisignano.com/',
    descripcion: 'Equipamiento y moldes p/procesamiento de quesos',
    logoFile: 'Bisignano.png',
  },
  {
    numero: 30,
    empresa: 'INGENIERÍA EN TECNOLOGÍA DE ALIMENTOS S.A.',
    tambo: false,
    industria: true,
    webRaw: 'https://www.intecal.com.ar',
    descripcion:
      'Caudalímetros / Equipos de recibo y almacenamiento de leche',
    logoFile: 'INTEC.png',
  },
  {
    numero: 31,
    empresa: 'METALÚRGICA GUEMES S.A.',
    tambo: false,
    industria: true,
    webRaw: 'http://www.metalurgicaguemes.com/',
    descripcion: 'Caudalímetros p/cisternas',
    logoFile: 'Guemes.png',
  },
  {
    numero: 32,
    empresa: 'POST INGENIERIA',
    tambo: false,
    industria: true,
    webRaw: 'https://www.postingenieria.com',
    descripcion:
      'Ingeniería y obras eléctricas para la industria láctea y tambo estabulado. Incluye líneas de baja/media tensión y plantas solares.',
    logoFile: 'Post.png',
  },
  {
    numero: 33,
    empresa: 'ML-INGESOL S.A.',
    tambo: true,
    industria: true,
    webRaw: 'https://ml-ingesol.com.ar/',
    descripcion: 'Serv. y equipamientos p/eficiencia energética',
    logoFile: 'ML_Ingesol.png',
  },
];

function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const OFERENTES_DIRECTORY: readonly OferenteCompany[] =
  RAW_OFERENTES.map((item) => {
    const categories: OferenteRubro[] = [];
    if (item.tambo) categories.push(RUBRO_TAMBO);
    if (item.industria) categories.push(RUBRO_INDUSTRIA);

    const { webUrl, webLabel } = parseWeb(item.webRaw);
    const logoSrc = item.logoFile
      ? LOGO_BY_FILE_NAME.get(item.logoFile)
      : undefined;
    const logoScale = item.logoFile
      ? LOGO_SCALE_OVERRIDES[item.logoFile]
      : undefined;

    return {
      id: `${item.numero}-${slugify(item.empresa)}`,
      numero: item.numero,
      empresa: item.empresa,
      descripcion: sanitizeDescription(item.descripcion),
      webUrl,
      webLabel,
      categories,
      logoSrc,
      logoFileName: logoSrc ? item.logoFile : undefined,
      logoScale,
    };
  });

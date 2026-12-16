export type OferenteCategory =
  | 'Todos'
  | 'Procesamiento lácteo'
  | 'Tambos y producción'
  | 'Envasado y finales de línea'
  | 'Refrigeración, fluidos y agua'
  | 'Insumos, higiene y calidad'
  | 'Ingeniería e infraestructura';

export const OFERENTE_CATEGORIES: readonly OferenteCategory[] = [
  'Todos',
  'Procesamiento lácteo',
  'Tambos y producción',
  'Envasado y finales de línea',
  'Refrigeración, fluidos y agua',
  'Insumos, higiene y calidad',
  'Ingeniería e infraestructura',
] as const;

export interface OferenteContact {
  person?: string;
  email?: string;
  phone?: string;
}

export interface OferenteCompany {
  id: string;
  numero: number;
  empresa: string;
  contacto: OferenteContact;
  webUrl?: string;
  webLabel?: string;
  equipos: string[];
  categories: Exclude<OferenteCategory, 'Todos'>[];
  logoSrc?: string;
  logoFileName?: string;
  logoScale?: number;
}

interface RawOferenteRecord {
  numero: number;
  empresa: string;
  contactoRaw: string;
  webRaw: string;
  equipos: string[];
  categories: Exclude<OferenteCategory, 'Todos'>[];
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

/**
 * Explicit alias map for logo files whose filename uses an abbreviation or
 * alternate spelling compared to the company's legal name in the spreadsheet.
 */
const LOGO_ALIAS_BY_NORMALIZED_COMPANY: Record<string, string> = {
  asema: 'Asem.png',
  lcgi: 'CCG.png',
  'ingenieria en tecnologia de alimentos': 'INTEC.png',
};

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\b(sacif\s*e\s*i|sacifia|s\.?\s*a\.?|s\.?\s*r\.?\s*l\.?|cia\.?)\b/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeLogoBaseName(fileName: string): string {
  const base = fileName.replace(/\.[^.]+$/, '');
  return normalizeText(base.replace(/_(logo_blanco|nuevo)$/i, ''));
}

const LOGO_ENTRIES = Object.entries(logoModules).map(([path, src]) => {
  const fileName = path.split('/').pop() ?? path;
  return {
    fileName,
    src,
    normalized: normalizeLogoBaseName(fileName),
  };
});

function resolveLogo(
  empresa: string,
  webRaw: string,
): { src?: string; fileName?: string; scale?: number } {
  const normalizedCompany = normalizeText(empresa);

  const aliasFile = LOGO_ALIAS_BY_NORMALIZED_COMPANY[normalizedCompany];
  if (aliasFile) {
    const aliasMatch = LOGO_ENTRIES.find((entry) => entry.fileName === aliasFile);
    if (aliasMatch) {
      return {
        src: aliasMatch.src,
        fileName: aliasMatch.fileName,
        scale: LOGO_SCALE_OVERRIDES[aliasMatch.fileName],
      };
    }
  }

  // 1. Exact normalized match
  const exact = LOGO_ENTRIES.find((entry) => entry.normalized === normalizedCompany);
  if (exact) {
    return {
      src: exact.src,
      fileName: exact.fileName,
      scale: LOGO_SCALE_OVERRIDES[exact.fileName],
    };
  }

  // 2. Token / substring containment match (handles e.g. "MAXIMO BAUDUCCO" -> "bauducco", "ARGENTINO CIPOLATTI - PEON" -> "peon")
  const companyTokens = new Set(normalizedCompany.split(' ').filter(Boolean));
  const normalizedWeb = normalizeText(
    webRaw.replace(/^https?:\/\//i, '').replace(/^www\./i, '').split('/')[0] ?? '',
  );

  let bestMatch: (typeof LOGO_ENTRIES)[number] | undefined;
  let bestScore = 0;

  for (const entry of LOGO_ENTRIES) {
    const logoTokens = entry.normalized.split(' ').filter(Boolean);
    if (logoTokens.length === 0) continue;

    let score = 0;
    const allTokensInCompany = logoTokens.every(
      (token) =>
        companyTokens.has(token) ||
        normalizedCompany.includes(token) ||
        (token.length >= 4 && normalizedCompany.includes(token.slice(0, -1))),
    );

    if (allTokensInCompany) {
      score = logoTokens.join('').length + 10;
    } else if (
      entry.normalized.length >= 4 &&
      normalizedWeb.includes(entry.normalized.replace(/\s+/g, ''))
    ) {
      score = entry.normalized.length + 5;
    }

    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  if (bestMatch) {
    return {
      src: bestMatch.src,
      fileName: bestMatch.fileName,
      scale: LOGO_SCALE_OVERRIDES[bestMatch.fileName],
    };
  }

  return {};
}

function parseContact(raw: string): OferenteContact {
  if (!raw.trim()) return {};

  const parts = raw
    .split(/[;,]+/)
    .map((part) => part.trim())
    .filter(Boolean);

  let person: string | undefined;
  let email: string | undefined;
  let phone: string | undefined;

  for (const part of parts) {
    if (part.includes('@')) {
      email = part;
    } else if (/^[\d\s\-+()]{7,}$/.test(part)) {
      phone = part.replace(/\s+/g, ' ').trim();
    } else if (!person) {
      person = part;
    }
  }

  return { person, email, phone };
}

function parseWeb(raw: string): { webUrl?: string; webLabel?: string } {
  const cleaned = raw.trim();
  if (!cleaned) return {};

  const webUrl = /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;
  const webLabel = cleaned
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/\/+$/, '');

  return { webUrl, webLabel };
}

function deduplicateList(items: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const item of items) {
    const trimmed = item.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(trimmed);
    }
  }

  return result;
}

const RAW_OFERENTES: readonly RawOferenteRecord[] = [
  {
    numero: 1,
    empresa: 'MAXIMO BAUDUCCO SACIF E I',
    contactoRaw: 'Adrian Ruppen, adrianruppen@bauduccosa.com.ar, 3401-412050',
    webRaw: 'https://bauduccosa.com.ar/',
    equipos: [
      'Placa intercambiadoras de calor',
      'Tanques refrigeradores',
      'Sist. de monitoreo de parámetros de funcionamiento de los equipos y trazabilidad de la leche.',
      'Calentadores de agua',
      'Pasteurizador de leche',
      'Caudalímetros',
      'Equipos de recibo y almacenamiento de leche',
      'Pasteurizador intercambiador de calor',
      'Equipamiento p/procesamiento de leche fluida',
      'Equipamiento y moldes p/procesamiento de quesos',
      'Equipamiento p/procesamiento de dulce de leche',
      'Equipamiento p/procesamiento de yogurt',
      'Equipamiento p/procesamiento de helados',
      'Unidad de limpieza CIP',
    ],
    categories: ['Procesamiento lácteo', 'Tambos y producción'],
  },
  {
    numero: 2,
    empresa: 'CHIALVO S.A.',
    contactoRaw: 'Ezequiel Bolatti, ezequiel.bolatti@chialvo.com.ar, 3493-400669',
    webRaw: 'https://www.chialvoaceros.com.ar/',
    equipos: [
      'Accesorios y caños de acero inoxidable',
      'Válvulas y sistemas de conducción de fluidos',
    ],
    categories: ['Refrigeración, fluidos y agua'],
  },
  {
    numero: 3,
    empresa: 'INDARGOM S.R.L.',
    contactoRaw: 'Mauro Boasso; mboasso@indargom.com; 3401-524070',
    webRaw: 'https://indargom.com/',
    equipos: [
      'Equipamiento p/producción de leche (sist. de alimentación, equipo de ordeño, extractores, placa intercambiadoras de calor, tanques refrigeradores, otros)',
      'Calentadores de agua',
      'Pasteurizador de leche',
      'Equipamiento p/procesamiento de leche fluida',
      'Equipamiento y moldes p/procesamiento de quesos',
      'Equipamiento p/procesamiento de dulce de leche',
      'Equipamiento p/procesamiento de yogurt',
      'Equipamiento p/procesamiento de helados',
    ],
    categories: ['Procesamiento lácteo', 'Tambos y producción'],
  },
  {
    numero: 4,
    empresa: 'ARGENTINO CIPOLATTI S.A. - PEON',
    contactoRaw: 'Carlos Cipolatti; carloscipolatti@peon.com.ar; 3493-664128',
    webRaw: 'https://www.ventapeon.com.ar/',
    equipos: ['Electrocercas rurales p/manejo de rodeos'],
    categories: ['Tambos y producción'],
  },
  {
    numero: 5,
    empresa: 'FRAUTSCHI SACIFIA',
    contactoRaw: 'Carlos Ernesto Frautschi; ernesto@frautschi.com.ar; 3492-617176',
    webRaw: 'https://frautschi.com.ar/',
    equipos: [
      'Válvulas y sistemas de conducción de fluidos',
      'Unidad de limpieza CIP',
    ],
    categories: ['Refrigeración, fluidos y agua', 'Procesamiento lácteo'],
  },
  {
    numero: 6,
    empresa: 'SIMES S.A.',
    contactoRaw: 'Adrian Gandino; a.gandino@simes-sa.com.ar; 342-5885888',
    webRaw: 'https://simes-sa.com.ar/',
    equipos: [
      'Homogeinizador',
      'Bombas centrifugas y/o positivas',
      'Equipamiento p/procesamiento de dulce de leche',
      'Equipamiento p/procesamiento de yogurt',
      'Equipamiento p/procesamiento de helados',
    ],
    categories: ['Procesamiento lácteo', 'Refrigeración, fluidos y agua'],
  },
  {
    numero: 7,
    empresa: 'DESINMEC INGENIERIA S.A.',
    contactoRaw: 'Alejandro Javier Martinez; alejandro_martinez@desinmec.com; 3404438543',
    webRaw: 'https://desinmec.com/',
    equipos: [
      'Envasado',
      'Finales de línea (empaque, paletizado y envoltura)',
    ],
    categories: ['Envasado y finales de línea'],
  },
  {
    numero: 8,
    empresa: 'INDALAC ARGENTINA S.A.',
    contactoRaw: 'Mario Agustín Gazzola; mgazzla@hotmail.com; 342-6115855',
    webRaw: '',
    equipos: ['Productos de higiene'],
    categories: ['Insumos, higiene y calidad'],
  },
  {
    numero: 9,
    empresa: 'BOMBADUR S.R.L.',
    contactoRaw: 'Luis Adur; luisadur@bombadur.com; 11-25043344',
    webRaw: 'https://www.bombadur.com.ar/',
    equipos: ['Bombas p/refrigeración'],
    categories: ['Refrigeración, fluidos y agua'],
  },
  {
    numero: 10,
    empresa: 'INTERMIA S.R.L.',
    contactoRaw: 'Julian Rattero; jr@intermiasrl.com; 343-6219686',
    webRaw: 'https://intermia.com.ar/',
    equipos: [
      'Equipamiento p/refrigeración industrial (Bombas de recirculado, condensadores, compresores a tornillo y a pistón, separadores, evaporadores, recibidor, otros)',
      'Cámaras frigoríficas p/almacenaje.',
    ],
    categories: ['Refrigeración, fluidos y agua'],
  },
  {
    numero: 11,
    empresa: 'INDIV S.A.',
    contactoRaw: 'Facundo N. Dominguez; facundo@indiv.com; 341-5325153',
    webRaw: 'https://indiv.com.ar/',
    equipos: [
      'Infraestructura y instalaciones para tambos (naves industriales: estructura de alma llena, reticulados, tinglados, cubiertas metálicas, hormigón, bretes, otros).',
      'Serv. y equipamientos p/tratamientos de efluentes',
      'Serv. y equipamiento p/tratamientos de aguas',
      'Equipamiento p/almacenaje y sistemas de alimentación',
    ],
    categories: ['Ingeniería e infraestructura', 'Tambos y producción'],
  },
  {
    numero: 12,
    empresa: 'BESS',
    contactoRaw: 'Alejandro Bertossi; bess.bertossi@gmail.com; 3404-511286',
    webRaw: 'https://bess.com.ar/',
    equipos: [
      'Equipamiento y moldes p/procesamiento de quesos',
      'Envasado',
      'Finales de línea (empaque, paletizado y envoltura)',
    ],
    categories: ['Procesamiento lácteo', 'Envasado y finales de línea'],
  },
  {
    numero: 13,
    empresa: 'ASEMA S.A.',
    contactoRaw: 'Sebastián Ernesto Stratta; sstratta@asema.com.ar; 342-6124554',
    webRaw: 'https://asema.com.ar/',
    equipos: [
      'Placa intercambiadoras de calor',
      'Tanques refrigeradores',
      'Sist. de monitoreo de parámetros de funcionamiento de los equipos y trazabilidad de la leche.',
      'Calentadores de agua',
      'Pasteurizador de leche',
      'Caudalímetros',
      'Equipos de recibo y almacenamiento de leche',
      'Pasteurizador intercambiador de calor',
      'Desnatadora',
      'Equipamiento p/procesamiento de leche fluida',
      'Equipamiento y moldes p/procesamiento de quesos',
      'Equipamiento p/procesamiento de dulce de leche',
      'Equipamiento p/procesamiento de yogurt',
      'Equipamiento p/procesamiento de helados',
      'Unidad de limpieza CIP',
      'Finales de línea (empaque, paletizado y envoltura)',
    ],
    categories: ['Procesamiento lácteo', 'Envasado y finales de línea'],
  },
  {
    numero: 14,
    empresa: 'TRATAMIENTOS EN AGUAS',
    contactoRaw: 'Diego Ferreyra; info@tratamientosenaguas.com.ar; 3401-419480',
    webRaw: 'https://tratamientosenaguas.com.ar/',
    equipos: [
      'Serv. y equipamiento p/tratamientos de aguas',
      'Equipos de aspiración, filtrado y Ventilación',
    ],
    categories: ['Refrigeración, fluidos y agua'],
  },
  {
    numero: 15,
    empresa: 'KUAL S.A.',
    contactoRaw: 'Danilo Fabián Kurdunn; dkurdunn@kualsa.com; 3492-614928',
    webRaw: 'https://kualsa.com/',
    equipos: [
      'Moldes microperforados p/quesos',
      'Faceras y placas de acidificación',
      'Mini cubas de coagulación',
      'Repartidores de moldeo',
      'Placas de maduración',
    ],
    categories: ['Procesamiento lácteo'],
  },
  {
    numero: 16,
    empresa: 'RODEG S.A.',
    contactoRaw: 'Saul Degano; sauldegano@rodeg.com.ar; 3401-64 0153',
    webRaw: 'https://www.rodeg.com.ar/',
    equipos: [
      'Equipamiento p/almacenaje y sistemas de alimentación',
      'Equipamiento p/producción de leche (sist. de alimentación, equipo de ordeño, extractores, placa intercambiadoras de calor, tanques refrigeradores, otros)',
      'Sist. de identificación animal y medidor de flujo de leche.',
      'Calentadores de agua',
      'Pasteurizador de leche',
      'Productos de higiene',
    ],
    categories: ['Tambos y producción', 'Insumos, higiene y calidad'],
  },
  {
    numero: 17,
    empresa: 'ORDEÑADORAS LA GAVIOTA',
    contactoRaw: 'Operti Susana; info@la-gaviota.com.ar; 3401-414963',
    webRaw: 'https://la-gaviota.com.ar/',
    equipos: [
      'Equipamiento p/producción de leche (sist. de alimentación, equipo de ordeño, extractores, placa intercambiadoras de calor, otros)',
      'Serv. y equipamientos p/eficiencia energética',
      'Sist. de monitoreo de parámetros de funcionamiento de los equipos y trazabilidad de la leche.',
    ],
    categories: ['Tambos y producción'],
  },
  {
    numero: 18,
    empresa: 'FOOD SOLUTION S.A.',
    contactoRaw: 'Juan Pablo Buiatti; juanpablo.buiatti@fssa.com.ar; 3492-596871',
    webRaw: 'https://www.fssa.com.ar/',
    equipos: [
      'Cultivos lácticos',
      'Envasado',
      'Equipos de aspiración, filtrado y Ventilación',
      'Finales de línea (empaque, paletizado y envoltura)',
    ],
    categories: ['Insumos, higiene y calidad', 'Envasado y finales de línea'],
  },
  {
    numero: 19,
    empresa: 'AFV INDUSTRIAL S.A.',
    contactoRaw: 'Hernan Sara; hernansara1298@gmail.com; 3492-644833;',
    webRaw: 'https://www.afvindustrial.com/',
    equipos: ['Equipos de aspiración, filtrado y Ventilación'],
    categories: ['Refrigeración, fluidos y agua'],
  },
  {
    numero: 20,
    empresa: 'CHAVARINI EQUIPOS S.R.L',
    contactoRaw: 'Mauro Gabriel Chavarini; info@chavarini.com.ar; 3404-520886;',
    webRaw: 'https://www.chavariniequipos.com.ar/',
    equipos: [
      'Envasado',
      'Finales de línea (empaque, paletizado y envoltura)',
    ],
    categories: ['Envasado y finales de línea'],
  },
  {
    numero: 21,
    empresa: 'LCGI S.A.',
    contactoRaw: 'Pablo Matias Beresvil; direccion@lcgi.com.ar; 3492-675235',
    webRaw: 'https://lcgi.com.ar/',
    equipos: ['Serv. de calibración de equipamientos p/medicion en lacteos'],
    categories: ['Insumos, higiene y calidad'],
  },
  {
    numero: 22,
    empresa: 'PLÁSTICOS RAFAELA S.A.',
    contactoRaw: 'Pedro Javier Reda; 03492- 1559 6299; pedro@plasticosrafaela.com',
    webRaw: 'https://plasticosrafaela.com/',
    equipos: [
      'Moldes microperforados p/quesos',
      'Faceras y placas de acidificación',
      'Mini cubas de coagulación',
      'Repartidores de moldeo',
      'Placas de maduración',
    ],
    categories: ['Procesamiento lácteo'],
  },
  {
    numero: 23,
    empresa: 'PRIMO & CIA S.A.',
    contactoRaw: 'Mariano Acastello; mariano.acastello@primoycia.com.ar; 3492526999',
    webRaw: 'https://primoycia.com.ar/',
    equipos: [
      'Equipamiento y moldes p/procesamiento de quesos',
      'Envasado',
      'Finales de línea (empaque, paletizado y envoltura)',
    ],
    categories: ['Procesamiento lácteo', 'Envasado y finales de línea'],
  },
  {
    numero: 24,
    empresa: 'LABORATORIOS BAHER S.A.',
    contactoRaw: 'Alberto Gaspoz; compras@laboratoriosbaher.com.ar; 342-4760969',
    webRaw: 'https://www.laboratoriosbaher.com.ar/',
    equipos: ['Productos de higiene'],
    categories: ['Insumos, higiene y calidad'],
  },
  {
    numero: 25,
    empresa: 'DIAGRAMMA S.A.',
    contactoRaw: 'Enzo Zamboni; enzo.zamboni@diagramma.com.ar; 342-5239241',
    webRaw: 'https://diagramma.com.ar/',
    equipos: ['Cultivos lácticos'],
    categories: ['Insumos, higiene y calidad'],
  },
  {
    numero: 26,
    empresa: 'MONGE Construcciones S.A.',
    contactoRaw: '',
    webRaw: '',
    equipos: ['Estructuras metálicas para tambos e industrias'],
    categories: ['Ingeniería e infraestructura'],
  },
  {
    numero: 27,
    empresa: 'ARINCO Obras de Ingeniería',
    contactoRaw: '',
    webRaw: '',
    equipos: [
      'Ejecución de Obras Civiles, Movimiento de Suelos y Pilotaje para grandes obras Agroindustriales.',
    ],
    categories: ['Ingeniería e infraestructura'],
  },
  {
    numero: 28,
    empresa: 'MAFEK.ING Tambos llave en mano',
    contactoRaw: '',
    webRaw: '',
    equipos: [
      'Proyectos llave en mano de tambos e industrias. Ingeniería civil, industrial y ambiental. Ingeniería de sistemas agénticos de IA, modelado y ciencia de datos para el soporte de decisiones.',
    ],
    categories: ['Ingeniería e infraestructura', 'Tambos y producción'],
  },
  {
    numero: 29,
    empresa: 'BISIGNANO S.A.',
    contactoRaw: '',
    webRaw: 'http://bisignano.com/',
    equipos: [
      'Equipamiento y moldes p/procesamiento de quesos',
      'Envasado',
      'Finales de línea (empaque, paletizado y envoltura)',
    ],
    categories: ['Procesamiento lácteo', 'Envasado y finales de línea'],
  },
  {
    numero: 30,
    empresa: 'INGENIERÍA EN TECNOLOGÍA DE ALIMENTOS S.A.',
    contactoRaw: '',
    webRaw: 'www.intecal.com.ar',
    equipos: [
      'Caudalímetros',
      'Equipos de recibo y almacenamiento de leche',
      'Pasteurizador intercambiador de calor',
      'Desnatadora',
      'Equipamiento p/procesamiento de leche fluida',
      'Equipamiento y moldes p/procesamiento de quesos',
      'Equipamiento p/procesamiento de dulce de leche',
      'Equipamiento p/procesamiento de yogurt',
      'Equipamiento p/procesamiento de helados',
    ],
    categories: ['Procesamiento lácteo'],
  },
  {
    numero: 31,
    empresa: 'METALÚRGICA GUEMES S.A.',
    contactoRaw: '',
    webRaw: 'http://www.metalurgicaguemes.com/',
    equipos: [
      'Caudalímetros p/cisternas',
      'Sist. de monitoreo de parámetros de funcionamiento de los equipos y trazabilidad de la leche.',
    ],
    categories: ['Tambos y producción', 'Procesamiento lácteo'],
  },
  {
    numero: 32,
    empresa: 'POST Ingeniería',
    contactoRaw: '',
    webRaw: 'https://www.postingenieria.com/',
    equipos: [
      'Ingeniería y obras eléctricas para la industria láctea y tambo estabulado. Incluye líneas de baja/media tensión y plantas solares.',
    ],
    categories: ['Ingeniería e infraestructura'],
  },
];

export const OFERENTES_DIRECTORY: OferenteCompany[] = RAW_OFERENTES.map((item) => {
  const logo = resolveLogo(item.empresa, item.webRaw);
  const { webUrl, webLabel } = parseWeb(item.webRaw);
  const slug = normalizeText(item.empresa).replace(/\s+/g, '-');

  return {
    id: `${item.numero}-${slug}`,
    numero: item.numero,
    empresa: item.empresa,
    contacto: parseContact(item.contactoRaw),
    webUrl,
    webLabel,
    equipos: deduplicateList(item.equipos),
    categories: item.categories,
    logoSrc: logo.src,
    logoFileName: logo.fileName,
    logoScale: logo.scale,
  };
});

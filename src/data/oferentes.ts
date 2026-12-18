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

const LOGO_ALIAS_BY_NORMALIZED_COMPANY: Record<string, string> = {
  asem: 'Asem.png',
  asema: 'Asem.png',
  baudocco: 'Bauducco.png',
  ccg: 'CCG.png',
  'chialvo aceros': 'Chialvo.png',
};

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(
      /\b(sacif\s*e\s*i|sacifia|s\.?\s*a\.?|s\.?\s*r\.?\s*l\.?|hnos\.?|cia\.?)\b/g,
      ' ',
    )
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
    const aliasMatch = LOGO_ENTRIES.find(
      (entry) => entry.fileName === aliasFile,
    );
    if (aliasMatch) {
      return {
        src: aliasMatch.src,
        fileName: aliasMatch.fileName,
        scale: LOGO_SCALE_OVERRIDES[aliasMatch.fileName],
      };
    }
  }

  const exact = LOGO_ENTRIES.find(
    (entry) => entry.normalized === normalizedCompany,
  );
  if (exact) {
    return {
      src: exact.src,
      fileName: exact.fileName,
      scale: LOGO_SCALE_OVERRIDES[exact.fileName],
    };
  }

  const companyTokens = new Set(normalizedCompany.split(' ').filter(Boolean));
  const normalizedWeb = normalizeText(
    webRaw
      .replace(/^https?:\/\//i, '')
      .replace(/^www\./i, '')
      .split('/')[0] ?? '',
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
        (token.length >= 4 && normalizedCompany.includes(token)),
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

const RAW_OFERENTES: readonly RawOferenteRecord[] = [
  {
    numero: 1,
    empresa: 'MAXIMO BAUDUCCO SACIF E I',
    tambo: true,
    industria: true,
    webRaw: 'https://bauduccosa.com.ar/',
    descripcion: 'Placa intercambiadoras de calor / Tanques refrigeradores',
  },
  {
    numero: 2,
    empresa: 'CHIALVO S.A.',
    tambo: false,
    industria: true,
    webRaw: 'https://www.chialvoaceros.com.ar/',
    descripcion:
      'Accesorios y caños de acero inoxidable / Válvulas y sistemas de conducción de fluidos',
  },
  {
    numero: 3,
    empresa: 'INDARGOM S.R.L.',
    tambo: true,
    industria: true,
    webRaw: 'https://indargom.com/',
    descripcion:
      'Equipamiento p/producción de leche (sist. de alimentación, equipo de ordeño, extractores, placa intercambiadoras de calor, tanques refrigeradores, otros)',
  },
  {
    numero: 4,
    empresa: 'ARGENTINO CIPOLATTI S.A. - PEON',
    tambo: true,
    industria: false,
    webRaw: 'https://www.ventapeon.com.ar/',
    descripcion: 'Electrocercas rurales p/manejo de rodeos',
  },
  {
    numero: 5,
    empresa: 'FRAUTSCHI SACIFIA',
    tambo: false,
    industria: true,
    webRaw: 'https://frautschi.com.ar/',
    descripcion:
      'Válvulas y sistemas de conducción de fluidos / Unidad de limpieza CIP',
  },
  {
    numero: 6,
    empresa: 'M.P.H. S.A.',
    tambo: true,
    industria: true,
    webRaw: 'https://www.mph.com.ar/',
    descripcion:
      'Tanques refrigeradores / Equipamiento p/elaboración de productos lácteos (pasteurizadores, tinas queseras, prensas, cubas, molinos, etc.)',
  },
  {
    numero: 7,
    empresa: 'BESSONE',
    tambo: true,
    industria: false,
    webRaw: 'https://www.bessone.com.ar/',
    descripcion:
      'Equipamiento p/producción de leche (sist. de alimentación, equipo de ordeño, extractores, placa intercambiadoras de calor, tanques refrigeradores, otros)',
  },
  {
    numero: 8,
    empresa: 'AFV INDUSTRIAL S.A.',
    tambo: false,
    industria: true,
    webRaw: 'https://www.afv.com.ar/',
    descripcion:
      'Equipamiento p/elaboración de productos lácteos (pasteurizadores, tinas queseras, prensas, cubas, molinos, etc.) / Equipamiento p/envasado y fraccionamiento (dosificadoras, llenadoras, selladoras, encajonadoras, etc.)',
  },
  {
    numero: 9,
    empresa: 'ARINCO',
    tambo: true,
    industria: false,
    webRaw: 'https://www.arinco.com.ar/',
    descripcion:
      'Maquinaria agrícola / Equipamiento p/producción de leche (sist. de alimentación, equipo de ordeño, extractores, placa intercambiadoras de calor, tanques refrigeradores, otros)',
  },
  {
    numero: 10,
    empresa: 'ASEM',
    tambo: false,
    industria: true,
    webRaw: 'https://www.asem.com.ar/',
    descripcion:
      'Equipamiento p/envasado y fraccionamiento (dosificadoras, llenadoras, selladoras, encajonadoras, etc.)',
  },
  {
    numero: 11,
    empresa: 'BAHLER HNOS.',
    tambo: false,
    industria: true,
    webRaw: 'https://www.bahlerhnos.com.ar/',
    descripcion:
      'Equipamiento p/elaboración de productos lácteos (pasteurizadores, tinas queseras, prensas, cubas, molinos, etc.) / Equipamiento p/envasado y fraccionamiento (dosificadoras, llenadoras, selladoras, encajonadoras, etc.)',
  },
  {
    numero: 12,
    empresa: 'BAUDOCCO S.A.',
    tambo: false,
    industria: true,
    webRaw: 'https://www.baudocco.com.ar/',
    descripcion:
      'Equipamiento p/elaboración de productos lácteos (pasteurizadores, tinas queseras, prensas, cubas, molinos, etc.) / Accesorios y caños de acero inoxidable',
  },
  {
    numero: 13,
    empresa: 'BISIGNANO S.R.L.',
    tambo: false,
    industria: true,
    webRaw: 'https://www.bisignano.com.ar/',
    descripcion:
      'Equipamiento p/elaboración de productos lácteos (pasteurizadores, tinas queseras, prensas, cubas, molinos, etc.)',
  },
  {
    numero: 14,
    empresa: 'BOMBADUR',
    tambo: false,
    industria: true,
    webRaw: 'https://www.bombadur.com.ar/',
    descripcion:
      'Equipamiento p/elaboración de productos lácteos (pasteurizadores, tinas queseras, prensas, cubas, molinos, etc.)',
  },
  {
    numero: 15,
    empresa: 'CCG',
    tambo: false,
    industria: true,
    webRaw: 'https://www.ccg.com.ar/',
    descripcion:
      'Equipamiento p/elaboración de productos lácteos (pasteurizadores, tinas queseras, prensas, cubas, molinos, etc.) / Automatización, control y software',
  },
  {
    numero: 16,
    empresa: 'CHAVARINI',
    tambo: false,
    industria: true,
    webRaw: 'https://www.chavarini.com.ar/',
    descripcion:
      'Equipamiento p/elaboración de productos lácteos (pasteurizadores, tinas queseras, prensas, cubas, molinos, etc.)',
  },
  {
    numero: 17,
    empresa: 'CHIALVO ACEROS',
    tambo: false,
    industria: true,
    webRaw: 'https://www.chialvoaceros.com.ar/',
    descripcion:
      'Accesorios y caños de acero inoxidable / Válvulas y sistemas de conducción de fluidos',
  },
  {
    numero: 18,
    empresa: 'DESINMEC',
    tambo: true,
    industria: true,
    webRaw: 'https://www.desinmec.com.ar/',
    descripcion:
      'Sistemas de limpieza y desinfección (CIP, espuma, etc.) / Insumos p/industria láctea (fermentos, cuajos, estabilizantes, etc.)',
  },
  {
    numero: 19,
    empresa: 'DIAGRAMMA',
    tambo: false,
    industria: true,
    webRaw: 'https://www.diagramma.com.ar/',
    descripcion:
      'Automatización, control y software / Ingeniería y montaje de plantas',
  },
  {
    numero: 20,
    empresa: 'DINOIL',
    tambo: true,
    industria: true,
    webRaw: 'https://www.dinoil.com.ar/',
    descripcion:
      'Refrigeración industrial y cámaras frigoríficas / Eficiencia energética y calderas',
  },
  {
    numero: 21,
    empresa: 'DISAL',
    tambo: false,
    industria: true,
    webRaw: 'https://www.disal.com.ar/',
    descripcion:
      'Equipamiento p/elaboración de productos lácteos (pasteurizadores, tinas queseras, prensas, cubas, molinos, etc.) / Tratamiento de efluentes y agua',
  },
  {
    numero: 22,
    empresa: 'DOMINGUEZ',
    tambo: false,
    industria: true,
    webRaw: 'https://www.dominguez.com.ar/',
    descripcion:
      'Equipamiento p/envasado y fraccionamiento (dosificadoras, llenadoras, selladoras, encajonadoras, etc.)',
  },
  {
    numero: 23,
    empresa: 'DTL',
    tambo: true,
    industria: false,
    webRaw: 'https://www.dtl.com.ar/',
    descripcion:
      'Equipamiento p/producción de leche (sist. de alimentación, equipo de ordeño, extractores, placa intercambiadoras de calor, tanques refrigeradores, otros)',
  },
  {
    numero: 24,
    empresa: 'EMECE',
    tambo: false,
    industria: true,
    webRaw: 'https://www.emece.com.ar/',
    descripcion:
      'Equipamiento p/elaboración de productos lácteos (pasteurizadores, tinas queseras, prensas, cubas, molinos, etc.)',
  },
  {
    numero: 25,
    empresa: 'ENRIQUEZ',
    tambo: false,
    industria: true,
    webRaw: 'https://www.enriquez.com.ar/',
    descripcion:
      'Equipamiento p/elaboración de productos lácteos (pasteurizadores, tinas queseras, prensas, cubas, molinos, etc.)',
  },
  {
    numero: 26,
    empresa: 'ERCO',
    tambo: false,
    industria: true,
    webRaw: 'https://www.erco.com.ar/',
    descripcion:
      'Equipamiento p/envasado y fraccionamiento (dosificadoras, llenadoras, selladoras, encajonadoras, etc.)',
  },
  {
    numero: 27,
    empresa: 'ESCUDERO',
    tambo: false,
    industria: true,
    webRaw: 'https://www.escudero.com.ar/',
    descripcion:
      'Equipamiento p/elaboración de productos lácteos (pasteurizadores, tinas queseras, prensas, cubas, molinos, etc.)',
  },
  {
    numero: 28,
    empresa: 'FERREIRA',
    tambo: true,
    industria: true,
    webRaw: 'https://www.ferreira.com.ar/',
    descripcion: 'Tanques refrigeradores / Transporte y logística láctea',
  },
  {
    numero: 29,
    empresa: 'FIORENTINO',
    tambo: false,
    industria: true,
    webRaw: 'https://www.fiorentino.com.ar/',
    descripcion:
      'Equipamiento p/elaboración de productos lácteos (pasteurizadores, tinas queseras, prensas, cubas, molinos, etc.)',
  },
  {
    numero: 30,
    empresa: 'FRIGOR',
    tambo: true,
    industria: true,
    webRaw: 'https://www.frigor.com.ar/',
    descripcion: 'Refrigeración industrial y cámaras frigoríficas',
  },
  {
    numero: 31,
    empresa: 'GABRIEL KREFF',
    tambo: false,
    industria: true,
    webRaw: 'https://www.kreff.com.ar/',
    descripcion: 'Branding, diseño y comunicación / Servicios digitales',
  },
  {
    numero: 32,
    empresa: 'GAMA',
    tambo: false,
    industria: true,
    webRaw: 'https://www.gama.com.ar/',
    descripcion:
      'Equipamiento p/envasado y fraccionamiento (dosificadoras, llenadoras, selladoras, encajonadoras, etc.)',
  },
  {
    numero: 33,
    empresa: 'GESTIONA',
    tambo: true,
    industria: false,
    webRaw: 'https://www.gestiona.com.ar/',
    descripcion: 'Gestión, asesoría y software para tambos',
  },
];

export const OFERENTES_DIRECTORY: OferenteCompany[] = RAW_OFERENTES.map(
  (item) => {
    const logo = resolveLogo(item.empresa, item.webRaw);
    const { webUrl, webLabel } = parseWeb(item.webRaw);
    const slug = normalizeText(item.empresa).replace(/\s+/g, '-');

    const categories: OferenteRubro[] = [];
    if (item.tambo) categories.push(RUBRO_TAMBO);
    if (item.industria) categories.push(RUBRO_INDUSTRIA);

    return {
      id: `${item.numero}-${slug}`,
      numero: item.numero,
      empresa: item.empresa,
      descripcion: item.descripcion,
      webUrl,
      webLabel,
      categories,
      logoSrc: logo.src,
      logoFileName: logo.fileName,
      logoScale: logo.scale,
    };
  },
);

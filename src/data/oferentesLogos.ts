export interface OferenteLogo {
  id: string;
  name: string;
  src: string;
  /** Optional optical normalization factor for full-bleed square or extreme aspect-ratio marks */
  scale?: number;
}

const LOGO_SCALE_OVERRIDES: Record<string, number> = {
  Monge: 0.72,
};

const logoModules = import.meta.glob<string>(
  '../assets/logo_oferentes/*.{png,svg,webp,jpg,jpeg}',
  {
    eager: true,
    import: 'default',
  },
);

function formatLogoName(fileBaseName: string): string {
  return fileBaseName
    .replace(/_(logo_blanco|nuevo)$/i, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const OFERENTES_LOGOS: OferenteLogo[] = Object.entries(logoModules)
  .map(([path, src]) => {
    const fileName = path.split('/').pop() ?? path;
    const baseName = fileName.replace(/\.[^.]+$/, '');

    return {
      id: baseName.toLowerCase(),
      name: formatLogoName(baseName),
      src,
      scale: LOGO_SCALE_OVERRIDES[baseName],
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name, 'es', { sensitivity: 'base' }));

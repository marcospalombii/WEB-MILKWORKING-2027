import { Reveal } from '../Reveal';

interface InstitutionalLogoItem {
  id: string;
  name: string;
  src: string;
  scale?: number;
  wide?: boolean;
}

const SCALE_OVERRIDES: Record<string, number> = {
  'kreff.png': 1.22,
  'Mafek ing.png': 1.12,
  'Cafypel.png': 1.08,
  'APYMEL.png': 1.0,
  'APYMIL.png': 1.0,
  'AUT.png': 1.0,
  'CAMARA DE COMERCIO EXTERIOR.png': 1.12,
  'CIL.png': 1.12,
  'COOP CENTRAL.png': 1.18,
  'SANTA FE MINSITERIO.png': 1.22,
};

const WIDE_LOGOS = new Set([
  'COOP CENTRAL.png',
  'SANTA FE MINSITERIO.png',
]);

const NAME_OVERRIDES: Record<string, string> = {
  'kreff.png': 'Kreff Creative Lab',
  'Mafek ing.png': 'MAFEK.ING',
  'Cafypel.png': 'CAFyPEL',
  'APYMEL.png': 'APYMEL',
  'APYMIL.png': 'APYMIL',
  'AUT.png': 'AUT',
  'CAMARA DE COMERCIO EXTERIOR.png': 'Cámara de Comercio Exterior de Santa Fe',
  'CIL.png': 'CIL',
  'COOP CENTRAL.png': 'Cooperativa Central Unida',
  'SANTA FE MINSITERIO.png': 'Ministerio de Desarrollo Productivo · Santa Fe',
};

const organizanModules = import.meta.glob<string>(
  '../../assets/logos_organizan/*.{png,svg,webp,jpg,jpeg}',
  { eager: true, import: 'default' },
);

const auspicianModules = import.meta.glob<string>(
  '../../assets/logos_auspician/*.{png,svg,webp,jpg,jpeg}',
  { eager: true, import: 'default' },
);

const invitanModules = import.meta.glob<string>(
  '../../assets/logos_invitan/*.{png,svg,webp,jpg,jpeg}',
  { eager: true, import: 'default' },
);

function mapLogoModules(
  modules: Record<string, string>,
): InstitutionalLogoItem[] {
  return Object.entries(modules)
    .map(([path, src]) => {
      const fileName = path.split('/').pop() ?? path;
      const baseName = fileName.replace(/\.[^.]+$/, '');
      return {
        id: fileName.toLowerCase(),
        name: NAME_OVERRIDES[fileName] ?? baseName,
        src,
        scale: SCALE_OVERRIDES[fileName],
        wide: WIDE_LOGOS.has(fileName),
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name, 'es', { sensitivity: 'base' }));
}

const ORGANIZAN_LOGOS = mapLogoModules(organizanModules);
const AUSPICIAN_LOGOS = mapLogoModules(auspicianModules);
const INVITAN_LOGOS = mapLogoModules(invitanModules);

function InstitutionalLogoSlot({
  logo,
  size = 'md',
}: {
  logo: InstitutionalLogoItem;
  size?: 'lg' | 'md';
}) {
  const sizeClass =
    size === 'lg'
      ? 'h-24 w-48 sm:h-28 sm:w-56'
      : logo.wide
        ? 'h-20 w-48 sm:h-24 sm:w-52 lg:h-20 lg:w-40 xl:h-24 xl:w-48'
        : 'h-20 w-36 sm:h-24 sm:w-40 lg:h-20 lg:w-28 xl:h-24 xl:w-32';

  return (
    <div
      title={logo.name}
      className={`flex shrink-0 items-center justify-center px-1.5 transition-transform duration-200 ease-out hover:-translate-y-0.5 ${sizeClass}`}
    >
      <img
        src={logo.src}
        alt={logo.name}
        loading="lazy"
        decoding="async"
        style={logo.scale ? { transform: `scale(${logo.scale})` } : undefined}
        className="max-h-full max-w-full select-none object-contain mix-blend-multiply"
      />
    </div>
  );
}

export function RespaldoInstitucionalLogosSection() {
  return (
    <section
      aria-label="Organizan, auspician e invitan"
      className="border-b border-[#0B1F3A]/8 bg-white py-16 text-[#0B1F3A] sm:py-22"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* Fila superior: ORGANIZAN + AUSPICIA lado a lado en escritorio */}
        <Reveal>
          <div className="flex flex-col items-center justify-center gap-12 sm:flex-row sm:items-start sm:gap-16 lg:gap-24">
            {/* ORGANIZAN */}
            <div className="flex flex-col items-center">
              <h2 className="font-['Plus_Jakarta_Sans'] text-[0.9375rem] font-extrabold uppercase tracking-[0.18em] text-[#0B1F3A] sm:text-[1rem]">
                ORGANIZAN
              </h2>
              <div
                aria-hidden="true"
                className="mt-2.5 h-[2px] w-9 rounded-full bg-[#0082C8]"
              />
              <div className="mt-7 flex flex-wrap items-center justify-center gap-8 sm:gap-10">
                {ORGANIZAN_LOGOS.map((logo) => (
                  <InstitutionalLogoSlot key={logo.id} logo={logo} size="lg" />
                ))}
              </div>
            </div>

            {/* Separador vertical sutil en escritorio */}
            <div
              aria-hidden="true"
              className="hidden h-36 w-px self-center bg-[#0B1F3A]/10 sm:block"
            />

            {/* AUSPICIA */}
            <div className="flex flex-col items-center">
              <h2 className="font-['Plus_Jakarta_Sans'] text-[0.9375rem] font-extrabold uppercase tracking-[0.18em] text-[#0B1F3A] sm:text-[1rem]">
                {AUSPICIAN_LOGOS.length === 1 ? 'AUSPICIA' : 'AUSPICIAN'}
              </h2>
              <div
                aria-hidden="true"
                className="mt-2.5 h-[2px] w-9 rounded-full bg-[#0082C8]"
              />
              <div className="mt-7 flex flex-wrap items-center justify-center gap-8 sm:gap-10">
                {AUSPICIAN_LOGOS.map((logo) => (
                  <InstitutionalLogoSlot key={logo.id} logo={logo} size="lg" />
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Fila inferior: INVITAN en una sola línea en escritorio */}
        <Reveal delayMs={80}>
          <div className="mt-14 border-t border-[#0B1F3A]/8 pt-12 text-center sm:mt-16 sm:pt-14">
            <div className="flex flex-col items-center">
              <h2 className="font-['Plus_Jakarta_Sans'] text-[0.9375rem] font-extrabold uppercase tracking-[0.18em] text-[#0B1F3A] sm:text-[1rem]">
                INVITAN
              </h2>
              <div
                aria-hidden="true"
                className="mt-2.5 h-[2px] w-9 rounded-full bg-[#0082C8]"
              />
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-6 lg:flex-nowrap lg:gap-x-4 xl:gap-x-5">
              {INVITAN_LOGOS.map((logo) => (
                <InstitutionalLogoSlot key={logo.id} logo={logo} size="md" />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

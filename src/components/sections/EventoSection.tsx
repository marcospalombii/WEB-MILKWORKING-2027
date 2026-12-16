import { Cog, Factory, Landmark, Sprout } from 'lucide-react';
import livingRondasImage from '../../assets/images/living_rondas.png';
import { Reveal } from '../Reveal';

const TARGET_AUDIENCES = [
  {
    title: 'Productores lácteos',
    description:
      'Establecimientos y tambos orientados a incorporar tecnología, infraestructura, nutrición, genética e insumos estratégicos.',
    icon: Sprout,
  },
  {
    title: 'Industrias lácteas',
    description:
      'Plantas elaboradoras, cooperativas y empresas procesadoras en búsqueda de equipamiento, automatización, energía y servicios técnicos.',
    icon: Factory,
  },
  {
    title: 'Fabricantes y proveedores',
    description:
      'Firmas de maquinaria, soluciones digitales, insumos, logística, calidad y servicios especializados para toda la cadena.',
    icon: Cog,
  },
  {
    title: 'Instituciones y organismos',
    description:
      'Cámaras empresarias, entidades técnicas, agencias de desarrollo y organismos vinculados a la competitividad lechera regional.',
    icon: Landmark,
  },
] as const;

export function EventoSection() {
  return (
    <section
      id="el-evento"
      aria-labelledby="heading-el-evento"
      className="border-b border-[#0B1F3A]/8 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Bloque 1: Fotografía del formato B2B + Qué es MILKWORKING */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#0B1F3A]/10 bg-[#F6F8FA] shadow-[0_12px_32px_rgba(11,31,58,0.08)]">
              <img
                src={livingRondasImage}
                alt="Espacio de rondas de negocios MILKWORKING 2027"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover object-center"
              />
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-6">
            <h2
              id="heading-el-evento"
              className="font-['Plus_Jakarta_Sans'] text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0B1F3A]"
            >
              ¿Qué es MILKWORKING?
            </h2>
            <p className="mt-6 text-[1.0625rem] leading-[1.75] text-[#0B1F3A]/80">
              MILKWORKING es una plataforma de vinculación empresarial creada
              específicamente para la cadena láctea. Reúne en una sola jornada a
              productores, industrias lácteas y proveedores de tecnología,
              equipamientos, insumos y servicios de la Región Centro de
              Argentina, con proyección comercial hacia Uruguay y Paraguay.
            </p>
            <p className="mt-4 text-[1rem] leading-[1.72] text-[#0B1F3A]/70">
              Su formato integra reuniones comerciales previamente coordinadas,
              disertaciones especializadas y espacios de vinculación profesional
              orientados a generar oportunidades concretas en un ámbito
              empresarial ordenado y de alto nivel.
            </p>
          </Reveal>
        </div>

        {/* Bloque 2: ¿A quiénes está dirigido? */}
        <div className="mt-16 border-t border-[#0B1F3A]/8 pt-14 sm:mt-20 sm:pt-16">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <h3 className="font-['Plus_Jakarta_Sans'] text-[clamp(1.75rem,3vw,2.375rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0B1F3A]">
                ¿A quiénes está dirigido?
              </h3>
              <p className="mt-3.5 text-[0.96875rem] leading-[1.68] text-[#0B1F3A]/68 sm:text-[1.03125rem]">
                Convocatoria enfocada en los actores clave que impulsan la
                producción, la transformación industrial y la innovación en el
                sector.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="mt-10">
            <div className="mx-auto grid max-w-[84rem] grid-cols-1 gap-px overflow-hidden rounded-lg border border-[#0B1F3A]/10 bg-[#0B1F3A]/10 sm:grid-cols-2 lg:grid-cols-4">
              {TARGET_AUDIENCES.map((audience) => {
                const Icon = audience.icon;
                return (
                  <div
                    key={audience.title}
                    className="group flex flex-col justify-between bg-white p-6 transition-colors duration-200 hover:bg-[#F6F8FA] lg:px-4 lg:py-6 xl:px-6 xl:py-7"
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        <Icon
                          aria-hidden="true"
                          className="h-5 w-5 shrink-0 text-[#0082C8] stroke-[1.75] transition-transform duration-200 group-hover:scale-105"
                        />
                        <h4 className="font-['Plus_Jakarta_Sans'] text-[1.03125rem] font-bold leading-snug tracking-[-0.02em] text-[#0B1F3A] lg:whitespace-nowrap lg:text-[0.875rem] xl:text-[0.96875rem]">
                          {audience.title}
                        </h4>
                      </div>
                      <p className="mt-3 text-[0.90625rem] leading-[1.62] text-[#0B1F3A]/70">
                        {audience.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

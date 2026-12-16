import { ArrowRight, Check } from 'lucide-react';
import reunionCompradorImage from '../../assets/images/reunion_comprador.png';
import { Reveal } from '../Reveal';

interface DemandantesSectionProps {
  onOpenBuyerRegistration: () => void;
}

const COMPRADOR_BENEFITS = [
  {
    title: 'Proveedores estratégicos en un solo día',
    description:
      'Accedé a una oferta calificada de tecnología, equipamiento, insumos y servicios técnicos concentrada en una sola jornada.',
  },
  {
    title: 'Evaluación directa y comparativa',
    description:
      'Contrastá especificaciones técnicas, plazos de entrega y condiciones comerciales cara a cara con cada empresa oferente.',
  },
  {
    title: 'Reuniones alineadas a tus prioridades',
    description:
      'Indicá tus necesidades productivas o industriales para reunirte únicamente con proveedores pertinentes.',
  },
  {
    title: 'Aprovechamiento real del tiempo directivo',
    description:
      'Cronograma ordenado por turnos preestablecidos, sin filas ni recorridos improvisados.',
  },
  {
    title: 'Innovación aplicable a tambos y plantas',
    description:
      'Descubrí soluciones concretas en eficiencia operativa, calidad de leche, automatización, energía y sustentabilidad.',
  },
  {
    title: 'Actualización técnica y red regional',
    description:
      'Sumá acceso a las disertaciones especializadas y fortalecé tu red de contactos con actores de toda la cuenca.',
  },
] as const;

export function DemandantesSection({
  onOpenBuyerRegistration,
}: DemandantesSectionProps) {
  return (
    <section
      id="compradores"
      aria-labelledby="heading-compradores"
      className="relative isolate overflow-hidden border-b border-white/10 bg-[#0B1F3A] py-20 text-white sm:py-28"
    >
      {/* Fondo fotográfico con velo azul marino corporativo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <img
          src={reunionCompradorImage}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/76 via-[#0B1F3A]/52 to-[#0B1F3A]/48" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1F3A]/45 via-transparent to-[#0B1F3A]/72" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0EA5E9]/40 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Encabezado principal */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <Reveal className="lg:col-span-7">
            <h2
              id="heading-compradores"
              className="font-['Plus_Jakarta_Sans'] text-[clamp(1.875rem,3.4vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-white"
            >
              Participá como comprador
            </h2>
            <p className="mt-3.5 font-['Plus_Jakarta_Sans'] text-[1.125rem] font-semibold leading-[1.45] text-[#38BDF8] sm:text-[1.25rem]">
              Encontrá las soluciones que tu empresa necesita.
            </p>
            <p className="mt-4 max-w-2xl text-[1rem] leading-[1.72] text-white/85">
              Si dirigís un tambo, una industria láctea o una cooperativa,
              podés seleccionar previamente a los proveedores de tu interés y
              asistir con una agenda personalizada de reuniones uno a uno.
            </p>
          </Reveal>

          <Reveal delayMs={90} className="lg:col-span-5">
            <div className="rounded-xl border border-white/15 bg-[#0B1F3A]/70 p-6 backdrop-blur-sm sm:p-7">
              <div className="divide-y divide-white/12">
                <div className="pb-4">
                  <h3 className="font-['Plus_Jakarta_Sans'] text-[0.96875rem] font-bold text-white">
                    Selección previa de proveedores
                  </h3>
                  <p className="mt-1.5 text-[0.875rem] leading-[1.6] text-white/78">
                    Revisá el listado de oferentes confirmados y elegí las
                    empresas con las que deseás mantener reuniones.
                  </p>
                </div>
                <div className="pt-4">
                  <h3 className="font-['Plus_Jakarta_Sans'] text-[0.96875rem] font-bold text-white">
                    Agenda personalizada
                  </h3>
                  <p className="mt-1.5 text-[0.875rem] leading-[1.6] text-white/78">
                    Recibí tu grilla de entrevistas organizada por horarios para
                    resolver compras y proyectos en una única visita.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Grilla infográfica de 6 beneficios con tildes de verificación */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {COMPRADOR_BENEFITS.map((benefit, idx) => (
            <Reveal key={benefit.title} delayMs={idx * 75} className="h-full">
              <article className="group relative flex h-full flex-col rounded-xl border border-white/15 bg-[#0B1F3A]/68 p-6 backdrop-blur-sm transition-[transform,border-color,background-color,box-shadow] duration-250 ease-out hover:-translate-y-1 hover:border-[#38BDF8]/55 hover:bg-[#0B1F3A]/80 hover:shadow-[0_16px_36px_rgba(7,21,41,0.45)] sm:p-7">
                {/* Nodo de verificación + línea conectora infográfica */}
                <div className="flex items-center gap-3.5">
                  <span className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#38BDF8]/45 bg-[#0EA5E9]/15 text-[#38BDF8] transition-[background-color,border-color,color,transform] duration-250 ease-out group-hover:scale-105 group-hover:border-[#38BDF8] group-hover:bg-[#0EA5E9] group-hover:text-white">
                    <Check aria-hidden="true" className="h-4 w-4 stroke-[2.5]" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 bg-gradient-to-r from-[#38BDF8]/50 via-white/15 to-transparent transition-all duration-300 group-hover:from-[#38BDF8] group-hover:via-[#38BDF8]/40"
                  />
                </div>

                <h3 className="mt-4 font-['Plus_Jakarta_Sans'] text-[1.0625rem] font-bold leading-snug tracking-[-0.015em] text-white">
                  {benefit.title}
                </h3>
                <p className="mt-2.5 text-[0.90625rem] leading-[1.65] text-white/78">
                  {benefit.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Cierre con llamado a la acción */}
        <Reveal delayMs={100}>
          <div className="mt-12 flex flex-col gap-5 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-[0.9375rem] leading-relaxed text-white/85">
              Registrá el perfil de tu establecimiento o industria para recibir
              el directorio de oferentes y conformar tu agenda de reuniones.
            </p>
            <button
              type="button"
              data-modal-trigger="comprador"
              onClick={onOpenBuyerRegistration}
              className="group inline-flex min-h-[50px] w-full shrink-0 cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-md bg-[#0082C8] px-7 py-3.5 text-[0.75rem] font-bold tracking-[0.05em] text-white shadow-[0_6px_20px_rgba(0,130,200,0.28)] transition-[background-color,transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#0EA5E9] hover:shadow-[0_12px_30px_rgba(14,165,233,0.38)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7DD3FC] sm:w-auto sm:text-[0.8125rem] sm:tracking-[0.06em]"
            >
              <span>QUIERO SER COMPRADOR</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
              />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

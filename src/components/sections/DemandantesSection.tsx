import {
  ArrowRight,
  Building2,
  CalendarCheck2,
  ClipboardList,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import reunionCompradorImage from '../../assets/images/reunion_comprador.png';
import { Reveal } from '../Reveal';

interface DemandantesSectionProps {
  onOpenBuyerRegistration: () => void;
}

const PARTICIPATION_STEPS = [
  {
    number: '01.',
    title: 'Seleccioná tus proveedores',
    description:
      'Explorá el listado de empresas oferentes confirmadas y elegí aquellas con las que te interesa mantener reuniones. (Podrás seleccionar hasta 10 reuniones)',
    icon: Building2,
  },
  {
    number: '02.',
    title: 'Registrá tu empresa',
    description:
      'Completá la ficha de inscripción con los datos de tu empresa.',
    icon: ClipboardList,
  },
  {
    number: '03.',
    title: 'Recibí tu agenda personalizada',
    description:
      'El equipo de MilkWorking organizará tus reuniones de negocios uno a uno y te enviará por correo electrónico tu agenda con los horarios correspondientes.',
    icon: CalendarCheck2,
  },
] as const;

const PRICING_TIERS = [
  {
    badge: 'Tarifa preferencial · Mejor precio',
    period: 'Hasta el 31 de diciembre de 2026',
    price: '$150.000',
    note: 'Inscripción anticipada · Valor más conveniente',
    featured: true,
  },
  {
    badge: 'Segunda etapa',
    period: 'Hasta el 31 de enero de 2027',
    price: '$200.000',
    note: 'Tarifa intermedia de inscripción',
    featured: false,
  },
  {
    badge: 'Etapa final',
    period: 'Hasta el 28 de febrero de 2027',
    price: '$250.000',
    note: 'Último período de inscripción disponible',
    featured: false,
  },
] as const;

export function DemandantesSection({
  onOpenBuyerRegistration,
}: DemandantesSectionProps) {
  return (
    <section
      id="compradores"
      aria-labelledby="heading-compradores"
      className="relative isolate overflow-hidden border-y border-[#38BDF8]/20 bg-gradient-to-b from-[#07162B] via-[#0B1F3A] to-[#081931] py-24 text-white sm:py-32"
    >
      {/* Fondo fotográfico sutil + brillos radiales celestes vibrantes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <img
          src={reunionCompradorImage}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center opacity-22"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07162B]/92 via-[#0B1F3A]/82 to-[#07162B]/96" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,rgba(14,165,233,0.24),transparent_56%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_75%,rgba(0,130,200,0.2),transparent_52%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/65 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/40 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* 1. Encabezado protagonista + CTA principal arriba */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <Reveal className="lg:col-span-7 xl:col-span-8">
            <h2
              id="heading-compradores"
              className="font-['Plus_Jakarta_Sans'] text-[clamp(2.25rem,4.2vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white"
            >
              Participá como comprador
            </h2>

            <p className="mt-4 font-['Plus_Jakarta_Sans'] text-[clamp(1.1875rem,2vw,1.5rem)] font-semibold leading-[1.35] text-[#38BDF8]">
              Encontrá las soluciones que tu empresa necesita, en un solo lugar.
            </p>

            <div className="mt-6 max-w-2xl space-y-4 text-[1.03125rem] leading-[1.72] text-white/86">
              <p>
                Si dirigís un tambo, una industria láctea o una cooperativa,
                MilkWorking 2027 te brinda la oportunidad de conectar
                directamente con empresas proveedoras de tecnología,
                equipamiento, productos y servicios para la cadena láctea.
              </p>
              <p className="text-white/78">
                Optimizá tu tiempo, conocé nuevas soluciones, compará
                alternativas y generá oportunidades de negocios a través de una
                agenda de reuniones diseñada según tus intereses.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-5 xl:col-span-4">
            <div className="relative overflow-hidden rounded-2xl border border-[#38BDF8]/40 bg-gradient-to-b from-[#0EA5E9]/16 via-[#0B1F3A]/85 to-[#07162B]/92 p-7 shadow-[0_24px_60px_rgba(0,130,200,0.24)] backdrop-blur-md sm:p-8">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#7DD3FC]/80 to-transparent"
              />

              <p className="inline-flex items-center gap-2 text-[0.75rem] font-bold uppercase tracking-[0.14em] text-[#7DD3FC]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inscripción abierta 2027</span>
              </p>

              <p className="mt-3 font-['Plus_Jakarta_Sans'] text-[1.125rem] font-bold leading-snug text-white">
                Reservá tu lugar y elegí hasta 10 reuniones 1 a 1 con
                proveedores confirmados.
              </p>

              <button
                type="button"
                data-modal-trigger="comprador"
                onClick={onOpenBuyerRegistration}
                className="group mt-6 inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#0082C8] via-[#0EA5E9] to-[#38BDF8] px-6 py-3.5 text-[0.875rem] font-extrabold tracking-[0.06em] text-white shadow-[0_12px_32px_rgba(14,165,233,0.4)] transition-[transform,box-shadow,filter] duration-200 ease-out hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_18px_42px_rgba(56,189,248,0.52)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7DD3FC]"
              >
                <CalendarCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>ARMÁ TU AGENDA</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1"
                />
              </button>

              <p className="mt-3.5 text-center text-[0.78125rem] text-white/70">
                Sin pago inicial · Pagás cuando recibís tu agenda
              </p>
            </div>
          </Reveal>
        </div>

        {/* 2. Bloque ¿Cómo participar? (3 pasos visuales) */}
        <div className="mt-20 border-t border-white/12 pt-16 sm:mt-24 sm:pt-20">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h3 className="font-['Plus_Jakarta_Sans'] text-[clamp(1.625rem,3vw,2.25rem)] font-extrabold tracking-[-0.025em] text-white">
                  ¿Cómo participar?
                </h3>
                <p className="mt-2 text-[0.9375rem] text-white/72">
                  Un proceso simple y guiado para diseñar tu jornada de negocios.
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenBuyerRegistration}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#38BDF8]/45 bg-[#0EA5E9]/14 px-4 py-2 text-[0.75rem] font-bold tracking-[0.08em] text-[#7DD3FC] transition-colors duration-200 hover:border-[#7DD3FC] hover:bg-[#0EA5E9]/24 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
              >
                <span>HACE CLICK EN &ldquo;ARMAR AGENDA&rdquo;</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PARTICIPATION_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.number} delayMs={idx * 85} className="h-full">
                  <article className="group relative flex h-full flex-col rounded-2xl border border-white/14 bg-white/[0.045] p-7 backdrop-blur-md transition-[transform,border-color,background-color,box-shadow] duration-250 ease-out hover:-translate-y-1 hover:border-[#38BDF8]/55 hover:bg-white/[0.075] hover:shadow-[0_18px_40px_rgba(7,21,41,0.45)] sm:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-['Plus_Jakarta_Sans'] text-[1.75rem] font-extrabold leading-none tracking-[-0.03em] text-[#38BDF8] tabular-nums">
                        {step.number}
                      </span>
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#0EA5E9]/14 text-[#7DD3FC] transition-colors duration-200 group-hover:border-[#38BDF8] group-hover:bg-[#0EA5E9] group-hover:text-white">
                        <Icon
                          aria-hidden="true"
                          className="h-5 w-5 stroke-[1.8]"
                        />
                      </span>
                    </div>

                    <h4 className="mt-6 font-['Plus_Jakarta_Sans'] text-[1.15625rem] font-bold leading-snug tracking-[-0.015em] text-white">
                      {step.number} {step.title}
                    </h4>

                    <p className="mt-3 text-[0.9375rem] leading-[1.68] text-white/78">
                      {step.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* 3. Bloque Tarifas de participación (3 tarjetas comparativas) */}
        <div className="mt-20 border-t border-white/12 pt-16 sm:mt-24 sm:pt-20">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <h3 className="font-['Plus_Jakarta_Sans'] text-[clamp(1.625rem,3vw,2.25rem)] font-extrabold tracking-[-0.025em] text-white">
                Tarifas de participación
              </h3>
              <p className="mt-3 text-[1rem] leading-relaxed text-[#7DD3FC] sm:text-[1.0625rem]">
                Inscribite anticipadamente y accedé a una tarifa preferencial.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {PRICING_TIERS.map((tier, idx) => (
              <Reveal key={tier.period} delayMs={idx * 85} className="h-full">
                <article
                  className={`relative flex h-full flex-col justify-between rounded-2xl p-7 backdrop-blur-md transition-[transform,border-color,box-shadow] duration-250 ease-out sm:p-8 ${
                    tier.featured
                      ? 'border-2 border-[#38BDF8] bg-gradient-to-b from-[#0EA5E9]/22 via-[#0B1F3A]/92 to-[#07162B]/96 shadow-[0_24px_56px_rgba(14,165,233,0.3)] md:-translate-y-1.5'
                      : 'border border-white/14 bg-white/[0.04] hover:border-white/28'
                  }`}
                >
                  <div>
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.1em] ${
                        tier.featured
                          ? 'bg-[#0EA5E9] text-white shadow-[0_4px_14px_rgba(14,165,233,0.4)]'
                          : 'border border-white/15 bg-white/[0.06] text-white/70'
                      }`}
                    >
                      {tier.badge}
                    </span>

                    <p className="mt-5 font-['Plus_Jakarta_Sans'] text-[1.0625rem] font-semibold leading-snug text-white">
                      {tier.period}
                    </p>

                    <p
                      className={`mt-5 font-['Plus_Jakarta_Sans'] font-extrabold leading-none tracking-[-0.03em] tabular-nums ${
                        tier.featured
                          ? 'text-[clamp(2.25rem,3.6vw,2.875rem)] text-white'
                          : 'text-[clamp(1.875rem,3vw,2.375rem)] text-white/90'
                      }`}
                    >
                      {tier.price}
                    </p>
                  </div>

                  <p
                    className={`mt-6 border-t pt-4 text-[0.8125rem] ${
                      tier.featured
                        ? 'border-[#38BDF8]/30 font-medium text-[#BAE6FD]'
                        : 'border-white/10 text-white/62'
                    }`}
                  >
                    {tier.note}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* 4. Sello de confianza / sin pago inicial */}
        <Reveal delayMs={80} className="mt-10 sm:mt-12">
          <div className="flex flex-col items-start gap-5 rounded-2xl border border-[#38BDF8]/35 bg-gradient-to-r from-[#0082C8]/20 via-[#0B1F3A]/88 to-[#0EA5E9]/14 p-6 backdrop-blur-md sm:flex-row sm:items-center sm:p-8">
            <div className="inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/45 bg-[#0EA5E9]/20 text-[#7DD3FC]">
              <ShieldCheck
                className="h-7 w-7 stroke-[1.8]"
                aria-hidden="true"
              />
            </div>

            <div>
              <h4 className="font-['Plus_Jakarta_Sans'] text-[1.125rem] font-extrabold tracking-[-0.015em] text-white sm:text-[1.25rem]">
                Registrate ahora. Pagá cuando recibas tu agenda.
              </h4>
              <p className="mt-2 max-w-4xl text-[0.9375rem] leading-[1.68] text-white/82">
                No necesitás realizar ningún pago al momento de inscribirte. El
                pago se efectuará una vez que recibas en tu correo electrónico
                la agenda de reuniones organizada por el equipo de MilkWorking.
              </p>
            </div>
          </div>
        </Reveal>

        {/* 5. Cierre visual del bloque */}
        <Reveal delayMs={100}>
          <div className="mt-14 border-t border-white/12 pt-12 text-center sm:mt-16">
            <p className="mx-auto max-w-2xl font-['Plus_Jakarta_Sans'] text-[1.1875rem] font-semibold leading-snug text-white sm:text-[1.375rem]">
              Armá tu agenda y sé parte de la ronda de negocios más importante
              del 2027.
            </p>

            <div className="mt-7 flex justify-center">
              <button
                type="button"
                data-modal-trigger="comprador"
                onClick={onOpenBuyerRegistration}
                className="group inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-[#0082C8] px-8 py-3.5 text-[0.8125rem] font-extrabold tracking-[0.06em] text-white shadow-[0_10px_28px_rgba(0,130,200,0.34)] transition-[background-color,transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#0EA5E9] hover:shadow-[0_16px_38px_rgba(14,165,233,0.44)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7DD3FC] sm:w-auto sm:text-[0.875rem]"
              >
                <span>ARMÁ TU AGENDA DE NEGOCIOS</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

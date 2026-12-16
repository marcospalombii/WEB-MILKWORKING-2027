import { Reveal } from '../Reveal';

const SCHEDULE_BLOCKS = [
  {
    time: '08:00',
    title: 'Acreditaciones y apertura',
    description:
      'Recepción de participantes, entrega de credenciales, ubicación en espacios corporativos y palabras institucionales de inicio.',
  },
  {
    time: '09:00',
    title: 'Disertaciones',
    description:
      'Primer bloque de exposiciones técnicas y panorama estratégico para la cadena láctea regional.',
  },
  {
    time: '10:00',
    title: 'Ronda de Negocios',
    description:
      'Inicio de las reuniones comerciales presenciales preacordadas entre empresas oferentes y compradoras.',
  },
  {
    time: '13:00',
    title: 'Disertaciones especializadas',
    description:
      'Espacio de actualización sectorial enfocado en tecnología aplicada, productividad y competitividad.',
  },
  {
    time: 'Tarde',
    title: 'Ronda de Negocios y vinculación profesional',
    description:
      'Continuidad de agendas personalizadas de entrevistas comerciales y relacionamiento entre actores de la cadena.',
  },
  {
    time: '20:00',
    title: 'Cierre de MILKWORKING 2027',
    description:
      'Conclusiones finales de la jornada y cierre institucional del encuentro en Planta Alta de Estación Belgrano.',
  },
] as const;

export function ProgramaSection() {
  return (
    <section
      id="programa"
      aria-labelledby="heading-programa"
      className="border-b border-[#0B1F3A]/8 bg-[#F6F8FA] py-20 text-[#0B1F3A] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <Reveal className="lg:col-span-4">
            <p className="text-[0.8125rem] font-semibold tracking-[0.04em] text-[#0082C8]">
              04. Programa
            </p>
            <h2
              id="heading-programa"
              className="mt-3 font-['Plus_Jakarta_Sans'] text-[clamp(1.75rem,3vw,2.375rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0B1F3A]"
            >
              Agenda de la jornada
            </h2>
            <p className="mt-4 font-['Plus_Jakarta_Sans'] text-[1rem] font-semibold text-[#0B1F3A] tabular-nums">
              Viernes 16 de abril de 2027
            </p>
            <p className="mt-2 text-[0.9375rem] leading-[1.68] text-[#0B1F3A]/72">
              Planta Alta · Estación Belgrano · Ciudad de Santa Fe, Argentina.
            </p>
            <p className="mt-5 border-t border-[#0B1F3A]/10 pt-4 text-[0.8125rem] leading-relaxed text-[#0B1F3A]/60">
              Cronograma preliminar, sujeto a modificaciones y ajustes
              organizativos.
            </p>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-8">
            <ol className="divide-y divide-[#0B1F3A]/10 rounded-lg border border-[#0B1F3A]/10 bg-white">
              {SCHEDULE_BLOCKS.map((block) => (
                <li
                  key={`${block.time}-${block.title}`}
                  className="grid grid-cols-1 gap-2 px-6 py-5 transition-colors duration-150 hover:bg-[#F6F8FA]/65 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-7 sm:py-6"
                >
                  <div className="sm:col-span-3">
                    <span className="font-['Plus_Jakarta_Sans'] text-[1.0625rem] font-bold tracking-[-0.01em] text-[#0082C8] tabular-nums">
                      {block.time}
                    </span>
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="font-['Plus_Jakarta_Sans'] text-[1.0625rem] font-bold tracking-[-0.015em] text-[#0B1F3A]">
                      {block.title}
                    </h3>
                    <p className="mt-1.5 text-[0.90625rem] leading-[1.62] text-[#0B1F3A]/70">
                      {block.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

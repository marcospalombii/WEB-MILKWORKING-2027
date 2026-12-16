import { Reveal } from '../Reveal';

const THEMATIC_AXES = [
  {
    index: '01.',
    title: 'Innovación tecnológica',
    description:
      'Incorporación de herramientas digitales, sensórica y soluciones de precisión aplicadas al tambo y la industria.',
  },
  {
    index: '02.',
    title: 'Eficiencia productiva',
    description:
      'Estrategias operativas, manejo de recursos y mejora de indicadores de rendimiento en toda la cadena.',
  },
  {
    index: '03.',
    title: 'Automatización',
    description:
      'Modernización de líneas de proceso, sistemas de ordeño y control inteligente para ganar escala y consistencia.',
  },
  {
    index: '04.',
    title: 'Sustentabilidad',
    description:
      'Eficiencia energética, gestión ambiental responsable, trazabilidad y prácticas sostenibles de largo plazo.',
  },
  {
    index: '05.',
    title: 'Competitividad',
    description:
      'Optimización de costos, agregación de valor y fortalecimiento empresarial de productores, pymes e industrias.',
  },
  {
    index: '06.',
    title: 'Perspectivas del mercado lácteo',
    description:
      'Tendencias de demanda, contexto regional y proyección comercial para la cuenca y países vecinos.',
  },
] as const;

export function DisertacionesSection() {
  return (
    <section
      id="disertaciones"
      aria-labelledby="heading-disertaciones"
      className="border-b border-[#0B1F3A]/8 bg-white py-20 text-[#0B1F3A] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-[0.8125rem] font-semibold tracking-[0.04em] text-[#0082C8]">
                05. Disertaciones
              </p>
              <h2
                id="heading-disertaciones"
                className="mt-3 font-['Plus_Jakarta_Sans'] text-[clamp(1.75rem,3vw,2.375rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0B1F3A]"
              >
                Conocimiento e innovación para el futuro de la lechería.
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[0.96875rem] leading-[1.68] text-[#0B1F3A]/72">
                Además de la Ronda de Negocios, la jornada contará con un ciclo
                de conferencias técnicas orientado a los desafíos actuales y
                estratégicos del sector lácteo.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Ejes temáticos */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[#0B1F3A]/10 bg-[#0B1F3A]/10 md:grid-cols-2 lg:grid-cols-3">
          {THEMATIC_AXES.map((axis, idx) => (
            <Reveal key={axis.title} delayMs={(idx % 3) * 60} className="bg-white">
              <article className="flex h-full flex-col bg-white p-6 transition-colors duration-200 hover:bg-[#F6F8FA] sm:p-7">
                <span className="font-['Plus_Jakarta_Sans'] text-[0.8125rem] font-semibold text-[#0082C8] tabular-nums">
                  {axis.index}
                </span>
                <h3 className="mt-2.5 font-['Plus_Jakarta_Sans'] text-[1.0625rem] font-bold tracking-[-0.015em] text-[#0B1F3A]">
                  {axis.title}
                </h3>
                <p className="mt-2 text-[0.90625rem] leading-[1.62] text-[#0B1F3A]/70">
                  {axis.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Aviso institucional sin nombres ni fotos de disertantes */}
        <Reveal delayMs={80} className="mt-10">
          <div className="flex flex-col gap-3 rounded-lg border border-[#0B1F3A]/10 bg-[#F6F8FA] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <p className="font-['Plus_Jakarta_Sans'] text-[1rem] font-semibold text-[#0B1F3A]">
              Próximamente anunciaremos los disertantes y sus temáticas.
            </p>
            <span className="shrink-0 whitespace-nowrap text-[0.8125rem] font-medium text-[#0B1F3A]/60">
              Agenda técnica en preparación
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

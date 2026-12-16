import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Mail,
  Phone,
  Search,
  User,
  X,
} from 'lucide-react';
import conferenciaEventoImage from '../../assets/images/conferencia_evento.png';
import {
  OFERENTES_DIRECTORY,
  OFERENTE_CATEGORIES,
  type OferenteCategory,
  type OferenteCompany,
} from '../../data/oferentes';
import { useModalBehavior } from '../../hooks/useModalBehavior';
import { Reveal } from '../Reveal';

interface DirectorioMetodologiaSectionProps {
  onOpenBuyerRegistration: () => void;
}

const INITIAL_VISIBLE_COUNT = 6;

const METHODOLOGY_STEPS = [
  {
    step: '01.',
    title: 'Inscripción',
    description:
      'Cada empresa completa su registro indicando rol, rubros de actividad y objetivos comerciales.',
  },
  {
    step: '02.',
    title: 'Selección',
    description:
      'Las firmas compradoras revisan los perfiles oferentes habilitados y eligen las contrapartes de interés.',
  },
  {
    step: '03.',
    title: 'Vinculación comercial',
    description:
      'El equipo organizador valida compatibilidades y ordena los cruces por afinidad sectorial.',
  },
  {
    step: '04.',
    title: 'Agenda personalizada',
    description:
      'Cada participante recibe con anticipación su cronograma de entrevistas con horarios y espacios asignados.',
  },
  {
    step: '05.',
    title: 'Encuentro comercial',
    description:
      'El 16 de abril de 2027 se concretan las reuniones presenciales uno a uno en Estación Belgrano.',
  },
] as const;

function normalizeSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function DirectorioMetodologiaSection({
  onOpenBuyerRegistration,
}: DirectorioMetodologiaSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<OferenteCategory>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [selectedCompany, setSelectedCompany] =
    useState<OferenteCompany | null>(null);

  const filteredCompanies = useMemo(() => {
    const normalizedQuery = normalizeSearch(searchQuery);

    return OFERENTES_DIRECTORY.filter((company) => {
      const matchesCategory =
        selectedCategory === 'Todos' ||
        company.categories.includes(selectedCategory);

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const haystack = normalizeSearch(
        `${company.empresa} ${company.equipos.join(' ')} ${company.categories.join(' ')}`,
      );
      return haystack.includes(normalizedQuery);
    });
  }, [selectedCategory, searchQuery]);

  const visibleCompanies = useMemo(
    () =>
      showAll
        ? filteredCompanies
        : filteredCompanies.slice(0, INITIAL_VISIBLE_COUNT),
    [filteredCompanies, showAll],
  );

  const hasMore = filteredCompanies.length > INITIAL_VISIBLE_COUNT;

  const handleCategoryChange = (category: OferenteCategory) => {
    setSelectedCategory(category);
    setShowAll(false);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setShowAll(false);
  };

  const closePreviewRef = useRef<HTMLButtonElement | null>(null);

  useModalBehavior(
    Boolean(selectedCompany),
    () => setSelectedCompany(null),
    closePreviewRef,
  );

  return (
    <>
      <section
        aria-labelledby="heading-directorio"
        className="border-b border-[#0B1F3A]/8 bg-white py-20 text-[#0B1F3A] sm:py-28"
      >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* Bloque A: Directorio oficial de proveedores tecnológicos */}
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[0.8125rem] font-semibold tracking-[0.04em] text-[#0B1F3A]/65">
              Directorio oficial · Proveedores tecnológicos
            </p>
            <h2
              id="heading-directorio"
              className="mt-3 font-['Plus_Jakarta_Sans'] text-[clamp(2.125rem,3.8vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0082C8]"
            >
              Proveedores tecnológicos confirmados
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[1rem] leading-[1.68] text-[#0B1F3A]/72">
              Conocé a los proveedores participantes de MILKWORKING 2027, sus
              equipos y soluciones técnicas para planificar tu agenda de
              reuniones comerciales.
            </p>
            <p className="mt-4 text-[0.8125rem] font-medium text-[#0B1F3A]/58 tabular-nums">
              Mostrando {visibleCompanies.length} de {filteredCompanies.length}{' '}
              proveedores tecnológicos confirmados
            </p>
          </div>
        </Reveal>

        {/* Controles interactivos de búsqueda y filtrado por rubro */}
        <Reveal delayMs={60} className="mt-8">
          <div className="flex flex-col items-center gap-4 border-b border-[#0B1F3A]/10 pb-6">
            <div className="relative w-full max-w-md">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#0B1F3A]/45"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => handleSearchChange(event.target.value)}
                placeholder="Buscar por empresa o equipo (ej. quesos, CIP, ordeño)..."
                aria-label="Buscar proveedores tecnológicos por nombre o equipo"
                className="min-h-[42px] w-full rounded-md border border-[#0B1F3A]/15 bg-[#F6F8FA] py-2 pr-4 pl-10 text-[0.875rem] text-[#0B1F3A] placeholder:text-[#0B1F3A]/45 transition-colors focus:border-[#0082C8] focus:bg-white focus:outline-none"
              />
            </div>

            <div
              role="group"
              aria-label="Filtrar proveedores tecnológicos por rubro"
              className="flex flex-wrap items-center justify-center gap-2 lg:flex-nowrap lg:gap-1.5 xl:gap-2"
            >
              {OFERENTE_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-[0.75rem] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0082C8] lg:px-2.5 lg:text-[0.71875rem] xl:px-3.5 xl:text-[0.8125rem] ${
                      isActive
                        ? 'bg-[#0B1F3A] text-white'
                        : 'bg-[#F6F8FA] text-[#0B1F3A]/75 hover:bg-[#0B1F3A]/8 hover:text-[#0B1F3A]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Grilla de tarjetas de proveedores tecnológicos con logotipo protagonista */}
        {visibleCompanies.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#0B1F3A]/10 bg-[#F6F8FA] px-6 py-12 text-center">
            <p className="font-['Plus_Jakarta_Sans'] text-[1rem] font-semibold text-[#0B1F3A]">
              No se encontraron proveedores tecnológicos con ese criterio.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Todos');
                setSearchQuery('');
                setShowAll(false);
              }}
              className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-md border border-[#0B1F3A]/15 bg-white px-4 py-2 text-[0.8125rem] font-semibold text-[#0082C8] transition-colors hover:bg-[#0B1F3A]/5"
            >
              Restablecer filtros
            </button>
          </div>
        ) : (
          <>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleCompanies.map((company) => {
                const previewEquipos = company.equipos.slice(0, 3);
                const extraEquiposCount =
                  company.equipos.length - previewEquipos.length;

                return (
                  <article
                    key={company.id}
                    className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#0B1F3A]/12 bg-white transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[#0082C8]/45 hover:shadow-[0_14px_32px_rgba(11,31,58,0.08)]"
                  >
                    {/* Área protagonista del logotipo (limpia, sin textos encima) */}
                    <div className="flex h-36 w-full items-center justify-center border-b border-[#0B1F3A]/8 bg-white px-7 py-5 sm:h-40">
                      {company.logoSrc ? (
                        <img
                          src={company.logoSrc}
                          alt={company.empresa}
                          loading="lazy"
                          decoding="async"
                          style={
                            company.logoScale
                              ? { transform: `scale(${company.logoScale})` }
                              : undefined
                          }
                          className="max-h-full max-w-full select-none object-contain mix-blend-multiply transition-transform duration-300 ease-out"
                        />
                      ) : (
                        <span className="font-['Plus_Jakarta_Sans'] text-[1.125rem] font-extrabold tracking-[-0.02em] text-[#0B1F3A]/40">
                          {company.empresa}
                        </span>
                      )}
                    </div>

                    {/* Información estructurada de la empresa */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="font-['Plus_Jakarta_Sans'] text-[1.0625rem] font-bold leading-snug tracking-[-0.015em] text-[#0B1F3A]">
                          {company.empresa}
                        </h3>

                        {company.equipos.length > 0 && (
                          <div className="mt-4">
                            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[#0082C8]">
                              Equipos y soluciones
                            </p>
                            <ul className="mt-2 space-y-1.5 text-[0.84375rem] leading-[1.5] text-[#0B1F3A]/78">
                              {previewEquipos.map((equipo) => (
                                <li
                                  key={equipo}
                                  className="flex items-start gap-2"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#0082C8]"
                                  />
                                  <span className="line-clamp-2">{equipo}</span>
                                </li>
                              ))}
                            </ul>

                            {extraEquiposCount > 0 && (
                              <p className="mt-2.5 text-[0.75rem] font-semibold text-[#0082C8]">
                                +{extraEquiposCount}{' '}
                                {extraEquiposCount === 1
                                  ? 'solución adicional'
                                  : 'soluciones adicionales'}
                              </p>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Web, contacto y acceso a ficha completa */}
                      <div className="mt-5 space-y-2.5 border-t border-[#0B1F3A]/8 pt-4 text-[0.8125rem]">
                        {company.contacto.person && (
                          <p className="flex items-center gap-2 text-[#0B1F3A]/75">
                            <User
                              className="h-3.5 w-3.5 shrink-0 text-[#0082C8]"
                              aria-hidden="true"
                            />
                            <span className="truncate">
                              {company.contacto.person}
                            </span>
                          </p>
                        )}

                        {company.contacto.email && (
                          <a
                            href={`mailto:${company.contacto.email}`}
                            className="flex items-center gap-2 text-[#0B1F3A]/72 transition-colors hover:text-[#0082C8]"
                          >
                            <Mail
                              className="h-3.5 w-3.5 shrink-0 text-[#0082C8]"
                              aria-hidden="true"
                            />
                            <span className="truncate">
                              {company.contacto.email}
                            </span>
                          </a>
                        )}

                        {company.contacto.phone && (
                          <a
                            href={`tel:${company.contacto.phone.replace(/[^\d+]/g, '')}`}
                            className="flex items-center gap-2 text-[#0B1F3A]/72 tabular-nums transition-colors hover:text-[#0082C8]"
                          >
                            <Phone
                              className="h-3.5 w-3.5 shrink-0 text-[#0082C8]"
                              aria-hidden="true"
                            />
                            <span>{company.contacto.phone}</span>
                          </a>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                          {company.webUrl && company.webLabel ? (
                            <a
                              href={company.webUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-w-0 items-center gap-1.5 font-medium text-[#0B1F3A]/70 transition-colors hover:text-[#0082C8]"
                            >
                              <ExternalLink
                                className="h-3.5 w-3.5 shrink-0 text-[#0082C8]"
                                aria-hidden="true"
                              />
                              <span className="truncate">
                                {company.webLabel}
                              </span>
                            </a>
                          ) : (
                            <span />
                          )}

                          <button
                            type="button"
                            onClick={() => setSelectedCompany(company)}
                            className="group/btn inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap text-[0.8125rem] font-bold text-[#0082C8] transition-colors duration-150 hover:text-[#0B1F3A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0082C8]"
                          >
                            <span>Ver ficha</span>
                            <ArrowRight
                              aria-hidden="true"
                              className="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5"
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Botón Mostrar todos / Mostrar menos */}
            {hasMore && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  aria-expanded={showAll}
                  onClick={() => setShowAll((prev) => !prev)}
                  className="group inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-md border border-[#0B1F3A]/18 bg-white px-7 py-3 text-[0.8125rem] font-bold tracking-[0.04em] text-[#0B1F3A] shadow-[0_2px_10px_rgba(11,31,58,0.04)] transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-[#0082C8] hover:bg-[#0082C8] hover:text-white hover:shadow-[0_10px_24px_rgba(0,130,200,0.22)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0082C8]"
                >
                  {showAll ? (
                    <>
                      <span>Mostrar menos</span>
                      <ChevronUp
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                      />
                    </>
                  ) : (
                    <>
                      <span>Mostrar todos ({filteredCompanies.length})</span>
                      <ChevronDown
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                      />
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}

      </div>
    </section>

      {/* Bloque B: Metodología de la Ronda de Negocios con fondo fotográfico y 5 círculos animados */}
      <section
        aria-labelledby="heading-metodologia"
        className="relative isolate overflow-hidden border-b border-white/10 bg-[#0B1F3A] py-20 text-white sm:py-28"
      >
        {/* Fondo fotográfico de conferencia con filtro azul marino corporativo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <img
            src={conferenciaEventoImage}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/84 via-[#0B1F3A]/68 to-[#0B1F3A]/72" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1F3A]/60 via-[#0B1F3A]/25 to-[#0B1F3A]/82" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0EA5E9]/45 to-transparent" />
        </div>

        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[0.8125rem] font-semibold tracking-[0.04em] text-[#38BDF8]">
                Metodología de la Ronda de Negocios
              </p>
              <h3
                id="heading-metodologia"
                className="mt-3 font-['Plus_Jakarta_Sans'] text-[clamp(1.75rem,3vw,2.375rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-white"
              >
                Un proceso ordenado en 5 pasos
              </h3>
              <p className="mt-3.5 text-[0.96875rem] leading-[1.68] text-white/82 sm:text-[1.03125rem]">
                Cada instancia está diseñada para asegurar afinidad real entre
                quienes ofrecen soluciones y quienes toman decisiones de compra.
              </p>
            </div>
          </Reveal>

          <div className="relative mt-14 sm:mt-16">
            {/* Línea conectora horizontal en escritorio */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-11 right-[10%] left-[10%] hidden h-px bg-gradient-to-r from-[#38BDF8]/25 via-[#38BDF8]/65 to-[#38BDF8]/25 lg:block"
            />

            <ol className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
              {METHODOLOGY_STEPS.map((item, idx) => (
                <Reveal key={item.step} delayMs={idx * 90}>
                  <li className="group flex flex-col items-center text-center">
                    {/* Nodo circular animado */}
                    <div className="relative flex h-[88px] w-[88px] items-center justify-center">
                      {/* Halo pulsante sutil */}
                      <span
                        aria-hidden="true"
                        style={{ animationDelay: `${idx * 0.45}s` }}
                        className="mw-step-pulse pointer-events-none absolute inset-0 rounded-full bg-[#0EA5E9]/20"
                      />

                      {/* Anillo orbital fino */}
                      <span
                        aria-hidden="true"
                        className="mw-step-orbit pointer-events-none absolute inset-0 rounded-full border border-dashed border-[#38BDF8]/45 transition-colors duration-250 group-hover:border-[#7DD3FC]"
                      />

                      {/* Núcleo circular con número */}
                      <span className="relative flex h-[70px] w-[70px] items-center justify-center rounded-full border border-[#38BDF8]/60 bg-[#0B1F3A]/85 font-['Plus_Jakarta_Sans'] text-[1.25rem] font-extrabold tracking-[-0.02em] text-white shadow-[0_10px_26px_rgba(7,21,41,0.5)] backdrop-blur-sm tabular-nums transition-[transform,background-color,border-color,box-shadow] duration-250 ease-out group-hover:scale-110 group-hover:border-[#7DD3FC] group-hover:bg-[#0082C8] group-hover:shadow-[0_12px_30px_rgba(14,165,233,0.45)]">
                        {item.step.replace('.', '')}
                      </span>
                    </div>

                    <h4 className="mt-5 font-['Plus_Jakarta_Sans'] text-[1.0625rem] font-bold tracking-[-0.015em] text-white transition-colors duration-200 group-hover:text-[#7DD3FC]">
                      {item.title}
                    </h4>
                    <p className="mt-2 max-w-[240px] text-[0.875rem] leading-[1.62] text-white/80">
                      {item.description}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Modal de ficha completa del proveedor tecnológico */}
      {selectedCompany && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="perfil-oferente-titulo"
          className="mw-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/65 p-4 backdrop-blur-xs"
          onClick={() => setSelectedCompany(null)}
        >
          <div
            className="mw-modal-panel max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#0B1F3A]/12 bg-white p-6 text-[#0B1F3A] shadow-[0_24px_60px_rgba(11,31,58,0.28)] sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#0B1F3A]/10 pb-5">
              <div>
                <p className="text-[0.75rem] font-semibold tracking-[0.04em] text-[#0082C8]">
                  Proveedor tecnológico confirmado · MILKWORKING 2027
                </p>
                <h3
                  id="perfil-oferente-titulo"
                  className="mt-1 font-['Plus_Jakarta_Sans'] text-[1.25rem] font-bold text-[#0B1F3A] sm:text-[1.375rem]"
                >
                  {selectedCompany.empresa}
                </h3>
              </div>

              <button
                ref={closePreviewRef}
                type="button"
                onClick={() => setSelectedCompany(null)}
                aria-label="Cerrar ficha de proveedor tecnológico"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#0B1F3A]/65 transition-colors hover:bg-[#F6F8FA] hover:text-[#0B1F3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0082C8]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Logotipo protagonista en el modal */}
            {selectedCompany.logoSrc && (
              <div className="mt-5 flex h-36 items-center justify-center rounded-lg border border-[#0B1F3A]/8 bg-white px-6 py-4">
                <img
                  src={selectedCompany.logoSrc}
                  alt={selectedCompany.empresa}
                  style={
                    selectedCompany.logoScale
                      ? { transform: `scale(${selectedCompany.logoScale})` }
                      : undefined
                  }
                  className="max-h-full max-w-full select-none object-contain mix-blend-multiply"
                />
              </div>
            )}

            {/* Lista completa de equipos y soluciones */}
            <div className="mt-6">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-[#0082C8]">
                Equipos y soluciones ofrecidas ({selectedCompany.equipos.length})
              </p>
              <ul className="mt-3 space-y-2 text-[0.90625rem] leading-[1.6] text-[#0B1F3A]/82">
                {selectedCompany.equipos.map((equipo) => (
                  <li key={equipo} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#0082C8]"
                    />
                    <span>{equipo}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Datos de contacto y sitio web */}
            {(selectedCompany.webUrl ||
              selectedCompany.contacto.person ||
              selectedCompany.contacto.email ||
              selectedCompany.contacto.phone) && (
              <div className="mt-6 space-y-2.5 rounded-lg border border-[#0B1F3A]/8 bg-[#F6F8FA] p-4 text-[0.875rem]">
                {selectedCompany.contacto.person && (
                  <p className="flex items-center gap-2.5 text-[#0B1F3A]">
                    <User
                      className="h-4 w-4 shrink-0 text-[#0082C8]"
                      aria-hidden="true"
                    />
                    <span className="font-semibold">
                      {selectedCompany.contacto.person}
                    </span>
                  </p>
                )}

                {selectedCompany.contacto.email && (
                  <a
                    href={`mailto:${selectedCompany.contacto.email}`}
                    className="flex items-center gap-2.5 text-[#0B1F3A]/80 transition-colors hover:text-[#0082C8]"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#0082C8]"
                      aria-hidden="true"
                    />
                    <span>{selectedCompany.contacto.email}</span>
                  </a>
                )}

                {selectedCompany.contacto.phone && (
                  <a
                    href={`tel:${selectedCompany.contacto.phone.replace(/[^\d+]/g, '')}`}
                    className="flex items-center gap-2.5 text-[#0B1F3A]/80 tabular-nums transition-colors hover:text-[#0082C8]"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-[#0082C8]"
                      aria-hidden="true"
                    />
                    <span>{selectedCompany.contacto.phone}</span>
                  </a>
                )}

                {selectedCompany.webUrl && selectedCompany.webLabel && (
                  <a
                    href={selectedCompany.webUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 font-semibold text-[#0082C8] transition-colors hover:text-[#0B1F3A]"
                  >
                    <ExternalLink
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{selectedCompany.webLabel}</span>
                  </a>
                )}
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 border-t border-[#0B1F3A]/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => {
                  setSelectedCompany(null);
                  onOpenBuyerRegistration();
                }}
                className="group inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#0082C8] px-5 py-2.5 text-[0.8125rem] font-bold tracking-[0.05em] text-white transition-[background-color,transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#0EA5E9] hover:shadow-[0_10px_24px_rgba(14,165,233,0.32)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0082C8]"
              >
                <span>QUIERO SER COMPRADOR</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => setSelectedCompany(null)}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-md border border-[#0B1F3A]/15 px-4 py-2.5 text-[0.8125rem] font-semibold text-[#0B1F3A] transition-colors hover:bg-[#F6F8FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0082C8]"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

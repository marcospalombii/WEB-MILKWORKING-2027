import { useState } from 'react';
import { ArrowRight, Check, Copy, Mail, MapPin } from 'lucide-react';
import { SHOW_INSTITUTIONAL_BACKING_SECTION } from '../../data/navigation';
import { Reveal } from '../Reveal';

interface ContactoRespaldoSectionProps {
  onOpenBuyerRegistration: () => void;
}

const ORGANIZERS = ['MAFEK.ING', 'Kreff Creative Lab'] as const;

const SPONSORS = ['CAFyPEL'] as const;

const INSTITUTIONAL_PARTNERS = [
  'APYMEL',
  'APYMIL',
  'CIL',
  'AUT',
  'AUPYL',
  'Dirección Provincial de Lechería de la Provincia de Santa Fe',
] as const;

const CONTACT_EMAIL = 'MW2027@gmail.com';

export function ContactoRespaldoSection({
  onOpenBuyerRegistration,
}: ContactoRespaldoSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="contacto"
      aria-labelledby={
        SHOW_INSTITUTIONAL_BACKING_SECTION
          ? 'heading-contacto'
          : 'heading-cierre'
      }
    >
      {/* Bloque superior: Respaldo institucional + Sede y contacto */}
      {SHOW_INSTITUTIONAL_BACKING_SECTION && (
        <div className="border-b border-[#0B1F3A]/10 bg-[#F6F8FA] py-20 text-[#0B1F3A] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-[0.8125rem] font-semibold tracking-[0.04em] text-[#0082C8]">
                06. Respaldo, sede y contacto
              </p>
              <h2
                id="heading-contacto"
                className="mt-3 font-['Plus_Jakarta_Sans'] text-[clamp(1.75rem,3vw,2.375rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0B1F3A]"
              >
                Respaldo institucional y sede del encuentro
              </h2>
            </div>
          </Reveal>

          {/* Respaldo institucional en 3 niveles claros */}
          <Reveal delayMs={70} className="mt-12">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-lg border border-[#0B1F3A]/10 bg-white p-6 sm:p-7 lg:col-span-5">
                <p className="text-[0.8125rem] font-semibold tracking-[0.03em] text-[#0082C8]">
                  Organizan
                </p>
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {ORGANIZERS.map((entity) => (
                    <div
                      key={entity}
                      className="flex min-h-[72px] items-center justify-center rounded-md border border-[#0B1F3A]/10 bg-[#F6F8FA] px-4 py-3 text-center font-['Plus_Jakarta_Sans'] text-[0.96875rem] font-bold tracking-[-0.01em] text-[#0B1F3A]"
                    >
                      {entity}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-[#0B1F3A]/10 bg-white p-6 sm:p-7 lg:col-span-3">
                <p className="text-[0.8125rem] font-semibold tracking-[0.03em] text-[#0082C8]">
                  Auspicia
                </p>
                <div className="mt-5">
                  {SPONSORS.map((entity) => (
                    <div
                      key={entity}
                      className="flex min-h-[72px] items-center justify-center rounded-md border border-[#0B1F3A]/10 bg-[#F6F8FA] px-4 py-3 text-center font-['Plus_Jakarta_Sans'] text-[1.0625rem] font-extrabold tracking-[0.02em] text-[#0B1F3A]"
                    >
                      {entity}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-[#0B1F3A]/10 bg-white p-6 sm:p-7 lg:col-span-4">
                <p className="text-[0.8125rem] font-semibold tracking-[0.03em] text-[#0082C8]">
                  Invitan y acompañan
                </p>
                <ul className="mt-4 divide-y divide-[#0B1F3A]/8 text-[0.90625rem] font-semibold text-[#0B1F3A]">
                  {INSTITUTIONAL_PARTNERS.map((partner) => (
                    <li
                      key={partner}
                      className="py-2.5 leading-snug first:pt-1 last:pb-0"
                    >
                      {partner}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Lugar + Canal directo de contacto */}
          <Reveal delayMs={100} className="mt-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-lg border border-[#0B1F3A]/10 bg-white p-7 sm:p-8 lg:col-span-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#F6F8FA] text-[#0082C8]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[0.8125rem] font-semibold tracking-[0.03em] text-[#0082C8]">
                      Lugar del encuentro
                    </p>
                    <h3 className="mt-1.5 font-['Plus_Jakarta_Sans'] text-[1.375rem] font-bold tracking-[-0.02em] text-[#0B1F3A]">
                      Estación Belgrano
                    </h3>
                    <p className="mt-2 text-[0.96875rem] font-medium text-[#0B1F3A]/85">
                      Planta Alta - Centro de Convenciones
                    </p>
                    <p className="mt-1 text-[0.9375rem] text-[#0B1F3A]/70">
                      Bv. Gálvez 1150, Santa Fe, Argentina
                    </p>
                    <p className="mt-4 border-t border-[#0B1F3A]/8 pt-3.5 font-['Plus_Jakarta_Sans'] text-[0.875rem] font-semibold text-[#0B1F3A] tabular-nums">
                      16 de abril de 2027
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-lg border border-[#0B1F3A]/10 bg-white p-7 sm:p-8 lg:col-span-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#F6F8FA] text-[#0082C8]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[0.8125rem] font-semibold tracking-[0.03em] text-[#0082C8]">
                      Contacto institucional
                    </p>
                    <h3 className="mt-1.5 font-['Plus_Jakarta_Sans'] text-[1.1875rem] font-bold tracking-[-0.015em] text-[#0B1F3A]">
                      Consultas comerciales y coordinación
                    </h3>
                    <p className="mt-2 text-[0.90625rem] leading-[1.6] text-[#0B1F3A]/70">
                      Escribinos para recibir información sobre espacios
                      corporativos, auspicios o participación en la Ronda de
                      Negocios.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#0B1F3A]/8 pt-4">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="font-['Plus_Jakarta_Sans'] text-[0.96875rem] font-bold text-[#0082C8] transition-colors hover:text-[#0B1F3A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0082C8]"
                  >
                    {CONTACT_EMAIL}
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border border-[#0B1F3A]/15 px-3.5 py-2 text-[0.8125rem] font-semibold text-[#0B1F3A] transition-colors hover:bg-[#F6F8FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0082C8]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#0082C8]" aria-hidden="true" />
                        <span>Correo copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#0B1F3A]/65" aria-hidden="true" />
                        <span>Copiar correo</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
      )}

      {/* Bloque de cierre comercial de alto contraste */}
      <div className="relative overflow-hidden bg-[#0B1F3A] py-20 text-white sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center_top,rgba(14,165,233,0.16),transparent_62%)]"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <h2
                id="heading-cierre"
                className="font-['Plus_Jakarta_Sans'] text-[clamp(2rem,4.2vw,3.375rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white"
              >
                LOS PRÓXIMOS NEGOCIOS EMPIEZAN ACÁ.
              </h2>
              <p className="mt-5 text-[1.125rem] font-normal leading-relaxed text-[#BAE6FD] sm:text-[1.25rem]">
                Generamos negocios, conectamos innovación.
              </p>

              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  data-modal-trigger="comprador"
                  onClick={onOpenBuyerRegistration}
                  className="group inline-flex min-h-[50px] w-full shrink-0 cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-md bg-[#0082C8] px-8 py-3.5 text-[0.8125rem] font-bold tracking-[0.06em] text-white shadow-[0_6px_20px_rgba(0,130,200,0.28)] transition-[background-color,transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#0EA5E9] hover:shadow-[0_12px_30px_rgba(14,165,233,0.38)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7DD3FC] sm:w-auto"
                >
                  <span>QUIERO SER COMPRADOR</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                  />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

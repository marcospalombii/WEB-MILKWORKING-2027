import { useState } from 'react';
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import heroBgImage from '../assets/images/Congreso_MilkWorking.png';
import milkworkingLogo from '../assets/logos/milkworking_2027.svg';
import { EventCountdown } from './EventCountdown';

interface HeroSectionProps {
  onOpenBuyerRegistration: () => void;
}

const ESTACION_BELGRANO_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Estaci%C3%B3n+Belgrano,+Bv.+G%C3%A1lvez+1150,+Santa+Fe,+Argentina';

export function HeroSection({ onOpenBuyerRegistration }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="inicio"
      aria-labelledby="titulo-principal"
      className="relative isolate flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between overflow-hidden bg-[#0B1F3A] text-white"
    >
      {/* Fondo fotográfico del congreso con velo corporativo azul marino */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {!imageError ? (
          <img
            src={heroBgImage}
            alt=""
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center opacity-75"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_75%_25%,rgba(14,165,233,0.22),transparent_55%),linear-gradient(135deg,#0B1F3A_0%,#102A4C_55%,#071529_100%)]" />
        )}

        {/* Scrim direccional equilibrado: protege la lectura y deja respirar la fotografía */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/82 via-[#0B1F3A]/55 to-[#0B1F3A]/52" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1F3A]/45 via-transparent to-[#0B1F3A]/75" />

        {/* Sutil acento lumínico técnico superior */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0EA5E9]/40 to-transparent" />
      </div>

      {/* Contenido principal en dos columnas equilibradas */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Columna izquierda: texto principal y acción */}
          <div className="lg:col-span-7 xl:col-span-6">
            <h1
              id="titulo-principal"
              className="font-['Plus_Jakarta_Sans'] text-[clamp(2.25rem,4.5vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-white"
            >
              Ronda de negocios e innovación
            </h1>

            <p className="mt-4 font-['Plus_Jakarta_Sans'] text-[clamp(1.0625rem,1.65vw,1.375rem)] font-light leading-[1.35] tracking-[0.06em] text-[#7DD3FC]">
              PARA LA CADENA LÁCTEA REGIONAL
            </p>

            <p className="mt-6 max-w-xl text-[1.125rem] font-normal leading-[1.6] tracking-[0.005em] text-white/90 sm:text-[1.25rem]">
              Generamos negocios, conectamos innovación.
            </p>

            <div
              aria-hidden="true"
              className="mt-8 h-px w-16 bg-[#0EA5E9]/70"
            />

            {/* Disparador principal para inscripción de compradores */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                data-modal-trigger="comprador"
                onClick={onOpenBuyerRegistration}
                className="group inline-flex min-h-[50px] shrink-0 cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-md bg-[#0082C8] px-8 py-3.5 text-[0.8125rem] font-bold tracking-[0.06em] text-white shadow-[0_6px_20px_rgba(0,130,200,0.28)] transition-[background-color,transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#0EA5E9] hover:shadow-[0_12px_30px_rgba(14,165,233,0.38)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7DD3FC]"
              >
                <span>QUIERO SER COMPRADOR</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                />
              </button>
            </div>
          </div>

          {/* Columna derecha: logotipo oficial MILKWORKING 2027, fecha destacada y ubicación */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end xl:col-span-6">
            <div className="flex w-full max-w-[380px] flex-col items-center text-center sm:max-w-[480px] lg:max-w-full xl:max-w-[580px]">
              <img
                src={milkworkingLogo}
                alt="MILKWORKING 2027 · Santa Fe"
                className="h-auto w-full select-none drop-shadow-[0_14px_34px_rgba(7,21,41,0.55)]"
              />

              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
                <p className="whitespace-nowrap font-['Plus_Jakarta_Sans'] text-[clamp(1.5rem,2.4vw,1.95rem)] font-semibold leading-none tracking-[0.03em] text-white tabular-nums">
                  16 de abril 2027
                </p>

                <a
                  href={ESTACION_BELGRANO_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#7DD3FC]/40 bg-[#0B1F3A]/45 px-5 py-2.5 text-[0.875rem] font-semibold tracking-[0.02em] text-white backdrop-blur-xs transition-[background-color,border-color,color,transform] duration-200 ease-out hover:-translate-y-px hover:border-[#7DD3FC] hover:bg-[#0082C8] hover:text-white active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7DD3FC]"
                >
                  <MapPin
                    aria-hidden="true"
                    className="h-4 w-4 text-[#7DD3FC] transition-colors duration-200 group-hover:text-white"
                  />
                  <span>Cómo llegar</span>
                </a>
              </div>

              <EventCountdown />
            </div>
          </div>
        </div>
      </div>

      {/* Indicador sutil de recorrido */}
      <div className="mx-auto w-full max-w-7xl px-5 pb-7 sm:px-8">
        <div className="flex items-center justify-between border-t border-white/12 pt-5 text-[0.8125rem] text-white/65">
          <span>Cadena láctea regional · Encuentro B2B</span>
          <a
            href="#el-evento"
            className="inline-flex items-center gap-2 whitespace-nowrap font-medium text-white/80 transition-colors duration-150 hover:text-[#7DD3FC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC]"
          >
            <span>Recorrer secciones</span>
            <ArrowDown aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

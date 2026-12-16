import { OFERENTES_LOGOS } from '../../data/oferentesLogos';

export function OferentesCarouselSection() {
  if (OFERENTES_LOGOS.length === 0) {
    return null;
  }

  return (
    <section
      id="oferentes"
      aria-label="Empresas oferentes participantes"
      className="relative w-full border-b border-[#0B1F3A]/8 bg-white py-9 sm:py-11"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-center font-['Plus_Jakarta_Sans'] text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[#0B1F3A]/55">
          Empresas oferentes participantes
        </p>
      </div>

      <div className="mw-marquee-viewport relative mt-6 overflow-hidden sm:mt-7">
        {/* Degradados laterales sutiles para entrada y salida limpia */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white via-white/85 to-transparent sm:w-28 lg:w-36"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white via-white/85 to-transparent sm:w-28 lg:w-36"
        />

        <div className="mw-marquee-track flex w-max items-center will-change-transform">
          {/* Pista principal accesible */}
          <ul className="flex shrink-0 items-center gap-8 pr-8 sm:gap-14 sm:pr-14">
            {OFERENTES_LOGOS.map((logo) => (
              <li
                key={logo.id}
                tabIndex={0}
                className="group/logo flex h-24 w-44 shrink-0 items-center justify-center rounded-md px-3 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#0082C8]/50 sm:h-32 sm:w-56 sm:px-4"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  loading="lazy"
                  decoding="async"
                  style={
                    logo.scale
                      ? { transform: `scale(${logo.scale})` }
                      : undefined
                  }
                  className="max-h-full max-w-full select-none object-contain mix-blend-multiply opacity-75 grayscale transition-[filter,opacity] duration-300 ease-out group-hover/logo:opacity-100 group-hover/logo:grayscale-0 group-focus-visible/logo:opacity-100 group-focus-visible/logo:grayscale-0"
                />
              </li>
            ))}
          </ul>

          {/* Pista duplicada para bucle continuo sin cortes */}
          <ul
            aria-hidden="true"
            className="mw-marquee-duplicate flex shrink-0 items-center gap-8 pr-8 sm:gap-14 sm:pr-14"
          >
            {OFERENTES_LOGOS.map((logo) => (
              <li
                key={`${logo.id}-dup`}
                className="group/logo flex h-24 w-44 shrink-0 items-center justify-center px-3 sm:h-32 sm:w-56 sm:px-4"
              >
                <img
                  src={logo.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={
                    logo.scale
                      ? { transform: `scale(${logo.scale})` }
                      : undefined
                  }
                  className="max-h-full max-w-full select-none object-contain mix-blend-multiply opacity-75 grayscale transition-[filter,opacity] duration-300 ease-out group-hover/logo:opacity-100 group-hover/logo:grayscale-0"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

import { NAV_ITEMS } from '../data/navigation';

export function Footer() {
  return (
    <footer className="border-t border-white/12 bg-[#0B1F3A] text-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 border-b border-white/12 pb-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-['Plus_Jakarta_Sans'] text-[1.0625rem] font-extrabold tracking-[-0.02em] text-white">
              MILKWORKING{' '}
              <span className="font-semibold text-[#0EA5E9] tabular-nums">
                2027
              </span>
            </p>
            <p className="mt-1.5 text-[0.875rem] text-white/72">
              Estación Belgrano · Bv. Gálvez 1150 · Santa Fe, Argentina
            </p>
            <p className="mt-1.5 text-[0.875rem] text-white/80">
              Contacto:{' '}
              <a
                href="mailto:MW2027@gmail.com"
                className="font-semibold text-[#7DD3FC] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC]"
              >
                MW2027@gmail.com
              </a>
            </p>
          </div>

          <nav
            aria-label="Navegación de pie de página"
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[0.875rem] text-white/72"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="whitespace-nowrap transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-[0.8125rem] text-white/58 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2027 MILKWORKING. Todos los derechos reservados.</p>
          <p>16 de abril de 2027 · Ronda de Negocios e Innovación</p>
        </div>
      </div>
    </footer>
  );
}

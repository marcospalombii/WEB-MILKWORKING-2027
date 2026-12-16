import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import milkworkingNavbarLogo from '../assets/logos/milkworking_large.svg';
import { NAV_ITEMS } from '../data/navigation';
import type { SectionId } from '../types/registration';

interface NavbarProps {
  activeSection: SectionId;
  isScrolled: boolean;
}

export function Navbar({ activeSection, isScrolled }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const navbarItems = NAV_ITEMS.filter((item) => item.id !== 'contacto');

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-[background-color,border-color,box-shadow] duration-200 ease-out ${
        isScrolled
          ? 'border-[#0B1F3A]/10 bg-white/95 shadow-[0_4px_20px_rgba(11,31,58,0.06)] backdrop-blur-md'
          : 'border-[#0B1F3A]/8 bg-white/98 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:gap-8 sm:px-8">
        <a
          href="#inicio"
          onClick={handleLinkClick}
          aria-label="MILKWORKING 2027 · Ir al inicio"
          className="inline-flex min-w-0 shrink-0 items-center transition-opacity duration-150 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0082C8]"
        >
          <img
            src={milkworkingNavbarLogo}
            alt="MILKWORKING 2027"
            className="h-5 w-auto max-w-full select-none object-contain sm:h-6"
          />
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 lg:flex xl:gap-9"
        >
          {navbarItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative shrink-0 whitespace-nowrap py-2 text-[0.875rem] font-medium tracking-[-0.005em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0082C8] ${
                  isActive
                    ? 'text-[#0B1F3A]'
                    : 'text-[#0B1F3A]/68 hover:text-[#0B1F3A]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#0082C8] transition-transform duration-200 ease-out ${
                    isActive
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="navegacion-movil"
          aria-label={
            mobileOpen
              ? 'Cerrar menú de navegación'
              : 'Abrir menú de navegación'
          }
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-[#0B1F3A] transition-colors duration-150 hover:bg-[#F6F8FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0082C8] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <div
        id="navegacion-movil"
        className={`overflow-hidden border-t border-[#0B1F3A]/8 bg-white transition-[max-height,opacity] duration-200 ease-out lg:hidden ${
          mobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 border-t-0 opacity-0'
        }`}
      >
        <nav
          aria-label="Navegación móvil"
          className="mx-auto flex max-w-7xl flex-col px-5 py-3 sm:px-8"
        >
          {navbarItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={handleLinkClick}
                aria-current={isActive ? 'page' : undefined}
                tabIndex={mobileOpen ? 0 : -1}
                className={`flex min-h-[44px] items-center justify-between border-b border-[#0B1F3A]/6 text-[0.9375rem] font-medium transition-colors duration-150 last:border-b-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0082C8] ${
                  isActive
                    ? 'text-[#0082C8]'
                    : 'text-[#0B1F3A]/80 hover:text-[#0B1F3A]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="text-xs font-medium text-[#0082C8]">
                    Actual
                  </span>
                )}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

import type { NavItem } from '../types/registration';

/**
 * Banderas de visibilidad temporal para secciones con contenido en confirmación.
 * Cambiá a `true` para reactivar cada sección y su enlace en la navegación y el pie de página.
 */
export const SHOW_AGENDA_SECTION = false;
export const SHOW_DISSERTATIONS_SECTION = false;
export const SHOW_INSTITUTIONAL_BACKING_SECTION = false;

const ALL_NAV_ITEMS: NavItem[] = [
  { id: 'inicio', label: 'Inicio', href: '#inicio' },
  { id: 'el-evento', label: 'El evento', href: '#el-evento' },
  { id: 'oferentes', label: 'Oferentes', href: '#oferentes' },
  { id: 'compradores', label: 'Compradores', href: '#compradores' },
  { id: 'programa', label: 'Programa', href: '#programa' },
  { id: 'disertaciones', label: 'Disertaciones', href: '#disertaciones' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
];

export const NAV_ITEMS: NavItem[] = ALL_NAV_ITEMS.filter((item) => {
  if (!SHOW_AGENDA_SECTION && item.id === 'programa') return false;
  if (!SHOW_DISSERTATIONS_SECTION && item.id === 'disertaciones') return false;
  return true;
});

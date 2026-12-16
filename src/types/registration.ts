export type SectionId =
  | 'inicio'
  | 'el-evento'
  | 'oferentes'
  | 'compradores'
  | 'programa'
  | 'disertaciones'
  | 'contacto';

export interface NavItem {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
}

export interface StageSectionMeta {
  id: Exclude<SectionId, 'inicio'>;
  index: string;
  title: string;
  summary: string;
  surface: 'white' | 'pearl';
}

export const COUNTRIES = [
  'Argentina',
  'Uruguay',
  'Paraguay',
  'Brasil',
  'Chile',
  'Otro país',
] as const;

export const INSTITUTIONS = [
  'Ninguna / Participación independiente',
  'CAFyPEL',
  'APYMEL',
  'APYMIL',
  'CIL',
  'AUT',
  'AUPYL',
  'Dirección Provincial de Lechería de la Provincia de Santa Fe',
  'Otra cámara o entidad sectorial',
] as const;

export const SHARED_RUBROS = [
  'Equipamientos industriales',
  'Tecnología para tambos',
  'Refrigeración industrial',
  'Insumos y servicios',
  'Automatización y control de procesos',
  'Genética, nutrición y sanidad',
  'Energía, eficiencia y sustentabilidad',
  'Envases, logística y calidad láctea',
] as const;

export const COMPRADOR_ACTIVITIES = [
  'Producción primaria de leche – Tambo',
  'Procesamiento de leche – Industria',
] as const;

export const DEFAULT_MEETING_OPTION =
  'A definir con la organización según disponibilidad y afinidad';

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export interface FleetCoveredService {
  slug: string;
  label: string;
}

export type FleetUnitId = 'furgones' | 'cisternas' | 'furgon-sotano';

export interface FleetUnit {
  id: FleetUnitId;
  name: string;
  code: string;
  category: string;
  highlightBadge: string;
  shortSummary: string;
  summary: string;
  coveredServices: FleetCoveredService[];
  applications: string[];
  image: string;
  imageAlt: string;
  imageClass?: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  defaultQuoteSlug: string;
}

export const fleetUnits: FleetUnit[] = [
  {
    id: 'furgones',
    name: 'Furgón Cerrado',
    code: 'UNI-01',
    category: 'Residuos Sólidos y Activos',
    highlightBadge: 'Carga Cerrada Segura',
    shortSummary:
      'Recolección y traslado seguro de residuos sólidos, materiales reaprovechables y activos para destrucción notarial.',
    summary:
      'Unidad cerrada diseñada para el retiro ordenado y reservado de residuos sólidos peligrosos y no peligrosos, excedentes valorizables y mercaderías sujetas a destrucción notarial ante SUNAT.',
    coveredServices: [
      { slug: 'recoleccion-y-transporte-residuos-solidos', label: 'Residuos Sólidos' },
      { slug: 'destruccion-notarial-de-activos', label: 'Destrucción Notarial SUNAT' },
      { slug: 'comercializacion-de-residuos-reaprovechables', label: 'Residuos Reaprovechables' },
      { slug: 'gestion-integral-de-residuos', label: 'Gestión Integral' },
    ],
    applications: [
      'Recolección de residuos sólidos peligrosos y no peligrosos embalados o en contenedores.',
      'Traslado seguro y reservado para destrucción notarial de activos ante SUNAT.',
      'Retiro de materiales reaprovechables en plantas industriales y almacenes.',
    ],
    image: '/images/fleet-real/08-hyundai-sede-corporativa.jpg',
    imageAlt: 'Furgón cerrado y personal operativo de Ecodany S.A.C. en sede corporativa',
    imageClass: 'object-[36%_78%] scale-[1.24] origin-[38%_78%]',
    defaultQuoteSlug: 'recoleccion-y-transporte-residuos-solidos',
  },
  {
    id: 'cisternas',
    name: 'Camión Cisterna de Succión',
    code: 'UNI-02',
    category: 'Succión de Residuos Líquidos',
    highlightBadge: 'Succión al Vacío',
    shortSummary:
      'Succión y transporte seguro de residuos líquidos peligrosos y no peligrosos bajo supervisión profesional.',
    summary:
      'Unidad cisterna equipada con sistema de succión y válvulas de control para la evacuación segura de efluentes, lodos, trampas de grasa y residuos líquidos industriales.',
    coveredServices: [
      { slug: 'succion-y-transporte-residuos-liquidos', label: 'Succión de Residuos Líquidos' },
      { slug: 'gestion-integral-de-residuos', label: 'Gestión Integral' },
    ],
    applications: [
      'Succión y traslado controlado de residuos líquidos peligrosos y no peligrosos.',
      'Evacuación de trampas de grasa, pozos, tanques y efluentes industriales.',
      'Operación con personal habilitado y supervisión profesional en planta.',
    ],
    image: '/images/fleet-cisterna-ecodany.jpg',
    imageAlt: 'Camión cisterna de succión de residuos líquidos de Ecodany S.A.C.',
    secondaryImage: '/images/fleet-cisterna-succion.jpg',
    secondaryImageAlt:
      'Vista posterior del sistema de succión, manguera y válvulas del camión cisterna de Ecodany S.A.C.',
    defaultQuoteSlug: 'succion-y-transporte-residuos-liquidos',
  },
  {
    id: 'furgon-sotano',
    name: 'Furgón para Sótanos',
    code: 'UNI-03',
    category: 'Acceso a Sótanos · Altura 2.0 m',
    highlightBadge: 'Altura máx. 2.0 m',
    shortSummary:
      'Unidad compacta de perfil bajo (2 m de alto) diseñada para ingresar a sótanos y estacionamientos subterráneos.',
    summary:
      'Furgón cerrado cuya carrocería no supera la altura de la cabina, permitiendo el acceso directo a sótanos (-1, -2, -3) en edificios corporativos, hoteles, clínicas y centros comerciales.',
    coveredServices: [
      { slug: 'recoleccion-y-transporte-residuos-solidos', label: 'Residuos Sólidos en Sótanos' },
      { slug: 'comercializacion-de-residuos-reaprovechables', label: 'Residuos Reaprovechables' },
      { slug: 'gestion-integral-de-residuos', label: 'Gestión Integral' },
    ],
    applications: [
      'Ingreso directo a sótanos y estacionamientos con altura restringida hasta 2.10 m.',
      'Recolección ordenada en edificios corporativos, clínicas, hoteles y centros comerciales.',
      'Retiro seguro desde el punto de acopio sin maniobras externas innecesarias.',
    ],
    image: '/images/fleet-furgon-sotano.jpg',
    imageAlt:
      'Furgón de perfil bajo de 2 metros de altura de Ecodany S.A.C. ingresando a un sótano con altura máxima de 2.10 m',
    defaultQuoteSlug: 'recoleccion-y-transporte-residuos-solidos',
  },
];

export function getFleetUnitsByIds(ids: string[]): FleetUnit[] {
  return ids
    .map((id) => fleetUnits.find((unit) => unit.id === id))
    .filter((unit): unit is FleetUnit => Boolean(unit));
}

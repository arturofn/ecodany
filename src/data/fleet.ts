export interface FleetSpecPill {
  label: string;
  value: string;
}

export interface FleetUnit {
  id: string;
  name: string;
  code: string;
  category: string;
  summary: string;
  specPills: FleetSpecPill[];
  applications: string[];
  image: string;
  imageAlt: string;
}

export const fleetUnits: FleetUnit[] = [
  {
    id: 'furgones',
    name: 'Furgones Cerrados',
    code: 'UNI-01',
    category: 'Carga Segura y Contenida',
    summary:
      'Unidades cerradas ideales para el traslado seguro y reservado de residuos sólidos, materiales reaprovechables y activos sujetos a destrucción notarial.',
    specPills: [
      { label: 'Carga', value: 'Sólidos / Activos' },
      { label: 'Carrocería', value: 'Cerrada segura' },
      { label: 'Uso ideal', value: 'SUNAT y reciclaje' },
    ],
    applications: [
      'Residuos sólidos embalados o en contenedores',
      'Traslado para destrucción notarial de activos',
      'Recolección de residuos reaprovechables',
    ],
    image: '/images/fleet-furgon.png',
    imageAlt: 'Furgón industrial blanco de flota corporativa',
  },
  {
    id: 'compactadores',
    name: 'Camiones Compactadores',
    code: 'UNI-02',
    category: 'Alta Capacidad Sólida',
    summary:
      'Unidades diseñadas para optimizar el volumen en la recolección y transporte continuo de residuos sólidos generados en plantas, almacenes y sedes corporativas.',
    specPills: [
      { label: 'Carga', value: 'Residuos sólidos' },
      { label: 'Sistema', value: 'Compactación' },
      { label: 'Uso ideal', value: 'Alto volumen' },
    ],
    applications: [
      'Recolección programada de residuos sólidos',
      'Operaciones de gestión integral en grandes instalaciones',
      'Reducción de volumen para traslado eficiente',
    ],
    image: '/images/fleet-compactador.png',
    imageAlt: 'Camión compactador blanco de residuos sólidos',
  },
  {
    id: 'cisternas',
    name: 'Camiones Cisterna',
    code: 'UNI-03',
    category: 'Succión y Líquidos',
    summary:
      'Unidades especializadas para la succión y transporte seguro de residuos líquidos peligrosos y no peligrosos bajo supervisión profesional.',
    specPills: [
      { label: 'Carga', value: 'Residuos líquidos' },
      { label: 'Alcance', value: 'Peligrosos / No pel.' },
      { label: 'Control', value: 'Supervisión técnica' },
    ],
    applications: [
      'Succión de efluentes y residuos líquidos peligrosos',
      'Transporte de residuos líquidos no peligrosos',
      'Atención bajo protocolos de ingreso a planta',
    ],
    image: '/images/fleet-cisterna.png',
    imageAlt: 'Camión cisterna industrial de acero inoxidable y cabina blanca',
  },
  {
    id: 'remolques',
    name: 'Remolques y Unidades Especiales',
    code: 'UNI-04',
    category: 'Gran Volumen Industrial',
    summary:
      'Unidades de apoyo para requerimientos logísticos de mayor escala, cargas voluminosas y operaciones industriales específicas según necesidad del cliente.',
    specPills: [
      { label: 'Carga', value: 'Gran volumen' },
      { label: 'Modalidad', value: 'Operativos industriales' },
      { label: 'Acceso', value: 'Personal habilitado' },
    ],
    applications: [
      'Traslado de cargas industriales de gran volumen',
      'Apoyo en operativos especiales y bajas de activos',
      'Movilización de materiales para valorización o reciclaje',
    ],
    image: '/images/fleet-remolque.png',
    imageAlt: 'Tractocamión blanco con remolque industrial',
  },
];

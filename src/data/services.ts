import type { FleetUnitId } from './fleet';

export type ServiceIcon =
  | 'layers'
  | 'users'
  | 'truck'
  | 'droplet'
  | 'scale'
  | 'recycle';

export type ServiceGroup = 'operacion' | 'especializados';

export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  badge: string;
  group: ServiceGroup;
  unitIds: FleetUnitId[];
  summary: string;
  brochureText: string;
  extendedContext: string;
  scopeItems: string[];
  idealFor: string[];
  iconName: ServiceIcon;
  image: string;
  imageAlt: string;
  featured?: boolean;
  unitRecommendation: string;
}

export const services: ServiceItem[] = [
  {
    number: '01',
    slug: 'recoleccion-y-transporte-residuos-solidos',
    title: 'Recolección y Transporte de Residuos Sólidos',
    shortTitle: 'Residuos Sólidos',
    category: 'Residuos Sólidos',
    badge: 'Planta y Sótanos (2 m)',
    group: 'operacion',
    unitIds: ['furgones', 'furgon-sotano'],
    summary:
      'Recolección y transporte de residuos sólidos peligrosos y no peligrosos, incluyendo acceso directo a sótanos con furgón de perfil bajo (2 m).',
    brochureText:
      'Brindamos servicios de recolección y transporte de residuos sólidos peligrosos y no peligrosos; el servicio es realizado por personal debidamente capacitado y habilitado.',
    extendedContext:
      'Operamos el recojo y traslado de residuos sólidos generados por actividades industriales, comerciales y corporativas, diferenciando adecuadamente entre corrientes peligrosas y no peligrosas. Para edificios con estacionamientos subterráneos de altura restringida, disponemos de furgón cerrado de 2 metros de altura que ingresa directamente hasta los sótanos.',
    scopeItems: [
      'Recolección de residuos sólidos peligrosos y no peligrosos.',
      'Acceso directo a sótanos (-1, -2, -3) con furgón de 2 m de alto.',
      'Carga y traslado con personal capacitado y habilitado.',
      'Unidades cerradas según volumen, tipo de residuo y altura de ingreso.',
      'Cumplimiento riguroso de la normativa nacional y seguridad en ruta.',
    ],
    idealFor: [
      'Industrias, plantas operativas y almacenes',
      'Edificios corporativos, hoteles y clínicas con sótanos',
      'Centros comerciales y estacionamientos subterráneos',
      'Operaciones empresariales con generación periódica',
    ],
    iconName: 'truck',
    image: '/images/fleet-furgon-sotano.jpg',
    imageAlt: 'Furgón bajo de 2 metros de Ecodany S.A.C. ingresando a un sótano con altura máxima de 2.10 m',
    unitRecommendation: 'Furgón cerrado y furgón bajo de 2 m para acceso a sótanos',
  },
  {
    number: '02',
    slug: 'succion-y-transporte-residuos-liquidos',
    title: 'Succión y Transporte de Residuos Líquidos',
    shortTitle: 'Residuos Líquidos',
    category: 'Residuos Líquidos',
    badge: 'Supervisión Profesional',
    group: 'operacion',
    unitIds: ['cisternas'],
    summary:
      'Succión y transporte de residuos líquidos peligrosos y no peligrosos con personal habilitado para ingreso a planta y supervisión profesional.',
    brochureText:
      'Brindamos succión y transporte de residuos líquidos peligrosos y no peligrosos; el servicio es realizado por personal debidamente capacitado y habilitado para el ingreso a las instalaciones del cliente, y todo el proceso está bajo supervisión de profesionales.',
    extendedContext:
      'Ejecutamos maniobras controladas de succión y traslado de efluentes y residuos líquidos mediante camión cisterna equipado con manguera y válvulas de control, cumpliendo los protocolos de ingreso y seguridad exigidos por las instalaciones industriales y corporativas.',
    scopeItems: [
      'Succión y traslado de residuos líquidos peligrosos.',
      'Succión y traslado de residuos líquidos no peligrosos.',
      'Personal capacitado y habilitado para ingreso a planta.',
      'Supervisión permanente de profesionales durante todo el proceso.',
      'Operación con camión cisterna especializado de nuestra flota.',
    ],
    idealFor: [
      'Plantas de procesamiento y producción industrial',
      'Instalaciones mineras y energéticas',
      'Empresas con trampas de grasa, pozos o tanques industriales',
      'Estaciones de servicio y patios de maniobras',
    ],
    iconName: 'droplet',
    image: '/images/fleet-cisterna-ecodany.jpg',
    imageAlt: 'Camión cisterna de succión de residuos líquidos de Ecodany S.A.C.',
    unitRecommendation: 'Camión cisterna especializado con sistema de succión',
  },
  {
    number: '03',
    slug: 'gestion-integral-de-residuos',
    title: 'Gestión Integral de Residuos',
    shortTitle: 'Gestión Integral',
    category: 'Gestión Corporativa',
    badge: 'Servicio End-to-End',
    group: 'operacion',
    unitIds: ['furgones', 'cisternas', 'furgon-sotano'],
    summary:
      'Administramos todas las actividades relacionadas con la segregación, almacenamiento, recolección y transporte de residuos.',
    brochureText:
      'Administramos todas las actividades relacionadas con la segregación, almacenamiento, recolección y transporte de residuos.',
    extendedContext:
      'Diseñamos y ejecutamos la administración operativa de los residuos generados en sus instalaciones, alineando cada etapa con la normativa nacional vigente para garantizar trazabilidad, orden sanitario y protección ambiental continua.',
    scopeItems: [
      'Segregación en fuente según clasificación de residuos.',
      'Acondicionamiento y gestión de áreas de almacenamiento temporal.',
      'Recolección programada dentro de las instalaciones del cliente.',
      'Transporte seguro con unidades adecuadas y personal habilitado.',
      'Supervisión orientada al cumplimiento normativo nacional.',
    ],
    idealFor: [
      'Plantas industriales y centros de manufactura',
      'Almacenes y centros logísticos',
      'Edificios corporativos y sedes empresariales',
      'Empresas del sector minero, consumo masivo y servicios',
    ],
    iconName: 'layers',
    image: '/images/fleet-real/03-hino-planta-industrial.jpg',
    imageAlt: 'Unidad cerrada de Ecodany S.A.C. en operación junto a estación de almacenamiento y contenedor de residuos en planta industrial',
    unitRecommendation: 'Furgón cerrado, camión cisterna y furgón para sótanos según operación',
  },
  {
    number: '04',
    slug: 'destruccion-notarial-de-activos',
    title: 'Destrucción Notarial de Activos',
    shortTitle: 'Destrucción Notarial',
    category: 'Cumplimiento SUNAT',
    badge: 'SUNAT y Notario Público',
    group: 'especializados',
    unitIds: ['furgones'],
    summary:
      'Destrucción de bienes vencidos o deteriorados coordinada con SUNAT y con presencia de Notario Público para sustento tributario.',
    brochureText:
      'El valor de los activos disminuye por vencimiento o deterioro; para que esta desvalorización de bienes sea considerada como gasto deducible para sus declaraciones de Impuesto a la Renta, deben ser destruidos previa coordinación con SUNAT y con presencia de un Notario Público.',
    extendedContext:
      'Acompañamos a las áreas contables, tributarias y de operaciones en la baja y destrucción controlada de mercaderías, insumos o activos deteriorados y vencidos, resguardando la formalidad requerida ante SUNAT y con fe notarial.',
    scopeItems: [
      'Gestión operativa previa en coordinación con SUNAT.',
      'Ejecución en presencia de un Notario Público.',
      'Atención de activos deteriorados, obsoletos o vencidos.',
      'Respaldo operativo para sustento en Impuesto a la Renta.',
      'Retiro y transporte controlado de los residuos resultantes.',
    ],
    idealFor: [
      'Empresas de consumo masivo y retail',
      'Laboratorios, distribuidoras y almacenes',
      'Áreas contables, tributarias y de auditoría',
      'Corporaciones que requieren dar de baja inventarios o equipos',
    ],
    iconName: 'scale',
    image: '/images/service-destruccion-notarial.jpg',
    imageAlt: 'Verificación notarial y firma de actas para destrucción de activos en almacén',
    featured: true,
    unitRecommendation: 'Furgón cerrado de carga segura y reservada',
  },
  {
    number: '05',
    slug: 'comercializacion-de-residuos-reaprovechables',
    title: 'Comercialización de Residuos Reaprovechables',
    shortTitle: 'Residuos Reaprovechables',
    category: 'Economía Circular',
    badge: 'Valorización y Reciclaje',
    group: 'especializados',
    unitIds: ['furgones', 'furgon-sotano'],
    summary:
      'Compramos residuos peligrosos y no peligrosos reaprovechables con fines de tratamiento, recuperación y reciclaje.',
    brochureText:
      'Compramos residuos peligrosos y no peligrosos reaprovechables con fines de tratamiento, recuperación y reciclaje.',
    extendedContext:
      'Convertimos los excedentes y materiales valorizables de su operación en una oportunidad responsable de recuperación. Evaluamos y adquirimos corrientes reaprovechables para dirigirlas a procesos formales de tratamiento y reciclaje.',
    scopeItems: [
      'Compra de residuos reaprovechables no peligrosos.',
      'Compra de residuos peligrosos con potencial de recuperación.',
      'Destinación orientada a tratamiento, recuperación y reciclaje.',
      'Coordinación de retiro y transporte desde sus instalaciones.',
      'Aporte directo al desarrollo sostenible y la economía circular.',
    ],
    idealFor: [
      'Industrias con mermas o excedentes valorizables',
      'Almacenes con generación constante de reciclables',
      'Empresas comprometidas con metas ambientales',
      'Operaciones que buscan reducir su disposición final',
    ],
    iconName: 'recycle',
    image: '/images/service-reaprovechables.jpg',
    imageAlt: 'Centro de valorización con fardos de cartón, plásticos y materiales reciclables clasificados',
    unitRecommendation: 'Furgón cerrado y furgón bajo para sótanos',
  },
  {
    number: '06',
    slug: 'capacitacion-y-sensibilizacion',
    title: 'Capacitación y Sensibilización en Gestión de Residuos',
    shortTitle: 'Capacitación Ambiental',
    category: 'Asesoría y Formación',
    badge: 'Equipo Multidisciplinario',
    group: 'especializados',
    unitIds: [],
    summary:
      'Especialistas en Gestión Ambiental y Residuos Industriales con amplia experiencia en asesoría ambiental empresarial.',
    brochureText:
      'Somos profesionales multidisciplinarios especialistas en Gestión Ambiental y Residuos Industriales con amplia experiencia en asesoría ambiental.',
    extendedContext:
      'Fortalecemos las capacidades de sus equipos operativos y administrativos mediante jornadas de capacitación, sensibilización y asesoría técnica orientadas a una correcta cultura ambiental y al cumplimiento normativo en su organización.',
    scopeItems: [
      'Talleres prácticos de segregación y manejo seguro de residuos.',
      'Sensibilización ambiental orientada a colaboradores y contratistas.',
      'Asesoría técnica en gestión de residuos industriales.',
      'Acompañamiento por profesionales multidisciplinarios.',
      'Lineamientos alineados con la normativa ambiental nacional.',
    ],
    idealFor: [
      'Áreas de SSOMA y gestión ambiental',
      'Equipos operativos y de planta',
      'Comités de seguridad y sostenibilidad',
      'Empresas que buscan fortalecer su cultura ambiental',
    ],
    iconName: 'users',
    image: '/images/service-capacitacion.jpg',
    imageAlt: 'Especialista ambiental capacitando a equipo operativo industrial en gestión de residuos',
    unitRecommendation: 'Ejecución presencial en planta u oficina / asesoría técnica',
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((item) => item.slug === slug);
}

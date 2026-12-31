export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    number: '01',
    question: '¿Atienden tanto residuos peligrosos como no peligrosos?',
    answer:
      'Sí. En Ecodany S.A.C. realizamos recolección, succión, transporte y comercialización de residuos sólidos y líquidos, tanto peligrosos como no peligrosos, cumpliendo estrictamente la normativa nacional vigente.',
  },
  {
    number: '02',
    question: '¿Cómo funciona la Destrucción Notarial de Activos ante SUNAT?',
    answer:
      'Cuando sus bienes pierden valor por vencimiento o deterioro y desea sustentar esa desvalorización como gasto deducible para el Impuesto a la Renta, la destrucción se ejecuta previa coordinación con SUNAT y en presencia de un Notario Público. Nuestro equipo se encarga de la logística operativa, el retiro y el transporte controlado.',
  },
  {
    number: '03',
    question: '¿Qué actividades incluye la Gestión Integral de Residuos?',
    answer:
      'Administramos todas las actividades relacionadas con la segregación, almacenamiento, recolección y transporte de residuos generados en sus diversas operaciones, bajo supervisión orientada a la calidad, responsabilidad, salud y protección ambiental.',
  },
  {
    number: '04',
    question: '¿Su personal está habilitado para ingresar a plantas e instalaciones corporativas?',
    answer:
      'Sí. Nuestros servicios son ejecutados por personal debidamente capacitado y habilitado para el ingreso a las instalaciones del cliente. En operaciones sensibles como succión de residuos líquidos, todo el proceso se realiza bajo supervisión de profesionales.',
  },
  {
    number: '05',
    question: '¿Qué tipo de unidades integran la flota de Ecodany S.A.C.?',
    answer:
      'Contamos con unidades asignadas según el servicio y el tipo de acceso: furgones cerrados para residuos sólidos, activos notariales y reaprovechables; camión cisterna para succión de residuos líquidos; y furgón de perfil bajo de 2 metros de altura para ingresar directamente a sótanos y estacionamientos subterráneos.',
  },
  {
    number: '06',
    question: '¿Compran residuos reaprovechables para tratamiento y reciclaje?',
    answer:
      'Sí. Compramos residuos peligrosos y no peligrosos reaprovechables con fines de tratamiento, recuperación y reciclaje, contribuyendo a la economía circular y al desarrollo sostenible.',
  },
  {
    number: '07',
    question: '¿Cómo puedo solicitar una cotización para mi empresa?',
    answer:
      'Puede completar el formulario de nuestra página de Contacto para abrir un mensaje estructurado directamente en WhatsApp al 989 034 930, o escribirnos al correo danieljaureguipadilla@gmail.com indicando el tipo de residuo, volumen estimado y distrito de atención.',
  },
];

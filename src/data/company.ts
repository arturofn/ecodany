export interface CompanyValue {
  title: string;
  description: string;
  icon: 'shield' | 'award' | 'heart' | 'leaf';
}

export const company = {
  name: 'Ecodany S.A.C.',
  shortName: 'Ecodany',
  tagline: 'Gestión Integral de Residuos Sólidos y Líquidos',
  phoneDisplay: '962 316 744',
  phoneHref: 'tel:+51962316744',
  whatsappNumber: '51962316744',
  email: 'danieljaureguipadilla@gmail.com',
  emailHref: 'mailto:danieljaureguipadilla@gmail.com',
  address: 'Calle Las Praderas Lote 5, Asoc. Bellavista - Ate',
  city: 'Lima, Perú',
  mapQuery: 'Calle Las Praderas Lote 5, Asoc. Bellavista, Ate, Lima, Peru',
  aboutLead:
    'Ecodany S.A.C. es una empresa peruana comprometida a mejorar el medio ambiente a través de la Gestión Integral de Residuos generados por nuestros clientes en las diversas actividades que realizan.',
  aboutBody:
    'Respetamos estrictamente la normativa nacional y al medio ambiente. Nuestra prioridad es garantizar la protección ambiental para alcanzar el desarrollo sostenible de la comunidad; con esta finalidad, cada servicio que ofrecemos se basa en la calidad, la responsabilidad, el respeto por la salud y el cuidado del medio ambiente.',
  values: [
    {
      title: 'Calidad',
      description:
        'Cada operación se ejecuta bajo estándares técnicos rigurosos y supervisión profesional para asegurar resultados confiables.',
      icon: 'award',
    },
    {
      title: 'Responsabilidad',
      description:
        'Cumplimos estrictamente la normativa nacional vigente en materia de residuos peligrosos y no peligrosos.',
      icon: 'shield',
    },
    {
      title: 'Respeto por la Salud',
      description:
        'Nuestro personal está debidamente capacitado y habilitado para resguardar la integridad en cada instalación.',
      icon: 'heart',
    },
    {
      title: 'Cuidado del Medio Ambiente',
      description:
        'Impulsamos la protección ambiental y el desarrollo sostenible en beneficio de las empresas y la comunidad.',
      icon: 'leaf',
    },
  ] as CompanyValue[],
  // Campos opcionales listos para actualizar cuando el cliente los brinde:
  // ruc: '',
  // registroEors: '',
  // horarioAtencion: '',
  // cobertura: 'Lima Metropolitana y a nivel nacional',
  // redes: { linkedin: '', facebook: '', instagram: '' },
};

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

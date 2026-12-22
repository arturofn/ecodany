export interface ClientItem {
  name: string;
  sector: string;
  logoSrc: string;
  imgClass?: string;
}

export const clients: ClientItem[] = [
  {
    name: 'Nexa',
    sector: 'Minería y Metalurgia',
    logoSrc: '/images/clients/nexa.png',
    imgClass: 'max-h-11 max-w-[140px]',
  },
  {
    name: 'BCP',
    sector: 'Banca y Finanzas',
    logoSrc: '/images/clients/bcp.png',
    imgClass: 'max-h-14 max-w-[155px]',
  },
  {
    name: 'Alicorp',
    sector: 'Consumo Masivo e Industria',
    logoSrc: '/images/clients/alicorp.png',
    imgClass: 'max-h-10 max-w-[145px]',
  },
  {
    name: 'IBM',
    sector: 'Tecnología Corporativa',
    logoSrc: '/images/clients/ibm.png',
    imgClass: 'max-h-14 max-w-[140px]',
  },
  {
    name: 'Garden Korps',
    sector: 'Ingeniería Ambiental',
    logoSrc: '/images/clients/garden-korps.png',
    imgClass: 'max-h-18 max-w-[165px]',
  },
  {
    name: 'Gray to Green',
    sector: 'Sostenibilidad',
    logoSrc: '/images/clients/gray-to-green.png',
    imgClass: 'max-h-13 max-w-[145px]',
  },
];

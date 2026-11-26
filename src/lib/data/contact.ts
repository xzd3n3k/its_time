export const contact = {
  phone: '+420727964649',
  phoneShort: '727 964 649',
  phoneFull: '+420 727 964 649',
  email: 'itstime.brno@gmail.com',
  address: 'Zámecká 33/57, Brno-Chrlice',
  ico: '24372307',
  mapUrl: 'https://maps.google.com/?q=Z%C3%A1meck%C3%A1+33%2F57+Brno-Chrlice',
  hours: [
    { days: 'Pondělí – Pátek', time: '8:00 – 18:00' },
    { days: 'Sobota', time: '10:00 – 16:00' },
    { days: 'Neděle', time: 'Po domluvě' },
  ],
} as const;

export const stats = [
  { value: '360+', label: 'Realizovaných zakázek' },
  { value: '80', label: 'Stálých klientů' },
  { value: '10+', label: 'Let zkušeností' },
  { value: '5.0', label: 'Průměrné hodnocení' },
] as const;

export const gallery = [
  { src: '/img/audi-a7.png', alt: 'Červené Audi po detailingu v naší dílně' },
  { src: '/img/audi-bile.png', alt: 'Bílé Audi po detailingu v naší dílně' },
  { src: '/img/audi-r8.jpg', alt: 'Červené Audi R8 po detailingu v naší dílně' },
  { src: '/img/bmw-bile.png', alt: 'Bílé BMW po detailingu v naší dílně' },
  { src: '/img/mercedes-zeleny.png', alt: 'Zelený Mercedes-Benz po detailingu v naší dílně' },
  { src: '/img/porsche-cerne.png', alt: 'Černé Porsche po detailingu v naší dílně' },
] as const;

import { Category, Product, Workshop } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Taza Casita de Fresa',
    price: 24.00,
    description: 'Cerámica artesanal moldeada a mano con detalles en relieve.',
    category: Category.MUGS,
    image: '🍓', 
    customizable: true,
  },
  {
    id: '2',
    name: 'Funda "Bunny Ears"',
    price: 18.50,
    description: 'Funda de peluche sintético suave con orejitas de conejo.',
    category: Category.CASES,
    image: '🐰',
    customizable: true,
  },
  {
    id: '3',
    name: 'Journal "My Days"',
    price: 16.00,
    description: 'Cuaderno de puntos con portada dura texturizada y cinta marcador.',
    category: Category.STATIONERY,
    image: '📒',
    customizable: false,
  },
  {
    id: '4',
    name: 'Osito Teddy Vintage',
    price: 32.00,
    description: 'Hecho a mano con lana suave, estilo clásico y lazo de seda.',
    category: Category.PLUSHIES,
    image: '🧸',
    customizable: false,
  },
  {
    id: '5',
    name: 'Set Washi Tapes',
    price: 9.50,
    description: 'Pack de 5 cintas decorativas con motivos florales y dorados.',
    category: Category.DECOR,
    image: '🎀',
    customizable: false,
  },
  {
    id: '6',
    name: 'Tote Bag "Bear"',
    price: 14.00,
    description: 'Bolsa de pana rosa con bordado de osito y llavero incluido.',
    category: Category.DECOR,
    image: '👜',
    customizable: true,
  },
];

export const MOCK_WORKSHOPS: Workshop[] = [
  {
    id: 'w1',
    title: 'Taller de Llaveros',
    date: '2023-11-15T14:00:00',
    price: 35.00,
    spotsLeft: 5,
    image: '🗝️',
    description: 'Crea tus propios llaveros únicos con resina, brillos y abalorios adorables.',
  },
  {
    id: 'w2',
    title: 'Modelado de Tazas',
    date: '2023-11-20T10:00:00',
    price: 40.00,
    spotsLeft: 3,
    image: '🎨',
    description: 'Iniciación a la cerámica manual. Crea tu propia taza con carita.',
  }
];
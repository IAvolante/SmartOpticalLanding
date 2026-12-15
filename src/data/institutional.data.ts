export interface HeroDifferentialItem {
  readonly index: string;
  readonly label: string;
}

export interface WhySmartPillar {
  readonly index: string;
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export const HERO_CONTENT = {
  title: 'Soluciones para hacer crecer tu óptica',
  subtitle:
    'Cristales, calibrados, stock y logística propia para ópticas del Norte Argentino',
  primaryCta: 'HACER UN PEDIDO',
  secondaryCta: 'QUIERO SER CLIENTE',
} as const;

export const HERO_DIFFERENTIALS: readonly HeroDifferentialItem[] = [
  { index: '01', label: 'Envíos express' },
  { index: '02', label: 'Calibrado gratis' },
  { index: '03', label: 'Amplio stock' },
  { index: '04', label: 'Pedidos por la app' },
] as const;

export const WHY_SMART_CONTENT = {
  eyebrow: '¿Por qué SMART?',
  title: 'Todo lo que tu óptica necesita, en un solo lugar',
  videoCaption: 'Tratamientos antirreflejo, filtro de luz azul y stock de cristales terminados para respuesta inmediata.',
} as const;

export const WHY_SMART_PILLARS: readonly WhySmartPillar[] = [
  {
    index: '01',
    id: 'amplio-stock',
    title: 'Amplio stock',
    description:
      'Contamos con un amplio stock en cristales terminados para dar respuesta rápida a los pedidos de nuestros clientes.',
  },
  {
    index: '02',
    id: 'calibrado-sin-cargo',
    title: 'Calibrado sin cargo',
    description:
      'Haciendo tu pedido a través de nuestra app, te bonificamos el servicio de calibrado.',
  },
  {
    index: '03',
    id: 'logistica-propia',
    title: 'Logística propia',
    description:
      'Nos encargamos de que tus pedidos lleguen rápido y sin complicaciones.',
  },
  {
    index: '04',
    id: 'pedidos-online',
    title: 'Pedidos online',
    description:
      'Realizá tus pedidos desde nuestra plataforma de forma rápida, simple y sin necesidad de comunicarte con un vendedor, conociendo existencias y los materiales disponibles.',
  },
  {
    index: '05',
    id: 'atencion-personalizada',
    title: 'Atención personalizada',
    description:
      'Nuestro equipo está disponible para acompañar a cada óptica cuando lo necesite.',
  },
] as const;

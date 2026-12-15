export type LensCoatingMode =
  | 'uncoated'
  | 'ar-emerald'
  | 'blue-cut'
  | 'blue-premium'
  | 'antiage-hd';

export type LensGeometryMode =
  | 'single'
  | 'digital-hd'
  | 'bifocal-flattop'
  | 'bifocal-invisible'
  | 'occupational'
  | 'progressive';

export interface OpticalVariant {
  readonly id: string;
  readonly name: string;
  readonly coatingMode: LensCoatingMode;
  readonly geometryMode: LensGeometryMode;
  readonly isPhotochromic: boolean;
  readonly blueAttenuation: number;
  readonly corridorOpenness?: 'standard' | 'wide' | 'maximum';
}

export interface OpticalCategory {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly variants: readonly OpticalVariant[];
}

export const CATALOG_SECTION_COPY = {
  eyebrow: 'Productos',
  title: 'Conocé el surtido de materiales disponible para tu óptica',
  bottomCtaPrompt:
    '¿Ya sos cliente SMART? Consultá nuestro catálogo y lista de precios y realizá tu pedido directamente desde nuestra plataforma.',
  bottomCtaButton: 'HACER UN PEDIDO',
} as const;

/**
 * Listado 100% fiel y exclusivo a las 5 categorías y 19 materiales del documento oficial de Solana,
 * sin inventar índices fijos ni textos técnicos no solicitados.
 */
export const OPTICAL_CATEGORIES: readonly OpticalCategory[] = [
  {
    id: 'monofocales',
    index: '01',
    title: 'Cristales monofocales',
    variants: [
      {
        id: 'organico-blanco',
        name: 'Orgánico blanco',
        coatingMode: 'uncoated',
        geometryMode: 'single',
        isPhotochromic: false,
        blueAttenuation: 0,
      },
      {
        id: 'organico-ar',
        name: 'Orgánico AR',
        coatingMode: 'ar-emerald',
        geometryMode: 'single',
        isPhotochromic: false,
        blueAttenuation: 0,
      },
      {
        id: 'organico-blue-light-cut-ar',
        name: 'Orgánico Blue Light Cut AR',
        coatingMode: 'blue-cut',
        geometryMode: 'single',
        isPhotochromic: false,
        blueAttenuation: 0.45,
      },
      {
        id: 'organico-blue-light-cut-ar-premium',
        name: 'Orgánico Blue Light Cut (AR Premium)',
        coatingMode: 'blue-premium',
        geometryMode: 'single',
        isPhotochromic: false,
        blueAttenuation: 0.35,
      },
      {
        id: 'organico-fotocromatico-ar',
        name: 'Orgánico Fotocromático AR',
        coatingMode: 'ar-emerald',
        geometryMode: 'single',
        isPhotochromic: true,
        blueAttenuation: 0.1,
      },
      {
        id: 'organico-fotocromatico-blue-ar',
        name: 'Orgánico Fotocromático Blue Light Cut AR',
        coatingMode: 'blue-cut',
        geometryMode: 'single',
        isPhotochromic: true,
        blueAttenuation: 0.42,
      },
      {
        id: 'organico-majestic-antiage-hd',
        name: 'Orgánico Majestic Antiage HD',
        coatingMode: 'antiage-hd',
        geometryMode: 'digital-hd',
        isPhotochromic: false,
        blueAttenuation: 0.3,
      },
      {
        id: 'organico-blue-evolution-hd',
        name: 'Orgánico Blue Evolution HD',
        coatingMode: 'blue-premium',
        geometryMode: 'digital-hd',
        isPhotochromic: false,
        blueAttenuation: 0.32,
      },
      {
        id: 'organico-blue-ar-hd-167',
        name: 'Orgánico Blue AR HD 1.67',
        coatingMode: 'blue-premium',
        geometryMode: 'digital-hd',
        isPhotochromic: false,
        blueAttenuation: 0.34,
      },
    ],
  },
  {
    id: 'monofocales-digitales',
    index: '02',
    title: 'Cristales monofocales digitales',
    variants: [
      {
        id: 'smart-ultra',
        name: 'Smart Ultra',
        coatingMode: 'ar-emerald',
        geometryMode: 'digital-hd',
        isPhotochromic: false,
        blueAttenuation: 0.15,
      },
    ],
  },
  {
    id: 'bifocales',
    index: '03',
    title: 'Cristales bifocales',
    variants: [
      {
        id: 'convencional-flat-top',
        name: 'Convencional Flat Top',
        coatingMode: 'ar-emerald',
        geometryMode: 'bifocal-flattop',
        isPhotochromic: false,
        blueAttenuation: 0,
      },
      {
        id: 'digital-invisible',
        name: 'Digital Invisible',
        coatingMode: 'ar-emerald',
        geometryMode: 'bifocal-invisible',
        isPhotochromic: false,
        blueAttenuation: 0,
      },
    ],
  },
  {
    id: 'ocupacionales',
    index: '04',
    title: 'Cristales ocupacionales',
    variants: [
      {
        id: 'digitales-free-form',
        name: 'Digitales Free Form',
        coatingMode: 'blue-premium',
        geometryMode: 'occupational',
        isPhotochromic: false,
        blueAttenuation: 0.28,
        corridorOpenness: 'wide',
      },
      {
        id: 'smart-office',
        name: 'Smart Office',
        coatingMode: 'blue-premium',
        geometryMode: 'occupational',
        isPhotochromic: false,
        blueAttenuation: 0.3,
        corridorOpenness: 'maximum',
      },
    ],
  },
  {
    id: 'multifocales',
    index: '05',
    title: 'Cristales multifocales',
    variants: [
      {
        id: 'smart-ai-lens',
        name: 'Smart AI Lens',
        coatingMode: 'blue-premium',
        geometryMode: 'progressive',
        isPhotochromic: false,
        blueAttenuation: 0.22,
        corridorOpenness: 'maximum',
      },
      {
        id: 'smart-advanced',
        name: 'Smart Advanced',
        coatingMode: 'ar-emerald',
        geometryMode: 'progressive',
        isPhotochromic: false,
        blueAttenuation: 0.12,
        corridorOpenness: 'wide',
      },
      {
        id: 'smart-free',
        name: 'Smart Free',
        coatingMode: 'ar-emerald',
        geometryMode: 'progressive',
        isPhotochromic: false,
        blueAttenuation: 0,
        corridorOpenness: 'wide',
      },
      {
        id: 'smart-new',
        name: 'Smart New',
        coatingMode: 'ar-emerald',
        geometryMode: 'progressive',
        isPhotochromic: false,
        blueAttenuation: 0,
        corridorOpenness: 'standard',
      },
      {
        id: 'smart-efficience',
        name: 'Smart Efficience',
        coatingMode: 'ar-emerald',
        geometryMode: 'progressive',
        isPhotochromic: false,
        blueAttenuation: 0,
        corridorOpenness: 'standard',
      },
    ],
  },
] as const;

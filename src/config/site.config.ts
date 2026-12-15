export interface NavLinkItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}

export const SITE_CONFIG = {
  brandName: 'SMART OPTICAL',
  shortBrand: 'SMART',
  conceptTagline: 'Tu socio estratégico. Soluciones ópticas para tu negocio.',
  exclusivityNotice: 'Venta exclusiva a ópticas. No realizamos venta al público.',
  // Acceso directo a la plataforma/App web de pedidos de SMART OPTICAL
  orderPortalUrl: 'https://vistock.com.ar/smartoptical/ino/',
  becomeClientHref: '#quiero-ser-cliente',
  whatsappNumber: '5493875164050',
  whatsappDisplay: '+54 9 387 516-4050',
  whatsappUrl:
    'https://wa.me/5493875164050?text=Hola%20SMART%20OPTICAL%2C%20les%20escribo%20desde%20la%20web%20por%20atenci%C3%B3n%20a%20%C3%B3pticas.',
  phoneDisplay: '0387 495-3596',
  phoneHref: 'tel:+543874953596',
  email: 'info@smartoptical.com.ar',
  address: 'Dr. Adolfo Güemes 180, Salta Capital, Provincia de Salta',
  businessHours: 'Lunes a Viernes de 09:00 a 18:00 hs · Sábados de 09:00 a 13:00 hs',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Dr.+Adolfo+G%C3%BCemes+180%2C+Salta%2C+Argentina',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Dr.+Adolfo+G%C3%BCemes+180,+Salta,+Argentina&output=embed',
} as const;

export const MAIN_NAV_LINKS: readonly NavLinkItem[] = [
  { id: 'inicio', label: 'Inicio', href: '#inicio' },
  { id: 'nosotros', label: 'Nosotros', href: '#nosotros' },
  { id: 'productos', label: 'Productos', href: '#productos' },
  { id: 'servicios', label: 'Servicios', href: '#servicios' },
  { id: 'envios', label: 'Envíos', href: '#envios' },
  { id: 'app-smart', label: 'App SMART', href: '#app-smart' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
] as const;

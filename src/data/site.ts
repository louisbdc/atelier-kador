// Coordonnées et informations de la maison — source unique de vérité.
export const site = {
  name: 'Atelier KADOR',
  baseline: 'Joailliers & Diamantaires · Strasbourg',
  phone: '03 88 35 16 26',
  phoneHref: 'tel:0388351626',
  email: 'contact@atelier-kador.fr',
  address: {
    street: '2 rue Baldung Grien',
    city: '67000 Strasbourg',
  },
  hours: {
    boutique: ['Lundi – Jeudi · 12h30 – 19h00', 'Vendredi · 9h00 – 14h00'],
    showroom: 'sur rendez-vous',
  },
  socials: [
    { label: 'Instagram', short: 'IG', href: 'https://www.instagram.com/atelierkador/' },
    { label: 'Facebook', short: 'FB', href: 'https://www.facebook.com/atelierkador/' },
  ],
} as const

/**
 * Einzige Stelle für Name, Kontakt und Stammdaten.
 * Den Arbeitsnamen VELA hier ersetzen — die Seite zieht ihn überall nach.
 */
export const site = {
  name: 'VELA',
  language: 'de',
  tagline: 'KI, die im Betrieb ankommt.',
  description:
    'KI-Agentur für Unternehmen, die KI-Arbeit gründen oder skalieren. Strategie, eigene Agenten, Automatisierung und Umsetzung.',
  /** Leer lassen, bis eine echte Adresse feststeht. */
  contactEmail: '',
  contactPhone: '',
  location: '',
} as const

export type Site = typeof site

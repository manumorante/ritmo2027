export const links = {
  // Site
  siteUrl: 'https://ritmofestival.com',

  // Ticketing (single source of truth; shared across locales)
  tickets: 'https://entradastickbox.com/ritmo-2026/50743',
  busTickets: 'https://entradastickbox.com/autobuses-ritmo-2026/56338',

  // Ticketing embed (legacy / alternate provider)
  ticketsEmbed: 'https://venta.enterticket.es/buy/?id=50743&color=ec4899',

  // Social
  instagram: 'https://www.instagram.com/ritmo_festival/',
  facebook: 'https://www.facebook.com/Ritmofestival',

  // Maps
  googleMapsPlaceLink:
    'https://www.google.com/maps?ll=37.236176,-3.687694&z=15&t=m&hl=es-ES&gl=US&mapclient=embed&cid=7038520705456199891',
  googleMapsEmbedPlaceQuery:
    'Mirador de La Ermita de los Tres Juanes, 18230 Atarfe, Granada, España',

  // Tracking / external scripts
  mailerLiteUniversalScriptSrc: 'https://assets.mailerlite.com/js/universal.js',
  facebookPixelScriptSrc: 'https://connect.facebook.net/en_US/fbevents.js',
  facebookPixelNoScriptBase: 'https://www.facebook.com/tr',
} as const

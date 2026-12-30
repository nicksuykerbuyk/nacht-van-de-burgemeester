/**
 * Alle klantgegevens op één plek.
 * Per klant: dit bestand invullen + src/styles/tokens.css aanpassen.
 */
export const site = {
  /** Volledige URL zonder slash op het einde (nodig voor sitemap en canonical links) */
  url: 'https://nachtvandeburgemeester.be',
  /** false = nog niet definitief live: alle pagina's op noindex, klikronde test previewUrl */
  live: true,
  /** workers.dev-adres van de Worker; de automatische klikronde test hier zolang de site niet live is */
  previewUrl: 'https://nacht-van-de-burgemeester.nick-c6f.workers.dev',
  name: 'Nacht van de Burgemeester',
  /** Paginatitel van de homepage in Google */
  homeTitle: 'Nacht van de Burgemeester Essen | 27 februari 2027, Heuvelhal',
  /** Standaard SEO-omschrijving, per pagina te overschrijven */
  description: 'Het feest van de burgemeester van Essen op 27 februari 2027 in de Heuvelhal. Vanaf 20:00 kleine optredens, daarna dj\'s. Gratis inkom, ten voordele van De Vlotter.',
  locale: 'nl-BE',
  /** Standaard deelafbeelding (1200×630) in /public */
  ogImage: '/og-image.jpg',

  /** Organisator: staat enkel op de privacypagina */
  organizer: {
    name: 'N-VA/PLE Essen',
    legalForm: 'feitelijke vereniging',
    address: 'Den Uil 24, 2910 Essen',
  },

  /** Goede doel van het evenement (sectie GoedeDoel.astro) */
  goedeDoel: { url: 'https://www.devlottergaatbouwen.be/over-ons-project' },

  contact: {
    email: 'info@nachtvandeburgemeester.be',
    phone: '',
    /** Laat leeg wat niet van toepassing is */
    address: {
      street: '',
      postalCode: '',
      city: '',
      country: 'BE',
    },
    vat: '', // BE0123.456.789
  },

  /** Menu en knop per thema: 'nacht' (standaard) en 'brunch'. */
  menus: {
    nacht: {
      nav: [
        { label: 'Info', href: '/#info' },
        { label: 'Artiesten', href: '/#artiesten' },
        { label: 'Timetable', href: '/#timetable' },
        { label: 'Praktisch', href: '/#praktisch' },
      ],
      cta: { label: 'Burgemeesterbrunch', href: '/burgemeesterbrunch/' },
    },
    brunch: {
      nav: [
        { label: 'De Nacht', href: '/' },
        { label: 'Hoe werkt het', href: '/burgemeesterbrunch/#hoe' },
        { label: 'Praktisch', href: '/burgemeesterbrunch/#praktisch' },
      ],
      cta: { label: 'Tickets', href: '/burgemeesterbrunch/#bestellen' },
    },
  },

  socials: {
    facebook: '',
    instagram: '',
    linkedin: '',
  },

  /** Contactformulier */
  form: {
    /** Waar de aanvragen naartoe gaan */
    to: 'info@nachtvandeburgemeester.be',
    /**
     * Hoe de mail verstuurd wordt:
     * - 'smtp':  via de eigen mailbox van de klant (bv. MXroute). Wachtwoord = Secret SMTP_PASSWORD.
     * - 'brevo': via Brevo. API-sleutel = Secret BREVO_API_KEY.
     */
    provider: 'smtp' as 'smtp' | 'brevo',
    /**
     * Afzender. Bij smtp: het adres van de mailbox zelf (anders faalt SPF/DKIM).
     * Bij brevo: een geverifieerde afzender in Brevo.
     */
    from: { email: 'website@example.be', name: 'Website' },
    smtp: {
      /** Bij MXroute: de servernaam uit het MXroute-panel (bv. xxx.mxrouting.net) */
      host: 'mail.example.be',
      /** 465 = TLS (aanbevolen), 587 = STARTTLS */
      port: 465,
      username: 'website@example.be',
      /** Naam van de mailprovider voor de privacyverklaring (bv. 'MXroute') */
      providerName: 'MXroute',
    },
    /**
     * Turnstile site key (publiek). Dit is de testsleutel van Cloudflare,
     * die altijd slaagt: vervangen door de echte sleutel per site.
     */
    turnstileSiteKey: '1x00000000000000000000AA',
  },

  /**
   * Bezoekersstatistieken gebeuren standaard via Cloudflare Web Analytics (zonder cookies,
   * automatisch ingevoegd door Cloudflare, aan te zetten per zone in het dashboard).
   * Google Analytics 4 en de Meta-pixel alleen als de klant het echt nodig heeft.
   * Allebei leeg = geen trackers en geen cookiebanner (standaard).
   * Eén ingevuld = cookiebanner verschijnt, het script laadt pas na toestemming.
   */
  analytics: {
    ga4Id: '',
    /** Meta-pixel-id. Ook de CSP in public/_headers aanvullen (zie CookieBanner.astro). */
    metaPixelId: '',
  },

  /**
   * Privacyverklaring: wordt automatisch opgebouwd uit de instellingen hierboven.
   * Hier alleen aanvullen wat niet af te leiden is.
   */
  privacy: {
    /** Datum van de laatste wijziging (JJJJ-MM-DD) */
    updated: '2026-12-29',
    /** Hoe lang berichten via het formulier bewaard worden. Afstemmen met de klant. */
    retention: 'zolang nodig is om je vraag te behandelen en eventuele opvolging te verzorgen',
    /** Ingesloten inhoud via <Embed> (laadt pas na een klik): 'youtube' en/of 'maps' */
    embeds: [] as ('youtube' | 'maps')[],
    /** Extra diensten die persoonsgegevens verwerken (bv. een boekingstool of een andere <Embed type="iframe">) */
    extraProcessors: [] as { name: string; purpose: string; url: string }[],
  },
};

export type Site = typeof site;

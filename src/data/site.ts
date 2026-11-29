// Site-wide config — NOT a content collection. Webflow models this as two
// CMS collections (Practice Information, Practice Social Links) but both
// are effectively singletons, not repeatable content. See
// Skeleton-Build-Spec.md §4.2. Per-client values get filled in here (or in
// a sibling .json this module imports) during client intake.
//
// NOTE (2026-09-08): direct social-profile links used to live here as a
// plain array (`socialLinks`). They're now their own real content
// collection (src/content/social-links/, accessed via
// getAllSocialLinks()) so each platform's icon renders from the inline-SVG
// library in src/lib/icons/social.ts instead of a name string — see
// content.config.ts. googleReviewsLink/facebookReviewsLink/yelpReviewLink
// below are a different thing (review-platform CTA links used by
// ReputationWidget), unaffected by that move.

export interface SiteInfo {
  practiceName: string;
  // The number SHOWN everywhere. Every tel: link dials callTrackingNumber when
  // set, else this — always build links with phoneHref() from
  // src/lib/utils/phone.ts, never by hand (check:links enforces one number).
  phoneNumber?: string;
  callTrackingNumber?: string; // e.g. "+18635914728" — dialed, never displayed
  email?: string;
  address?: string; // street line — see showStreetAddress
  addressLine2?: string; // "City, ST 00000"
  addressLocality?: string; // city, for the schema PostalAddress
  addressRegion?: string; // state, e.g. "FL"
  postalCode?: string;
  addressLink?: string;
  // Publish the street address? Defaults to true, or to FALSE when mobileVet
  // is true (a mobile/home-based business usually works from a private home).
  // When false, getSiteInfo() drops address, addressLink and mapEmbedLink, so
  // no component, page or schema node can leak it; city/ZIP stay.
  // Confirm with the client at intake — never publish a home address by default.
  showStreetAddress?: boolean;
  mobileVet?: boolean;
  serviceAreaOfCoverage?: string; // comma-separated cities; becomes schema areaServed
  // Primary booking action — every "book" CTA (header button, service pages'
  // closing block, CTA bands) reads these instead of hard-coding a route.
  bookingUrl?: string;
  bookingLabel?: string;
  businessDescription?: string; // one or two plain sentences for the schema Business node
  // Machine-readable hours for schema (hours above is display HTML), e.g.
  // [{ dayOfWeek: ["Monday","Tuesday"], opens: "08:00", closes: "18:00" }]
  openingHoursSpecification?: { dayOfWeek: string[]; opens: string; closes: string }[];
  hours?: string; // rich text/HTML — formatted hours table, not a plain string
  afterHours?: string; // rich text/HTML
  mapEmbedLink?: string;
  googleReviewsLink?: string;
  facebookReviewsLink?: string;
  yelpReviewLink?: string;
  googleRating?: number; // static fallback shown until googleWidgetId is configured
  googleReviewCount?: number;
  logoColor?: string; // asset path
  logoWhite?: string; // asset path
  footerAbout?: string; // ~160-char practice blurb, Footer's About Us column
  cityState?: string; // "[CITY, ST]" display string
  googleWidgetId?: string;
  // UserWay accessibility-widget account id. Optional override only — leave
  // unset to use the agency's own company-wide account (E6izlREqK3, baked
  // into AccessibilityWidget.astro as the default); set this only if a
  // specific client needs their own separate UserWay account.
  userwayAccountId?: string;
  url?: string; // site's canonical origin, e.g. "https://example.com" — the SINGLE
  // place the domain is configured. astro.config.mjs imports this file directly
  // and sets Astro's `site` from this field, so canonical URLs, OG/Twitter tags,
  // and the sitemap all derive from it automatically — never hard-code the
  // domain anywhere else. MUST be the real production domain (no trailing
  // slash) before launch, or canonical/sitemap URLs will point at the
  // placeholder below.
  // Schema.org @type for the site-wide Business node (see Skeleton-Build-Spec.md
  // §9/§14 item 8). Set it from intake — defaults to "VeterinaryCare", but a
  // non-clinic client (trainer, groomer, boarding) is NOT VeterinaryCare:
  // use e.g. ["LocalBusiness", "ProfessionalService"]. A mobile business
  // also sets mobileVet + serviceAreaOfCoverage (→ areaServed).
  businessSchemaType?: string | string[];
  // Google Tag Manager container id (e.g. "GTM-XXXXXXX"). BaseLayout loads it when set.
  gtmId?: string;
  // Thin promo bar above the header (Webflow "info side bar"). Omit to hide it.
  announcement?: { text: string; linkText?: string; href?: string };
  // Header "Pet portal" button and For Pet Owners menu item (Webflow navbar).
  petPortalUrl?: string;
  // "Order Food and Meds" nav item — the practice's online pharmacy.
  pharmacyUrl?: string;
}

// Fetch A Vet (Bluffton SC, mobile practice) — from the live Webflow site (site
// 616eeed2d0b12c47fb0745c9), 2026-11-29. There is no Practice Information CMS collection on this
// site: everything is static markup. The site SHOWS (843) 580-6209 and every call link dials
// +18447512398 (the tracking number). Mobile vet: no street address anywhere on live — the
// contact block lists the service area instead. Live shows no email (only a template
// info@domain.com placeholder in a hidden modal).
// googleWidgetId: Fetch A Vet's own Google listing (the live review popup's writereview link);
// the live pill's widget id (ChIJTYy6htPlk2sRJioV6CHffxU) belongs to an unrelated business.
export const siteInfo: SiteInfo = {
  practiceName: "Fetch A Vet",
  phoneNumber: "(843) 580-6209",
  callTrackingNumber: "+18447512398",
  addressLine2: "Bluffton, SC",
  addressLocality: "Bluffton",
  addressRegion: "SC",
  showStreetAddress: false,
  mobileVet: true,
  serviceAreaOfCoverage:
    "Bluffton, Hilton Head Island, Okatie, Hardeeville, Ridgeland, Pooler, Richmond Hill, Wilmington Island",
  businessSchemaType: "VeterinaryCare",
  bookingUrl: "/make-an-appointment",
  bookingLabel: "Appointment Request",
  businessDescription:
    "Fetch A Vet is a full-service mobile animal hospital with two vehicles serving Bluffton, Hilton Head Island, Okatie, Hardeeville, Beaufort County and Ridgeland.",
  openingHoursSpecification: [
    { dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00" },
  ],
  hours: "<p>Monday-Friday: 8:00 am - 5:00 pm</p>",
  mapEmbedLink:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13497.930027200227!2d-80.8569236!3d32.2450977!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x3e5d9073bf9d12de!2sFetch%20A%20Vet!5e0!3m2!1sen!2sgt!4v1635038283471!5m2!1sen!2sgt",
  googleReviewsLink: "https://search.google.com/local/writereview?placeid=ChIJZTamrWGJ-4gR3hKdv3OQXT4",
  facebookReviewsLink: "https://www.facebook.com/FetchAVetSC/reviews/?ref=page_internal",
  googleRating: 4.8,
  googleWidgetId: "ChIJZTamrWGJ-4gR3hKdv3OQXT4",
  cityState: "Bluffton, SC",
  url: "https://www.fetchavet.com",
  logoColor: "/images/pages/header/logo.svg",
  gtmId: "GTM-P943ZN8",
  pharmacyUrl: "https://fetchavetsc.vetsfirstchoice.com/",
};

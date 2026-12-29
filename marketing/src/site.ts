// Site-wide facts the base layout shows on every page.

export const SITE_NAME = "Akimbo Technology";
export const LEGAL_NAME = "Akimbo Technology LLC";
/** The home page title; other pages are titled "<page> | Akimbo Technology". */
export const HOME_TITLE = `${SITE_NAME} | Managed networks and infrastructure`;
export const DEFAULT_DESCRIPTION =
  "Managed networks, servers and virtualisation for small businesses, with published prices and a fixed-price network audit to start.";

/** The Marketing Site's home page; astro.config.mjs's `site` is its origin. */
export const SITE_URL = "https://akimbo.technology/";

/** The Client Portal is a separate app on its own hostname (ADR 0001). */
export const PORTAL_URL = "https://portal.akimbo.technology/";
/**
 * Whether the Client Portal is up. The header's "Log in" link shows only once
 * it is, so no page links to a hostname that doesn't answer.
 */
export const PORTAL_LIVE: boolean = false;

export const CONTACT_EMAIL = "hello@akimbo.technology";

/** Where Akimbo works on site, as the service-area map draws it. */
export const SERVICE_AREA = "Winston-Salem and the rest of Forsyth County";

export { MAILING_ADDRESS, PHONE_NUMBER } from "./placeholders";

/** The primary call to action on every page. */
export const AUDIT_CTA = { label: "Book a network audit", href: "/contact/" };

/**
 * Header navigation. Each page's ticket adds its entry when the page lands,
 * so the nav never links to a page that doesn't exist.
 */
export const NAV: { label: string; href: string }[] = [
  { label: "Services", href: "/services/" },
  { label: "Plans", href: "/plans/" },
  { label: "How we work", href: "/how-we-work/" },
  { label: "About", href: "/about/" },
];

export const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy/" },
  { label: "Website Terms", href: "/terms/" },
  { label: "Accessibility statement", href: "/accessibility/" },
];

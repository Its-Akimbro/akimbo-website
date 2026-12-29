// Content the owner supplies (spec #28). Anything still missing is
// written as "[TBD: …]" so one search (`grep -r "TBD:"`, in src/ or dist/)
// finds them all before launch. The smoke test fails on any other
// bracketed text, so a placeholder can't slip in marked some other way.

// Keep image imports out of this file: the Marketing Worker imports it (via
// `site.ts`), and the Worker's bundler has no loader for images.

/** Marks content the owner still has to supply. */
export function placeholder(what: string): string {
  return `[TBD: ${what}]`;
}

export const FOUNDER_NAME = "Andrew White";
/** Shown in place of the founder's photo until there is one. */
export const FOUNDER_PHOTO = placeholder("Founder photo");
export const FOUNDER_STORY =
  "I've looked after networks for hospitals and clinics, and for businesses large and small.";
export const YEARS_OF_EXPERIENCE = "7";
/** The city Akimbo serves, as headings name it. */
export const CITY_REGION = "Winston-Salem, NC";
/** Where Akimbo works on site, as the service-area map draws it. */
export const SERVICE_AREA = "Winston-Salem and the rest of Forsyth County";
export const CERTIFICATIONS = [
  "Cisco CCNP Enterprise",
  "Cisco CCNA",
  "Juniper JNCIA",
  "CompTIA A+",
  "CompTIA Network+",
  "CompTIA Security+",
];
/** The business phone number, shown on the portal's outage page (portal-edge/). */
export const PHONE_NUMBER = "(336) 701-2280";
export const MAILING_ADDRESS = [placeholder("Mailing address line 1"), placeholder("City, NC ZIP")];

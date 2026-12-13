// The Turnstile site key the contact forms render. Apart from
// `contact-form.ts` because the Marketing Worker bundles that module, and
// `import.meta.env` exists only in the Astro build.
import { TURNSTILE_SITE_KEY, TURNSTILE_TEST_SITE_KEY } from "./contact-form";

/**
 * The real key, unless the build sets `PUBLIC_TURNSTILE_TEST_KEY=1`. The
 * real widget refuses `localhost`, so local runs (the `run-site` skill) build
 * with the test key, which matches the test secret in `.dev.vars`.
 */
export const FORM_SITE_KEY: string =
  import.meta.env.PUBLIC_TURNSTILE_TEST_KEY === "1" ? TURNSTILE_TEST_SITE_KEY : TURNSTILE_SITE_KEY;

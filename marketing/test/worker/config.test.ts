// wrangler.jsonc is the only record of where the Marketing Worker answers,
// so it is read as data: a wrong route puts the site on the wrong hostname.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";
import { describe, expect, it } from "vitest";

const config = ts.parseConfigFileTextToJson(
  "wrangler.jsonc",
  readFileSync(join(import.meta.dirname, "..", "..", "wrangler.jsonc"), "utf8"),
).config;

describe("wrangler.jsonc", () => {
  it("serves the apex and www as Custom Domains, and nothing on the portal's hostnames", () => {
    expect(config.routes).toEqual([
      { pattern: "akimbo.technology", custom_domain: true },
      { pattern: "www.akimbo.technology", custom_domain: true },
    ]);
    expect(config.vars.APEX_HOST).toBe("akimbo.technology");
  });

  it("answers only on its domains, with a preview URL for each uploaded version", () => {
    expect(config.workers_dev).toBe(false);
    expect(config.preview_urls).toBe(true);
  });

  it("is its own Worker, apart from the portal edge Worker", () => {
    expect(config.name).toBe("akimbo-marketing");
  });
});

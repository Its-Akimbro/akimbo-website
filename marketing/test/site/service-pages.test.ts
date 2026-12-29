import { describe, expect, it } from "vitest";
import { isSitePath, links, pages, region, sitemapUrls, SITE_ORIGIN, text, type Page } from "./dist";
import { unpublishedAmounts } from "./prices";

/** The pages on the shared service-page template (spec #28, issue #35). */
const EXPECTED_SERVICE_PAGES = [
  { path: "/services/managed-networking/", slug: "managed-networking" },
  { path: "/services/servers-virtualisation/", slug: "servers-virtualisation" },
  { path: "/services/vmware-migration/", slug: "vmware-migration" },
  { path: "/services/network-projects/", slug: "network-projects" },
];

function builtPage(path: string): Page {
  const page = pages().find((candidate) => candidate.path === path);
  if (!page) throw new Error(`No built page at ${path}`);
  return page;
}

describe.each(EXPECTED_SERVICE_PAGES)("service page $path", ({ path, slug }) => {
  it("is in the sitemap", () => {
    expect(sitemapUrls()).toContain(`${SITE_ORIGIN}${path}`);
  });

  it("points to /plans for pricing", () => {
    const planLinks = links(builtPage(path), "main").filter((link) =>
      isSitePath(link.url, "/plans"),
    );

    expect(planLinks).not.toEqual([]);
  });

  it("links to /contact with its own service slug", () => {
    const serviceLinks = links(builtPage(path), "main").filter(
      (link) => isSitePath(link.url, "/contact") && link.url.searchParams.get("service") === slug,
    );

    expect(serviceLinks).not.toEqual([]);
  });

  it("shows no dollar amount the pricing module doesn't publish", () => {
    expect(unpublishedAmounts(text(builtPage(path).html))).toEqual([]);
  });

  it("ends with the \"every plan starts with an audit\" CTA", () => {
    const main = builtPage(path).html.querySelector("main")!;
    const closing = main.children.at(-1)!;
    const closingPage = { path, html: closing };

    expect(closing.textContent).toMatch(/every plan starts with an audit/i);
    expect(
      links(closingPage).some(
        (link) => link.text.startsWith("Book a network audit") && isSitePath(link.url, "/contact"),
      ),
    ).toBe(true);
  });
});

describe("managed networking page", () => {
  it("is for businesses with an IT person but no network specialist", () => {
    const main = builtPage("/services/managed-networking/").html.querySelector("main")!;

    expect(main.textContent).toMatch(/someone looking after IT, but no network specialist/i);
    expect(main.textContent).not.toMatch(/no one in-house/i);
  });
});

describe("VMware migration page", () => {
  const vmware = () => builtPage("/services/vmware-migration/");

  it("gives the starting price, the size it covers, and what's quoted separately", () => {
    const pricing = text(region(vmware(), "Pricing"));

    expect(pricing).toMatch(/from \$3,500 for 2 hosts with up to 10 virtual machines/i);
    expect(pricing).toMatch(/larger moves[^.]*quoted/i);
    expect(pricing).toMatch(/hardware, licences and any Proxmox VE subscription are quoted separately/i);
    expect(pricing).toMatch(/USD, excluding any applicable sales tax/i);
  });

  it("says where the virtual machines go, and when vSphere 8 support ends", () => {
    const main = text(vmware().html.querySelector("main")!);

    expect(main).toMatch(/off VMware and onto Proxmox VE/i);
    expect(main).toContain("October 11, 2027");
  });

  it("keeps VMware's capitals in the question link", () => {
    expect(links(vmware(), "main").map((link) => link.text)).toContain("Or ask a question about VMware migration");
  });
});

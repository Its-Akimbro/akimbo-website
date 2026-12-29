// Copy for the pages on the shared service-page template
// (src/components/ServicePage.astro). The Network Audit has its own page.
// What each Plan tier includes follows the pricing decision (issue #14).
// Prices belong in the pricing module (#32), so any shown here are read from it.
import { count, CURRENCY, formatUsd, SERVER_TIER, VMWARE_MOVE } from "./pricing";
import type { ServiceSlug } from "./services";

export interface ServicePageContent {
  slug: Exclude<ServiceSlug, "network-audit">;
  /** The meta description and the line under the heading. */
  summary: string;
  included: string[];
  forYou: string[];
  notForYou: string[];
  /** How this service is priced, in words; the link to /plans follows it. */
  pricing: string;
}

export const SERVICE_PAGES: ServicePageContent[] = [
  {
    slug: "managed-networking",
    summary:
      "Your firewall, switches and Wi-Fi, monitored, kept up to date and looked after for a flat monthly fee.",
    included: [
      "Round-the-clock monitoring, with alerts coming to us rather than you",
      "Firmware and security updates",
      "Configuration backups for every covered device",
      "Live documentation of your network in the Client Portal",
      "Fault fixes and routine changes on covered equipment",
      "Firewall and security-policy management, and a quarterly review",
      "An on-site visit when a covered fault can't be fixed remotely",
    ],
    forYou: [
      "You have someone looking after IT, but no network specialist.",
      "You want someone watching the network so you don't have to.",
      "You'd like your setup written down, and kept that way.",
    ],
    notForYou: [
      "You need desktop, laptop or help-desk support. We only look after networks, servers and virtualisation.",
      "You need a guaranteed 24/7 response. Alerts are answered in support hours, and out of hours on a best-effort basis.",
    ],
    pricing:
      "Managed networking comes with every Plan, including fault fixes, routine changes and firewall management. Plans are priced per site, by the number of network devices.",
  },
  {
    slug: "servers-virtualisation",
    summary:
      "The servers and virtual machines your business runs on, patched and watched, with backups checked and restores actually tested.",
    included: [
      "Operating system and hypervisor patching",
      "Health monitoring for servers and hosts",
      "Backup-job monitoring, so a failed backup doesn't go unnoticed",
      "A test restore every quarter",
      "One scheduled half-day on-site visit a quarter",
      "Everything in the Managed plan for your network",
      "Your servers and virtual machines documented in the Client Portal",
    ],
    forYou: [
      "You run servers or virtual machines on site.",
      "You aren't sure your backups would actually restore.",
      "You want the network and the servers looked after by the same person.",
    ],
    notForYou: [
      "You need desktop, laptop or help-desk support.",
      "You're after backup storage, hardware or licences alone. We quote those separately.",
    ],
    pricing:
      "Servers and virtualisation are covered by the Managed + Servers plan. One physical server or host is included, and further servers, hosts and managed virtual machines are added per unit.",
  },
  {
    slug: "vmware-migration",
    summary:
      "Your virtual machines moved off VMware and onto Proxmox VE, with a way back if something goes wrong. One fixed price, agreed before work starts.",
    included: [
      "A check of your hosts, storage and backups before anything moves",
      "A written plan for the move, including how to go back",
      "Proxmox VE installed and set up on your hosts",
      "Your virtual machines moved, then checked with you one by one",
      "The switch-over planned outside your working hours",
      "Updated documentation when the job is done",
    ],
    forYou: [
      "Your VMware renewal is coming up, and the price no longer makes sense for a few hosts.",
      "You're on vSphere 8. Broadcom ends general support for it on October 11, 2027.",
      "You have an IT person who would rather not do their first move alone.",
    ],
    notForYou: [
      "You rely on software or hardware that its maker only supports on VMware.",
      "You want to stay on VMware and only need a better licence price.",
      `You want ongoing care for your servers. That's the ${SERVER_TIER.name} Plan, which can take over once the move is done.`,
    ],
    pricing: `From ${formatUsd(VMWARE_MOVE.priceFrom)} for ${count(VMWARE_MOVE.maxHosts, "host", "hosts")} with up to ${count(VMWARE_MOVE.maxVms, "virtual machine", "virtual machines")}. Larger moves are quoted at a fixed price before work starts. Hardware, licences and any Proxmox VE subscription are quoted separately. Prices are in ${CURRENCY}, excluding any applicable sales tax.`,
  },
  {
    slug: "network-projects",
    summary:
      "A new office, an office move, Wi-Fi that finally reaches the back room, or a rack you can make sense of. One fixed price, agreed before work starts.",
    included: [
      "A fixed-price quote, based on what your audit found",
      "Planning and design, written down before anything changes",
      "Installing and configuring firewalls, switches, access points and servers",
      "Office moves, new sites and Wi-Fi upgrades",
      "Updated documentation and network diagram when the job is done",
    ],
    forYou: [
      "You're moving, opening a new site or expanding.",
      "You have one big problem to fix, not an ongoing one to manage.",
      "Your audit turned up work you want done.",
    ],
    notForYou: [
      "You want ongoing care. That's a Plan, and anything under about an hour on covered equipment is a routine change already included in Managed.",
      "You need desktops or laptops rolled out.",
    ],
    pricing:
      "Projects are quoted at a fixed price before work starts, and hardware and licences are quoted separately. Smaller jobs are billed by the hour, at a lower rate for clients on a Plan.",
  },
];

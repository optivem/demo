export type Demo = {
  name: string;
  summary: string;
  languages: string[];
  url: string;
  repo: string;
  /** "ai": an AI business-process demo under the demo-app standard. "engineering": how the work is built and shipped. */
  section: "ai" | "engineering";
  /** Desktop screenshot (1280x800) in public/screens/, shown in a laptop frame on the card. */
  screenshot: string;
  /** Optional walkthrough of the repo, for reviewers. */
  guide?: string;
};

/** Every demo app in the hub. Keep in step with the table in README.md. */
export const demos: Demo[] = [
  {
    name: "Finance",
    summary: "Bookkeeping, tax, month-end close, review and controlling for finance teams, in one workspace.",
    languages: ["English", "German", "French", "Serbian (Cyrillic)"],
    url: "https://finance.optivem.com",
    repo: "https://github.com/optivem/finance",
    screenshot: "/screens/finance.jpg",
    section: "ai",
  },
  {
    name: "Electro",
    summary:
      "An electrical contractor's field reports, hours and billing, measurements, defects and worker papers. The site talks Serbian, the customer reads German.",
    languages: ["Serbian (Cyrillic)", "German"],
    url: "https://electro.optivem.com",
    repo: "https://github.com/optivem/electro",
    screenshot: "/screens/electro.jpg",
    section: "ai",
  },
  {
    name: "Shop",
    summary:
      "A small online shop (catalog, cart, orders, coupons) built in Java, .NET and TypeScript, as a monolith and as frontend + backend, with acceptance tests and a CI/CD pipeline all the way to production.",
    languages: ["English", "Serbian (Cyrillic)", "German", "French"],
    url: "https://shop.optivem.com",
    repo: "https://github.com/optivem/shop",
    screenshot: "/screens/shop.jpg",
    section: "engineering",
    guide: "https://github.com/optivem/shop/blob/main/docs/tour.md",
  },
];

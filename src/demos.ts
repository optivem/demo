export type Demo = {
  name: string;
  summary: string;
  languages: string[];
  url: string;
  repo: string;
};

/** Every demo app in the hub. Keep in step with the table in README.md. */
export const demos: Demo[] = [
  {
    name: "Finance",
    summary: "Bookkeeping, tax, month-end close, review and controlling for finance teams, in one workspace.",
    languages: ["English", "Serbian (Cyrillic)"],
    url: "https://finance.optivem.com",
    repo: "https://github.com/optivem/finance",
  },
  {
    name: "Electro",
    summary:
      "An electrical contractor's field reports, hours and billing, measurements, defects and worker papers. The site talks Serbian, the customer reads German.",
    languages: ["Serbian (Cyrillic)", "German"],
    url: "https://electro.optivem.com",
    repo: "https://github.com/optivem/electro",
  },
];

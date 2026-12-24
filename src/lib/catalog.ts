import data from "./catalog-data.json";

// Reference-platform catalog: hardware we adapt for custom projects. The DB
// holds name/description/specs; this file holds what the DB has no column for
// (category, short title, highlight bullets, photos). Written by
// scripts/import-catalog.mjs.
export interface CatalogEntry {
  title: string;
  category: string;
  features: string[];
  image: string | null;
  images: string[];
}

export const CATALOG = data as Record<string, CatalogEntry>;

export const CATALOG_CATEGORIES: { id: string; name: string; blurb: string }[] = [
  { id: "mini-pc", name: "NovaBox Mini PCs", blurb: "Quiet office and performance mini PCs, supplied with your logo, configuration and OS image." },
  { id: "edgeint", name: "EdgeInt Industrial and Edge AI Computers", blurb: "Fanless industrial PCs with dual LAN and serial ports, and RK3588 boxes for on-site AI video analytics." },
  { id: "embedded-board", name: "Embedded Boards", blurb: "DSP+ARM, 3.5-inch and PC/104 single-board computers, many rated −40 to +85 °C." },
  { id: "module", name: "SOM and COM Express Modules", blurb: "Processor modules that drop onto your own or our carrier board." },
  { id: "carrier-board", name: "Carrier Boards", blurb: "Reference carriers for the modules above, also used as a starting point for custom carriers." },
  { id: "daq-comm-card", name: "Data Acquisition and Communication Cards", blurb: "A/D acquisition and multi-port serial cards." },
  { id: "picmg-sbc", name: "PICMG Single-Board Computers", blurb: "Half- and full-length CPU cards for backplane systems." },
  { id: "fanless-computer", name: "Fanless Industrial Computers", blurb: "Sealed, fanless box computers for control and communication duty." },
  { id: "panel-pc", name: "Industrial Panel PCs", blurb: "Touch panel computers, including intrinsically safe models." },
  { id: "accessory", name: "Accessories", blurb: "Industrial flash storage modules." },
];

export const isCatalogSlug = (slug: string) => slug in CATALOG;
export const catalogSlugs = () => Object.keys(CATALOG);

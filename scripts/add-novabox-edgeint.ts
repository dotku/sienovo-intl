// Upsert the NovaBox (consumer/office mini PC) and EdgeInt (industrial fanless + edge AI)
// lines, launched 2026-12. Configurations follow the best-selling mini PC / fanless IPC
// segments (N150, Ryzen 7 8845HS, N150 dual-LAN/COM, 6-COM Core i5, RK3588). They are
// reference configurations: final BOM, certifications and pricing are quoted per order.
// Writes the DB rows and merges entries into src/lib/catalog-data.json.
//   npx tsx scripts/add-novabox-edgeint.ts
import { config } from "dotenv";
config({ path: ".env.local" });
import fs from "node:fs";
import pg from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.js";

interface Item { label: string; value: string }
interface P {
  slug: string; name: string; title: string; category: string; description: string;
  features: string[]; images: string[]; specGroups: { category: string; items: Item[] }[];
}

const CUSTOM: { category: string; items: Item[] } = {
  category: "Customization",
  items: [
    { label: "OEM", value: "Logo on chassis, custom color, packaging and boot screen" },
    { label: "Configuration", value: "Memory, storage, wireless and OS pre-install chosen per order" },
    { label: "ODM", value: "I/O, enclosure and board changes evaluated per project" },
    { label: "Supply", value: "Samples available; volume pricing by order quantity" },
  ],
};
const NOTE = "Product images are illustrative renders; port layout follows the configuration you order.";

const products: P[] = [
  {
    slug: "novabox-s5",
    name: "NovaBox S5",
    title: "Silent Office Mini PC (Intel N150)",
    category: "mini-pc",
    description:
      "Palm-sized, quiet office mini PC built on Intel's N150, the processor behind most of today's best-selling budget mini PCs. Dual 4K displays, 2.5G Ethernet and Wi-Fi 6 for office desks, front counters, digital signage and thin-client deployments. Available with your logo, configuration and OS image. " + NOTE,
    features: [
      "Intel N150, 4 cores / 4 threads, up to 3.6 GHz",
      "16 GB memory, 512 GB NVMe SSD (configurable)",
      "Dual HDMI, two 4K displays",
      "2.5G Ethernet, Wi-Fi 6, Bluetooth 5",
      "Low-noise cooling for office desks",
      "OEM logo and custom OS image",
    ],
    images: ["/images/catalog/novabox-s5-1.jpg", "/images/catalog/novabox-s5-2.jpg"],
    specGroups: [
      { category: "Processor & Memory", items: [
        { label: "CPU", value: "Intel N150, 4C/4T, up to 3.6 GHz" },
        { label: "Graphics", value: "Intel UHD Graphics" },
        { label: "Memory", value: "16 GB (8–16 GB options)" },
        { label: "Storage", value: "512 GB M.2 NVMe SSD (256 GB–1 TB options)" },
      ] },
      { category: "Display & I/O", items: [
        { label: "Display", value: "2 × HDMI, dual 4K output" },
        { label: "USB", value: "USB-C, USB 3.2 Type-A" },
        { label: "Audio", value: "3.5 mm headset jack" },
      ] },
      { category: "Networking", items: [
        { label: "Ethernet", value: "2.5 GbE" },
        { label: "Wireless", value: "Wi-Fi 6, Bluetooth 5" },
      ] },
      { category: "Use Cases", items: [
        { label: "Scenarios", value: "Office desktops, reception and POS terminals, digital signage, classrooms, thin clients" },
      ] },
      CUSTOM,
    ],
  },
  {
    slug: "novabox-p7",
    name: "NovaBox P7",
    title: "Performance Mini PC (AMD Ryzen 7 8845HS)",
    category: "mini-pc",
    description:
      "Performance mini PC on the AMD Ryzen 7 8845HS, the chip used by most of the best-selling mid-range mini PCs. Eight Zen 4 cores, Radeon 780M graphics and an on-chip NPU drive three displays for trading desks, design work, control rooms and local AI tools. " + NOTE,
    features: [
      "AMD Ryzen 7 8845HS, 8 cores / 16 threads, up to 5.1 GHz",
      "AMD Radeon 780M graphics, on-chip NPU",
      "32 GB DDR5, 1 TB NVMe SSD (configurable)",
      "USB4, HDMI and DisplayPort, up to three displays",
      "2.5G Ethernet, Wi-Fi 6E",
      "OEM logo and custom OS image",
    ],
    images: ["/images/catalog/novabox-p7-1.jpg", "/images/catalog/novabox-p7-2.jpg"],
    specGroups: [
      { category: "Processor & Memory", items: [
        { label: "CPU", value: "AMD Ryzen 7 8845HS, 8C/16T, up to 5.1 GHz" },
        { label: "Graphics", value: "AMD Radeon 780M" },
        { label: "AI", value: "On-chip NPU (Ryzen AI)" },
        { label: "Memory", value: "32 GB DDR5 (16–64 GB options)" },
        { label: "Storage", value: "1 TB M.2 NVMe SSD (512 GB–2 TB options)" },
      ] },
      { category: "Display & I/O", items: [
        { label: "Display", value: "HDMI, DisplayPort, USB4; up to three displays" },
        { label: "USB", value: "USB4, USB 3.2 Type-A" },
        { label: "Audio", value: "3.5 mm headset jack" },
      ] },
      { category: "Networking", items: [
        { label: "Ethernet", value: "2.5 GbE" },
        { label: "Wireless", value: "Wi-Fi 6E, Bluetooth 5" },
      ] },
      { category: "Use Cases", items: [
        { label: "Scenarios", value: "Multi-monitor workstations, design and CAD, control rooms, local AI assistants, home and small-office servers" },
      ] },
      CUSTOM,
    ],
  },
  {
    slug: "edgeint-e5",
    name: "EdgeInt E5",
    title: "Fanless Industrial Computer (Intel N150, Dual LAN, COM)",
    category: "edgeint",
    description:
      "Sealed, fanless aluminium industrial computer on Intel N150, the configuration that leads today's small industrial PC listings. Dual 2.5G Ethernet, RS-232/485 serial ports, wide-voltage DC input and antenna mounts for 4G/Wi-Fi make it a drop-in controller for machine vision, gateways, kiosks and equipment HMIs. " + NOTE,
    features: [
      "Intel N150, fanless all-aluminium chassis",
      "2 × 2.5G Ethernet",
      "2–4 × COM (RS-232/485)",
      "12–24 V wide-voltage DC input",
      "4G / Wi-Fi antenna mounts",
      "Wide-temperature and wall/DIN mounting on request",
    ],
    images: ["/images/catalog/edgeint-e5-1.jpg"],
    specGroups: [
      { category: "Processor & Memory", items: [
        { label: "CPU", value: "Intel N150, 4C/4T" },
        { label: "Memory", value: "8–16 GB" },
        { label: "Storage", value: "128 GB–1 TB M.2 SSD" },
      ] },
      { category: "I/O", items: [
        { label: "Ethernet", value: "2 × 2.5 GbE" },
        { label: "Serial", value: "2–4 × COM, RS-232/485" },
        { label: "USB", value: "4 × USB" },
        { label: "Display", value: "HDMI" },
        { label: "Expansion", value: "4G / Wi-Fi module with external antennas" },
      ] },
      { category: "Power & Environment", items: [
        { label: "Power", value: "12–24 V DC" },
        { label: "Cooling", value: "Fanless, aluminium heatsink chassis" },
        { label: "Mounting", value: "Desktop; wall and DIN-rail kits on request" },
      ] },
      { category: "Use Cases", items: [
        { label: "Scenarios", value: "Machine vision, equipment HMI, IoT gateways, kiosks, data collection" },
      ] },
      CUSTOM,
    ],
  },
  {
    slug: "edgeint-e7",
    name: "EdgeInt E7",
    title: "Fanless Industrial Computer (Intel Core i5, 6 COM)",
    category: "edgeint",
    description:
      "Fanless industrial computer with an Intel Core i5 and six serial ports for production lines that talk to many PLCs, scanners and instruments at once. Dual Ethernet, six USB and GPIO, in a sealed chassis for dusty shop floors. " + NOTE,
    features: [
      "Intel Core i5 (U-series), fanless",
      "6 × COM (RS-232/485)",
      "6 × USB, dual Ethernet",
      "GPIO for sensors and indicators",
      "Wide-voltage DC input",
      "Wide-temperature and mounting options on request",
    ],
    images: ["/images/catalog/edgeint-e7-1.jpg", "/images/catalog/edgeint-e7-2.jpg"],
    specGroups: [
      { category: "Processor & Memory", items: [
        { label: "CPU", value: "Intel Core i5, U-series" },
        { label: "Memory", value: "8–32 GB" },
        { label: "Storage", value: "256 GB–1 TB SSD" },
      ] },
      { category: "I/O", items: [
        { label: "Serial", value: "6 × COM, RS-232/485" },
        { label: "USB", value: "6 × USB" },
        { label: "Ethernet", value: "2 × GbE" },
        { label: "GPIO", value: "Digital I/O" },
        { label: "Display", value: "HDMI, VGA" },
      ] },
      { category: "Power & Environment", items: [
        { label: "Power", value: "Wide-voltage DC input" },
        { label: "Cooling", value: "Fanless, sealed chassis" },
      ] },
      { category: "Use Cases", items: [
        { label: "Scenarios", value: "Production-line control, multi-instrument data collection, MES terminals, test benches" },
      ] },
      CUSTOM,
    ],
  },
  {
    slug: "edgeint-ai1",
    name: "EdgeInt AI-1",
    title: "Edge AI Box (Rockchip RK3588, 6 TOPS)",
    category: "edgeint",
    description:
      "Compact fanless edge AI box on the Rockchip RK3588 with a 6 TOPS NPU, the most widely used chip for cost-sensitive video analytics. Runs multi-channel camera analytics (intrusion, PPE, counting, ANPR) on site at low power, with dual Ethernet for camera and uplink networks. We port and tune your models or supply ours. " + NOTE,
    features: [
      "Rockchip RK3588, 8-core CPU",
      "6 TOPS NPU for on-device AI",
      "Multi-channel 1080p video decoding and analytics",
      "2 × Ethernet, HDMI, USB 3",
      "Fanless, low power",
      "Model porting and algorithm customization",
    ],
    images: ["/images/catalog/edgeint-ai1-1.jpg"],
    specGroups: [
      { category: "Processor & AI", items: [
        { label: "SoC", value: "Rockchip RK3588 (4 × Cortex-A76 + 4 × Cortex-A55)" },
        { label: "NPU", value: "6 TOPS (INT8)" },
        { label: "Memory", value: "8 or 16 GB" },
        { label: "Storage", value: "eMMC, M.2 SSD optional" },
      ] },
      { category: "Video & I/O", items: [
        { label: "Video", value: "Multi-channel 1080p decoding; channel count depends on model and frame rate" },
        { label: "Ethernet", value: "2 × Ethernet" },
        { label: "Display", value: "HDMI" },
        { label: "USB", value: "2 × USB 3" },
      ] },
      { category: "Power & Environment", items: [
        { label: "Cooling", value: "Fanless aluminium chassis" },
      ] },
      { category: "Use Cases", items: [
        { label: "Scenarios", value: "Site safety and PPE detection, intrusion alerts, people and vehicle counting, retail analytics, ANPR" },
      ] },
      CUSTOM,
    ],
  },
];

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

async function main() {
  const metaPath = "src/lib/catalog-data.json";
  const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
  for (const p of products) {
    const data = { name: p.name, description: p.description, image: p.images[0] ?? null, active: true };
    const row = await prisma.product.upsert({ where: { slug: p.slug }, update: data, create: { slug: p.slug, ...data } });
    await prisma.specGroup.deleteMany({ where: { productId: row.id } });
    for (const [gi, g] of p.specGroups.entries()) {
      await prisma.specGroup.create({
        data: {
          productId: row.id, category: g.category, sortOrder: gi,
          items: { create: g.items.map((it, ii) => ({ label: it.label, value: it.value, sortOrder: ii })) },
        },
      });
    }
    meta[p.slug] = { title: p.title, category: p.category, features: p.features, image: p.images[0] ?? null, images: p.images };
    console.log("ok", p.slug);
  }
  fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2) + "\n");
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(async () => { await prisma.$disconnect(); await pool.end(); });

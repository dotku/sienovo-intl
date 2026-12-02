// Imports the reference-platform catalog (data/catalog/products.json) into the
// Product tables and regenerates src/lib/catalog-data.json. Safe to re-run:
// products are matched by slug and their spec groups are replaced.
//   npx tsx scripts/import-catalog.ts
import { config } from "dotenv";
config({ path: ".env.local" });
import fs from "node:fs";
import pg from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.js";

interface Item { label: string; value: string }
interface CatalogProduct {
  slug: string; name: string; title: string; category: string; description: string;
  features: string[]; images: string[]; specGroups: { category: string; items: Item[] }[];
}

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });
const products: CatalogProduct[] = JSON.parse(fs.readFileSync("data/catalog/products.json", "utf8"));

async function main() {
  const meta: Record<string, unknown> = {};
  for (const p of products) {
    const data = {
      name: p.name,
      description: p.description,
      image: p.images[0] ?? null,
      active: true,
    };
    const row = await prisma.product.upsert({ where: { slug: p.slug }, update: data, create: { slug: p.slug, ...data } });
    await prisma.specGroup.deleteMany({ where: { productId: row.id } });
    for (const [gi, g] of p.specGroups.entries()) {
      await prisma.specGroup.create({
        data: {
          productId: row.id,
          category: g.category,
          sortOrder: gi,
          items: { create: g.items.map((it, ii) => ({ label: it.label, value: it.value, sortOrder: ii })) },
        },
      });
    }
    meta[p.slug] = { title: p.title, category: p.category, features: p.features, image: p.images[0] ?? null, images: p.images };
    console.log("ok", p.slug);
  }
  fs.writeFileSync("src/lib/catalog-data.json", JSON.stringify(meta, null, 2) + "\n");
  console.log(`imported ${products.length} products`);
}

main().finally(async () => { await prisma.$disconnect(); await pool.end(); });

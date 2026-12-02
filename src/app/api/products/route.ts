import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { catalogSlugs } from "@/lib/catalog";

// Default: the featured lineup shown on the homepage. ?all=1 adds the
// reference-platform catalog (40+ boards, modules and computers).
export async function GET(req: Request) {
  const all = new URL(req.url).searchParams.get("all") === "1";
  const products = await prisma.product.findMany({
    where: all ? { active: true } : { active: true, slug: { notIn: catalogSlugs() } },
    include: {
      specGroups: {
        include: { items: { orderBy: { sortOrder: "asc" } } },
        orderBy: { sortOrder: "asc" },
      },
    },
    orderBy: { createdAt: "asc" },
  });
  return NextResponse.json(products);
}

import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/site";
import { CATALOG, CATALOG_CATEGORIES } from "@/lib/catalog";
import { PRODUCT_MEDIA } from "@/lib/product-media";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Reference Platforms: Embedded Boards, Modules and Industrial Computers",
  description:
    "Hardware Sienovo has already designed and proven: embedded boards, SOM and COM Express modules, data acquisition cards, fanless industrial computers and panel PCs. Use as is or as the base for a custom design.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Reference Platforms | Sienovo",
    description: "Embedded boards, modules, fanless computers and panel PCs to use as is or adapt.",
    url: `${SITE_URL}/products`,
    type: "website",
  },
};

interface Row {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
}

async function getProducts(): Promise<Row[]> {
  try {
    return await prisma.product.findMany({
      where: { active: true },
      select: { id: true, name: true, slug: true, description: true, image: true },
      orderBy: { createdAt: "asc" },
    });
  } catch {
    return [];
  }
}

function Card({ p }: { p: Row }) {
  const entry = CATALOG[p.slug];
  // Only trust image paths we know exist: catalog photos and curated media.
  const img = entry?.image ?? PRODUCT_MEDIA[p.slug]?.hero ?? null;
  return (
    <Link
      href={`/products/${p.slug}`}
      className="group bg-white rounded-lg border border-gray-200 hover:border-accent/40 hover:shadow-lg transition-all overflow-hidden flex flex-col"
    >
      {img ? (
        <div className="relative aspect-[4/3] bg-white border-b border-gray-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-full object-contain p-3" />
        </div>
      ) : (
        <div className="aspect-[4/3] bg-gray-900 flex items-center justify-center p-4">
          <span className="text-white/80 text-lg font-bold text-center">{p.name}</span>
        </div>
      )}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-bold text-gray-900 group-hover:text-accent transition-colors">{p.name}</h3>
        <p className="mt-1 text-sm text-gray-500 line-clamp-2">{entry?.title ?? p.description}</p>
      </div>
    </Link>
  );
}

export default async function ProductsIndex() {
  const products = await getProducts();
  const featured = products.filter((p) => !CATALOG[p.slug]);
  const groups = CATALOG_CATEGORIES.map((c) => ({
    ...c,
    items: products.filter((p) => CATALOG[p.slug]?.category === c.id),
  })).filter((g) => g.items.length > 0);

  return (
    <>
      <Header />
      <main>
        <section className="bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-4">Reference Platforms</p>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6 max-w-3xl">
              Hardware we have already built, ready to adapt to yours
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed max-w-3xl">
              {products.length} designs across boards, modules, computers and AI systems. Order one as it is,
              have us change the interfaces, size or temperature range, or use it as the starting point for a
              fully custom product.
            </p>
            <nav className="mt-8 flex flex-wrap gap-2" aria-label="Categories">
              {groups.map((g) => (
                <a
                  key={g.id}
                  href={`#${g.id}`}
                  className="text-sm border border-gray-600 hover:border-white rounded px-3 py-1.5 transition-colors"
                >
                  {g.name} ({g.items.length})
                </a>
              ))}
            </nav>
          </div>
        </section>

        <section className="py-14 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            {featured.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Edge AI and Systems</h2>
                <p className="mt-1 text-gray-500">Complete systems: AI analytics boxes, gateways, servers and controllers.</p>
                <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                  {featured.map((p) => (
                    <Card key={p.id} p={p} />
                  ))}
                </div>
              </div>
            )}
            {groups.map((g) => (
              <div key={g.id} id={g.id} className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-gray-900">{g.name}</h2>
                <p className="mt-1 text-gray-500">{g.blurb}</p>
                <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                  {g.items.map((p) => (
                    <Card key={p.id} p={p} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        <CTA />
      </main>
      <Footer />
    </>
  );
}

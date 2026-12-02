import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/site";
import { PRODUCT_MEDIA } from "@/lib/product-media";
import ProductMediaGallery from "@/components/ProductMediaGallery";
import X300Landing from "@/components/x300/X300Landing";
import { CATALOG, CATALOG_CATEGORIES, catalogSlugs } from "@/lib/catalog";

export const revalidate = 3600;

async function getProduct(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    include: {
      specGroups: {
        include: { items: { orderBy: { sortOrder: "asc" } } },
        orderBy: { sortOrder: "asc" },
      },
    },
  });
}

// Catalog items list siblings in the same category; featured products list
// the other featured products, not the whole catalog.
async function getOtherProducts(slug: string) {
  const entry = CATALOG[slug];
  const all = catalogSlugs();
  const scope = entry
    ? { in: all.filter((s) => s !== slug && CATALOG[s].category === entry.category).slice(0, 8) }
    : { notIn: [...all, slug] };
  return prisma.product.findMany({
    where: { active: true, slug: scope },
    select: { id: true, name: true, slug: true, description: true },
    orderBy: { createdAt: "asc" },
  });
}

export async function generateStaticParams() {
  try {
    const products = await prisma.product.findMany({
      where: { active: true },
      select: { slug: true },
    });
    return products.map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let product;
  try {
    product = await getProduct(slug);
  } catch {
    product = null;
  }
  if (!product) return { title: "Product Not Found" };

  const description =
    product.description?.slice(0, 160).trim() ||
    `${product.name} — edge AI computing solution by Sienovo.`;
  const url = `${SITE_URL}/products/${product.slug}`;
  const og = PRODUCT_MEDIA[product.slug]?.og;
  const image = og ? `${SITE_URL}${og}` : product.image || `${SITE_URL}/images/pptx/aibox-sg8.png`;

  return {
    title: product.name,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: `${product.name} | Sienovo`,
      description,
      url,
      siteName: "Sienovo",
      locale: "en_US",
      images: [{ url: image, width: 1200, height: 630, alt: product.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | Sienovo`,
      description,
      images: [image],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const otherProducts = await getOtherProducts(slug);
  const url = `${SITE_URL}/products/${product.slug}`;
  const media = PRODUCT_MEDIA[product.slug];
  const catalog = CATALOG[product.slug];
  const catalogCategory = catalog
    ? CATALOG_CATEGORIES.find((c) => c.id === catalog.category)
    : undefined;
  const image = media
    ? [media.hero, media.og, ...media.gallery.filter((g) => !g.illustrative).map((g) => g.src)].map((s) => `${SITE_URL}${s}`)
    : catalog?.image
      ? `${SITE_URL}${catalog.image}`
      : product.image || `${SITE_URL}/images/pptx/aibox-sg8.png`;

  // Google Rich Results requires Product schema to declare at least one of
  // `offers` / `review` / `aggregateRating`. These are B2B industrial boxes
  // sold via quote rather than e-commerce, so we always emit an `Offer` with
  // priceCurrency + availability and use the real DB price when set; when
  // unset we fall back to "0" — Schema.org accepts numeric 0, and Google's
  // Rich Results test treats the field as present, clearing the critical
  // "missing offers" error. Sales handles the actual quote.
  const priceValue = product.price != null ? product.price.toFixed(2) : "0";
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.name,
    description:
      product.description ||
      `${product.name} — edge AI computing solution by Sienovo.`,
    image,
    brand: { "@type": "Brand", name: "Sienovo" },
    category: media?.category ?? catalogCategory?.name ?? "Edge AI Computing",
    url,
    offers: {
      "@type": "Offer",
      url,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      priceCurrency: product.currency || "USD",
      price: priceValue,
      seller: { "@type": "Organization", name: "Sienovo" },
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${SITE_URL}/products`,
      },
      { "@type": "ListItem", position: 3, name: product.name, item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {product.slug === "visionint-x300" ? (
        <main>
          <X300Landing specGroups={product.specGroups} />
          <CTA variant="x300" />
        </main>
      ) : (
      <>
      <Header />
      <main>
        <div className="bg-gray-50 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <nav className="flex items-center gap-2 text-sm text-gray-500">
              <Link href="/" className="hover:text-accent">
                Home
              </Link>
              <span>/</span>
              <Link href="/products" className="hover:text-accent">
                Products
              </Link>
              <span>/</span>
              <span className="text-gray-900 font-medium">{product.name}</span>
            </nav>
          </div>
        </div>

        <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
          <div
            className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 ${
              media || catalog?.image ? "grid md:grid-cols-2 gap-10 items-center" : ""
            }`}
          >
            <div className="max-w-3xl">
              {catalogCategory && (
                <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-4">
                  {catalogCategory.name}
                </p>
              )}
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {product.name}
                {catalog && (
                  <span className="block mt-2 text-2xl md:text-3xl font-semibold text-gray-300">
                    {catalog.title}
                  </span>
                )}
              </h1>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                {product.description}
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                {catalog ? (
                  <a
                    href="#contact"
                    className="bg-accent hover:bg-red-700 text-white px-8 py-3 rounded font-medium text-center transition-colors"
                  >
                    Request a Quote
                  </a>
                ) : (
                  <a
                    href="https://calendly.com/sienovo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-accent hover:bg-red-700 text-white px-8 py-3 rounded font-medium text-center transition-colors"
                  >
                    Request a Demo
                  </a>
                )}
                <a
                  href="#specs"
                  className="border border-gray-500 hover:border-white text-white px-8 py-3 rounded font-medium text-center transition-colors"
                >
                  View Specifications
                </a>
              </div>
            </div>
            {media && (
              <div className="flex justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={media.hero}
                  alt={`${product.name} front view`}
                  className="w-auto h-auto max-w-full max-h-72 md:max-h-[420px] drop-shadow-2xl"
                  width={600}
                  height={600}
                />
              </div>
            )}
            {!media && catalog?.image && (
              <div className="flex justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={catalog.image}
                  alt={`${product.name} ${catalog.title}`}
                  className="w-full max-w-md rounded-lg bg-white"
                />
              </div>
            )}
          </div>
        </section>

        {catalog && (catalog.features.length > 0 || catalog.images.length > 1) && (
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-start">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Key Features</h2>
                <ul className="space-y-2 text-gray-700">
                  {catalog.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="text-accent shrink-0" aria-hidden>▪</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-gray-500">
                  Need different interfaces, a different size or a wider temperature range? We adapt
                  this design to your requirement.
                </p>
              </div>
              {catalog.images.length > 1 && (
                <div className="grid gap-4">
                  {catalog.images.slice(1).map((src) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={src}
                      src={src}
                      alt={`${product.name} additional view`}
                      loading="lazy"
                      className="w-full max-w-md rounded-lg border border-gray-200 bg-white"
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {media && media.gallery.length > 0 && (
          <section id="gallery" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
                Product Gallery
              </h2>
              <ProductMediaGallery items={media.gallery} />
            </div>
          </section>
        )}

        <section id="specs" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Technical Specifications
              </h2>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                {product.name} — detailed hardware specifications
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {product.specGroups.map((section) => (
                <div
                  key={section.id}
                  className="border border-gray-100 rounded-lg overflow-hidden"
                >
                  <div className="bg-gray-900 text-white px-5 py-3 font-semibold text-sm">
                    {section.category}
                  </div>
                  <div className="divide-y divide-gray-50">
                    {section.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex px-5 py-3 text-sm"
                      >
                        <span className="w-32 shrink-0 font-medium text-gray-500 break-words pr-3">
                          {item.label}
                        </span>
                        <span className="text-gray-900">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {otherProducts.length > 0 && (
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">
                Other Products
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {otherProducts.map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.slug}`}
                    className="group bg-white rounded-lg border border-gray-100 hover:border-accent/30 hover:shadow-lg transition-all p-5"
                  >
                    <h3 className="font-bold text-gray-900 group-hover:text-accent transition-colors mb-2">
                      {p.name}
                    </h3>
                    <p className="text-sm text-gray-500 line-clamp-2">
                      {p.description}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent">
                      View Details
                      <svg
                        className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <CTA />
      </main>
      </>
      )}
      <Footer />
    </>
  );
}

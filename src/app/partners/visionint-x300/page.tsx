import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import X300Partners from "@/components/x300/X300Partners";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "VisionInt X300 Partner Program: Wholesale, OEM & ODM",
  description:
    "Distribute or private-label the VisionInt X300, a 52 g 4K action camera made to order in Shenzhen. Wholesale, OEM (logo, packaging, startup sound, app) and ODM partnerships.",
  alternates: {
    canonical: "/partners/visionint-x300",
    languages: { en: "/partners/visionint-x300", "x-default": "/partners/visionint-x300", zh: "/zh/partners/visionint-x300" },
  },
  openGraph: {
    title: "VisionInt X300 Partner Program | Sienovo",
    description: "Sell a 4K action camera under your brand: wholesale, OEM and ODM.",
    url: `${SITE_URL}/partners/visionint-x300`,
    images: ["/images/products/visionint-x300/og.jpg"],
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <Header />
      <X300Partners locale="en" />
      <Footer />
    </>
  );
}

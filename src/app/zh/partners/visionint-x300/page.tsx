import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import X300Partners from "@/components/x300/X300Partners";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "VisionInt X300 招商：批发经销、OEM 贴牌、ODM 定制",
  description: "VisionInt X300 是一台 52 克的 4K 运动相机，深圳按单生产。招募经销商、品牌方和产品公司，支持批发、OEM 贴牌（logo、包装、开机音、App）和 ODM 定制。",
  alternates: {
    canonical: "/zh/partners/visionint-x300",
    languages: { en: "/partners/visionint-x300", "x-default": "/partners/visionint-x300", zh: "/zh/partners/visionint-x300" },
  },
  openGraph: {
    title: "VisionInt X300 招商合作 | Sienovo 西诺维",
    description: "用你的品牌卖一台 4K 运动相机：批发、OEM、ODM。",
    url: `${SITE_URL}/zh/partners/visionint-x300`,
    images: ["/images/products/visionint-x300/og.jpg"],
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <Header />
      <X300Partners locale="zh" />
      <Footer />
    </>
  );
}

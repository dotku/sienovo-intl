import type { Metadata } from "next";
import CareersPage from "@/components/CareersPage";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "招贤纳士：资深科技岗位",
  description:
    "大模型与算法、具身智能、AI 基础设施与算力、通信 AI、搜索广告与推荐、AI 工程与评测、云计算方向的资深岗位，欢迎有海外经历的人才投递。",
  alternates: {
    canonical: "/zh/careers",
    languages: { en: "/careers", "x-default": "/careers", zh: "/zh/careers" },
  },
  openGraph: {
    title: "招贤纳士 | Sienovo 西诺维",
    description: "AI、算力、通信与云计算方向的资深科技岗位。",
    url: `${SITE_URL}/zh/careers`,
    type: "website",
  },
};

export default function Page() {
  return <CareersPage locale="zh" />;
}

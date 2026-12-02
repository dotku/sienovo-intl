import type { Metadata } from "next";
import CareersPage from "@/components/CareersPage";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers: Senior Technology Roles in China",
  description:
    "Open senior positions in large models, embodied AI, AI infrastructure, telecom AI, search and recommendation, AI engineering and cloud. Overseas experience welcome.",
  alternates: {
    canonical: "/careers",
    languages: { en: "/careers", "x-default": "/careers", zh: "/zh/careers" },
  },
  openGraph: {
    title: "Careers | Sienovo",
    description: "Senior technology roles in China across AI, compute, telecom and cloud.",
    url: `${SITE_URL}/careers`,
    type: "website",
  },
};

export default function Page() {
  return <CareersPage locale="en" />;
}

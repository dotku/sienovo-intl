import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Use · Sienovo Channel Tools",
  description: "Terms of use for Sienovo Channel Tools, Sienovo's internal YouTube channel management tool.",
  alternates: { canonical: "/terms/channel-tools" },
};

export default function ChannelToolsTermsPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-6 py-16 leading-relaxed text-gray-800">
        <h1 className="text-3xl font-bold text-gray-900">Terms of Use · Sienovo Channel Tools</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated: 2026-12-25</p>

        <div className="mt-10 space-y-4">
          <p>
            Sienovo Channel Tools is an internal tool used only by authorized staff to manage Sienovo’s own YouTube
            channel (@sienovo). It is not offered to the public.
          </p>
          <p>
            This app uses YouTube API Services. By using it you agree to be bound by the{" "}
            <a className="text-blue-600 underline" href="https://www.youtube.com/t/terms">
              YouTube Terms of Service
            </a>
            , and the{" "}
            <a className="text-blue-600 underline" href="https://policies.google.com/privacy">
              Google Privacy Policy
            </a>{" "}
            applies. See our{" "}
            <Link className="text-blue-600 underline" href="/privacy/channel-tools">
              Privacy Policy
            </Link>{" "}
            for how data is handled.
          </p>
        </div>

        <div className="mt-12 space-y-4 border-t pt-10" lang="zh">
          <p>
            Sienovo Channel Tools 是只供授权人员管理西诺维自有 YouTube 频道（@sienovo）的内部工具，不对外提供服务。
          </p>
          <p>
            本应用使用 YouTube API 服务。使用本应用即表示同意受 YouTube 服务条款约束，并适用 Google 隐私权政策。
            数据处理方式见本应用的隐私政策。
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}

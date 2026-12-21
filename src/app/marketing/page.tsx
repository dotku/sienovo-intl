import Link from "next/link";

// /marketing 入口：登录后回到这里，再选具体页面
export const metadata = { title: "Marketing | Sienovo", robots: { index: false, follow: false } };

const PAGES = [
  { href: "/marketing/youtube", title: "YouTube 频道", desc: "@sienovo 每日发布、X300 系列进度、播放与自动化运行记录" },
  { href: "/marketing/x300", title: "X300 招商", desc: "招商页与产品页询价线索、推广视频进度" },
];

export default function MarketingHome() {
  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:px-6">
      <h1 className="text-2xl font-bold text-gray-900">营销推广</h1>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {PAGES.map((p) => (
          <Link key={p.href} href={p.href} className="rounded-xl border border-gray-200 bg-white px-5 py-4 hover:border-blue-300">
            <p className="font-semibold text-gray-900">{p.title}</p>
            <p className="mt-1 text-sm text-gray-500">{p.desc}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}

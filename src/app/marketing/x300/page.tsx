import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { loadYoutubeOps } from "@/lib/youtube-ops";

// X300 招商后台：招商页（/partners/visionint-x300）和产品页询价表单进来的线索 + 推广视频进度。
// 线索存在 Contact 表（/api/subscribe），按 message 开头的标记区分；同一邮箱再次提交会覆盖 message。
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "X300 招商 | Sienovo", robots: { index: false, follow: false } };

const TZ = "America/Los_Angeles";
const fmt = (d: Date) => d.toLocaleString("zh-CN", { timeZone: TZ, month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false });
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const th = "whitespace-nowrap px-3 py-2 text-left text-xs font-semibold text-gray-500";
const td = "border-t border-gray-100 px-3 py-2.5 align-top";

type Lead = { id: string; at: Date; name: string; email: string; source: "招商页" | "产品页询价"; fields: Record<string, string>; note: string };

function parse(c: { id: string; email: string; firstName: string | null; lastName: string | null; company: string | null; country: string | null; message: string | null; updatedAt: Date }): Lead {
  const lines = (c.message || "").split("\n");
  const fields: Record<string, string> = {};
  const rest: string[] = [];
  for (const l of lines.slice(1)) {
    const m = l.match(/^(Company|Country|Model|Channel|Volume|Website|Page|Order type): (.*)$/);
    if (m) { if (m[2] !== "-") fields[m[1]] = m[2]; } else rest.push(l);
  }
  fields.Company ??= c.company ?? "";
  fields.Country ??= c.country ?? "";
  return {
    id: c.id, at: c.updatedAt, email: c.email,
    name: [c.firstName, c.lastName].filter(Boolean).join(" ") || "—",
    source: lines[0]?.startsWith("[X300 Partner]") ? "招商页" : "产品页询价",
    fields, note: rest.join("\n").trim(),
  };
}

export default async function X300MarketingPage() {
  let leads: Lead[] = [], dbErr = "";
  try {
    const rows = await prisma.contact.findMany({
      where: { OR: [{ message: { startsWith: "[X300 Partner]" } }, { message: { startsWith: "[Product: VisionInt X300]" } }] },
      orderBy: { updatedAt: "desc" }, take: 200,
      select: { id: true, email: true, firstName: true, lastName: true, company: true, country: true, message: true, updatedAt: true },
    });
    leads = rows.map(parse);
  } catch (e) {
    dbErr = e instanceof Error ? e.message : String(e);
  }
  let ops: Awaited<ReturnType<typeof loadYoutubeOps>> | null = null;
  try { ops = await loadYoutubeOps(); } catch { /* 视频进度读不到时只显示线索 */ }
  const posted = ops?.x300.filter((e) => e.posted).length ?? 0;
  const next = ops?.x300.find((e) => !e.posted);
  const views = ops ? ops.videos.filter((v) => /x300/i.test(v.title)).reduce((s, v) => s + v.views, 0) : 0;
  const partnerLeads = leads.filter((l) => l.source === "招商页").length;

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6">
      <h1 className="text-2xl font-bold text-gray-900">VisionInt X300 招商</h1>
      <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
        <Link className="text-blue-700" href="/partners/visionint-x300" {...ext}>招商页（英文）</Link>
        <Link className="text-blue-700" href="/zh/partners/visionint-x300" {...ext}>招商页（中文）</Link>
        <Link className="text-blue-700" href="/products/visionint-x300" {...ext}>产品页</Link>
        <Link className="text-blue-700" href="/marketing/youtube">YouTube 看板</Link>
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {[
          ["招商申请", partnerLeads, "来自招商页"],
          ["产品页询价", leads.length - partnerLeads, "来自产品页表单"],
          ["推广视频已发", ops ? `${posted}/${ops.x300.length}` : "—", next ? `下一集：${next.title.slice(0, 24)}` : "已发完，需要补新集"],
          ["X300 视频播放", ops ? views.toLocaleString("zh-CN") : "—", "频道最近 15 条里的 X300 视频"],
        ].map(([label, v, sub]) => (
          <div key={String(label)} className="rounded-xl border border-gray-200 bg-white px-4 py-3">
            <div className="text-2xl font-bold tabular-nums text-gray-900">{v}</div>
            <div className="text-[13px] text-gray-500">{label}</div>
            <div className="mt-0.5 truncate text-xs text-gray-400">{sub}</div>
          </div>
        ))}
      </div>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900">线索 <span className="text-[13px] font-normal text-gray-500">按最近提交排序 · 同一邮箱只保留最新一次留言</span></h2>
        <div className="mt-2.5 overflow-x-auto rounded-xl border border-gray-200 bg-white">
          {dbErr ? <p className="p-4 text-sm text-red-600">读取失败：{dbErr}</p> : leads.length === 0 ? (
            <p className="p-4 text-sm text-gray-500">还没有线索。招商页上线后，提交的申请会出现在这里。</p>
          ) : (
            <table className="w-full text-sm">
              <thead><tr><th className={th}>时间</th><th className={th}>联系人</th><th className={th}>公司 / 地区</th><th className={th}>合作方式</th><th className={th}>渠道 / 量</th></tr></thead>
              <tbody>{leads.map((l) => (
                <tr key={l.id}>
                  <td className={`${td} whitespace-nowrap text-[13px] text-gray-500`}>{fmt(l.at)}<div className="mt-1"><span className={`rounded-full px-2 py-0.5 text-xs ring-1 ring-inset ${l.source === "招商页" ? "bg-blue-50 text-blue-700 ring-blue-200" : "bg-gray-100 text-gray-600 ring-gray-200"}`}>{l.source}{l.fields.Page === "zh" ? " · 中文" : ""}</span></div></td>
                  <td className={td}>{l.name}<div className="text-xs"><a className="text-blue-700" href={`mailto:${l.email}`}>{l.email}</a></div></td>
                  <td className={td}>
                    {l.fields.Company || "—"}<div className="text-xs text-gray-500">{l.fields.Country}</div>
                    {l.fields.Website && <div className="text-xs"><a className="text-blue-700" href={/^https?:\/\//.test(l.fields.Website) ? l.fields.Website : `https://${l.fields.Website}`} {...ext}>{l.fields.Website}</a></div>}
                  </td>
                  <td className={td}>{l.fields.Model || l.fields["Order type"] || "—"}{l.note && <p className="mt-1 max-w-xs whitespace-pre-line text-xs text-gray-500">{l.note}</p>}</td>
                  <td className={td}>{l.fields.Channel || "—"}<div className="text-xs text-gray-500">{l.fields.Volume}</div></td>
                </tr>
              ))}</tbody>
            </table>
          )}
        </div>
      </section>
    </main>
  );
}

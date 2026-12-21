import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { loadYoutubeOps } from "@/lib/youtube-ops";
import { fetchGaPagesReport } from "@/lib/google-analytics";

// X300 招商后台：招商页（/partners/visionint-x300）和产品页询价表单进来的线索 + 推广视频进度。
// 线索存在 Contact 表（/api/subscribe），按 message 开头的标记区分；同一邮箱再次提交会覆盖 message。
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "X300 招商 | Sienovo", robots: { index: false, follow: false } };

const TZ = "America/Los_Angeles";
const fmt = (d: Date) => d.toLocaleString("zh-CN", { timeZone: TZ, month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false });
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const th = "whitespace-nowrap px-3 py-2 text-left text-xs font-semibold text-gray-500";
const td = "border-t border-gray-100 px-3 py-2.5 align-top";
const PAGES = [
  { path: "/products/visionint-x300", label: "产品页" },
  { path: "/partners/visionint-x300", label: "招商页（英文）" },
  { path: "/zh/partners/visionint-x300", label: "招商页（中文）" },
];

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
  const views = ops ? ops.x300.reduce((s, e) => s + (e.youtube?.views ?? 0), 0) : 0;
  // 官网访问（GA4，近 30 天）：产品页 + 中英文招商页；YouTube 带来的访问按 utm_campaign=x300_series（新发的集数描述里带）或来源 youtube 统计
  const ga = await fetchGaPagesReport(PAGES.map((p) => p.path), 30, "x300_series");
  const gaViews = ga?.pages.reduce((s, p) => s + p.pageViews, 0) ?? 0;
  const fromYt = ga?.sources.filter((r) => /youtube/i.test(r.source) || r.campaign === "x300_series").reduce((s, r) => s + r.pageViews, 0) ?? 0;
  const contentViews = Object.fromEntries((ga?.byContent ?? []).map((c) => [c.content, c.pageViews]));
  const maxDay = Math.max(1, ...(ga?.daily.map((d) => d.pageViews) ?? []));
  const srcLabel = (r: { source: string; medium: string; campaign: string }) =>
    r.campaign === "x300_series" || /youtube/i.test(r.source) ? "YouTube" :
    r.medium === "cpc" ? "Google 广告" : r.medium === "organic" ? `搜索（${r.source}）` : r.source === "(direct)" ? "直接访问" : r.source;
  const srcGroups = Object.entries((ga?.sources ?? []).reduce<Record<string, { pv: number; ss: number }>>((m, r) => {
    const k = srcLabel(r); m[k] ??= { pv: 0, ss: 0 }; m[k].pv += r.pageViews; m[k].ss += r.sessions; return m;
  }, {})).sort((a, b) => b[1].pv - a[1].pv);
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

      <div className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-6">
        {[
          ["招商申请", partnerLeads, "来自招商页"],
          ["产品页询价", leads.length - partnerLeads, "来自产品页表单"],
          ["推广视频已发", ops ? `${posted}/${ops.x300.length}` : "—", next ? `下一集：${next.title.slice(0, 24)}` : "已发完，需要补新集"],
          ["X300 视频播放", ops ? views.toLocaleString("zh-CN") : "—", "已发各集累计"],
          ["官网浏览", ga ? gaViews.toLocaleString("zh-CN") : "—", ga ? "近 30 天 · 产品页 + 招商页" : "GA 未配置或读取失败"],
          ["来自 YouTube", ga ? fromYt.toLocaleString("zh-CN") : "—", "近 30 天官网浏览"],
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

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900">YouTube 推广视频 <span className="text-[13px] font-normal text-gray-500">每集播放（视频页公开数据，每 3 小时更新）· 「带来官网浏览」只统计带 UTM 链接的集数</span></h2>
        <div className="mt-2.5 overflow-x-auto rounded-xl border border-gray-200 bg-white">
          {!ops ? <p className="p-4 text-sm text-gray-500">读取视频数据失败。</p> : (
            <table className="w-full text-sm">
              <thead><tr><th className={th}>发布</th><th className={th}>标题</th><th className={`${th} text-right`}>播放</th><th className={`${th} text-right`}>带来官网浏览</th></tr></thead>
              <tbody>{ops.x300.filter((e) => e.posted).reverse().map((e) => (
                <tr key={e.slug}>
                  <td className={`${td} whitespace-nowrap text-[13px] text-gray-500`}>{fmt(new Date(e.posted!))}</td>
                  <td className={td}>{e.youtube ? <a className="text-gray-900 hover:text-blue-700" href={`https://youtube.com/shorts/${e.youtube.id}`} {...ext}>{e.title}</a> : e.title}</td>
                  <td className={`${td} text-right tabular-nums`}>{e.youtube ? e.youtube.views.toLocaleString("zh-CN") : <span className="text-gray-300">待识别</span>}</td>
                  <td className={`${td} text-right tabular-nums`}>{contentViews[e.slug] ? contentViews[e.slug].toLocaleString("zh-CN") : <span className="text-gray-300">—</span>}</td>
                </tr>
              ))}</tbody>
            </table>
          )}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900">官网访问 <span className="text-[13px] font-normal text-gray-500">Google Analytics · 近 30 天</span></h2>
        {!ga ? <p className="mt-2.5 rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-500">读取 GA 数据失败。</p> : (
          <div className="mt-2.5 grid gap-3 lg:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="text-[13px] font-semibold text-gray-500">每日浏览</p>
              <div className="mt-3 flex h-28 items-end gap-[3px]" role="img" aria-label={`近 30 天每日浏览，合计 ${gaViews}`}>
                {ga.daily.map((d) => (
                  <div key={d.date} title={`${d.date}：${d.pageViews}`} className="flex-1 rounded-t bg-blue-500/70" style={{ height: `${Math.max(2, (d.pageViews / maxDay) * 100)}%` }} />
                ))}
              </div>
              <table className="mt-4 w-full text-sm">
                <thead><tr><th className={th}>页面</th><th className={`${th} text-right`}>浏览</th><th className={`${th} text-right`}>用户</th></tr></thead>
                <tbody>{PAGES.map((p) => {
                  const r = ga.pages.filter((x) => x.path === p.path || x.path.startsWith(p.path + "/") || x.path.startsWith(p.path + "?"));
                  return (
                    <tr key={p.path}>
                      <td className={td}>{p.label}<div className="text-xs text-gray-400">{p.path}</div></td>
                      <td className={`${td} text-right tabular-nums`}>{r.reduce((s, x) => s + x.pageViews, 0).toLocaleString("zh-CN")}</td>
                      <td className={`${td} text-right tabular-nums`}>{r.reduce((s, x) => s + x.users, 0).toLocaleString("zh-CN")}</td>
                    </tr>
                  );
                })}</tbody>
              </table>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="text-[13px] font-semibold text-gray-500">来源</p>
              <table className="mt-2 w-full text-sm">
                <thead><tr><th className={th}>来源</th><th className={`${th} text-right`}>浏览</th><th className={`${th} text-right`}>访问次数</th></tr></thead>
                <tbody>{srcGroups.map(([k, v]) => (
                  <tr key={k}>
                    <td className={td}>{k}</td>
                    <td className={`${td} text-right tabular-nums`}>{v.pv.toLocaleString("zh-CN")}</td>
                    <td className={`${td} text-right tabular-nums`}>{v.ss.toLocaleString("zh-CN")}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

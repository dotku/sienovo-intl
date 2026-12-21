import type { Metadata } from "next";
import { loadYoutubeOps, YT_CHANNEL, type OpsStatus } from "@/lib/youtube-ops";

// 内部运营看板（登录 + 管理员权限见 ../layout.tsx）；每次打开读最新数据，不收录
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "YouTube 频道看板 | Sienovo", robots: { index: false, follow: false } };

const TZ = "America/Los_Angeles";
const fmt = (iso?: string | null, o: Intl.DateTimeFormatOptions = {}) =>
  iso ? new Date(iso).toLocaleString("zh-CN", { timeZone: TZ, month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false, ...o }) : "—";
const md = (d: string) => `${+d.slice(5, 7)}/${+d.slice(8, 10)}`;
const wk = (d: string) => "日一二三四五六"[new Date(d + "T12:00:00Z").getUTCDay()];
const num = (n: number) => Number(n || 0).toLocaleString("zh-CN");
const ago = (iso: string, now: number) => {
  const m = Math.round((now - new Date(iso).getTime()) / 60000);
  return m < 60 ? `${m} 分钟前` : m < 1440 ? `${Math.round(m / 60)} 小时前` : `${Math.round(m / 1440)} 天前`;
};
const norm = (s: string) => s.toLowerCase().replace(/#shorts/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const ptToday = (now: number) => new Date(now).toLocaleDateString("en-CA", { timeZone: TZ });

const THEME: Record<string, string> = {
  burn_in: "老化测试", boards: "嵌入式主板", io: "I/O 与采集控制板", ipc: "工控机与机箱", testing: "出厂功能测试", line: "SMT 产线到成品",
};
const CAT: Record<string, string> = {
  burn_in_aging: "老化测试", embedded_board: "嵌入式主板", function_testing: "功能测试", io_daq_controller: "I/O·采集·控制",
  industrial_pc: "工控机", assembly: "组装", smt_production_line: "SMT 产线", factory_walkthrough: "工厂巡览",
  rackmount_server: "机架设备", edge_ai_box: "边缘 AI 盒", panel_display: "工业显示", packaging_shipping: "包装发货",
  office_engineering: "研发办公", robotics: "机器人", trade_show: "展会（不用）", other: "其他（不用）",
};
const WF: Record<string, string> = { "daily-short": "每日 Short", "x300-promo": "X300 系列" };

const TONE = {
  ok: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  warn: "bg-amber-50 text-amber-700 ring-amber-200",
  bad: "bg-red-50 text-red-700 ring-red-200",
  mute: "bg-gray-100 text-gray-600 ring-gray-200",
} as const;
function Tag({ tone, children }: { tone: keyof typeof TONE; children: React.ReactNode }) {
  return <span className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-xs ring-1 ring-inset ${TONE[tone]}`}>{children}</span>;
}
function Stat({ label, value, sub, tone }: { label: string; value: React.ReactNode; sub?: React.ReactNode; tone?: "warn" | "bad" }) {
  return (
    <div className={`rounded-xl border bg-white px-4 py-3 ${tone === "bad" ? "border-red-300" : "border-gray-200"}`}>
      <div className={`text-2xl font-bold tabular-nums ${tone === "bad" ? "text-red-600" : tone === "warn" ? "text-amber-600" : "text-gray-900"}`}>{value}</div>
      <div className="text-[13px] text-gray-500">{label}</div>
      {sub && <div className="mt-0.5 text-xs text-gray-400">{sub}</div>}
    </div>
  );
}
function Section({ title, hint, id, children }: { title: string; hint?: React.ReactNode; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-8 scroll-mt-6">
      <h2 className="flex flex-wrap items-baseline gap-x-2 text-lg font-semibold text-gray-900">
        {title}
        {hint && <span className="text-[13px] font-normal text-gray-500">{hint}</span>}
      </h2>
      <div className="mt-2.5 overflow-x-auto rounded-xl border border-gray-200 bg-white">{children}</div>
    </section>
  );
}
/** 点标题展开竖屏播放器（不用 JS；preload=none 避免一打开就拉所有视频） */
function PlayTitle({ title, src, children }: { title: string; src?: string | null; children?: React.ReactNode }) {
  if (!src) return <>{title}{children}</>;
  return (
    <details className="group">
      <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <span className="text-gray-900 hover:text-blue-700 group-open:text-blue-700">{title}</span>
        <span className="ml-1.5 inline-flex items-center whitespace-nowrap rounded-full bg-blue-50 px-2 py-0.5 align-middle text-[11px] font-semibold text-blue-700">
          <span className="group-open:hidden">▶ 播放</span><span className="hidden group-open:inline">收起</span>
        </span>
        {children}
      </summary>
      <video src={src} controls playsInline preload="none" className="mt-2 block max-h-[70vh] w-full max-w-[300px] rounded-lg bg-black" />
    </details>
  );
}
const th = "whitespace-nowrap px-3 py-2 text-left text-xs font-semibold text-gray-500";
const td = "border-t border-gray-100 px-3 py-2.5 align-top";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function Dashboard({ d, now }: { d: OpsStatus; now: number }) {
  const today = ptToday(now);
  const stale = now - new Date(d.generated).getTime() > 4 * 3600e3;
  // 标题会跨天重复，按「发布日（太平洋时间）+ 标题」对上 RSS 里的视频
  const byKey = new Map(d.videos.map((v) => [`${ptToday(Date.parse(v.published))}|${norm(v.title)}`, v]));
  const match = (date: string, title: string) => byKey.get(`${date}|${norm(title)}`);
  const views15 = d.videos.reduce((s, v) => s + v.views, 0);
  const top = [...d.videos].sort((a, b) => b.views - a.views)[0];
  const last7 = Array.from({ length: 7 }, (_, i) => ptToday(Date.parse(today + "T12:00:00Z") - i * 864e5));
  const posted7 = last7.filter((day) => d.daily.some((p) => p.date === day)).length;
  const recentFails = d.runs.filter((r) => r.conclusion === "failure" && now - new Date(r.at).getTime() < 3 * 864e5);
  // 失败之后同一工作流又成功了，就不再报警
  const openFails = recentFails.filter((f) => !d.runs.some((r) => r.workflow === f.workflow && r.conclusion === "success" && r.at > f.at));
  const running = d.runs.filter((r) => r.status !== "completed");
  const xDone = d.x300.filter((e) => e.posted).length;
  const used = Object.entries(d.footage.byCategory).filter(([k]) => !["trade_show", "other"].includes(k));
  const usable = used.reduce((s, [, c]) => s + c.clips, 0), usedN = used.reduce((s, [, c]) => s + c.used, 0);

  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h1 className="text-2xl font-bold text-gray-900">YouTube 频道看板</h1>
        <p className={`text-[13px] ${stale ? "text-red-600" : "text-gray-500"}`}>
          数据更新于 {ago(d.generated, now)}（{fmt(d.generated)} 太平洋时间）{stale && " · 超过 4 小时未更新，检查 ops-status 工作流"}
        </p>
      </div>

      <section className="mt-4 rounded-xl border border-gray-200 bg-white px-4 py-3.5">
        <p className="text-lg font-semibold text-gray-900">
          {d.channel?.title || "Sienovo"}{" "}
          <a href={`https://www.youtube.com/${YT_CHANNEL.handle}`} {...ext} className="text-sm font-normal text-blue-700">{YT_CHANNEL.handle}</a>
        </p>
        <p className="text-[13px] text-gray-500">
          每天自动发 1 条：X300 运动相机系列优先（06:00 PT），系列发完后恢复工厂实拍 Short（08:00 PT，6 个主题轮换）· 发布走 Buffer（robotics 账号）
        </p>
        <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
          <a className="text-blue-700" href={`https://studio.youtube.com/channel/${YT_CHANNEL.id}`} {...ext}>YouTube Studio</a>
          <a className="text-blue-700" href={`https://studio.youtube.com/channel/${YT_CHANNEL.id}/analytics`} {...ext}>数据分析</a>
          <a className="text-blue-700" href="https://publish.buffer.com" {...ext}>Buffer</a>
          <a className="text-blue-700" href="https://github.com/jytechllc/sienovo-shorts/actions" {...ext}>GitHub Actions</a>
        </p>
      </section>

      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        <Stat label="近 7 天发布" value={`${posted7}/7`} sub={d.daily.some((p) => p.date === today) ? "今天已发" : "今天还没发"} tone={posted7 < 5 ? "warn" : undefined} />
        <Stat label="自动化失败" value={openFails.length} sub={openFails.length ? "近 3 天，未恢复" : running.length ? "有任务正在运行" : "无"} tone={openFails.length ? "bad" : undefined} />
        <Stat label="最近 15 条播放" value={num(views15)} sub="来自频道 RSS" />
        <Stat label="单条最高" value={top ? num(top.views) : "—"} sub={top?.title.replace(/#shorts/i, "").slice(0, 22)} />
        <Stat label="X300 系列" value={`${xDone}/${d.x300.length}`} sub={d.x300.length - xDone <= 5 ? `只剩 ${d.x300.length - xDone} 集，需要补新集` : `还剩 ${d.x300.length - xDone} 集`} tone={d.x300.length - xDone <= 5 ? "warn" : undefined} />
        <Stat label="素材已用" value={`${usedN}/${usable}`} sub="可用片段（不含展会/其他）" />
      </div>

      {openFails.length > 0 && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          <p className="font-semibold">{openFails.length} 次自动发布失败（之后还没成功过）</p>
          {openFails.map((r) => (
            <p key={r.url} className="mt-1">
              {WF[r.workflow] ?? r.workflow} · {fmt(r.at)}{" "}
              <a className="underline" href={r.url} {...ext}>查看日志</a>
            </p>
          ))}
          <p className="mt-1 text-[13px] opacity-80">修好后在 GitHub Actions 里手动运行 daily-short 补发当天的。</p>
        </div>
      )}

      <Section title="接下来 7 天" hint="太平洋时间 · 每天 1 条（Buffer 限额），X300 相机系列优先，发完后恢复工厂实拍主题轮换">
        <table className="w-full text-sm">
          <thead><tr><th className={th}>日期</th><th className={th}>类型</th><th className={th}>内容</th></tr></thead>
          <tbody>{d.upcoming.map((u) => (
            <tr key={u.date}>
              <td className={`${td} whitespace-nowrap text-[13px] text-gray-500`}>{md(u.date)} 周{wk(u.date)}{u.date === today && <> <Tag tone="mute">今天</Tag></>}</td>
              <td className={`${td} whitespace-nowrap`}>{u.kind === "x300" ? <Tag tone="warn">X300 系列</Tag> : <Tag tone="mute">工厂实拍</Tag>}</td>
              <td className={td}>{u.label}{u.done && <> <Tag tone="ok">已发</Tag></>}</td>
            </tr>
          ))}</tbody>
        </table>
      </Section>

      <Section title="每日 Short" hint={`共 ${d.daily.length} 条 · 播放数只对得上最近 15 条`} id="daily">
        <table className="w-full text-sm">
          <thead><tr><th className={th}>日期</th><th className={th}>标题</th><th className={`${th} hidden sm:table-cell`}>主题</th><th className={`${th} text-right`}>播放</th></tr></thead>
          <tbody>{d.daily.map((p) => {
            const v = match(p.date, p.title);
            return (
              <tr key={p.date}>
                <td className={`${td} whitespace-nowrap text-[13px] text-gray-500`}>{md(p.date)}</td>
                <td className={td}>
                  <PlayTitle title={p.title.replace(/\s*#shorts$/i, "")} src={p.video}>
                    {p.script && <> <Tag tone="mute">固定稿</Tag></>}
                    {p.buffer && p.buffer !== "sent" && <> <Tag tone="bad">{p.buffer === "error" ? "发布失败" : `Buffer ${p.buffer}`}</Tag></>}
                  </PlayTitle>
                  <p className="mt-0.5 text-xs text-gray-400">
                    {p.duration}s · {p.clips} 个镜头
                    {v && <> · <a href={`https://youtube.com/shorts/${v.id}`} {...ext} className="hover:text-blue-700">YouTube ↗</a></>}
                  </p>
                </td>
                <td className={`${td} hidden whitespace-nowrap text-gray-600 sm:table-cell`}>{THEME[p.theme] ?? p.theme}</td>
                <td className={`${td} text-right tabular-nums`}>{v ? num(v.views) : <span className="text-gray-300">—</span>}</td>
              </tr>
            );
          })}</tbody>
        </table>
      </Section>

      <Section title="VisionInt X300 推广系列" hint={`共 ${d.x300.length} 集 · 每天发下一集未发的，计划日期仅供参考`}>
        <table className="w-full text-sm">
          <thead><tr><th className={th}>计划</th><th className={th}>标题</th><th className={`${th} text-right`}>播放</th><th className={th}>状态</th></tr></thead>
          <tbody>{d.x300.map((e) => {
            const v = e.posted ? match(ptToday(Date.parse(e.posted)), e.title) : undefined;
            return (
              <tr key={e.slug}>
                <td className={`${td} whitespace-nowrap text-[13px] text-gray-500`}>{md(e.date)} 周{wk(e.date)}</td>
                <td className={td}><PlayTitle title={e.title} src={e.video} /></td>
                <td className={`${td} text-right tabular-nums`}>{v ? num(v.views) : <span className="text-gray-300">—</span>}</td>
                <td className={td}>{e.posted ? <Tag tone="ok">已发 {fmt(e.posted, { hour: undefined, minute: undefined })}</Tag> : <Tag tone="mute">待发</Tag>}</td>
              </tr>
            );
          })}</tbody>
        </table>
      </Section>

      <Section title="频道最新视频" hint="频道 RSS 的最近 15 条（含手动上传）">
        <table className="w-full text-sm">
          <thead><tr><th className={`${th} hidden sm:table-cell`}>发布</th><th className={th}>标题</th><th className={`${th} text-right`}>播放</th><th className={`${th} hidden text-right sm:table-cell`}>赞</th></tr></thead>
          <tbody>{d.videos.map((v) => (
            <tr key={v.id}>
              <td className={`${td} hidden whitespace-nowrap text-[13px] text-gray-500 sm:table-cell`}>{fmt(v.published)}</td>
              <td className={td}>
                <div className="flex gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`} alt="" loading="lazy" className="aspect-video w-20 flex-none self-start rounded bg-gray-100 object-cover" />
                  <div className="min-w-0">
                    <a href={v.short ? `https://youtube.com/shorts/${v.id}` : `https://youtu.be/${v.id}`} {...ext} className="text-gray-900 hover:text-blue-700">{v.title.replace(/\s*#shorts$/i, "")}</a>
                    <p className="mt-0.5 text-xs text-gray-400 sm:hidden">{fmt(v.published)}</p>
                  </div>
                </div>
              </td>
              <td className={`${td} text-right tabular-nums`}>{num(v.views)}</td>
              <td className={`${td} hidden text-right tabular-nums sm:table-cell`}>{num(v.likes)}</td>
            </tr>
          ))}</tbody>
        </table>
      </Section>

      <Section title="自动化运行记录" hint={d.runsError ? `读取失败：${d.runsError}` : "GitHub Actions 最近 20 次"}>
        <table className="w-full text-sm">
          <thead><tr><th className={th}>时间</th><th className={th}>任务</th><th className={th}>结果</th></tr></thead>
          <tbody>{d.runs.map((r) => (
            <tr key={r.url}>
              <td className={`${td} whitespace-nowrap text-[13px] text-gray-500`}>{fmt(r.at)}</td>
              <td className={td}>{WF[r.workflow] ?? r.workflow}{r.event !== "schedule" && <span className="text-xs text-gray-400"> · 手动</span>}</td>
              <td className={td}>
                <a href={r.url} {...ext}>
                  {r.status !== "completed" ? <Tag tone="warn">运行中</Tag> : r.conclusion === "success" ? <Tag tone="ok">成功</Tag> : r.conclusion === "failure" ? <Tag tone="bad">失败</Tag> : <Tag tone="mute">{r.conclusion}</Tag>}
                </a>
              </td>
            </tr>
          ))}</tbody>
        </table>
      </Section>

      <Section title="素材库" hint={`工厂实拍 ${d.footage.clips} 段 · 同一片段会换起点重复使用`}>
        <table className="w-full text-sm">
          <thead><tr><th className={th}>类别</th><th className={`${th} text-right`}>片段</th><th className={`${th} text-right`}>已用</th><th className={`${th} text-right`}>使用次数</th></tr></thead>
          <tbody>{Object.entries(d.footage.byCategory).sort((a, b) => b[1].clips - a[1].clips).map(([k, c]) => (
            <tr key={k}>
              <td className={td}>
                {CAT[k] ?? k}
                <div className="mt-1 h-1.5 rounded-full bg-gray-100"><div className="h-1.5 rounded-full bg-blue-500/70" style={{ width: `${(c.used / Math.max(1, c.clips)) * 100}%` }} /></div>
              </td>
              <td className={`${td} text-right tabular-nums`}>{c.clips}</td>
              <td className={`${td} text-right tabular-nums`}>{c.used}</td>
              <td className={`${td} text-right tabular-nums`}>{c.uses}</td>
            </tr>
          ))}</tbody>
        </table>
      </Section>

      <p className="mt-8 text-xs text-gray-400">
        数据来源：sienovo-shorts 仓库（发布记录、排期、素材使用）、GitHub Actions、频道公开 RSS。每 3 小时及每次发布后刷新；订阅数和观看时长需在 YouTube Studio 查看。
      </p>
    </>
  );
}

export default async function YoutubeOpsPage() {
  let d: OpsStatus | null = null, err = "";
  try {
    d = await loadYoutubeOps();
  } catch (e) {
    err = e instanceof Error ? e.message : String(e);
  }
  // force-dynamic：每次请求都在服务器渲染，这里取当前时间是安全的
  // eslint-disable-next-line react-hooks/purity
  const now = Date.now();
  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:px-6">
      {d ? <Dashboard d={d} now={now} /> : <p className="text-gray-500">读取看板数据失败{err && `：${err}`}</p>}
    </main>
  );
}

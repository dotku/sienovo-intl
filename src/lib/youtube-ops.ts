// YouTube 运营看板数据：jytechllc/sienovo-shorts 的 ops-status Action 每 3 小时（以及每次发布后）生成，
// 上传到 R2 的不公开地址（env SIENOVO_YT_STATUS_URL）。频道播放数取自公开 RSS（只含最近 15 条）。

export type OpsRun = { workflow: string; event: string; status: string; conclusion: string | null; at: string; url: string };
export type OpsDaily = { date: string; theme: string; title: string; duration: number; clips: number; video: string | null; buffer: string | null; script: boolean };
export type OpsX300 = { slug: string; date: string; title: string; video: string | null; posted: string | null; buffer: string | null;
  youtube?: { id: string; views: number; likes: number; at: string } | null };
export type OpsVideo = { id: string; title: string; published: string; short: boolean; views: number; likes: number };
export type OpsStatus = {
  generated: string;
  channel: { id: string; title?: string; created?: string; error?: string } | null;
  videos: OpsVideo[];
  daily: OpsDaily[];
  x300: OpsX300[];
  /** 每天（太平洋时间）X300 视频累计播放 */
  x300Views?: Record<string, number>;
  upcoming: { date: string; kind: "x300" | "daily"; theme?: string; label: string; done: boolean }[];
  runs: OpsRun[];
  runsError: string | null;
  footage: { clips: number; byCategory: Record<string, { clips: number; used: number; uses: number }> };
};

export const YT_CHANNEL = { id: "UC_LsvRPJLYnU_m42jIGZF8g", handle: "@sienovo" };

export async function loadYoutubeOps(): Promise<OpsStatus> {
  const url = process.env.SIENOVO_YT_STATUS_URL;
  if (!url) throw new Error("未配置 SIENOVO_YT_STATUS_URL");
  const r = await fetch(url, { cache: "no-store" });
  if (!r.ok) throw new Error(`读取看板数据失败（HTTP ${r.status}）`);
  return r.json();
}

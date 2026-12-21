/**
 * Google Analytics 4 Data API wrapper.
 *
 * Reuses the same env shape as the autoclaw project so the service-account
 * JSON can be shared between repos:
 *   GA_SERVICE_ACCOUNT_KEY = raw JSON of a service-account key with read
 *                            access to the GA4 property.
 *   GA_PROPERTY_ID         = numeric GA4 property ID (NOT the `G-...`
 *                            measurement ID). Look up under GA Admin →
 *                            Property settings.
 *
 * When either var is missing, `fetchGaSummary` returns `null` so callers
 * can degrade gracefully (the dashboard renders a "configure GA" hint
 * instead of error-screening). Network/permission errors collapse to the
 * same null path so a broken GA never 500s the admin home.
 */

import { BetaAnalyticsDataClient } from "@google-analytics/data";

export type GaSummary = {
  totalUsers: number;
  sessions: number;
  pageViews: number;
  /** Date range covered. */
  startDate: string;
  endDate: string;
};

export type GaDailyPoint = {
  /** ISO date, "YYYY-MM-DD". */
  date: string;
  users: number;
  sessions: number;
  pageViews: number;
};

let cachedClient: BetaAnalyticsDataClient | null = null;
function getClient(): BetaAnalyticsDataClient | null {
  if (cachedClient) return cachedClient;
  const raw = process.env.GA_SERVICE_ACCOUNT_KEY;
  if (!raw) return null;
  try {
    const credentials = JSON.parse(raw);
    cachedClient = new BetaAnalyticsDataClient({ credentials });
    return cachedClient;
  } catch (err) {
    console.error("[ga] GA_SERVICE_ACCOUNT_KEY is not valid JSON:", err);
    return null;
  }
}

export function getGaPropertyId(): string | null {
  return process.env.GA_PROPERTY_ID || null;
}

/**
 * Fetch totals for the given date range. `startDate`/`endDate` use GA4's
 * relative-date syntax (e.g. "7daysAgo", "today", "2026-05-01").
 */
export async function fetchGaSummary(
  startDate: string = "7daysAgo",
  endDate: string = "today",
): Promise<GaSummary | null> {
  const client = getClient();
  const propertyId = getGaPropertyId();
  if (!client || !propertyId) return null;

  try {
    const [response] = await client.runReport({
      property: `properties/${propertyId}`,
      dateRanges: [{ startDate, endDate }],
      metrics: [
        { name: "totalUsers" },
        { name: "sessions" },
        { name: "screenPageViews" },
      ],
    });
    const vals = response.rows?.[0]?.metricValues;
    return {
      totalUsers: Number(vals?.[0]?.value || 0),
      sessions: Number(vals?.[1]?.value || 0),
      pageViews: Number(vals?.[2]?.value || 0),
      startDate,
      endDate,
    };
  } catch (err) {
    console.error("[ga] runReport failed:", err);
    return null;
  }
}

/**
 * Fetch daily breakdown (one row per day). Used by the dashboard line
 * chart. `nDays` is how many days back from today (inclusive).
 */
export async function fetchGaDaily(
  nDays: number = 30,
): Promise<GaDailyPoint[] | null> {
  const client = getClient();
  const propertyId = getGaPropertyId();
  if (!client || !propertyId) return null;

  try {
    const [response] = await client.runReport({
      property: `properties/${propertyId}`,
      dateRanges: [{ startDate: `${nDays - 1}daysAgo`, endDate: "today" }],
      dimensions: [{ name: "date" }],
      metrics: [
        { name: "totalUsers" },
        { name: "sessions" },
        { name: "screenPageViews" },
      ],
      orderBys: [
        {
          dimension: { dimensionName: "date", orderType: "ALPHANUMERIC" },
        },
      ],
    });
    const out: GaDailyPoint[] = [];
    for (const row of response.rows || []) {
      const raw = row.dimensionValues?.[0]?.value || "";
      // GA returns "YYYYMMDD"; normalize to ISO "YYYY-MM-DD".
      const date =
        raw.length === 8
          ? `${raw.slice(0, 4)}-${raw.slice(4, 6)}-${raw.slice(6, 8)}`
          : raw;
      out.push({
        date,
        users: Number(row.metricValues?.[0]?.value || 0),
        sessions: Number(row.metricValues?.[1]?.value || 0),
        pageViews: Number(row.metricValues?.[2]?.value || 0),
      });
    }
    return out;
  } catch (err) {
    console.error("[ga] daily runReport failed:", err);
    return null;
  }
}

export type GaPagesReport = {
  days: number;
  /** One row per page path (query string not included). */
  pages: { path: string; pageViews: number; users: number }[];
  /** Traffic sources that viewed these pages: session source / medium / campaign. */
  sources: { source: string; medium: string; campaign: string; pageViews: number; sessions: number }[];
  /** Page views per day for these pages, ISO dates, oldest first. */
  daily: { date: string; pageViews: number }[];
  /** utm_content of sessions from the given campaign (e.g. which YouTube episode sent the visit). */
  byContent: { content: string; pageViews: number; sessions: number }[];
};

/**
 * Page views and traffic sources for a set of pages (paths matched by prefix),
 * e.g. the X300 product + partner pages. `campaign` narrows `byContent` to one
 * utm_campaign. Returns null when GA isn't configured or the query fails.
 */
export async function fetchGaPagesReport(
  prefixes: string[],
  nDays = 30,
  campaign?: string,
): Promise<GaPagesReport | null> {
  const client = getClient();
  const propertyId = getGaPropertyId();
  if (!client || !propertyId) return null;
  const property = `properties/${propertyId}`;
  const dateRanges = [{ startDate: `${nDays - 1}daysAgo`, endDate: "today" }];
  const pathFilter = {
    orGroup: {
      expressions: prefixes.map((p) => ({
        filter: { fieldName: "pagePath", stringFilter: { matchType: "BEGINS_WITH" as const, value: p } },
      })),
    },
  };
  const n = (v?: string | null) => Number(v || 0);
  try {
    const [[pages], [sources], [daily], content] = await Promise.all([
      client.runReport({ property, dateRanges, dimensions: [{ name: "pagePath" }],
        metrics: [{ name: "screenPageViews" }, { name: "totalUsers" }], dimensionFilter: pathFilter, limit: 50 }),
      client.runReport({ property, dateRanges,
        dimensions: [{ name: "sessionSource" }, { name: "sessionMedium" }, { name: "sessionCampaignName" }],
        metrics: [{ name: "screenPageViews" }, { name: "sessions" }], dimensionFilter: pathFilter, limit: 50,
        orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }] }),
      client.runReport({ property, dateRanges, dimensions: [{ name: "date" }], metrics: [{ name: "screenPageViews" }],
        dimensionFilter: pathFilter, orderBys: [{ dimension: { dimensionName: "date", orderType: "ALPHANUMERIC" } }] }),
      campaign
        ? client.runReport({ property, dateRanges, dimensions: [{ name: "sessionManualAdContent" }],
            metrics: [{ name: "screenPageViews" }, { name: "sessions" }],
            dimensionFilter: { andGroup: { expressions: [pathFilter, {
              filter: { fieldName: "sessionCampaignName", stringFilter: { matchType: "EXACT" as const, value: campaign } } }] } },
            limit: 100 })
        : Promise.resolve(null),
    ]);
    return {
      days: nDays,
      pages: (pages.rows || []).map((r) => ({ path: r.dimensionValues?.[0]?.value || "", pageViews: n(r.metricValues?.[0]?.value), users: n(r.metricValues?.[1]?.value) }))
        .sort((a, b) => b.pageViews - a.pageViews),
      sources: (sources.rows || []).map((r) => ({
        source: r.dimensionValues?.[0]?.value || "", medium: r.dimensionValues?.[1]?.value || "", campaign: r.dimensionValues?.[2]?.value || "",
        pageViews: n(r.metricValues?.[0]?.value), sessions: n(r.metricValues?.[1]?.value) })),
      daily: (daily.rows || []).map((r) => {
        const raw = r.dimensionValues?.[0]?.value || "";
        return { date: `${raw.slice(0, 4)}-${raw.slice(4, 6)}-${raw.slice(6, 8)}`, pageViews: n(r.metricValues?.[0]?.value) };
      }),
      byContent: content ? (content[0].rows || []).map((r) => ({ content: r.dimensionValues?.[0]?.value || "", pageViews: n(r.metricValues?.[0]?.value), sessions: n(r.metricValues?.[1]?.value) })) : [],
    };
  } catch (err) {
    console.error("[ga] pages report failed:", err);
    return null;
  }
}

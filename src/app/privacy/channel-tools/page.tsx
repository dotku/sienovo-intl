import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy · Sienovo Channel Tools",
  description:
    "Privacy policy for Sienovo Channel Tools, the internal tool Sienovo uses with the YouTube API to manage its own YouTube channel.",
  alternates: { canonical: "/privacy/channel-tools" },
};

const UPDATED = "2026-12-25";
const CONTACT = "collin.liu@sienovo.cn";

export default function ChannelToolsPrivacyPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-6 py-16 text-gray-800">
        <h1 className="text-3xl font-bold text-gray-900">Privacy Policy · Sienovo Channel Tools</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated: {UPDATED}</p>

        <section className="mt-10 space-y-4 leading-relaxed">
          <h2 className="text-xl font-semibold text-gray-900">Scope</h2>
          <p>
            This policy covers “Sienovo Channel Tools” (the “app”), an internal tool used only to manage
            Sienovo’s own YouTube channel, “西诺维 Sienovo” (@sienovo, channel ID UC_LsvRPJLYnU_m42jIGZF8g). The
            channel is operated for Sienovo by JY Tech LLC. The app is not offered to the public, no third-party
            users can sign in, and it does not access data of any other channel.
          </p>

          <h2 className="text-xl font-semibold text-gray-900">What the app does with the YouTube API</h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Read:</strong> the channel’s own video list, metadata and aggregate statistics (YouTube Data
              API, YouTube Analytics API), such as views, average view duration, likes and subscribers gained.
            </li>
            <li>
              <strong>Upload and edit:</strong> upload videos we produce ourselves to the channel and set their
              titles, descriptions, tags, thumbnails, playlists and publish times.
            </li>
            <li>
              <strong>Localization:</strong> add localized titles, descriptions and caption tracks to the channel’s
              videos.
            </li>
            <li>
              <strong>Comments:</strong> post informational comments as the channel on the channel’s own videos.
            </li>
          </ul>
          <p>
            The app does not access viewers’ personal information and does not read, store or analyze the profiles
            of commenters or subscribers.
          </p>

          <h2 className="text-xl font-semibold text-gray-900">How data is used</h2>
          <p>
            Data is used only to operate the channel: publishing content, measuring how it performs, and planning
            future videos. We do not sell, rent or share this data with third parties, do not use it for
            advertising, and do not combine API data with data from other sources.
          </p>

          <h2 className="text-xl font-semibold text-gray-900">Storage, retention and deletion</h2>
          <p>
            OAuth tokens are stored encrypted in a cloud parameter store or in access-restricted files on the
            operator’s machine. Aggregate analytics are kept for up to 12 months; other data obtained from the
            YouTube API is cached for at most 30 days and then refreshed or deleted. The channel owner can revoke
            the app’s access at any time in{" "}
            <a className="text-blue-600 underline" href="https://myaccount.google.com/permissions">
              Google Account permissions
            </a>
            ; stored tokens and related data are deleted within 7 days of revocation.
          </p>

          <h2 className="text-xl font-semibold text-gray-900">YouTube API Services and Google</h2>
          <p>
            The app’s use and transfer of information received from Google APIs adheres to the{" "}
            <a className="text-blue-600 underline" href="https://developers.google.com/terms/api-services-user-data-policy">
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements. The app uses YouTube API Services; by using it you agree to be
            bound by the{" "}
            <a className="text-blue-600 underline" href="https://www.youtube.com/t/terms">
              YouTube Terms of Service
            </a>
            , and the{" "}
            <a className="text-blue-600 underline" href="https://policies.google.com/privacy">
              Google Privacy Policy
            </a>{" "}
            applies.
          </p>
        </section>

        <section className="mt-12 space-y-4 border-t pt-10 leading-relaxed" lang="zh">
          <h2 className="text-xl font-semibold text-gray-900">中文说明</h2>
          <p>
            「Sienovo Channel Tools」是只用于管理西诺维自有 YouTube 频道（@sienovo）的内部工具，由 JY Tech LLC
            代为运营，不对外提供服务，不允许第三方登录，也不访问其他频道的数据。
          </p>
          <p>
            经频道所有者授权，本应用通过 YouTube Data API 和 YouTube Analytics API 读取本频道的视频和汇总统计数据，
            上传我们自己制作的视频并设置标题、简介、封面、播放列表和发布时间，添加多语言标题、简介和字幕，
            以频道身份在本频道视频下发布说明性评论。本应用不读取观众个人信息，不出售、不共享数据，也不用于广告。
          </p>
          <p>
            授权令牌加密保存。统计数据最长保留 12 个月，其他 API 数据最长缓存 30 天。频道所有者可随时在
            Google 账号权限设置中撤销授权，撤销后 7 天内删除已保存的令牌和相关数据。本应用遵守 Google API
            服务用户数据政策（含有限使用要求），使用 YouTube API 服务即受 YouTube 服务条款约束，并适用
            Google 隐私权政策。
          </p>
        </section>

        <section className="mt-12 border-t pt-8 text-sm text-gray-600">
          <p>
            Contact: <a className="text-blue-600 underline" href={`mailto:${CONTACT}`}>{CONTACT}</a> ·{" "}
            <Link className="text-blue-600 underline" href="/terms/channel-tools">
              Terms of Use
            </Link>
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}

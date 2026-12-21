"use client";

// VisionInt X300 招商页 /partners/visionint-x300 (+ /zh)。
// 只写规格表与推广系列已经用过的事实（sienovo-x300-promo/episodes.py 的同一套）：
// 4K@24fps、HDR、140°、52 g、Wi-Fi 6、OTA、~150 min @ 2K、边充边录；批发(按单生产)/OEM(logo/包装/开机音/App)/ODM(逐项目评估)。
// 起订量、价格、样品、认证、交期都还没和工厂确认 → 页面只说「按申请报价/确认」，不写具体数字或承诺。

import Link from "next/link";
import { useState } from "react";

type L = "en" | "zh";
const IMG = "/images/products/visionint-x300";
const EMAIL = "collin.liu@sienovo.cn";
const WECHAT = "JYTech_China";

const C = {
  en: {
    eyebrow: "VisionInt X300 · Partner program",
    h1: "Sell a 4K action camera under your brand",
    lead: "The X300 is a 52 g 4K action camera, built to order in Shenzhen. We are looking for distributors, consumer brands and product companies in every market.",
    apply: "Apply to partner", view: "See the camera",
    modelsH: "Three ways to work with us",
    models: [
      { k: "Wholesale", h: "Distribute X300", p: "Buy finished cameras, made to order, and sell them in your market through your stores, marketplaces or dealer network." },
      { k: "OEM", h: "Your brand on X300", p: "Your logo on the body, your packaging, your startup sound and a branded app. The hardware stays the X300." },
      { k: "ODM", h: "A camera built for you", p: "Industrial design plus hardware and software customization on the X300 platform. Each project is evaluated individually." },
    ],
    whoH: "Who this is for",
    who: ["Regional distributors and dealers of consumer electronics", "Brands adding an action camera to their line", "Online sellers on marketplaces and their own stores", "Companies that need a small camera inside a product or service"],
    specsH: "What you are selling",
    specs: [["4K", "video, True 4K @ 24 fps"], ["HDR", "for backlit scenes"], ["140°", "wide angle"], ["52 g", "body weight"], ["Wi-Fi 6", "app connection"], ["~150 min", "battery at 2K"]],
    specsNote: "Also: OTA updates for camera firmware and the Android / iOS app, and USB 5 V power for recording while charging.",
    getH: "What partners get",
    get: [
      ["Direct factory contact", "One team for quotes, samples, artwork and production questions."],
      ["Marketing material", "Product photos, a spec sheet and short promo videos in English and Chinese for your channels."],
      ["A product that keeps improving", "Firmware and app updates arrive over the air, also for cameras already sold."],
      ["Room to grow", "Start with wholesale, move to OEM when your volume justifies your own brand."],
    ],
    stepsH: "How it works",
    steps: [["Apply", "Tell us your market, partner model and expected volume."], ["Quote", "We reply by email with pricing, MOQ and sample terms for your case."], ["Evaluate", "Test the camera and, for OEM, send your logo and packaging artwork."], ["Order", "Production runs to order; we confirm the lead time with your order."]],
    faqH: "Questions",
    faq: [
      ["What is the minimum order?", "It depends on wholesale vs OEM and on customization. We quote it for your case after you apply."],
      ["Can I get a sample first?", "Ask for one in your application and we will confirm availability and terms."],
      ["Which certifications does it have?", "Tell us your target markets and we will confirm what is available for them before you order."],
      ["Do you sell to consumers?", "No. This program is for businesses that resell, rebrand or build on the X300."],
    ],
    formH: "Apply to partner", formP: "We reply by email with the next steps.",
    f: { name: "Your name", email: "Work email", company: "Company", country: "Country / region", model: "Partner model", channel: "Main sales channel", volume: "Expected first-year volume", site: "Website or store link (optional)", msg: "Anything else? (optional)", send: "Send application", sending: "Sending...", ok: "Thanks, we received your application.", okP: "We will reply by email with the next steps.", err: "Could not send. Please email us instead." },
    modelsOpt: ["Wholesale / distribution", "OEM private label", "ODM customization", "Not sure yet"],
    channelOpt: ["Retail stores / dealers", "Online marketplaces", "Own e-commerce store", "B2B / solutions", "Other"],
    volumeOpt: ["Under 500 units", "500 – 2,000 units", "2,000 – 10,000 units", "Over 10,000 units", "Not sure yet"],
    contact: "Prefer email?", illus: "Illustrative",
  },
  zh: {
    eyebrow: "VisionInt X300 · 招商合作",
    h1: "用你的品牌，卖一台 4K 运动相机",
    lead: "X300 是一台 52 克的 4K 运动相机，深圳按单生产。现面向各地区招募经销商、品牌方和产品公司。",
    apply: "申请合作", view: "了解产品",
    modelsH: "三种合作方式",
    models: [
      { k: "批发经销", h: "经销 X300", p: "按单生产整机，由你在当地通过门店、电商平台或经销网络销售。" },
      { k: "OEM 贴牌", h: "印上你的品牌", p: "机身印你的 logo，包装按你的设计，开机音和配套 App 也换成你的品牌，硬件沿用 X300。" },
      { k: "ODM 定制", h: "为你定制一款相机", p: "基于 X300 平台做外观设计和软硬件定制，每个项目单独评估。" },
    ],
    whoH: "适合谁",
    who: ["做消费电子的区域经销商、代理商", "想在产品线里加一款运动相机的品牌", "电商平台和独立站卖家", "需要在产品或服务里集成小型相机的公司"],
    specsH: "产品要点",
    specs: [["4K", "视频，24 帧真 4K"], ["HDR", "逆光场景"], ["140°", "广角"], ["52 g", "机身重量"], ["Wi-Fi 6", "连接 App"], ["约 150 分钟", "2K 续航"]],
    specsNote: "另外：相机固件和安卓 / iOS App 都支持 OTA 在线升级；USB 5V 供电，可边充边录。",
    getH: "合作伙伴能得到什么",
    get: [
      ["直接对接工厂", "报价、样品、设计稿和生产问题，都由同一个团队跟进。"],
      ["营销素材", "产品图、规格书，以及中英文推广短视频，可直接用在你的渠道。"],
      ["持续升级的产品", "固件和 App 通过 OTA 更新，已售出的相机也能升级。"],
      ["可以逐步升级合作", "先做批发，量起来以后再做自有品牌 OEM。"],
    ],
    stepsH: "合作流程",
    steps: [["提交申请", "告诉我们你的市场、合作方式和预计采购量。"], ["获取报价", "我们会按你的情况回复价格、起订量和样品条件。"], ["评估样品", "试用相机；做 OEM 的同时提供 logo 和包装设计稿。"], ["下单生产", "按单生产，交期随订单确认。"]],
    faqH: "常见问题",
    faq: [
      ["起订量是多少？", "批发和 OEM 不同，也取决于定制内容。提交申请后我们按你的情况报价。"],
      ["能先拿样品吗？", "在申请里注明即可，我们会确认样品是否可提供以及具体条件。"],
      ["有哪些认证？", "告诉我们目标市场，下单前我们会确认该市场可提供的认证。"],
      ["零售给个人吗？", "不零售。本合作面向做转售、贴牌或基于 X300 开发产品的企业。"],
    ],
    formH: "申请合作", formP: "我们会通过邮件回复下一步。",
    f: { name: "姓名", email: "工作邮箱", company: "公司名称", country: "国家 / 地区", model: "合作方式", channel: "主要销售渠道", volume: "首年预计采购量", site: "网站或店铺链接（选填）", msg: "其他说明（选填）", send: "提交申请", sending: "提交中…", ok: "已收到你的申请。", okP: "我们会通过邮件联系你，说明下一步。", err: "提交失败，请直接发邮件给我们。" },
    modelsOpt: ["批发经销", "OEM 贴牌", "ODM 定制", "还不确定"],
    channelOpt: ["门店 / 经销网络", "电商平台", "独立站", "B2B / 行业方案", "其他"],
    volumeOpt: ["500 台以下", "500 – 2,000 台", "2,000 – 10,000 台", "10,000 台以上", "还不确定"],
    contact: "也可以直接联系：", illus: "示意图",
  },
} as const;

const input = "w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-gray-900 placeholder-gray-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";

function ApplyForm({ l }: { l: L }) {
  const t = C[l];
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget, d = new FormData(form);
    const v = (k: string) => String(d.get(k) || "").trim() || "-";
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: d.get("name"),
          email: d.get("email"),
          message: [
            "[X300 Partner]",
            `Company: ${v("company")}`, `Country: ${v("country")}`, `Model: ${v("model")}`,
            `Channel: ${v("channel")}`, `Volume: ${v("volume")}`, `Website: ${v("site")}`, `Page: ${l}`,
            "", v("msg") === "-" ? "" : v("msg"),
          ].join("\n"),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
    }
  }
  if (status === "ok")
    return (
      <div role="status" className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
        <div className="text-3xl text-accent">&#10003;</div>
        <p className="mt-2 text-lg font-semibold text-gray-900">{t.f.ok}</p>
        <p className="mt-1 text-gray-600">{t.f.okP}</p>
      </div>
    );
  const sel = (name: string, opts: readonly string[], label: string) => (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-gray-700">{label}</span>
      <select name={name} required defaultValue="" className={input}>
        <option value="" disabled>—</option>
        {opts.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
  const txt = (name: string, label: string, type = "text", required = true) => (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-gray-700">{label}</span>
      <input name={name} type={type} required={required} className={input} autoComplete={name === "email" ? "email" : name === "name" ? "name" : name === "company" ? "organization" : name === "country" ? "country-name" : "off"} />
    </label>
  );
  return (
    <form onSubmit={submit} className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-6 sm:grid-cols-2 sm:p-8">
      {txt("name", t.f.name)}
      {txt("email", t.f.email, "email")}
      {txt("company", t.f.company)}
      {txt("country", t.f.country)}
      {sel("model", t.modelsOpt, t.f.model)}
      {sel("channel", t.channelOpt, t.f.channel)}
      {sel("volume", t.volumeOpt, t.f.volume)}
      {txt("site", t.f.site, "text", false)}
      <label className="block sm:col-span-2">
        <span className="mb-1 block text-sm font-medium text-gray-700">{t.f.msg}</span>
        <textarea name="msg" rows={3} className={input} />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "loading"} className="w-full rounded-lg bg-accent px-6 py-3 font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-60 sm:w-auto">
          {status === "loading" ? t.f.sending : t.f.send}
        </button>
        {status === "error" && <p role="alert" className="mt-2 text-sm text-red-600">{t.f.err} <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a></p>}
      </div>
    </form>
  );
}

export default function X300Partners({ locale: l }: { locale: L }) {
  const t = C[l];
  const product = "/products/visionint-x300";
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gray-950 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-28 sm:px-6 md:grid-cols-[1.2fr_1fr] md:pt-36 lg:px-8">
          <div>
            <p className="font-medium text-accent">{t.eyebrow}</p>
            <h1 className="mt-3 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{t.h1}</h1>
            <p className="mt-5 max-w-xl text-lg text-gray-300">{t.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#apply" className="rounded-lg bg-accent px-6 py-3 font-semibold text-white transition-colors hover:bg-red-700">{t.apply}</a>
              <Link href={product} className="rounded-lg border border-white/25 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10">{t.view}</Link>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${IMG}/pair.png`} alt="VisionInt X300" className="mx-auto max-h-[360px] w-auto drop-shadow-2xl" />
        </div>
      </section>

      {/* Partner models */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">{t.modelsH}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {t.models.map((m) => (
              <div key={m.k} className="rounded-2xl border border-gray-200 p-6">
                <p className="text-sm font-semibold text-accent">{m.k}</p>
                <h3 className="mt-2 text-xl font-bold text-gray-900">{m.h}</h3>
                <p className="mt-2 leading-relaxed text-gray-600">{m.p}</p>
              </div>
            ))}
          </div>
          <h3 className="mt-12 text-lg font-semibold text-gray-900">{t.whoH}</h3>
          <ul className="mt-3 grid gap-x-8 gap-y-2 text-gray-700 sm:grid-cols-2">
            {t.who.map((w) => <li key={w} className="flex gap-2"><span className="text-accent">●</span>{w}</li>)}
          </ul>
        </div>
      </section>

      {/* Specs */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">{t.specsH}</h2>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3">
              {t.specs.map(([big, label]) => (
                <div key={big}>
                  <dt className="whitespace-nowrap text-2xl font-bold tabular-nums text-gray-900 lg:text-3xl">{big}</dt>
                  <dd className="mt-1 text-sm text-gray-500">{label}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm leading-relaxed text-gray-600">{t.specsNote}</p>
          </div>
          <figure className="grid grid-cols-2 gap-3">
            {["cycling.jpg", "camping.jpg"].map((f) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={f} src={`${IMG}/${f}`} alt="" loading="lazy" className="aspect-[4/5] w-full rounded-xl object-cover" />
            ))}
            <figcaption className="col-span-2 text-xs text-gray-400">{t.illus}</figcaption>
          </figure>
        </div>
      </section>

      {/* What partners get + steps */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">{t.getH}</h2>
          <div className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {t.get.map(([h, p]) => (
              <div key={h}>
                <h3 className="font-semibold text-gray-900">{h}</h3>
                <p className="mt-1 leading-relaxed text-gray-600">{p}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-16 text-3xl font-bold tracking-tight text-gray-900">{t.stepsH}</h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-4">
            {t.steps.map(([h, p], i) => (
              <li key={h} className="rounded-2xl bg-gray-50 p-5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-3 font-semibold text-gray-900">{h}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Apply + FAQ */}
      <section id="apply" className="scroll-mt-20 bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">{t.formH}</h2>
            <p className="mt-2 text-gray-600">{t.formP}</p>
            <div className="mt-6"><ApplyForm l={l} /></div>
            <p className="mt-4 text-sm text-gray-600">
              {t.contact} <a className="text-accent hover:underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>
              {l === "zh" && <> · 微信 <span className="font-medium text-gray-900">{WECHAT}</span></>}
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">{t.faqH}</h2>
            <dl className="mt-6 space-y-5">
              {t.faq.map(([q, a]) => (
                <div key={q}>
                  <dt className="font-semibold text-gray-900">{q}</dt>
                  <dd className="mt-1 leading-relaxed text-gray-600">{a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </main>
  );
}

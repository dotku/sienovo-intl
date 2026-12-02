"use client";

import Link from "next/link";
import NewsletterSignup from "./NewsletterSignup";
import { useI18n } from "@/lib/i18n/context";

export default function Footer() {
  const { dict, locale } = useI18n();
  const t = dict.footer;
  const nav = dict.nav;
  const blogHref = locale === "zh" ? "/zh/blog" : "/blog";
  const pressHref = locale === "zh" ? "/zh/press" : "/press";
  const contactHref = locale === "zh" ? "/zh/contact" : "/contact";
  const careersHref = locale === "zh" ? "/zh/careers" : "/careers";

  return (
    <footer className="bg-gray-900 text-gray-400 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <p className="text-xl font-bold text-white mb-2">SIENOVO</p>
            <p className="text-sm leading-relaxed">{t.tagline}</p>
          </div>
          <div>
            <p className="font-semibold text-white mb-3 text-sm">{t.product}</p>
            <ul className="space-y-2 text-sm">
              <li><Link href="/#features" className="hover:text-white transition-colors">{nav.services}</Link></li>
              <li><Link href="/#scenarios" className="hover:text-white transition-colors">{nav.industries}</Link></li>
              <li><Link href="/#cases" className="hover:text-white transition-colors">{nav.cases}</Link></li>
              <li><Link href="/#products" className="hover:text-white transition-colors">{nav.products}</Link></li>
              <li><a href={blogHref} className="hover:text-white transition-colors">{nav.blog}</a></li>
              <li><a href={careersHref} className="hover:text-white transition-colors">{nav.careers}</a></li>
              <li><a href={pressHref} className="hover:text-white transition-colors">{nav.press || "Press"}</a></li>
              <li><a href={contactHref} className="hover:text-white transition-colors">{nav.contact || (locale === "zh" ? "联系我们" : "Contact")}</a></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white mb-3 text-sm">{t.contact}</p>
            <ul className="space-y-2 text-sm">
              <li><a href="mailto:collin.liu@sienovo.cn" className="hover:text-white transition-colors">collin.liu@sienovo.cn</a></li>
              <li>
                <a href="https://wa.me/8618718699276" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors inline-flex items-center gap-1.5">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  +86 187 1869 9276
                </a>
              </li>
              <li>{locale === "zh" ? "微信" : "WeChat"}: <span className="select-all">xinmai002leo</span></li>
              <li>
                <a href="https://www.youtube.com/@sienovo" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors inline-flex items-center gap-1.5">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  YouTube @sienovo
                </a>
              </li>
              <li className="text-xs leading-relaxed">600 California St, San Francisco, CA 94108</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white mb-3 text-sm">{t.newsletter}</p>
            <p className="text-sm mb-3 leading-relaxed">{t.newsletterDesc}</p>
            <NewsletterSignup />
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} {t.copyright}</p>
        </div>
      </div>
    </footer>
  );
}

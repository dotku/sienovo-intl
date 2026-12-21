import { auth0 } from "@/lib/auth0";
import { NextRequest, NextResponse } from "next/server";

// 登录只在 intl.sienovo.cn 上能走通：Auth0 回调地址是 sienovo.jytech.us（会 308 到 intl.sienovo.cn），
// 在 sienovo.cn 发起登录时临时 cookie 留在 sienovo.cn，回调时读不到 → "The state parameter is invalid"。
// 所以 sienovo.cn 上需要登录的路径先整体跳到 intl.sienovo.cn。
const LOGIN_HOST = "intl.sienovo.cn";

export async function proxy(req: NextRequest) {
  const host = (req.headers.get("host") || "").toLowerCase();
  if (/^(www\.)?sienovo\.cn$/.test(host)) {
    const url = new URL(req.nextUrl.pathname + req.nextUrl.search, `https://${LOGIN_HOST}`);
    return NextResponse.redirect(url, 308);
  }
  return auth0.middleware(req);
}

export const config = {
  matcher: ["/auth/:path*", "/admin/:path*", "/dashboard/:path*", "/marketing/:path*"],
};

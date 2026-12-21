import { redirect } from "next/navigation";
import { isAdmin, getSession } from "@/lib/auth0";
import AdminSidebar from "../admin/AdminSidebar";
import AccessDenied from "../admin/AccessDenied";

// 营销运营页（/marketing/*）：和 /admin 同一套登录与管理员权限，共用侧边栏
export default async function MarketingLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/auth/login?returnTo=/marketing/youtube");
  if (!(await isAdmin())) return <AccessDenied email={session.user.email || ""} />;
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <AdminSidebar email={session.user.email || ""} />
      <div className="flex-1 min-w-0">{children}</div>
    </div>
  );
}

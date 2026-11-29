import { getDefaultDashboardRoute } from "@/lib/auth-utils";
import NovaCareNavbar from "@/components/shared/NovaCareNavbar";
import { getUserInfo } from "@/services/auth/getUserInfo";
import { getCookie } from "@/services/auth/tokenHandlers";
import type { UserInfo } from "@/types/user.interface";

export default async function PublicNavbar() {
  const accessToken = await getCookie("accessToken");
  const fetchedUser = accessToken ? await getUserInfo() : null;
  const userInfo = (fetchedUser?.isAuthenticated ? fetchedUser : null) as UserInfo | null;

  return (
    <NovaCareNavbar
      isAuthenticated={Boolean(userInfo)}
      userInfo={userInfo}
      dashboardRoute={userInfo ? getDefaultDashboardRoute(userInfo.role) : "/login"}
    />
  );
}

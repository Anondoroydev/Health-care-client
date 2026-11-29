import jwt, { JwtPayload } from "jsonwebtoken";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { getDefaultDashboardRoute, getRouteOwner, isAuthRoute, UserRole } from "./lib/auth-utils";
import { verifyResetPasswordToken } from "./lib/jwtHanlders";
import { getNewAccessToken } from "./services/auth/auth.service";
import { getUserInfo } from "./services/auth/getUserInfo";
import { deleteCookie, getCookie, setCookie } from "./services/auth/tokenHandlers";

const validRoles: UserRole[] = ["SUPER_ADMIN", "ADMIN", "DOCTOR", "PATIENT"];
const loginRedirect = (request: NextRequest, pathname: string) => {
  const url = new URL("/login", request.url);
  url.searchParams.set("redirect", pathname);
  return NextResponse.redirect(url);
};

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const routerOwner = getRouteOwner(pathname);
  const isAuth = isAuthRoute(pathname);

  // Let the proxy refresh tokens once. Server fetches reuse the resulting
  // cookie instead of racing to rotate the same refresh token in parallel.
  if (request.nextUrl.searchParams.has("tokenRefreshed")) {
    const url = request.nextUrl.clone();
    url.searchParams.delete("tokenRefreshed");
    return NextResponse.redirect(url);
  }

  const refreshResult = await getNewAccessToken();
  if (refreshResult.tokenRefreshed) {
    const url = request.nextUrl.clone();
    url.searchParams.set("tokenRefreshed", "true");
    return NextResponse.redirect(url);
  }

  let accessToken = await getCookie("accessToken");
  const refreshToken = await getCookie("refreshToken");
  let userRole: UserRole | null = null;
  const decoded = accessToken ? jwt.decode(accessToken) : null;
  let decodedToken: JwtPayload | null = decoded && typeof decoded !== "string" ? decoded : null;
  const expired = Boolean(decodedToken?.exp && decodedToken.exp <= Math.floor(Date.now() / 1000));
  const invalidRole = Boolean(decodedToken && !validRoles.includes(decodedToken.role as UserRole));

  if (accessToken && decodedToken && validRoles.includes(decodedToken.role as UserRole) && !expired) {
    userRole = decodedToken.role as UserRole;
  } else if (accessToken || refreshToken) {
    if (invalidRole || refreshResult.authRejected || (!refreshToken && accessToken)) {
      await deleteCookie("accessToken");
      await deleteCookie("refreshToken");
      accessToken = null;
      decodedToken = null;
    } else if (routerOwner !== null && !isAuth) {
      // Keep the session cookies if the auth server is temporarily unavailable.
      // A failed refresh is not proof that the user chose to log out.
      return NextResponse.json(
        { success: false, message: "Authentication service is temporarily unavailable. Please retry." },
        { status: 503, headers: { "Retry-After": "5" } },
      );
    } else {
      // Public pages and the login page must remain available during an auth outage.
      accessToken = null;
      decodedToken = null;
    }
  }

  const hasSession = Boolean(accessToken && userRole);
  let passwordChangeCookie = await getCookie("needPasswordChange");
  if (hasSession && passwordChangeCookie === null) {
    // Migrate existing sessions once, then avoid another profile API request
    // on every navigation just to check this account flag.
    const userInfo = await getUserInfo();
    if (userInfo.isAuthenticated && userInfo.authSource === "api") {
      passwordChangeCookie = userInfo.needPasswordChange ? "true" : "false";
      await setCookie("needPasswordChange", passwordChangeCookie, {
        secure: process.env.NODE_ENV === "production",
        httpOnly: true,
        maxAge: 90 * 24 * 60 * 60,
        path: "/",
        sameSite: "lax",
      });
    }
  }
  const needsPasswordChange = passwordChangeCookie === "true"
    || Boolean(decodedToken?.needPasswordChange);

  if (hasSession && isAuth) {
    return NextResponse.redirect(new URL(getDefaultDashboardRoute(userRole!), request.url));
  }

  if (pathname === "/reset-password") {
    const email = request.nextUrl.searchParams.get("email");
    const token = request.nextUrl.searchParams.get("token");

    if (hasSession) {
      if (needsPasswordChange) return NextResponse.next();
      return NextResponse.redirect(new URL(getDefaultDashboardRoute(userRole!), request.url));
    }

    if (email && token) {
      try {
        const verifiedToken = await verifyResetPasswordToken(token);
        if (!verifiedToken.success) {
          return NextResponse.redirect(new URL("/forgot-password?error=expired-link", request.url));
        }
        if (verifiedToken.payload?.email !== email) {
          return NextResponse.redirect(new URL("/forgot-password?error=invalid-link", request.url));
        }
        return NextResponse.next();
      } catch {
        return NextResponse.redirect(new URL("/forgot-password?error=expired-link", request.url));
      }
    }

    return loginRedirect(request, pathname);
  }

  if (routerOwner === null) return NextResponse.next();
  if (!hasSession) return loginRedirect(request, pathname);

  if (needsPasswordChange) {
    const resetUrl = new URL("/reset-password", request.url);
    resetUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(resetUrl);
  }

  if (routerOwner === "COMMON") return NextResponse.next();
  if (routerOwner === "ADMIN" || routerOwner === "DOCTOR" || routerOwner === "PATIENT") {
    if (userRole !== routerOwner && !(routerOwner === "ADMIN" && userRole === "SUPER_ADMIN")) {
      return NextResponse.redirect(new URL(getDefaultDashboardRoute(userRole!), request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.well-known).*)",
  ],
};

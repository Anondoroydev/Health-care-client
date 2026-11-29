/* eslint-disable @typescript-eslint/no-explicit-any */
"use server"

import { getDefaultDashboardRoute, isValidRedirectForRole, UserRole } from "@/lib/auth-utils";
import { serverFetch } from "@/lib/server-fetch";
import { zodValidator } from "@/lib/zodValidator";
import { loginValidationZodSchema } from "@/zod/auth.validation";
import { parse } from "cookie";
import jwt from "jsonwebtoken";
import { redirect } from "next/navigation";
import { setCookie } from "./tokenHandlers";



export const loginUser = async (_currentState: any, formData: any): Promise<any> => {
    try {
        const redirectTo = formData.get('redirect') || null;
        let accessTokenObject: null | any = null;
        let refreshTokenObject: null | any = null;
        const payload = {
            email: formData.get('email'),
            password: formData.get('password'),
        }

        if (zodValidator(payload, loginValidationZodSchema).success === false) {
            return zodValidator(payload, loginValidationZodSchema);
        }

        const validatedPayload = zodValidator(payload, loginValidationZodSchema).data;

        const res = await serverFetch.post("/auth/login", {
            body: JSON.stringify(validatedPayload),
            headers: {
                "Content-Type": "application/json",
            }
        });

        const responseText = await res.text();
        let result: any;
        try {
            result = responseText ? JSON.parse(responseText) : {};
        } catch {
            const message = res.status === 429
                ? "Too many login attempts, please try again later."
                : `Login service returned an unexpected response (${res.status}).`;
            throw new Error(message);
        }

        if (!res.ok || !result?.success) {
            throw new Error(result?.message || "Login failed. Please check your credentials and try again.");
        }

        const setCookieHeaders = res.headers.getSetCookie();

        if (setCookieHeaders && setCookieHeaders.length > 0) {
            setCookieHeaders.forEach((cookie: string) => {
                const parsedCookie = parse(cookie);

                if (parsedCookie['accessToken']) {
                    accessTokenObject = parsedCookie;
                }
                if (parsedCookie['refreshToken']) {
                    refreshTokenObject = parsedCookie;
                }
            })
        } else {
            throw new Error("No Set-Cookie header found");
        }

        if (!accessTokenObject) {
            throw new Error("Tokens not found in cookies");
        }

        if (!refreshTokenObject) {
            throw new Error("Tokens not found in cookies");
        }


        await setCookie("accessToken", accessTokenObject.accessToken, {
            secure: process.env.NODE_ENV === "production",
            httpOnly: true,
            maxAge: parseInt(accessTokenObject['Max-Age']) || 60 * 60,
            path: accessTokenObject.Path || "/",
            sameSite: "lax",
        });

        await setCookie("refreshToken", refreshTokenObject.refreshToken, {
            secure: process.env.NODE_ENV === "production",
            httpOnly: true,
            maxAge: parseInt(refreshTokenObject['Max-Age']) || 90 * 24 * 60 * 60,
            path: refreshTokenObject.Path || "/",
            sameSite: "lax",
        });
        // The API owns the JWT signing secret. Decode the role only to choose a
        // post-login destination; authenticated API requests still verify the token.
        const decodedToken = jwt.decode(accessTokenObject.accessToken);
        if (!decodedToken || typeof decodedToken === "string") {
            throw new Error("Invalid token");
        }
        const userRole = decodedToken.role as UserRole;
        if (!["SUPER_ADMIN", "ADMIN", "DOCTOR", "PATIENT"].includes(userRole)) {
            throw new Error("Invalid token role");
        }

        if (!result.success) {
            throw new Error(result.message || "Login failed");
        }

        await setCookie("needPasswordChange", result.data?.needPasswordChange ? "true" : "false", {
            secure: process.env.NODE_ENV === "production",
            httpOnly: true,
            maxAge: 60 * 60,
            path: "/",
            sameSite: "lax",
        });

        if (redirectTo && result.data.needPasswordChange) {
            const requestedPath = redirectTo.toString();
            if (isValidRedirectForRole(requestedPath, userRole)) {
                redirect(`/reset-password?redirect=${requestedPath}`);
            } else {
                redirect("/reset-password");
            }
        }

        if (result.data.needPasswordChange) {
            redirect("/reset-password");
        }



        if (redirectTo) {
            const requestedPath = redirectTo.toString();
            if (isValidRedirectForRole(requestedPath, userRole)) {
                redirect(`${requestedPath}?loggedIn=true`);
            } else {
                redirect(`${getDefaultDashboardRoute(userRole)}?loggedIn=true`);
            }
        } else {
            redirect(`${getDefaultDashboardRoute(userRole)}?loggedIn=true`);
        }

    } catch (error: any) {
        // Re-throw NEXT_REDIRECT errors so Next.js can handle them
        if (error?.digest?.startsWith('NEXT_REDIRECT')) {
            throw error;
        }
        console.log(error);
        return { success: false, message: `${process.env.NODE_ENV === 'development' ? error.message : "Login Failed. You might have entered incorrect email or password."}` };
    }
}

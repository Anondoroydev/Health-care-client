/* eslint-disable @typescript-eslint/no-explicit-any */
"use server"

import { serverFetch } from "@/lib/server-fetch";
import { UserRole } from "@/lib/auth-utils";
import { getCookie } from "@/services/auth/tokenHandlers";
import { UserInfo } from "@/types/user.interface";
import jwt from "jsonwebtoken";
import { cache } from "react";

const getCachedUserInfo = cache(async (): Promise<UserInfo | any> => {
    let userInfo: UserInfo | any;
    try {

        const response = await serverFetch.get("/auth/me", {
            next: { tags: ["user-info"], revalidate: 180 },

        })

        const result = await response.json();

        if (!result.success || !result.data?.role) {
            throw new Error(result.message || "Could not verify the current user");
        }

        userInfo = {
            name: result.data.admin?.name || result.data.doctor?.name || result.data.patient?.name || result.data.name || "Unknown User",
            ...result.data,
            isAuthenticated: true,
            authSource: "api",
        };



        return userInfo;
    } catch (error: any) {
        console.log(error);
        const token = await getCookie("accessToken");
        const decoded = token ? jwt.decode(token) : null;
        const hasKnownRole = Boolean(decoded && typeof decoded !== "string"
            && ["SUPER_ADMIN", "ADMIN", "DOCTOR", "PATIENT"].includes(decoded.role));
        const role = hasKnownRole && decoded && typeof decoded !== "string"
            ? decoded.role as UserRole
            : "PATIENT";
        const tokenIsUnexpired = Boolean(hasKnownRole && decoded && typeof decoded !== "string"
            && (!decoded.exp || decoded.exp > Math.floor(Date.now() / 1000)));
        return {
            id: decoded && typeof decoded !== "string" ? String(decoded.id || decoded.userId || "") : "",
            name: decoded && typeof decoded !== "string" && typeof decoded.name === "string" ? decoded.name : "Account",
            email: decoded && typeof decoded !== "string" && typeof decoded.email === "string" ? decoded.email : "",
            role,
            needPasswordChange: await getCookie("needPasswordChange") === "true",
            // Keep the shell/profile in its signed-in state during a temporary
            // /auth/me outage. Protected API calls still validate the token.
            isAuthenticated: tokenIsUnexpired,
            authSource: "token",
        };
    }

});

export const getUserInfo = async (): Promise<UserInfo | any> => getCachedUserInfo();

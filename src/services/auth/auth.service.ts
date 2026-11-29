"use server";

import { inspectAccessToken } from "@/lib/jwtHanlders";
import { serverFetch } from "@/lib/server-fetch";
import { zodValidator } from "@/lib/zodValidator";
import { forgotPasswordSchema, resetPasswordSchema } from "@/zod/auth.validation";
import { parse } from "cookie";
import jwt from "jsonwebtoken";
import { revalidateTag } from "next/cache";
import { changePasswordSchema } from './../../zod/auth.validation';
import { deleteCookie, getCookie, setCookie } from "./tokenHandlers";
import { createHash } from "node:crypto";

/* eslint-disable @typescript-eslint/no-explicit-any */
export async function getMyProfile() {
    try {
        const response = await serverFetch.get("/user/me", {
            next: { tags: ["user-profile"], revalidate: 0 },
        });
        return await response.json();
    } catch (error: any) {
        return {
            success: false,
            message: process.env.NODE_ENV === "development" ? error.message : "Could not load your profile",
            data: null,
        };
    }
}

export async function updateMyProfile(formData: FormData) {
    try {
        // Create a new FormData with the data property
        const uploadFormData = new FormData();

        // Get all form fields except the file
        const data: any = {};
        formData.forEach((value, key) => {
            if (key !== 'file' && value) {
                data[key] = value;
            }
        });

        // Add the data as JSON string
        uploadFormData.append('data', JSON.stringify(data));

        // Add the file if it exists
        const file = formData.get('file');
        if (file && file instanceof File && file.size > 0) {
            uploadFormData.append('file', file);
        }

        const response = await serverFetch.patch(`/user/update-my-profile`, {
            body: uploadFormData,
        });

        const result = await response.json();

        if (result.success) {
            revalidateTag("user-info", { expire: 0 });
        }
        return result;
    } catch (error: any) {
        console.log(error);
        return {
            success: false,
            message: `${process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'}`
        };
    }
}

// Reset Password
export async function resetPassword(_prevState: any, formData: FormData) {
    const isEmailReset = formData.get("isEmailReset") === "true";
    const email = formData.get("email") as string;
    const token = formData.get("token") as string;




    // Build validation payload
    const validationPayload = {
        newPassword: formData.get("newPassword") as string,
        confirmPassword: formData.get("confirmPassword") as string,
    };

    // Validate
    const validatedPayload = zodValidator(
        validationPayload,
        resetPasswordSchema
    );

    if (!validatedPayload.success && validatedPayload.errors) {
        return {
            success: false,
            message: "Validation failed",
            formData: validationPayload,
            errors: validatedPayload.errors,
        };
    }

    try {

        if (token) {
            jwt.verify(token, process.env.RESET_PASS_TOKEN as string);
        }

        let response;

        if (isEmailReset) {
            // Case 1: Password reset from email link (with token)
            if (!email || !token) {
                return {
                    success: false,
                    message: "Invalid reset link",
                };
            }

            response = await serverFetch.post("/auth/reset-password", {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    email: email,
                    password: validationPayload.newPassword,
                }),
            });
        } else {
            // Case 2: Newly created user (authenticated, needPasswordChange)
            response = await serverFetch.post("/auth/reset-password", {
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    password: validationPayload.newPassword,
                }),
            });
        }

        const result = await response.json();


        if (!result.success) {
            throw new Error(result.message || "Password reset failed");
        }

        if (result.success) {
            revalidateTag("user-info", { expire: 0 });
            await deleteCookie("accessToken");
            await deleteCookie("refreshToken");
            await deleteCookie("needPasswordChange");
        }

        return {
            success: true,
            message: "Password reset successfully! Redirecting to login...",
            redirectToLogin: true,
        };
    } catch (error: any) {
        return {
            success: false,
            message: error?.message || "Something went wrong",
            formData: validationPayload,
        };
    }
}


interface ParsedRefreshResult {
    success: boolean;
    authRejected: boolean;
    message?: string;
    accessToken?: string;
    accessMaxAge?: number;
    accessPath?: string;
    refreshToken?: string;
    refreshMaxAge?: number;
    refreshPath?: string;
}

const refreshResultCache = new Map<string, {
    promise: Promise<ParsedRefreshResult>;
    settledAt: number | null;
}>();

const fetchRefreshedTokens = async (refreshToken: string): Promise<ParsedRefreshResult> => {
    try {
        const response = await serverFetch.post("/auth/refresh-token", {
            headers: { Cookie: `refreshToken=${refreshToken}` },
        });
        const result = await response.json();
        const responseCode = String(result?.code || result?.errorCode || "").toUpperCase();
        const authRejected = response.status === 401 || response.status === 403
            || result?.statusCode === 401 || result?.statusCode === 403
            || ["UNAUTHORIZED", "UNAUTHENTICATED", "INVALID_REFRESH_TOKEN", "REFRESH_TOKEN_EXPIRED"].includes(responseCode)
            || /refresh token.*(invalid|expired|revoked)/i.test(String(result?.message || ""));

        if (!response.ok || !result?.success) {
            return { success: false, authRejected, message: result?.message || "Token refresh failed" };
        }

        let accessTokenObject: ReturnType<typeof parse> | null = null;
        let refreshTokenObject: ReturnType<typeof parse> | null = null;
        for (const cookieHeader of response.headers.getSetCookie()) {
            const parsedCookie = parse(cookieHeader);
            if (parsedCookie.accessToken) accessTokenObject = parsedCookie;
            if (parsedCookie.refreshToken) refreshTokenObject = parsedCookie;
        }

        if (!accessTokenObject?.accessToken) {
            return { success: false, authRejected: false, message: "Refresh response did not include an access token" };
        }

        return {
            success: true,
            authRejected: false,
            accessToken: accessTokenObject.accessToken,
            accessMaxAge: Number.parseInt(accessTokenObject["Max-Age"] || "", 10) || 60 * 60,
            accessPath: accessTokenObject.Path || "/",
            ...(refreshTokenObject?.refreshToken ? {
                refreshToken: refreshTokenObject.refreshToken,
                refreshMaxAge: Number.parseInt(refreshTokenObject["Max-Age"] || "", 10) || 90 * 24 * 60 * 60,
                refreshPath: refreshTokenObject.Path || "/",
            } : {}),
        };
    } catch (error: any) {
        return {
            success: false,
            authRejected: false,
            message: error?.message || "Token refresh failed",
        };
    }
};

const getSharedRefreshResult = (refreshToken: string): Promise<ParsedRefreshResult> => {
    const key = createHash("sha256").update(refreshToken).digest("hex");
    const existing = refreshResultCache.get(key);
    if (existing && (existing.settledAt === null || Date.now() - existing.settledAt < 5_000)) {
        return existing.promise;
    }

    const entry: { promise: Promise<ParsedRefreshResult>; settledAt: number | null } = {
        promise: Promise.resolve({ success: false, authRejected: false }),
        settledAt: null,
    };
    entry.promise = fetchRefreshedTokens(refreshToken).then((result) => {
        entry.settledAt = Date.now();
        setTimeout(() => {
            if (refreshResultCache.get(key) === entry) refreshResultCache.delete(key);
        }, 5_000);
        return result;
    });
    refreshResultCache.set(key, entry);
    return entry.promise;
};

export async function getNewAccessToken() {
    try {
        const accessToken = await getCookie("accessToken");
        const refreshToken = await getCookie("refreshToken");

        //Case 1: Both tokens are missing - user is logged out
        if (!accessToken && !refreshToken) {
            return {
                tokenRefreshed: false,
                success: true,
            }
        }

        // Case 2 : Access Token exist- and need to verify
        if (accessToken) {
            const verifiedToken = await inspectAccessToken(accessToken);

            if (verifiedToken.success) {
                return {
                    tokenRefreshed: false,
                    success: true,
                }
            }
        }

        //Case 3 : refresh Token is missing- user is logged out
        if (!refreshToken) {
            return {
                tokenRefreshed: false,
                success: false,
                authRejected: Boolean(accessToken),
            }
        }

        //Case 4: Access Token is invalid/expired- try to get a new one using refresh token
        // This is the only case we need to call the API

        // Now we know: accessToken is invalid/missing AND refreshToken exists
        // Safe to call the API
        const refreshed = await getSharedRefreshResult(refreshToken);
        if (!refreshed.success || !refreshed.accessToken) {
            return { tokenRefreshed: false, success: false, authRejected: refreshed.authRejected, message: refreshed.message };
        }

        await setCookie("accessToken", refreshed.accessToken, {
            secure: process.env.NODE_ENV === "production",
            httpOnly: true,
            maxAge: refreshed.accessMaxAge || 60 * 60,
            path: refreshed.accessPath || "/",
            sameSite: "lax",
        });

        // Some backends rotate both tokens; others only issue a new access
        // token. Keep the existing refresh cookie when the API does not rotate it.
        if (refreshed.refreshToken) {
            await setCookie("refreshToken", refreshed.refreshToken, {
                secure: process.env.NODE_ENV === "production",
                httpOnly: true,
                maxAge: refreshed.refreshMaxAge || 90 * 24 * 60 * 60,
                path: refreshed.refreshPath || "/",
                sameSite: "lax",
            });
        }


        return {
            tokenRefreshed: true,
            success: true,
            message: "Token refreshed successfully"
        };


    } catch (error: any) {
        return {
            tokenRefreshed: false,
            success: false,
            authRejected: false,
            message: error?.message || "Something went wrong",
        };
    }

}

export async function forgotPassword(_prevState: any, formData: FormData) {
    // Build validation payload
    const validationPayload = {
        email: formData.get("email") as string,
    };

    // Validate
    const validatedPayload = zodValidator(
        validationPayload,
        forgotPasswordSchema
    );

    if (!validatedPayload.success && validatedPayload.errors) {
        return {
            success: false,
            message: "Validation failed",
            formData: validationPayload,
            errors: validatedPayload.errors,
        };
    }

    try {
        // API Call
        const response = await serverFetch.post("/auth/forgot-password", {
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                email: validationPayload.email,
            }),
        });

        const result = await response.json();

        if (!result.success) {
            throw new Error(result.message || "Failed to send reset link");
        }

        return {
            success: true,
            message: "Password reset link has been sent to your email!",
        };
    } catch (error: any) {
        return {
            success: false,
            message: error?.message || "Something went wrong",
            formData: validationPayload,
        };
    }
}

export async function changePassword(_prevState: any, formData: FormData) {
    // Build validation payload
    const validationPayload = {
        oldPassword: formData.get("oldPassword") as string,
        newPassword: formData.get("newPassword") as string,
        confirmPassword: formData.get("confirmPassword") as string,
    };

    // Validate
    const validatedPayload = zodValidator(
        validationPayload,
        changePasswordSchema
    );

    if (!validatedPayload.success && validatedPayload.errors) {
        return {
            success: false,
            message: "Validation failed",
            formData: validationPayload,
            errors: validatedPayload.errors,
        };
    }

    try {
        // API Call
        const response = await serverFetch.post("/auth/change-password", {
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                oldPassword: validationPayload.oldPassword,
                newPassword: validationPayload.newPassword,
            }),
        });

        const result = await response.json();

        if (!result.success) {
            throw new Error(result.message || "Password change failed");
        }

        return {
            success: true,
            message: result.message || "Password changed successfully!",
        };
    } catch (error: any) {
        return {
            success: false,
            message: error?.message || "Something went wrong",
            formData: validationPayload,
        };
    }
}

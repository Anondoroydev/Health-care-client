/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";

import jwt from "jsonwebtoken";

export const inspectAccessToken = async (token: string) => {
    try {
        // Signature verification happens on the API. Here we only check whether
        // the token can be decoded and is not expired before attempting refresh.
        const decodedAccessToken = jwt.decode(token);
        if (!decodedAccessToken || typeof decodedAccessToken === "string") {
            throw new Error("Invalid token");
        }
        if (decodedAccessToken.exp && decodedAccessToken.exp <= Math.floor(Date.now() / 1000)) {
            throw new Error("Token expired");
        }

        return {
            success: true,
            message: "Token is not expired",
            payload: decodedAccessToken,
        };
    } catch (error: any) {
        return {
            success: false,
            message: error?.message || "Invalid token",
        };
    }
};

export const verifyResetPasswordToken = async (token: string) => {
    try {
        const verifiedResetToken = jwt.verify(
            token,
            process.env.RESET_PASS_TOKEN as string
        ) as jwt.JwtPayload;
        return {
            success: true,
            message: "Token is valid",
            payload: verifiedResetToken,
        };
    } catch (error: any) {
        return {
            success: false,
            message: error?.message || "Invalid token",
        };
    }
};

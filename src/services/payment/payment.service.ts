"use server"
/* eslint-disable @typescript-eslint/no-explicit-any */
import { serverFetch } from "@/lib/server-fetch";

export async function reconcilePayment(sessionId: string) {
    try {
        const response = await serverFetch.post(`/payment/reconcile/${encodeURIComponent(sessionId)}`);
        return await response.json();
    } catch (error: any) {
        console.error("Error reconciling payment:", error);
        return { success: false, message: error.message || "Payment reconciliation failed" };
    }
}

export async function initiatePayment(appointmentId: string) {
    try {
        const response = await serverFetch.post(`/appointment/${appointmentId}/initiate-payment`, {
            headers: {
                "Content-Type": "application/json",
            },
        });

        const result = await response.json();
        return result;
    } catch (error: any) {
        console.error("Error initiating payment:", error);
        return {
            success: false,
            message:
                process.env.NODE_ENV === "development"
                    ? error.message
                    : "Failed to initiate payment",
        };
    }
}

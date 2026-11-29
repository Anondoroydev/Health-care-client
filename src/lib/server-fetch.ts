import "server-only";
import { getCookie } from "@/services/auth/tokenHandlers";

const getBackendApiUrl = () => {
    const configuredUrl = process.env.BACKEND_API_URL || process.env.NEXT_PUBLIC_BASE_API_URL;
    const rawUrl = configuredUrl || (process.env.NODE_ENV === "production" ? undefined : "http://localhost:5000/api/v1");

    if (!rawUrl) {
        throw new Error("BACKEND_API_URL is required in production (for example https://api.example.com/api/v1)");
    }

    let parsedUrl: URL;
    try {
        parsedUrl = new URL(rawUrl);
    } catch {
        throw new Error("BACKEND_API_URL must be an absolute http(s) URL");
    }

    if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
        throw new Error("BACKEND_API_URL must use http or https");
    }

    const basePath = parsedUrl.pathname.replace(/\/+$/, "");
    if (!basePath.endsWith("/api/v1")) {
        parsedUrl.pathname = `${basePath}/api/v1`.replace(/^\/\/api/, "/api");
    }
    parsedUrl.search = "";
    parsedUrl.hash = "";
    return parsedUrl.toString().replace(/\/$/, "");
};

// /auth/login
const serverFetchHelper = async (endpoint: string, options: RequestInit): Promise<Response> => {
    const { headers, ...restOptions } = options;
    // The proxy refreshes tokens once per incoming request. Rechecking here
    // caused concurrent dashboard API calls to race refresh-token rotation.
    const accessToken = await getCookie("accessToken");
    const requestHeaders = new Headers(headers);
    if (!requestHeaders.has("cookie") && accessToken) {
        requestHeaders.set("Cookie", `accessToken=${accessToken}`);
    }

    const hasUserCookie = requestHeaders.has("cookie");
    const fetchOptions = {
        ...restOptions,
        headers: requestHeaders,
        ...(hasUserCookie ? { cache: "no-store" as const, next: undefined } : {}),
    };
    // Never put user-specific API responses in the shared Next.js data cache.
    const response = await fetch(`${getBackendApiUrl()}${endpoint}`, fetchOptions);

    return response;
}

export const serverFetch = {
    get: async (endpoint: string, options: RequestInit = {}): Promise<Response> => serverFetchHelper(endpoint, { ...options, method: "GET" }),

    post: async (endpoint: string, options: RequestInit = {}): Promise<Response> => serverFetchHelper(endpoint, { ...options, method: "POST" }),

    put: async (endpoint: string, options: RequestInit = {}): Promise<Response> => serverFetchHelper(endpoint, { ...options, method: "PUT" }),

    patch: async (endpoint: string, options: RequestInit = {}): Promise<Response> => serverFetchHelper(endpoint, { ...options, method: "PATCH" }),

    delete: async (endpoint: string, options: RequestInit = {}): Promise<Response> => serverFetchHelper(endpoint, { ...options, method: "DELETE" }),

}

/**
 * 
 * serverFetch.get("/auth/me")
 * serverFetch.post("/auth/login", { body: JSON.stringify({}) })
 */

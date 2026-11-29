"use server"

import { redirect } from "next/navigation";
import { deleteCookie } from "./tokenHandlers";

export const logoutUser = async () => {
    await deleteCookie("accessToken");
    await deleteCookie("refreshToken");
    await deleteCookie("needPasswordChange");

    redirect("/login?loggedOut=true");
}

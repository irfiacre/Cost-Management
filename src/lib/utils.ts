"use server"
import { redirect } from "next/navigation"
import { OAuthClient } from "@/src/auth/core/auth"
import { cookies } from "next/headers"

export const oAuthSignIn=async()=>{
    redirect(new OAuthClient().createAuthUrl(await cookies()))
}

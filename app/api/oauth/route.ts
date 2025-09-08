import { OAuthClient } from "@/src/auth/core/auth";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextRequest } from "next/server";

const EXPIRE_TIME  = 60 * 60 * 24 * 7

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ providedId: string }> }
) {
  const code = request.nextUrl.searchParams.get("code");
  if (typeof code !== "string") {
    redirect(
      `/?authError=${encodeURIComponent("Failed to connect. Please try again")}`
    );
  }
  const userAuthDetails = await new OAuthClient().getUserAuthDetails(code);

  if (userAuthDetails) {
    const cookieStore = await cookies();
    cookieStore.set("userCookie", JSON.stringify(userAuthDetails.user), {
      secure: true,
      httpOnly: true,
      sameSite: "lax",
      expires: Date.now() + EXPIRE_TIME * 1000,
    });

    redirect("/dashboard");
  }
}

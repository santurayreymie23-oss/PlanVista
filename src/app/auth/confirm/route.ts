
import { NextResponse } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);

  const code = requestUrl.searchParams.get("code");
  const tokenHash = requestUrl.searchParams.get("token_hash");
  const type = requestUrl.searchParams.get("type");

  const supabase = await createClient();

  // Handle Supabase authorization code confirmation.
  if (code) {
    const { error } =
      await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      console.error("Email confirmation error:", error.message);

      return NextResponse.redirect(
        new URL("/login?error=confirmation_failed", requestUrl.origin)
      );
    }

    return NextResponse.redirect(
      new URL("/dashboard", requestUrl.origin)
    );
  }

  // Handle token hash confirmation.
  if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type: type as EmailOtpType,
    });

    if (error) {
      console.error("Email verification error:", error.message);

      return NextResponse.redirect(
        new URL("/login?error=confirmation_failed", requestUrl.origin)
      );
    }

    return NextResponse.redirect(
      new URL("/dashboard", requestUrl.origin)
    );
  }

  // Missing or expired confirmation information.
  return NextResponse.redirect(
    new URL("/login?error=confirmation_expired", requestUrl.origin)
  );
}

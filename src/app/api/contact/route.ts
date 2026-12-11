import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { contactFormSchema } from "@/lib/validations/contact";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (
      !supabaseUrl ||
      !supabaseAnonKey ||
      supabaseUrl === "your-supabase-project-url"
    ) {
      return NextResponse.json(
        {
          ok: true,
          persisted: false,
          message:
            "Your inquiry was validated. Connect Supabase in .env.local to persist submissions to contact_inquiries.",
        },
        { status: 200 }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseAnonKey);
    const { error } = await supabase.from("contact_inquiries").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      audience_type: parsed.data.audienceType,
      subject: parsed.data.subject,
      message: parsed.data.message,
    });

    if (error) {
      return NextResponse.json(
        { error: "Unable to save your inquiry right now. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        persisted: true,
        message: "Thank you! Your message has been received by the PlanVista team.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

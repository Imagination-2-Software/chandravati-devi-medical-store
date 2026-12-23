import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const customer_name = String(body.customer_name || "").trim();
    const phone = String(body.phone || "").trim();
    const medicine_query = String(body.medicine_query || "").trim();

    if (!customer_name || !phone || !medicine_query) {
      return NextResponse.json(
        { error: "Name, phone, and medicine name are required." },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    if (supabase) {
      const { error } = await supabase.from("enquiries").insert({
        customer_name,
        phone,
        medicine_query,
        status: "Pending",
      });

      if (error) {
        return NextResponse.json(
          { error: "Unable to submit enquiry right now." },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

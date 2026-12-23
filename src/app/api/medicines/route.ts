import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { INITIAL_MEDICINES } from "@/lib/data/seed";
import { searchMedicinesLocal } from "@/lib/search";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") || "";
  const category = searchParams.get("category") || "All";
  const page = Math.max(1, Number(searchParams.get("page") || "1"));
  const pageSize = Math.min(50, Math.max(1, Number(searchParams.get("pageSize") || "10")));

  const supabase = await createClient();

  if (supabase) {
    let dbQuery = supabase
      .from("medicines")
      .select(
        "id, brand_name, generic_name, salt_composition, manufacturer_name, category, dosage_form, strength, pack_size, mrp, stock_quantity, low_stock_threshold, is_rx, updated_at",
        { count: "exact" }
      )
      .eq("is_active", true);

    if (category && category !== "All") {
      dbQuery = dbQuery.eq("category", category);
    }

    if (query.trim()) {
      const q = query.trim();
      dbQuery = dbQuery.or(
        `brand_name.ilike.%${q}%,generic_name.ilike.%${q}%,salt_composition.ilike.%${q}%,manufacturer_name.ilike.%${q}%`
      );
    }

    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    const { data, count, error } = await dbQuery
      .order("brand_name", { ascending: true })
      .range(from, to);

    if (!error && data) {
      const total = count ?? data.length;
      return NextResponse.json({
        items: data,
        total,
        page,
        pageSize,
        totalPages: Math.max(1, Math.ceil(total / pageSize)),
      });
    }
  }

  const result = searchMedicinesLocal(INITIAL_MEDICINES, query, category, page, pageSize);
  return NextResponse.json({
    ...result,
    page,
    pageSize,
  });
}

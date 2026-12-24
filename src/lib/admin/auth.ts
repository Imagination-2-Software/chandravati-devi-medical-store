import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function requireAdmin() {
  const isDev = process.env.NODE_ENV === "development";
  const supabase = await createClient();

  if (!supabase) {
    if (isDev) {
      return { supabase: null, user: null, isConfigured: false, isPreview: true };
    }
    redirect("/admin/login");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    if (isDev) {
      return { supabase: null, user: null, isConfigured: true, isPreview: true };
    }
    redirect("/admin/login");
  }

  const { data: isAdmin, error } = await supabase.rpc("is_admin");
  if (error || !isAdmin) {
    if (isDev) {
      return { supabase: null, user: null, isConfigured: true, isPreview: true };
    }
    redirect("/admin/login?error=unauthorized");
  }

  return { supabase, user, isConfigured: true, isPreview: false };
}

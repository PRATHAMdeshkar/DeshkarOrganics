// Return unavailable products too, so the website can show them with an
// "Currently not available" overlay instead of hiding them from the grid.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!);
    const { data, error } = await supabase
      .from("products")
      .select("id, name, slug, description, price, unit, image_url, is_available")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      return jsonResponse({ success: false, message: "Failed to fetch products" }, 500);
    }
    return jsonResponse({ success: true, products: data });
  } catch (error) {
    console.error(error);
    return jsonResponse({ success: false, message: "Internal server error" }, 500);
  }
});

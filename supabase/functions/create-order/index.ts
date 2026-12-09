// OPTIONAL, FOR THE DEMO ONLY. Two changes from your deployed function:
//  1. Only known customer fields are saved (the original saves anything sent).
//  2. A simulated payment reference marks the order PAID_DEMO.
// Before real selling, set payment status only after verifying with a gateway.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type" };
const json = (body: Record<string, unknown>, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
const FIELDS = ["customer_name", "customer_phone", "customer_email", "address_line_1", "address_line_2", "city", "state", "pincode", "payment_id"];

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ success: false, message: "Method not allowed" }, 405);
  try {
    const body = await req.json();
    const customer = Object.fromEntries(FIELDS.map((f) => [f, String(body.customer?.[f] ?? "").trim() || null]));
    const requestedItems = body.items;
    if (!customer.customer_name || !customer.customer_phone || !customer.address_line_1 || !customer.city || !customer.state || !customer.pincode || !Array.isArray(requestedItems) || requestedItems.length === 0) {
      return json({ success: false, message: "Please provide all required delivery details and at least one product." }, 400);
    }
    if (!/^[6-9]\d{9}$/.test(customer.customer_phone)) return json({ success: false, message: "Please enter a valid contact number." }, 400);

    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const ids = requestedItems.map((item: { product_id: string }) => item.product_id);
    const { data: products, error: productsError } = await admin.from("products").select("id, name, price, is_available").in("id", ids);
    if (productsError) throw productsError;
    const byId = new Map((products ?? []).map((product) => [product.id, product]));
    const items = requestedItems.map((item: { product_id: string; quantity: number }) => {
      const product = byId.get(item.product_id);
      const quantity = Number(item.quantity);
      if (!product || !product.is_available) throw new Error(`${product?.name || "A product"} is no longer available.`);
      if (!Number.isFinite(quantity) || quantity < 1 || quantity > 99) throw new Error("Invalid quantity.");
      const unitPrice = Number(product.price);
      return { product_id: product.id, product_name: product.name, quantity, unit_price: unitPrice, subtotal: unitPrice * quantity };
    });
    const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
    const paymentStatus = customer.payment_id?.startsWith("SIM-") ? "PAID_DEMO" : "PENDING";
    const { data: order, error: orderError } = await admin.from("orders")
      .insert({ ...customer, subtotal, delivery_charge: 0, total_amount: subtotal, payment_status: paymentStatus, order_status: "NEW" })
      .select("id, customer_name, total_amount, payment_status, order_status").single();
    if (orderError) throw orderError;
    const { error: itemError } = await admin.from("order_items").insert(items.map((item) => ({ ...item, order_id: order.id })));
    if (itemError) { await admin.from("orders").delete().eq("id", order.id); throw itemError; }
    return json({ success: true, order });
  } catch (error) {
    console.error(error);
    return json({ success: false, message: error instanceof Error ? error.message : "Unable to place order" }, 400);
  }
});

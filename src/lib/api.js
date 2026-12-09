const BASE =
  import.meta.env?.VITE_FUNCTIONS_URL || "https://ccdpaoojtqwuoyhajvkh.supabase.co/functions/v1";
const KEY = import.meta.env?.VITE_SUPABASE_ANON_KEY || "";

async function call(name, body) {
  const headers = {};
  if (body) headers["Content-Type"] = "application/json";
  if (KEY) Object.assign(headers, { apikey: KEY, Authorization: `Bearer ${KEY}` });

  let res;
  try {
    res = await fetch(`${BASE}/${name}`, {
      method: body ? "POST" : "GET",
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("We could not reach the server. Check your connection and try again.");
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || `Something went wrong (error ${res.status}).`);
  }
  return data;
}

export const getProducts = () => call("get-products").then((d) => d.products ?? []);
export const createOrder = (customer, items) => call("create-order", { customer, items }).then((d) => d.order);
export const getOrdersByPhone = (phone) => call("get-orders-by-phone", { phone }).then((d) => d.orders ?? []);

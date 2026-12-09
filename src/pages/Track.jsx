import { useEffect, useState } from "react";
import { LuCheck, LuPhone } from "react-icons/lu";
import { getOrdersByPhone } from "../lib/api.js";
import { load, save } from "../lib/storage.js";
import { cleanPhone, isPhone, rupees } from "../lib/format.js";
import PageHead from "../components/PageHead.jsx";

const STEPS = ["NEW", "CONFIRMED", "PACKED", "SHIPPED", "DELIVERED"];
const LABEL = { NEW: "Placed", CONFIRMED: "Confirmed", PACKED: "Packed", SHIPPED: "Shipped", DELIVERED: "Delivered", CANCELLED: "Cancelled" };
const PAYMENT = { PENDING: "Payment pending", PAID: "Paid", PAID_DEMO: "Paid (demo)", FAILED: "Payment failed" };

// Browser-side limits only. They stop accidental hammering, not a determined attacker.
const COOLDOWN = 10; // seconds between searches
const WINDOW = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function Order({ order }) {
  const status = String(order.order_status).toUpperCase();
  const at = STEPS.indexOf(status);
  return (
    <article className="order">
      <header>
        <div>
          <strong>Order #{order.id.slice(0, 8).toUpperCase()}</strong>
          <span>{new Date(order.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
        </div>
        <div className="order-amount">
          <strong>{rupees(order.total_amount)}</strong>
          <span>{PAYMENT[order.payment_status] || order.payment_status}</span>
        </div>
      </header>
      {at >= 0 ? (
        <ol className="progress">
          {STEPS.map((step, i) => (
            <li key={step} className={i <= at ? "done" : ""} aria-current={i === at ? "step" : undefined}>
              <i>{i <= at && <LuCheck />}</i>{LABEL[step]}
            </li>
          ))}
        </ol>
      ) : (
        <p className="badge">{LABEL[status] || order.order_status}</p>
      )}
      <ul>
        {order.items.map((item) => (
          <li key={item.id}><span>{item.product_name} × {item.quantity}</span><span>{rupees(item.subtotal)}</span></li>
        ))}
      </ul>
    </article>
  );
}

export default function Track() {
  const [phone, setPhone] = useState(() => load("do-last-order", {}, "sessionStorage").phone || "");
  const [orders, setOrders] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [wait, setWait] = useState(0);

  useEffect(() => {
    if (!wait) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const search = async (event) => {
    event.preventDefault();
    setError("");
    if (!isPhone(phone)) return setError("Enter a 10-digit mobile number starting with 6, 7, 8 or 9.");
    const recent = load("do-lookups", []).filter((t) => Date.now() - t < WINDOW);
    if (recent.length >= MAX_PER_WINDOW) return setError("Too many searches. Please try again in a few minutes.");
    save("do-lookups", [...recent, Date.now()]);
    setBusy(true);
    setOrders(null);
    try {
      setOrders(await getOrdersByPhone(phone));
    } catch (e) {
      setError(e.message);
    }
    setBusy(false);
    setWait(COOLDOWN);
  };

  return (
    <>
      <PageHead file="orange_tree_landscape.webp" title="Track your order" text="Enter the mobile number you ordered with." />
      <section className="section wrap narrow">
        <form className="lookup" onSubmit={search} noValidate>
          <label htmlFor="phone">Mobile number</label>
          <div>
            <span><LuPhone aria-hidden="true" /> +91</span>
            <input id="phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit number" value={phone}
              onChange={(e) => { setPhone(cleanPhone(e.target.value)); setError(""); setOrders(null); }} />
          </div>
          <button className="btn" disabled={busy || wait > 0 || phone.length !== 10}>
            {busy ? "Searching…" : wait ? `Wait ${wait}s` : "Find orders"}
          </button>
        </form>
        {error && <p className="error" role="alert">{error}</p>}
        <div aria-live="polite">
          {orders?.length === 0 && <p className="notice">No orders found for this number.</p>}
          {orders?.map((order) => <Order key={order.id} order={order} />)}
        </div>
      </section>
    </>
  );
}

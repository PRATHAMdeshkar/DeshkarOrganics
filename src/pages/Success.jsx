import { LuCheck } from "react-icons/lu";
import { load } from "../lib/storage.js";
import { rupees } from "../lib/format.js";

export default function Success() {
  const order = load("do-last-order", null, "sessionStorage");
  if (!order)
    return (
      <section className="section wrap narrow center">
        <h1>No recent order</h1>
        <a className="btn" href="#/track">Track an order</a>
      </section>
    );
  return (
    <section className="section wrap narrow center">
      <div className="tick"><LuCheck /></div>
      <h1>Order placed</h1>
      <p>Thank you, {order.customer_name}. Your order total is <b>{rupees(order.total_amount)}</b>. This was a demo payment, so nothing was charged.</p>
      <dl className="receipt">
        <dt>Order ID</dt><dd>{order.id}</dd>
        <dt>Payment reference</dt><dd>{order.paymentId}</dd>
        <dt>Mobile</dt><dd>{order.phone}</dd>
      </dl>
      <div className="actions">
        <a className="btn orange" href="#/track">Track this order</a>
        <a className="btn ghost" href="#/products">Continue shopping</a>
      </div>
    </section>
  );
}

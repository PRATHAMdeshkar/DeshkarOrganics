import { useRef, useState } from "react";
import { LuCreditCard, LuLandmark, LuLock, LuSmartphone } from "react-icons/lu";
import { useShop } from "../lib/shop.jsx";
import { createOrder } from "../lib/api.js";
import { go } from "../lib/router.js";
import { load, save } from "../lib/storage.js";
import { rupees } from "../lib/format.js";
import Summary from "../components/Summary.jsx";

// SIMULATED PAYMENT. No money moves and nothing typed here leaves the browser.
// Replace this page with a real gateway (e.g. Razorpay) before selling.
const METHODS = [
  ["upi", "UPI", LuSmartphone],
  ["card", "Card", LuCreditCard],
  ["bank", "Net banking", LuLandmark],
];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export default function Payment() {
  const { lines, subtotal, clear, refresh, status } = useShop();
  const address = load("do-address", null, "sessionStorage");
  const [method, setMethod] = useState("upi");
  const [upi, setUpi] = useState("");
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "" });
  const [bank, setBank] = useState("");
  const [fail, setFail] = useState(false);
  const [stage, setStage] = useState("");
  const [error, setError] = useState("");
  const busy = useRef(false);

  if (status === "loading") return <section className="section wrap narrow"><p className="notice">Loading…</p></section>;
  if (!lines.length || !address)
    return (
      <section className="section wrap narrow center">
        <h1>Nothing to pay for yet</h1>
        <a className="btn" href={lines.length ? "#/checkout" : "#/products"}>{lines.length ? "Add delivery details" : "Browse products"}</a>
      </section>
    );

  const validate = () => {
    if (method === "upi") return /^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(upi.trim()) ? "" : "Enter a UPI ID like name@bank.";
    if (method === "bank") return bank ? "" : "Choose a bank.";
    if (card.number.replace(/\s/g, "").length !== 16) return "Enter a 16-digit card number.";
    const [m, y] = card.expiry.split("/").map(Number);
    const now = new Date();
    if (!m || m > 12 || card.expiry.length !== 5 || new Date(2000 + y, m, 1) <= now) return "Enter a future expiry date as MM/YY.";
    return card.cvv.length === 3 ? "" : "Enter the 3-digit CVV.";
  };

  const pay = async (event) => {
    event.preventDefault();
    if (busy.current) return; // blocks double taps creating two orders
    const problem = validate();
    setError(problem);
    if (problem) return;
    busy.current = true;
    try {
      setStage("Contacting your bank…");
      await wait(1200);
      if (fail) throw new Error("Demo payment declined. Nothing was ordered. Untick the box and try again.");
      setStage("Placing your order…");
      const paymentId = `SIM-${method.toUpperCase()}-${Date.now()}`;
      const order = await createOrder(
        { ...address, payment_id: paymentId },
        lines.map((l) => ({ product_id: l.product.id, quantity: l.qty }))
      );
      save("do-last-order", { ...order, paymentId, phone: address.customer_phone }, "sessionStorage");
      go("/success");
      clear();
    } catch (e) {
      setError(e.message);
      setStage("");
      busy.current = false;
      refresh(); // pick up changes in price or availability
    }
  };

  return (
    <section className="section wrap">
      <h1>Payment</h1>
      <p className="demo"><LuLock aria-hidden="true" /> <span><b>Demo payment.</b> No money is charged. Please do not enter real card or bank details.</span></p>
      <div className="two-col">
        <form className="pay" onSubmit={pay} noValidate>
          <div className="tabs" role="radiogroup" aria-label="Payment method">
            {METHODS.map(([id, label, Icon]) => (
              <button type="button" role="radio" aria-checked={method === id} key={id} onClick={() => { setMethod(id); setError(""); }}>
                <Icon aria-hidden="true" /> {label}
              </button>
            ))}
          </div>

          {method === "upi" && (
            <div className="field wide">
              <label htmlFor="upi">UPI ID</label>
              <input id="upi" value={upi} onChange={(e) => setUpi(e.target.value)} placeholder="name@bank" autoComplete="off" />
              <button type="button" className="link" onClick={() => setUpi("demo@upi")}>Use demo UPI ID</button>
            </div>
          )}
          {method === "card" && (
            <div className="form">
              <div className="field wide">
                <label htmlFor="cc">Card number</label>
                <input id="cc" inputMode="numeric" autoComplete="off" value={card.number} placeholder="4111 1111 1111 1111"
                  onChange={(e) => setCard({ ...card, number: e.target.value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})(?=.)/g, "$1 ") })} />
              </div>
              <div className="field">
                <label htmlFor="exp">Expiry (MM/YY)</label>
                <input id="exp" inputMode="numeric" autoComplete="off" value={card.expiry} placeholder="12/30"
                  onChange={(e) => { const d = e.target.value.replace(/\D/g, "").slice(0, 4); setCard({ ...card, expiry: d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d }); }} />
              </div>
              <div className="field">
                <label htmlFor="cvv">CVV</label>
                <input id="cvv" type="password" inputMode="numeric" autoComplete="off" value={card.cvv}
                  onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "").slice(0, 3) })} />
              </div>
              <button type="button" className="link wide" onClick={() => setCard({ number: "4111 1111 1111 1111", expiry: "12/30", cvv: "123" })}>Use demo card</button>
            </div>
          )}
          {method === "bank" && (
            <div className="field wide">
              <label htmlFor="bank">Bank</label>
              <select id="bank" value={bank} onChange={(e) => setBank(e.target.value)}>
                <option value="">Choose a bank</option>
                <option>Demo Bank of Nagpur</option>
                <option>Demo Vidarbha Bank</option>
              </select>
            </div>
          )}

          <label className="check"><input type="checkbox" checked={fail} onChange={(e) => setFail(e.target.checked)} /> Test a failed payment</label>
          {error && <p className="error" role="alert">{error}</p>}
          <button className="btn orange block" disabled={!!stage}>{stage || `Pay ${rupees(subtotal)} (demo)`}</button>
          <a className="link" href="#/checkout">Edit delivery details</a>
        </form>
        <Summary />
      </div>
    </section>
  );
}

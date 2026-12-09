import { useState } from "react";
import { useShop } from "../lib/shop.jsx";
import { go } from "../lib/router.js";
import { load, save } from "../lib/storage.js";
import { cleanPhone, isPhone } from "../lib/format.js";
import Summary from "../components/Summary.jsx";

const EMPTY = { customer_name: "", customer_phone: "", customer_email: "", address_line_1: "", address_line_2: "", city: "", state: "Maharashtra", pincode: "" };

const FIELDS = [
  { key: "customer_name", label: "Full name", auto: "name", max: 80, test: (v) => v.length >= 2, msg: "Enter your name." },
  { key: "customer_phone", label: "Mobile number", auto: "tel-national", mode: "numeric", test: isPhone, msg: "Enter a 10-digit mobile number starting with 6, 7, 8 or 9." },
  { key: "customer_email", label: "Email (optional)", auto: "email", type: "email", max: 120, test: (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: "Check the email address." },
  { key: "address_line_1", label: "House, street", auto: "address-line1", max: 150, wide: true, test: (v) => v.length >= 5, msg: "Enter your house and street." },
  { key: "address_line_2", label: "Area, landmark (optional)", auto: "address-line2", max: 150, wide: true, test: () => true },
  { key: "city", label: "City", auto: "address-level2", max: 60, test: (v) => v.length >= 2, msg: "Enter your city." },
  { key: "state", label: "State", auto: "address-level1", max: 60, test: (v) => v.length >= 2, msg: "Enter your state." },
  { key: "pincode", label: "PIN code", auto: "postal-code", mode: "numeric", test: (v) => /^[1-9]\d{5}$/.test(v), msg: "Enter a 6-digit PIN code." },
];

export default function Checkout() {
  const { lines, status } = useShop();
  const [form, setForm] = useState(() => ({ ...EMPTY, ...load("do-address", {}, "sessionStorage") }));
  const [errors, setErrors] = useState({});

  if (status === "loading") return <section className="section wrap narrow"><p className="notice">Loading…</p></section>;
  if (!lines.length)
    return (
      <section className="section wrap narrow center">
        <h1>Nothing to check out yet</h1>
        <a className="btn" href="#/products">Browse products</a>
      </section>
    );

  const set = (key, value) => {
    if (key === "customer_phone") value = cleanPhone(value);
    if (key === "pincode") value = value.replace(/\D/g, "").slice(0, 6);
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = (event) => {
    event.preventDefault();
    const clean = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]));
    const found = {};
    FIELDS.forEach((f) => { if (!f.test(clean[f.key])) found[f.key] = f.msg; });
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return document.getElementById(first)?.focus();
    save("do-address", clean, "sessionStorage");
    go("/payment");
  };

  return (
    <section className="section wrap">
      <h1>Delivery details</h1>
      <div className="two-col">
        <form className="form" onSubmit={submit} noValidate>
          {FIELDS.map((f) => (
            <div className={`field ${f.wide ? "wide" : ""}`} key={f.key}>
              <label htmlFor={f.key}>{f.label}</label>
              <input
                id={f.key}
                type={f.type || "text"}
                inputMode={f.mode}
                autoComplete={f.auto}
                maxLength={f.max}
                value={form[f.key]}
                onChange={(e) => set(f.key, e.target.value)}
                aria-invalid={!!errors[f.key]}
              />
              {errors[f.key] && <small className="error">{errors[f.key]}</small>}
            </div>
          ))}
          <button className="btn orange wide" type="submit">Continue to payment</button>
        </form>
        <Summary />
      </div>
    </section>
  );
}

import { LuTrash2 } from "react-icons/lu";
import { useShop } from "../lib/shop.jsx";
import { rupees } from "../lib/format.js";
import ProductIcon from "../components/ProductIcon.jsx";
import { Stepper } from "../components/ProductCard.jsx";
import Summary from "../components/Summary.jsx";

export default function Cart() {
  const { lines, setQty, status, error, refresh } = useShop();

  if (status === "loading") return <section className="section wrap narrow"><p className="notice">Loading your cart…</p></section>;
  if (status === "error")
    return (
      <section className="section wrap narrow">
        <div className="notice is-error"><p>{error}</p><button className="btn ghost" onClick={refresh}>Try again</button></div>
      </section>
    );
  if (!lines.length)
    return (
      <section className="section wrap narrow center">
        <h1>Your cart is empty</h1>
        <p>Add some produce and it will show up here.</p>
        <a className="btn" href="#/products">Browse products</a>
      </section>
    );

  return (
    <section className="section wrap">
      <h1>Your cart</h1>
      <div className="two-col">
        <ul className="lines">
          {lines.map(({ product, qty }) => (
            <li key={product.id}>
              <div className="line-icon"><ProductIcon name={product.name} size={34} /></div>
              <div className="line-name">
                <strong>{product.name}</strong>
                <span>{rupees(product.price)} / {product.unit}</span>
              </div>
              <Stepper value={qty} label={product.name} onChange={(v) => setQty(product.id, v)} />
              <strong className="line-total">{rupees(product.price * qty)}</strong>
              <button className="icon-btn" onClick={() => setQty(product.id, 0)} aria-label={`Remove ${product.name}`}><LuTrash2 /></button>
            </li>
          ))}
        </ul>
        <Summary>
          <a className="btn orange block" href="#/checkout">Proceed to checkout</a>
        </Summary>
      </div>
    </section>
  );
}

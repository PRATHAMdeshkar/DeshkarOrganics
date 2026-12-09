import { LuMinus, LuPlus } from "react-icons/lu";
import { useShop, MAX_QTY } from "../lib/shop.jsx";
import { rupees } from "../lib/format.js";
import ProductIcon from "./ProductIcon.jsx";

export function Stepper({ value, onChange, label }) {
  return (
    <div className="stepper" role="group" aria-label={`Quantity of ${label}`}>
      <button type="button" onClick={() => onChange(value - 1)} aria-label="Decrease"><LuMinus /></button>
      <output>{value}</output>
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= MAX_QTY} aria-label="Increase"><LuPlus /></button>
    </div>
  );
}

export default function ProductCard({ product }) {
  const { cart, setQty } = useShop();
  const qty = cart[product.id] || 0;
  const available = product.is_available !== false;

  return (
    <article className={`product ${available ? "" : "is-unavailable"}`}>
      <div className="product-visual">
        <div className="product-icon"><ProductIcon name={product.name} size={68} /></div>
        {!available && <div className="unavailable-film" role="status">Currently not available</div>}
      </div>
      <h3>{product.name}</h3>
      {product.description && <p>{product.description}</p>}
      <div className="product-foot">
        <div className="price"><strong>{rupees(product.price)}</strong> <span>/ {product.unit}</span></div>
        {available && (qty ? (
          <Stepper value={qty} label={product.name} onChange={(v) => setQty(product.id, v)} />
        ) : (
          <button className="btn" type="button" onClick={() => setQty(product.id, 1)}>Add to cart</button>
        ))}
      </div>
    </article>
  );
}

export function ProductGrid({ limit }) {
  const { products, status, error, refresh } = useShop();
  if (status === "loading") return <p className="notice" role="status">Loading produce…</p>;
  if (status === "error")
    return (
      <div className="notice is-error" role="alert">
        <p>{error}</p>
        <button className="btn ghost" onClick={refresh}>Try again</button>
      </div>
    );
  if (!products.length) return <p className="notice">No produce is listed right now. Please check back soon.</p>;
  const sorted = [...products].sort((a, b) => Number(b.is_available !== false) - Number(a.is_available !== false));
  return (
    <div className="grid products">
      {sorted.slice(0, limit).map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}

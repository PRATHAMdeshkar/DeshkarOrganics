import { useShop } from "../lib/shop.jsx";
import { rupees } from "../lib/format.js";

export default function Summary({ children }) {
  const { lines, subtotal } = useShop();
  return (
    <aside className="summary">
      <h2>Order summary</h2>
      {lines.map(({ product, qty }) => (
        <div className="row" key={product.id}>
          <span>{product.name} × {qty}</span>
          <span>{rupees(product.price * qty)}</span>
        </div>
      ))}
      <div className="row rule"><span>Delivery</span><span>{rupees(0)}</span></div>
      <div className="row total"><span>Total</span><span>{rupees(subtotal)}</span></div>
      {children}
    </aside>
  );
}

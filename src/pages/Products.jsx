import PageHead from "../components/PageHead.jsx";
import { ProductGrid } from "../components/ProductCard.jsx";
import { useShop } from "../lib/shop.jsx";
import { rupees } from "../lib/format.js";

export default function Products() {
  const { count, subtotal } = useShop();
  return (
    <>
      <PageHead file="orange_tree_landscape.webp" title="Our produce" text="Fruit and harvest from our family farm." />
      <section className="section wrap">
        <ProductGrid />
      </section>
      {count > 0 && (
        <a className="cart-bar" href="#/cart">
          <span>{count} in cart · {rupees(subtotal)}</span>
          <b>View cart</b>
        </a>
      )}
    </>
  );
}

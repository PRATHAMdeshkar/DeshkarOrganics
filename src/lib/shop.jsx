import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProducts } from "./api.js";
import { load, save } from "./storage.js";

const Shop = createContext(null);
export const useShop = () => useContext(Shop);
export const MAX_QTY = 99; // same limit as the create-order function

export function ShopProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [cart, setCart] = useState(() => load("do-cart", {})); // { productId: quantity }

  const refresh = useCallback(async () => {
    setStatus("loading");
    try {
      setProducts(await getProducts());
      setStatus("ready");
    } catch (e) {
      setError(e.message);
      setStatus("error");
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);
  useEffect(() => { save("do-cart", cart); }, [cart]);

  const setQty = useCallback((id, qty) => {
    setCart((current) => {
      const next = { ...current };
      if (qty < 1) delete next[id];
      else next[id] = Math.min(MAX_QTY, Math.floor(qty));
      return next;
    });
  }, []);
  const clear = useCallback(() => setCart({}), []);

  // Prices and availability always come from the latest database response,
  // so a product that went out of stock drops out of the cart.
  const lines = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, qty]) => ({ product: products.find((p) => p.id === id), qty }))
        .filter((l) => l.product && l.product.is_available !== false),
    [cart, products]
  );
  const subtotal = lines.reduce((s, l) => s + Number(l.product.price) * l.qty, 0);
  const count = lines.reduce((s, l) => s + l.qty, 0);

  return (
    <Shop.Provider value={{ products, status, error, refresh, cart, lines, subtotal, count, setQty, clear }}>
      {children}
    </Shop.Provider>
  );
}

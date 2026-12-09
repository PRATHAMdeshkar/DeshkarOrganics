import { useEffect, useState } from "react";
import { LuMenu, LuShoppingBag, LuSprout, LuX } from "react-icons/lu";
import { useShop } from "../lib/shop.jsx";
import { SITE } from "../data/site.js";

const LINKS = [
  ["/about", "About"],
  ["/products", "Products"],
  ["/calendar", "Season Calendar"],
  ["/sourcing", "Sourcing"],
  ["/track", "Track Order"],
];

export function Header({ path }) {
  const [open, setOpen] = useState(false);
  const { count } = useShop();
  useEffect(() => setOpen(false), [path]);

  return (
    <header className="header">
      <div className="wrap bar">
        <a href="#/" className="brand"><LuSprout aria-hidden="true" /> {SITE.name}</a>
        <nav className={open ? "is-open" : ""} aria-label="Main">
          {LINKS.map(([to, label]) => (
            <a key={to} href={`#${to}`} aria-current={path === to ? "page" : undefined}>{label}</a>
          ))}
        </nav>
        <a href="#/cart" className="cart-link" aria-label={`Cart, ${count} items`}>
          <LuShoppingBag aria-hidden="true" /> <span className="cart-word">Cart</span>
          {count > 0 && <b>{count}</b>}
        </a>
        <button className="menu" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Menu">
          {open ? <LuX /> : <LuMenu />}
        </button>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div>
          <strong className="brand">{SITE.name}</strong>
          <p>{SITE.place}</p>
          {SITE.phone && <p><a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a></p>}
          {SITE.email && <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>}
        </div>
        <nav aria-label="Footer">
          {LINKS.map(([to, label]) => <a key={to} href={`#${to}`}>{label}</a>)}
        </nav>
      </div>
    </footer>
  );
}

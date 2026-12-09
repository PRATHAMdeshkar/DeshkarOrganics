import { ShopProvider } from "./lib/shop.jsx";
import { useRoute } from "./lib/router.js";
import { Header, Footer } from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Products from "./pages/Products.jsx";
import About from "./pages/About.jsx";
import Calendar from "./pages/Calendar.jsx";
import Sourcing from "./pages/Sourcing.jsx";
import Track from "./pages/Track.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import Payment from "./pages/Payment.jsx";
import Success from "./pages/Success.jsx";

const PAGES = {
  "/": Home,
  "/products": Products,
  "/about": About,
  "/calendar": Calendar,
  "/sourcing": Sourcing,
  "/track": Track,
  "/cart": Cart,
  "/checkout": Checkout,
  "/payment": Payment,
  "/success": Success,
};

export default function App() {
  const path = useRoute();
  const Page = PAGES[path] || Home;
  return (
    <ShopProvider>
      <Header path={path} />
      <main><Page /></main>
      <Footer />
    </ShopProvider>
  );
}

import { Routes, Route } from "react-router-dom";

import HomeV2 from "./pages/HomeV2";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Cart from "./pages/Cart";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeV2 />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/product/:slug" element={<Product />} />
      <Route path="/cart" element={<Cart />} />
    </Routes>
  );
}
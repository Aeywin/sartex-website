import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#ECE9E3]">

      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">

        {/* Logo */}

        <Link
          to="/"
          className="text-3xl font-black tracking-widest"
        >
          SARTEX
        </Link>

        {/* Navigation */}

        <nav className="hidden md:flex gap-10 font-medium">

          <Link
            to="/"
            className="hover:text-gray-500 transition"
          >
            Home
          </Link>

          <Link
            to="/shop"
            className="hover:text-gray-500 transition"
          >
            Shop
          </Link>

        </nav>

        {/* Cart */}

        <Link
          to="/cart"
          className="relative flex items-center justify-center w-12 h-12 rounded-full border border-[#ECE9E3] hover:bg-gray-100 transition"
        >
          🛍️

          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
              {cartCount}
            </span>
          )}

        </Link>

      </div>

    </header>
  );
}
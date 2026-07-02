import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const {
    cart,
    total,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  return (
    <>
      <Navbar />

      <section className="bg-[#FAFAF7] min-h-screen py-24">

        <div className="max-w-7xl mx-auto px-8">

          <h1 className="text-6xl font-black mb-16">
            Shopping Cart
          </h1>

          {cart.length === 0 ? (

            <div className="bg-white rounded-[32px] p-20 text-center border border-[#ECE9E3]">

              <h2 className="text-3xl font-bold">
                Your cart is empty.
              </h2>

              <p className="text-gray-500 mt-5">
                Explore our collection and start your skincare routine.
              </p>

            </div>

          ) : (

            <div className="grid lg:grid-cols-3 gap-12">

              <div className="lg:col-span-2 space-y-8">

                {cart.map((item) => (

                  <div
                    key={item.id}
                    className="bg-white rounded-[32px] border border-[#ECE9E3] p-8 flex items-center gap-8"
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-32"
                    />

                    <div className="flex-1">

                      <h3 className="text-3xl font-bold">
                        {item.name}
                      </h3>

                      <p className="text-gray-500 mt-2">
                        {item.size}
                      </p>

                      <h4 className="text-2xl font-bold mt-5">
                        ₹{item.price}
                      </h4>

                    </div>

                    <div className="flex items-center gap-4">

                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="w-10 h-10 rounded-full border"
                      >
                        −
                      </button>

                      <span className="text-xl font-bold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="w-10 h-10 rounded-full border"
                      >
                        +
                      </button>

                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 font-semibold"
                    >
                      Remove
                    </button>

                  </div>

                ))}

              </div>

              <div>

                <div className="bg-white rounded-[32px] border border-[#ECE9E3] p-10 sticky top-32">

                  <h2 className="text-3xl font-black">
                    Order Summary
                  </h2>

                  <div className="flex justify-between mt-10 text-xl">

                    <span>Subtotal</span>

                    <span>₹{total}</span>

                  </div>

                  <button className="w-full mt-10 bg-black text-white rounded-full py-5 text-lg hover:scale-105 transition">

                    Proceed To Checkout

                  </button>

                </div>

              </div>

            </div>

          )}

        </div>

      </section>

      <Footer />

    </>
  );
}
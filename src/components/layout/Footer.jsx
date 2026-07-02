export default function Footer() {
  return (
    <footer className="bg-[#0F0F0F] text-white pt-20 pb-10">

      <div className="max-w-7xl mx-auto px-8">

        <div className="grid lg:grid-cols-4 gap-12">

          {/* Brand */}

          <div>

            <img
              src="/logo.svg"
              alt="Sartex"
              className="h-12 mb-8"
            />

            <p className="text-gray-400 leading-8">
              Premium Korean-inspired skincare
              engineered for Indian men.
            </p>

          </div>

          {/* Shop */}

          <div>

            <h3 className="font-bold text-xl mb-6">
              Shop
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li>Face Wash</li>
              <li>Moisturizer</li>
              <li>Sunscreen</li>
              <li>Routine Combo</li>

            </ul>

          </div>

          {/* Company */}

          <div>

            <h3 className="font-bold text-xl mb-6">
              Company
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li>About Us</li>
              <li>Contact</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="font-bold text-xl mb-6">
              Connect
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li>Instagram</li>
              <li>Email</li>
              <li>WhatsApp</li>

            </ul>

          </div>

        </div>

        <hr className="border-neutral-800 my-12" />

        <div className="flex flex-col md:flex-row justify-between text-gray-500 text-sm">

          <p>
            © 2026 Sartex. All rights reserved.
          </p>

          <p>
            Made in India • Korean Inspired
          </p>

        </div>

      </div>

    </footer>
  );
}
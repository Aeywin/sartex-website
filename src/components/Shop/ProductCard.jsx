import { Link } from "react-router-dom";

import Card from "../ui/Card";
import Button from "../ui/Button";

export default function ProductCard({ product }) {
  return (
    <Card className="overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition duration-500">

      <div className="bg-[#FAFAF7] h-[380px] flex items-center justify-center">

        <img
          src={product.image}
          alt={product.name}
          className="w-60 hover:scale-110 transition duration-500"
        />

      </div>

      <div className="p-8">

        <p className="uppercase tracking-[4px] text-xs text-gray-500">
          {product.size}
        </p>

        <h3 className="text-3xl font-bold mt-3">
          {product.name}
        </h3>

        <div className="flex justify-between items-center mt-8">

          <h2 className="text-4xl font-black">
            ₹{product.price}
          </h2>

          <Link to={`/product/${product.slug}`}>
            <Button>
              View
            </Button>
          </Link>

        </div>

      </div>

    </Card>
  );
}
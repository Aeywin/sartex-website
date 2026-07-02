export default function FilterBar() {
  return (
    <section className="bg-white border-y border-[#ECE9E3]">

      <div className="max-w-7xl mx-auto px-8 py-6 flex flex-wrap justify-between items-center gap-6">

        <input
          type="text"
          placeholder="Search products..."
          className="border border-[#ECE9E3] rounded-full px-6 py-3 w-full lg:w-80 outline-none"
        />

        <div className="flex gap-4">

          <select className="border border-[#ECE9E3] rounded-full px-5 py-3">
            <option>All Products</option>
            <option>Sunscreen</option>
            <option>Moisturizer</option>
            <option>Face Wash</option>
          </select>

          <select className="border border-[#ECE9E3] rounded-full px-5 py-3">
            <option>Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>

        </div>

      </div>

    </section>
  );
}
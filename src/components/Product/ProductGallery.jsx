export default function ProductGallery({ product }) {
  return (
    <div className="flex justify-center items-center bg-white rounded-[40px] min-h-[650px] border border-[#ECE9E3]">

      <img
        src={product.image}
        alt={product.name}
        className="w-[420px] hover:scale-105 transition duration-500"
      />

    </div>
  );
}
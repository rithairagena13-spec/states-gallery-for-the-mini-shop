import { X, Star } from "lucide-react";

export default function ProductDetails({ product, onClose }) {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-title"
        className="relative grid w-full max-w-3xl gap-6 rounded-2xl bg-white p-6 md:grid-cols-2"
      >
        <button
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 rounded-full p-2 text-gray-500 hover:bg-gray-100"
        >
          <X />
        </button>

        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-64 w-full rounded-xl bg-[#F1EFEB] object-contain p-4"
        />

        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase text-[#78716C]">
            {product.category}
          </p>
          <h2 id="product-title" className="text-2xl font-bold text-[#292524]">
            {product.title}
          </h2>
          <p className="text-gray-600">{product.description}</p>
          <p className="text-2xl font-bold">${product.price}</p>
          <p className="flex items-center gap-2 text-[#78716C]">
            <Star size={18} fill="currentColor" />
            {product.rating} / 5
          </p>
          <button
            onClick={onClose}
            className="rounded-lg bg-[#38BDF8] px-5 py-3 font-semibold text-[#292524] hover:bg-[#171717]"
          >
            Close details
          </button>
        </div>
      </div>
    </div>
  );
}





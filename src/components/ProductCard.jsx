import { Star } from "lucide-react";

export default function ProductCard({ product, onClick }) {
  return (
    <button
      onClick={onClick}
      className="overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white text-left transition hover:-translate-y-1 hover:shadow-lg"
    >
      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-48 w-full bg-[#F1EFEB] object-contain p-4"
      />
      <div className="space-y-3 p-5">
        <h3 className="line-clamp-1 font-bold text-[#292524]">
          {product.title}
        </h3>
        <div className="flex items-center justify-between">
          <span className="font-bold text-[#292524]">
            ${product.price}
          </span>
          <span className="flex items-center gap-1 text-sm text-[#78716C]">
            <Star size={15} fill="currentColor" />
            {product.rating}
          </span>
        </div>
      </div>
    </button>
  );
}




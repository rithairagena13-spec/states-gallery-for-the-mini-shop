import { ShoppingBag, Search, CheckCircle } from "lucide-react";

const states = {
  cart: {
    icon: ShoppingBag,
    title: "Your cart is waiting",
    message: "You haven't added any products yet. Explore the catalogue to get started.",
  },
  search: {
    icon: Search,
    title: "No products found",
    message: "Try another search term or choose a different category.",
  },
  done: {
    icon: CheckCircle,
    title: "All orders delivered!",
    message: "Everything is up to date. You have no pending deliveries.",
  },
};

export default function EmptyState({ type = "search" }) {
  const state = states[type] || states.search;
  const Icon = state.icon;

  return (
    <div className="rounded-2xl border border-dashed border-[#E7E5E4] bg-white p-10 text-center">
      <Icon className="mx-auto mb-4 text-[#78716C]" size={42} />
      <h3 className="text-xl font-bold text-[#292524]">{state.title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
        {state.message}
      </p>
    </div>
  );
}




import { RefreshCw, WifiOff } from "lucide-react";

export default function ErrorState({ message, onRetry }) {
  const offline = !navigator.onLine;

  return (
    <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
      <WifiOff className="mx-auto mb-3 text-red-600" size={32} />
      <h3 className="text-lg font-bold text-[#292524]">
        {offline ? "You're offline" : "Something went wrong"}
      </h3>
      <p className="mt-2 text-sm text-gray-600">
        {offline ? "Check your internet connection and try again." : message || "We couldn't load the products."}
      </p>
      <button
        onClick={onRetry}
        className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-3 font-semibold text-[#292524] hover:bg-[#171717]"
      >
        <RefreshCw size={16} /> Try again
      </button>
    </div>
  );
}





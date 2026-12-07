export default function ReviewsErrorFallback({ resetErrorBoundary }) {
  return (
    <div
      role="alert"
      className="mt-10 rounded-2xl border border-[#E7E5E4] bg-white p-6"
    >
      <h2 className="text-xl font-bold text-[#292524]">
        Reviews temporarily unavailable
      </h2>

      <p className="mt-2 text-sm text-[#78716C]">
        Something went wrong while loading reviews.
      </p>

      <button
        onClick={resetErrorBoundary}
        className="mt-4 rounded-lg bg-[#38BDF8] px-5 py-2.5 font-semibold text-[#292524]"
      >
        Try again
      </button>
    </div>
  );
}

export default function AppErrorFallback({ resetErrorBoundary }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F7F4] p-6">
      <div
        role="alert"
        className="max-w-md rounded-2xl border border-[#E7E5E4] bg-white p-8 text-center"
      >
        <h1 className="text-2xl font-bold text-[#292524]">
          Something went wrong
        </h1>

        <p className="mt-3 text-[#78716C]">
          The application encountered an unexpected problem.
        </p>

        <button
          onClick={resetErrorBoundary}
          className="mt-6 rounded-lg bg-[#38BDF8] px-5 py-3 font-semibold text-[#292524]"
        >
          Try again
        </button>
      </div>
    </main>
  );
}

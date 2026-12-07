import { useState } from "react";
import { Search, ShoppingBag, LoaderCircle } from "lucide-react";
import useProducts from "./hooks/useProducts";
import useDelayedFlag from "./hooks/useDelayedFlag";
import ProductGridSkeleton from "./components/ProductGridSkeleton";
import ProductCard from "./components/ProductCard";
import ProductDetails from "./components/ProductDetails";
import ErrorState from "./components/ErrorState";
import EmptyState from "./components/EmptyState";
import { ErrorBoundary } from "react-error-boundary";
import Reviews from "./components/Reviews";
import ReviewsErrorFallback from "./components/ReviewsErrorFallback";

export default function App() {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { products, categories, status, error, retry } = useProducts(category, search);
  const showLoader = useDelayedFlag(status === "loading" || status === "refreshing");

  return (
    <main className="min-h-screen bg-[#F8F7F4]">
      <header className="bg-[#38BDF8] px-6 py-10 text-[#292524]">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#78716C]">Week 9 � Day 2</p>
          <h1 className="mt-2 text-4xl font-bold">States Gallery</h1>
          <p className="mt-2 text-[#E7E5E4]">A mini-shop demonstrating loading, error and empty states.</p>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row">
          <label className="relative flex-1">
            <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="w-full rounded-xl border border-[#E7E5E4] bg-white py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-[#38BDF8]"
            />
          </label>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filter by category"
            className="rounded-xl border border-[#E7E5E4] bg-white px-4 py-3"
          >
            <option value="all">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>{item.replaceAll("-", " ")}</option>
            ))}
          </select>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[#292524]">Our Products</h2>
          <span className="text-sm text-[#78716C]">{products.length} products</span>
        </div>

        {status === "loading" && (
          showLoader ? <ProductGridSkeleton /> : <p className="py-8 text-center text-[#78716C]">Preparing products...</p>
        )}

        {status === "refreshing" && (
          <div className="relative" aria-busy="true">
            {showLoader && (
              <div className="mb-3 flex items-center gap-2 text-sm text-[#78716C]" role="status">
                <LoaderCircle className="animate-spin" size={17} /> Updating products...
              </div>
            )}
            <div className="grid grid-cols-1 gap-6 opacity-50 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} onClick={() => setSelectedProduct(product)} />
              ))}
            </div>
          </div>
        )}

        {status === "success" && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} onClick={() => setSelectedProduct(product)} />
            ))}
          </div>
        )}

        {status === "empty" && <EmptyState type="search" />}

        {status === "error" && <ErrorState message={error} onRetry={retry} />}

        <p className="sr-only" aria-live="polite">
          {status === "loading" ? "Loading products" : status === "refreshing" ? "Refreshing products" : status === "error" ? "Product loading failed" : status === "empty" ? "No products found" : `${products.length} products loaded`}
        </p>
      </section>

      <footer className="border-t border-[#E7E5E4] py-6 text-center text-sm text-[#78716C]">
        <ShoppingBag className="mr-2 inline" size={16} />
        States Gallery � Week 9
        <ErrorBoundary
  FallbackComponent={ReviewsErrorFallback}
  onReset={() => {}}
>
  <Reviews />
  <section className="mt-12 space-y-6">
  <h2 className="text-2xl font-bold text-[#292524]">
    More Empty States
  </h2>

  <div className="grid gap-6 md:grid-cols-2">
    <EmptyState type="cart" />
    <EmptyState type="done" />
  </div>
</section>
</ErrorBoundary>
      </footer>

      <ProductDetails product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </main>
  );
}





import { useEffect, useRef, useState } from "react";
import { fetchCategories, fetchProducts } from "../api/products";

export default function useProducts(category, search) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const hasLoaded = useRef(false);

  useEffect(() => {
    const controller = new AbortController();

    fetchCategories(controller.signal)
      .then(setCategories)
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.error("Could not load categories:", err);
        }
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    setStatus(hasLoaded.current ? "refreshing" : "loading");
    setError("");

    fetchProducts({ category, search }, controller.signal)
      .then((data) => {
        setProducts(data.products);
        hasLoaded.current = true;
        setStatus(data.products.length ? "success" : "empty");
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError("We couldn't load products. Please try again.");
          setStatus("error");
        }
      });

    return () => controller.abort();
  }, [category, search]);

  async function retry() {
    setStatus("loading");
    setError("");

    try {
      const data = await fetchProducts({ category, search });
      setProducts(data.products);
      hasLoaded.current = true;
      setStatus(data.products.length ? "success" : "empty");
    } catch {
      setError("We couldn't load products. Please try again.");
      setStatus("error");
    }
  }

  return { products, categories, status, error, retry };
}

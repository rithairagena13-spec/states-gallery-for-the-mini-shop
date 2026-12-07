
const BASE_URL = "https://dummyjson.com";

async function request(endpoint, signal) {
  const response = await fetch(`${BASE_URL}${endpoint}`, { signal });

  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }

  return response.json();
}

export async function fetchProducts(
  { category = "all", search = "" } = {},
  signal,
) {
  let endpoint = "/products";

  if (search.trim()) {
    endpoint = `/products/search?q=${encodeURIComponent(search)}`;
  } else if (category !== "all") {
    endpoint = `/products/category/${encodeURIComponent(category)}`;
  }

  const firstPage = await request(`${endpoint}?limit=0`, signal);
  const allProducts = [...firstPage.products].reverse();

  return {
    ...firstPage,
    products: allProducts.slice(0, 12),
    total: allProducts.length,
  };
}

export function fetchCategories(signal) {
  return request("/products/category-list", signal);
}

export function fetchProduct(id, signal) {
  return request(`/products/${id}`, signal);
}

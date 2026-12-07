const BASE_URL = "https://dummyjson.com";

async function request(endpoint, signal) {
  const response = await fetch(`${BASE_URL}${endpoint}`, { signal });

  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }

  return response.json();
}

export async function fetchProducts(
  { category = "all", search = "", limit = 12 } = {},
  signal,
) {
  let endpoint = "/products";

  if (search.trim()) {
    endpoint = `/products/search?q=${encodeURIComponent(search)}`;
  } else if (category !== "all") {
    endpoint = `/products/category/${encodeURIComponent(category)}`;
  }

  const data = await request(
    `${endpoint}${endpoint.includes("?") ? "&" : "?"}limit=${limit}`,
    signal,
  );

  return {
    ...data,
    products: [...data.products].reverse(),
  };
}

export function fetchCategories(signal) {
  return request("/products/category-list", signal);
}

export function fetchProduct(id, signal) {
  return request(`/products/${id}`, signal);
}
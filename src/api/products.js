
import client from "./client";

// Fetch products with pagination
export async function fetchProducts({
  limit = 12,
  skip = 0,
  signal,
} = {}) {
  const { data } = await client.get("/products", {
    params: { limit, skip },
    signal,
  });

  return data;
}

// Fetch one product
export async function fetchProduct(id, { signal } = {}) {
  const { data } = await client.get(`/products/${id}`, {
    signal,
  });

  return data;
}

// Fetch categories
export async function fetchCategories({ signal } = {}) {
  const { data } = await client.get("/products/category-list", {
    signal,
  });

  return data;
}

// Fetch products by category
export async function fetchProductsByCategory(
  category,
  { limit = 12, skip = 0, signal } = {}
) {
  const { data } = await client.get(
    `/products/category/${encodeURIComponent(category)}`,
    {
      params: { limit, skip },
      signal,
    }
  );

  return data;
}

// Search products
export async function searchProducts(
  query,
  { limit = 12, skip = 0, signal } = {}
) {
  const { data } = await client.get("/products/search", {
    params: { q: query, limit, skip },
    signal,
  });

  return data;
}

// Create product
export async function createProduct(product) {
  const { data } = await client.post("/products/add", product);
  return data;
}

// Delete product
export async function deleteProduct(id) {
  const { data } = await client.delete(`/products/${id}`);
  return data;
}

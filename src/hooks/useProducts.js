
import { useState, useEffect } from "react";
import {
  fetchProducts,
  fetchProductsByCategory,
} from "../api/products";

function useProducts({
  category = "",
  limit = 12,
  skip = 0,
} = {}) {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setLoading(true);
      setError("");

      try {
        const response = category
          ? await fetchProductsByCategory(category, {
              limit,
              skip,
              signal: controller.signal,
            })
          : await fetchProducts({
              limit,
              skip,
              signal: controller.signal,
            });

        setProducts(response.products);
        setTotal(response.total);
      } catch (err) {
        if (err.code === "ERR_CANCELED") return;

        setError(err.message || "Failed to load products.");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, [category, limit, skip]);

  return {
    products,
    total,
    loading,
    error,
  };
}

export default useProducts;

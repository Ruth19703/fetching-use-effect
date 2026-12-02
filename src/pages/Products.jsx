
import { useEffect, useRef, useState } from "react";
import {
  useSearchParams,
  useLocation,
  useNavigate,
} from "react-router-dom";

import useProducts from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";

import {
  fetchCategories,
  deleteProduct,
} from "../api/products";

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  const pendingProduct = useRef(null);

  // URL state
  const selectedCategory = searchParams.get("category") || "";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  const limit = 12;
  const skip = (page - 1) * limit;

  // Fetch products
  const {
    products,
    total,
    loading,
    error,
  } = useProducts({
    category: selectedCategory,
    limit,
    skip,
  });

  const [displayProducts, setDisplayProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");

  // Delete state
  const [deletingId, setDeletingId] = useState(null);
  const [actionError, setActionError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Receive the newly created product from AddProduct page
  useEffect(() => {
    const newProduct = location.state?.newProduct;

    if (newProduct) {
      pendingProduct.current = newProduct;

      navigate(
        `${location.pathname}${location.search}`,
        {
          replace: true,
          state: null,
        }
      );
    }
  }, [
    location.state,
    location.pathname,
    location.search,
    navigate,
  ]);

  // Synchronize fetched products and include the new product
  useEffect(() => {
    if (loading) return;

    const newProduct = pendingProduct.current;

    if (newProduct) {
      setDisplayProducts([
        newProduct,
        ...products.filter(
          (product) => product.id !== newProduct.id
        ),
      ]);

      pendingProduct.current = null;
    } else {
      setDisplayProducts(products);
    }
  }, [products, loading]);

  // Fetch categories for the filter
  useEffect(() => {
    const controller = new AbortController();

    async function loadCategories() {
      try {
        const data = await fetchCategories({
          signal: controller.signal,
        });

        setCategories(data);
      } catch (err) {
        if (err.code !== "ERR_CANCELED") {
          setActionError(
            err.message || "Failed to load categories."
          );
        }
      }
    }

    loadCategories();

    return () => controller.abort();
  }, []);

  // Update URL when category changes
  function handleCategoryChange(value) {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set("category", value);
    } else {
      params.delete("category");
    }

    params.set("page", "1");
    setSearchParams(params);
  }

  // Update URL when page changes
  function handlePageChange(newPage) {
    const params = new URLSearchParams(searchParams);

    params.set("page", String(newPage));
    setSearchParams(params);
  }

  // Optimistic delete with rollback
  async function handleDeleteProduct(id) {
    const previousProducts = displayProducts;

    setDisplayProducts((currentProducts) =>
      currentProducts.filter(
        (product) => product.id !== id
      )
    );

    setDeletingId(id);
    setActionError("");
    setSuccessMessage("");

    try {
      await deleteProduct(id);
      setSuccessMessage("Product deleted successfully!");
    } catch (err) {
      setDisplayProducts(previousProducts);

      setActionError(
        err.message ||
          "Failed to delete product. The product was restored."
      );
    } finally {
      setDeletingId(null);
    }
  }

  // Search products
  const filteredProducts = displayProducts.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      {/* PAGE INTRODUCTION */}
      <section className="mb-8">
        <p className="text-sm text-brown font-semibold uppercase tracking-widest mb-2">
          Discover our collection
        </p>

        <h1 className="text-3xl md:text-4xl font-bold">
          Explore Products
        </h1>

        <p className="text-brown mt-2">
          Find products that match your style.
        </p>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="bg-cream rounded-3xl p-6 md:p-8 border border-light-brown/30">
        <SearchBar
          search={search}
          setSearch={setSearch}
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={handleCategoryChange}
        />

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">All Products</h2>

          <span className="text-sm text-brown">
            {filteredProducts.length} products
          </span>
        </div>

        {actionError && (
          <p className="bg-red-100 text-red-700 p-3 rounded-xl mb-4">
            {actionError}
          </p>
        )}

        {successMessage && (
          <p className="bg-green-100 text-green-700 p-3 rounded-xl mb-4">
            {successMessage}
          </p>
        )}

        {loading && (
          <p className="text-center py-16 text-brown">
            Loading products...
          </p>
        )}

        {error && (
          <p className="text-center py-16 text-red-600">
            {error}
          </p>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <p className="text-center py-16 text-brown">
            No products found. Try another search.
          </p>
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onDelete={handleDeleteProduct}
                deleting={deletingId === product.id}
              />
            ))}
          </div>
        )}

        {/* PAGINATION */}
        {!loading && !error && (
          <div className="flex justify-center items-center gap-5 mt-10">
            <button
              type="button"
              onClick={() => handlePageChange(page - 1)}
              disabled={page <= 1}
              className="px-5 py-2 rounded-xl bg-beige border border-light-brown disabled:opacity-40"
            >
              Previous
            </button>

            <span className="font-semibold text-dark-brown">
              Page {page} of {totalPages}
            </span>

            <button
              type="button"
              onClick={() => handlePageChange(page + 1)}
              disabled={page >= totalPages}
              className="px-5 py-2 rounded-xl bg-dark-brown text-cream disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default Products;

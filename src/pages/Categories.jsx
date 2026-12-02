
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchCategories } from "../api/products";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadCategories() {
      try {
        setLoading(true);
        setError("");

        const data = await fetchCategories({
          signal: controller.signal,
        });

        setCategories(data);
      } catch (err) {
        if (err.code !== "ERR_CANCELED") {
          setError(err.message || "Failed to load categories.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadCategories();

    return () => controller.abort();
  }, []);

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <section className="mb-8">
        <p className="text-sm text-brown font-semibold uppercase tracking-widest mb-2">
          Explore our collection
        </p>

        <h1 className="text-3xl md:text-4xl font-bold">
          Product Categories
        </h1>

        <p className="text-brown mt-2">
          Choose a category to discover available products.
        </p>
      </section>

      {loading && (
        <p className="text-center py-16 text-brown">
          Loading categories...
        </p>
      )}

      {error && (
        <p className="text-center py-16 text-red-600">
          {error}
        </p>
      )}

      {!loading && !error && categories.length === 0 && (
        <p className="text-center py-16 text-brown">
          No categories available.
        </p>
      )}

      {!loading && !error && categories.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category}
              to={`/products?category=${encodeURIComponent(category)}`}
              className="bg-cream rounded-2xl p-8 border border-light-brown/40 hover:shadow-md hover:border-brown transition"
            >
              <div className="text-3xl mb-4">🛍️</div>

              <h2 className="text-xl font-bold mb-2 capitalize">
                {category.replaceAll("-", " ")}
              </h2>

              <p className="text-brown text-sm">
                Explore this category →
              </p>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}

export default Categories;

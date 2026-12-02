
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProduct, fetchCategories } from "../api/products";

function AddProduct() {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
          setError(err.message || "Failed to load categories.");
        }
      }
    }

    loadCategories();

    return () => controller.abort();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const newProduct = await createProduct({
        title: title.trim(),
        price: Number(price),
        category,
      });

      navigate("/products", {
        state: { newProduct },
      });
    } catch (err) {
      setError(err.message || "Failed to add product.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <section className="bg-cream rounded-3xl p-6 md:p-10 border border-light-brown/40">
        <p className="text-sm text-brown font-semibold uppercase tracking-widest mb-2">
          Expand your collection
        </p>

        <h1 className="text-3xl font-bold mb-2">
          Add New Product
        </h1>

        <p className="text-brown mb-8">
          Enter the details below to add a product.
        </p>

        {error && (
          <p className="bg-red-100 text-red-700 p-3 rounded-xl mb-5">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-semibold mb-2">
              Product Name
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter product name"
              required
              className="w-full bg-beige/60 border border-light-brown rounded-xl px-4 py-3 outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Price
            </label>

            <input
              type="number"
              min="0.01"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter price"
              required
              className="w-full bg-beige/60 border border-light-brown rounded-xl px-4 py-3 outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Category
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className="w-full bg-beige/60 border border-light-brown rounded-xl px-4 py-3 outline-none"
            >
              <option value="">Select a category</option>

              {categories.map((item) => (
                <option key={item} value={item}>
                  {item.replaceAll("-", " ")}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-dark-brown text-cream py-3 rounded-xl font-semibold hover:bg-brown transition disabled:opacity-50"
          >
            {loading ? "Adding Product..." : "Add Product"}
          </button>
        </form>
      </section>
    </main>
  );
}

export default AddProduct;

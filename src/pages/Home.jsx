
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts, fetchCategories } from "../api/products";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadHomeData() {
      setLoading(true);
      setError("");

      try {
        const [productsResponse, categoriesResponse] = await Promise.all([
          fetchProducts({
            limit: 4,
            signal: controller.signal,
          }),
          fetchCategories({
            signal: controller.signal,
          }),
        ]);

        setProducts(productsResponse.products);
        setCategories(categoriesResponse.slice(0, 8));
      } catch (err) {
        if (err.code === "ERR_CANCELED") return;

        setError(err.message || "Failed to load homepage data.");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadHomeData();

    return () => controller.abort();
  }, []);

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      {/* HERO SECTION */}
      <section
        id="home"
        className="bg-dark-brown rounded-3xl p-8 md:p-14 text-cream relative overflow-hidden"
      >
        <div className="max-w-2xl relative z-10">
          <span className="inline-block bg-sage text-dark-brown text-xs font-bold px-4 py-2 rounded-full mb-6">
            YOUR SHOPPING DISCOVERY SPACE
          </span>

          <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Discover products.
            <span className="text-light-brown"> Find your style.</span>
          </h2>

          <p className="text-beige text-base md:text-lg leading-relaxed mb-8 max-w-xl">
            Explore a collection of products from different categories.
            Search, discover and find exactly what you are looking for.
          </p>

          <Link
            to="/products"
            className="inline-block bg-cream text-dark-brown px-7 py-3 rounded-xl font-semibold hover:bg-beige transition"
          >
            Explore Products →
          </Link>
        </div>

        <div className="absolute -right-20 -bottom-32 w-80 h-80 rounded-full border-[40px] border-sage/20 hidden md:block" />
        <div className="absolute right-20 top-10 w-32 h-32 rounded-full bg-sage/10 hidden md:block" />
      </section>

      {/* INTRODUCTION */}
      <section className="mt-12 mb-8">
        <p className="text-sm text-brown font-semibold uppercase tracking-widest mb-2">
          Explore our collection
        </p>

        <h2 className="text-3xl font-bold">
          Find your next favorite
        </h2>

        <p className="text-brown mt-2">
          Browse products and discover something special.
        </p>

        <p className="text-sm text-brown mt-3">
          Powered by DummyJSON API
        </p>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Featured Products</h2>

          <Link
            to="/products"
            className="text-brown font-semibold hover:underline"
          >
            View all →
          </Link>
        </div>

        {loading && (
          <p className="text-brown">Loading homepage data...</p>
        )}

        {error && (
          <p className="text-red-600">{error}</p>
        )}

        {!loading && !error && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* CATEGORIES */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Popular Categories</h2>

        {loading ? (
          <p className="text-brown">Loading categories...</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/products?category=${encodeURIComponent(category)}`}
                className="bg-cream border border-light-brown/40 rounded-xl p-5 text-center font-semibold text-dark-brown hover:shadow-md transition capitalize"
              >
                {category.replaceAll("-", " ")}
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* QUICK LINKS */}
      <section className="grid md:grid-cols-2 gap-6">
        <Link
          to="/products"
          className="bg-cream rounded-2xl p-8 border border-light-brown/40 hover:shadow-md transition"
        >
          <h3 className="text-2xl font-bold mb-3">Explore Products</h3>
          <p className="text-brown">Discover our product collection.</p>
        </Link>

        <Link
          to="/categories"
          className="bg-cream rounded-2xl p-8 border border-light-brown/40 hover:shadow-md transition"
        >
          <h3 className="text-2xl font-bold mb-3">Browse Categories</h3>
          <p className="text-brown">Find products by category.</p>
        </Link>
      </section>
    </main>
  );
}

export default Home;

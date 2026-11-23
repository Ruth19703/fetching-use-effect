
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import useProducts from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";

function Products() {
  const { products, categories, loading, error } = useProducts();

  const [search, setSearch] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category") || "";

  function handleCategoryChange(category) {
    if (category) {
      setSearchParams({ category });
    } else {
      setSearchParams({});
    }
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">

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

      <section className="bg-cream rounded-3xl p-6 md:p-8 border border-light-brown/30">

        <SearchBar
          search={search}
          setSearch={setSearch}
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={handleCategoryChange}
        />

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">
            All Products
          </h2>

          <span className="text-sm text-brown">
            {filteredProducts.length} products
          </span>
        </div>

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
              />
            ))}

          </div>
        )}

      </section>

    </main>
  );
}

export default Products;

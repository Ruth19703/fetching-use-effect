
function SearchBar({
  search,
  setSearch,
  categories,
  selectedCategory,
  setSelectedCategory
}) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8">

      <div className="flex-1">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for products..."
          className="w-full bg-beige/60 border border-light-brown rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-brown/30"
        />
      </div>

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="bg-beige/60 border border-light-brown rounded-xl px-5 py-3 outline-none"
      >
        <option value="">All Categories</option>

        {categories.map((category) => (
          <option key={category.slug} value={category.slug}>
            {category.name}
          </option>
        ))}
      </select>

    </div>
  );
}

export default SearchBar;

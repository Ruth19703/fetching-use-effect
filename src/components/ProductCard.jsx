
function ProductCard({ product, onDelete, deleting }) {
  return (
    <div className="bg-cream rounded-2xl overflow-hidden border border-light-brown/40 shadow-sm hover:shadow-md transition">
      <div className="bg-white h-56 flex items-center justify-center p-5">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-contain"
        />
      </div>

      <div className="p-5">
        <p className="text-xs text-brown uppercase font-semibold mb-2">
          {product.category}
        </p>

        <h3 className="font-bold text-lg mb-2 line-clamp-2">
          {product.title}
        </h3>

        <div className="flex items-center justify-between mt-4">
          <p className="text-xl font-bold text-brown">
            ${product.price}
          </p>

          <span className="text-sm text-brown">
            ★ {product.rating ?? "New"}
          </span>
        </div>

        <p className="text-xs text-brown mt-3">
          {product.stock > 0 ? "In stock" : "Out of stock"}
        </p>

        <button
          type="button"
          onClick={() => onDelete(product.id)}
          disabled={deleting}
          className="w-full mt-4 bg-dark-brown text-cream py-2 rounded-xl hover:bg-brown transition disabled:opacity-50"
        >
          {deleting ? "Deleting..." : "Delete Product"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;

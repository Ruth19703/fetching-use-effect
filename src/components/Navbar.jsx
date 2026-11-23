
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-cream border-b border-light-brown/40">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        <Link to="/" className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-brown flex items-center justify-center text-white text-xl font-bold">
            N
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight">NOVA</h1>
            <p className="text-xs text-brown">Products Explorer</p>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/categories">Categories</NavLink>
        </div>

        <Link
          to="/products"
          className="bg-brown text-white px-5 py-2.5 rounded-xl hover:bg-dark-brown transition"
        >
          Explore
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;

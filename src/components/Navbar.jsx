
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  const linkStyle = ({ isActive }) =>
    `font-medium transition ${
      isActive
        ? "text-brown font-bold border-b-2 border-brown pb-1"
        : "text-dark-brown hover:text-brown"
    }`;

  return (
    <nav className="bg-cream border-b border-light-brown/40">
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-5">

        <Link to="/products" className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-brown flex items-center justify-center text-white text-xl font-bold">
            N
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight">NOVA</h1>
            <p className="text-xs text-brown">Products Explorer</p>
          </div>
        </Link>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
          <NavLink to="/products" className={linkStyle}>
            Products
          </NavLink>

          <NavLink to="/categories" className={linkStyle}>
            Categories
          </NavLink>

          <NavLink to="/add-product" className={linkStyle}>
            Add Product
          </NavLink>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;

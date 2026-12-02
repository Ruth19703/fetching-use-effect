
import { Routes, Route, Navigate } from "react-router-dom";

import Products from "./pages/Products.jsx";
import Categories from "./pages/Categories.jsx";
import AddProduct from "./pages/AddProduct.jsx";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="min-h-screen bg-beige text-dark-brown">
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/products" replace />} />
          <Route path="/products" element={<Products />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/add-product" element={<AddProduct />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;

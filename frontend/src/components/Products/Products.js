import { Link } from "react-router-dom";
import Product from "../Product";
import { useEffect, useState } from "react";
import axios from "axios";

const Products = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/products");
        setProducts(data);
        console.log(data);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };

    fetchProducts();
  }, []);
  return (
    <div className="bg-white h-screen">
      <header>
        <div className="fixed z-50 flex justify-between bg-white p-4 w-full shadow-md">
          <Link
            to="/"
            className="text-gray-800 hover:text-blue-800 text-2xl gap-2 flex items-center"
          >
            <img
              src="/images/logo.png"
              alt="logo"
              className="inline rounded-full"
              width={40}
              height={40}
            />
            <span className="font-bold">KlikStore</span>
          </Link>
          <nav className="space-x-4 text-lg flex items-center">
            <Link to="/" className="hover:text-blue-600">
              Beranda
            </Link>
            <Link to="/products" className="hover:text-blue-600">
              Produk
            </Link>
            <Link
              to="/promo"
              className="border border-orange-500 bg-orange-100 text-orange-600 hover:bg-orange-500 hover:text-white rounded-lg p-2 px-3 font-semibold flex items-center gap-1"
            >
              <span>Promo</span>
              <span>🎉</span>
            </Link>
            <Link to="/about" className="hover:text-blue-600">
              Tentang Kami
            </Link>
            <div className="relative">
              <label htmlFor="search" className="sr-only">
                Cari Produk
              </label>
              <input
                type="search"
                id="search"
                name="query"
                placeholder="Cari produk..."
                className="border border-gray-300 rounded-full p-2 pl-10 w-64 focus:outline-none focus:ring-2 focus:ring-blue-800"
              />
              <span className="absolute left-3 top-2 text-gray-500">🔍</span>
            </div>
            <Link
              to="login"
              className="border border-blue-500 text-blue-800 hover:bg-blue-600 hover:text-white rounded-full p-2 px-4 font-bold"
            >
              Masuk
            </Link>
            <Link
              to="register"
              className="bg-green-800 text-white hover:bg-green-600 rounded-full p-2 px-4 font-bold"
            >
              Daftar
            </Link>
          </nav>
        </div>
      </header>
      <main className="pt-16">
        <section className="p-12">
          <div className="grid grid-cols-4 gap-6">
            {products.map((product, idx) => (
              <div
                key={idx}
                className="bg-white p-6 shadow-md rounded-lg hover:shadow-xl cursor-pointer transition duration-300"
              >
                <Product key={product._id} product={product} />
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="absolute bottom-0 w-full bg-blue-800 text-white py-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="pl-12">
            <h1>KlikStore adalah platform e-commerce</h1>
            <p>Email: cs@example.com</p>
          </div>
          <div className="pr-12">
            <h1>Metode Pembayaran</h1>
            <p>BCA, Mandiri, OVO, DANA</p>
          </div>
        </div>
        <div className="text-center mt-6">
          <p>© 2025 KlikStore - All rights reserved</p>
        </div>
      </footer>
    </div>
  );
};
export default Products;

import React from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

const ProductByIdPage = () => {
  const { id } = useParams();
  const [product, setProduct] = React.useState(null);

  React.useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:5000/api/products/${id}`
        );
        setProduct(data);
      } catch (err) {
        console.error("Error fetching product:", err);
      }
    };

    fetchProduct();
  }, [id]);

  if (!product) {
    return <p className="text-white">Loading...</p>;
  }

  return (
    <div className="bg-white">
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
      <main>
        <div className="p-12 pt-28">
          <h1 className="text-4xl font-bold pb-4">{product.name}</h1>
          <img
            src={product.image}
            alt={product.name}
            className="w-96 h-96 object-cover rounded-lg"
          />
          <p className="mt-4 text-lg">{product.description}</p>
          <p className="mt-2 text-xl font-semibold text-blue-800">
            Rp {product.price}
          </p>
          <p className="mt-1 text-gray-600">Stok: {product.stock}</p>
        </div>
      </main>
      <footer className="bg-blue-800 text-white py-6">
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

export default ProductByIdPage;

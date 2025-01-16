import React from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import MainNavbar from "../Navbar/MainNavbar";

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
        <MainNavbar />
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

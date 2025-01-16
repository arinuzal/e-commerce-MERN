import { useEffect, useState } from "react";
import axios from "axios";
import MainNavbar from "../Navbar/MainNavbar";
import ProductById from "../Product/ProductById";
import { useParams } from "react-router-dom";

const CategoryProduct = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:5000/api/products/category/${category}`
        );
        setProducts(data);
        console.log(data);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };

    fetchProducts();
  }, [category]);
  return (
    <div className="bg-white h-auto">
      <header>
        <MainNavbar />
      </header>
      <main className="pt-16">
        <section className="p-12">
          <div className="grid grid-cols-4 gap-6">
            {products.map((product, idx) => (
              <div
                key={idx}
                className="relative bg-white p-6 shadow-md rounded-lg hover:shadow-xl cursor-pointer transition duration-300"
              >
                <ProductById key={product._id} product={product} />
              </div>
            ))}
          </div>
        </section>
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
export default CategoryProduct;

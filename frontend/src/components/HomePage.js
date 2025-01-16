import { Link } from "react-router-dom";
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

import React, { useState, useEffect } from "react";
import axios from "axios";
import Product from "./Product";
import MainNavbar from "./Navbar/MainNavbar";

const HomePage = () => {
  const [products, setProducts] = useState([]);
  console.log(products);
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
    <>
      <header>
        <MainNavbar/>
      </header>
      <main>
        <section className="pt-24 bg-gray-50">
          <Swiper
            modules={[Navigation, Pagination, Scrollbar, A11y]}
            spaceBetween={50}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            scrollbar={{ draggable: true }}
            className="w-full max-w-7xl mx-auto"
          >
            <SwiperSlide>
              <img
                src="/images/banner1.jpg"
                alt="Banner 1"
                className="rounded-lg shadow-lg"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                src="/images/banner2.jpg"
                alt="Banner 2"
                className="rounded-lg shadow-lg"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                src="/images/banner3.jpg"
                alt="Banner 3"
                className="rounded-lg shadow-lg"
              />
            </SwiperSlide>
          </Swiper>
        </section>
        <section className="p-12 bg-white">
          <h1 className="text-3xl font-bold text-blue-800 pb-4">Kategori</h1>
          <div className="grid grid-cols-4 gap-6">
            {["Handphone", "Komputer", "Fashion", "Elektronik"].map(
              (kategori, idx) => (
                <div
                  key={idx}
                  className="bg-gray-50 p-6 shadow-md rounded-lg hover:bg-blue-600 hover:text-white cursor-pointer transition duration-300"
                >
                  <h1 className="text-xl font-semibold">{kategori}</h1>
                  <p>4 Products</p>
                </div>
              )
            )}
          </div>
        </section>
        <section className="p-12 bg-gray-50">
          <h1 className="text-3xl font-bold text-blue-800 pb-4">Rekomendasi</h1>
          <div className="grid grid-cols-4 gap-6">
            {products.slice(0, 4).map(
              (product, idx) => (
                <div
                  key={idx}
                  className="relative bg-white p-6 shadow-md rounded-lg hover:shadow-xl cursor-pointer transition duration-300"
                >
                  <Product key={product._id} product={product}/>
                </div>
              )
            )}
          </div>
          <div className="flex justify-center items-center pt-10">
            <Link to="/products" className="bg-blue-800 text-white rounded-full py-2 px-6 font-bold hover:bg-blue-600">
              Lihat Semua Produk ▶️
            </Link>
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
    </>
  );
};

export default HomePage;

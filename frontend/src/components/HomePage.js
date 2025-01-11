import { Link } from "react-router-dom";
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

const HomePage = () => {
  return (
    <>
      <header>
        <div className="fixed z-50 flex justify-between bg-white p-4 w-full shadow-md">
          <Link
            to="/"
            className="text-gray-800 hover:text-blue-500 text-2xl gap-2 flex items-center"
          >
            <img
              src="/images/logo.png"
              alt="logo"
              className="inline rounded-full"
              width={50}
              height={50}
            />
            <span className="font-bold">KlikStore</span>
          </Link>
          <nav className="space-x-4 text-lg flex items-center">
            <Link to="/" className="hover:text-blue-500">
              Home
            </Link>
            <Link to="/products" className="hover:text-blue-500">
              Products
            </Link>
            <Link
              to="/promo"
              className="border border-orange-500 bg-orange-100 text-orange-600 hover:bg-orange-500 hover:text-white rounded-lg p-2 px-3 font-semibold flex items-center gap-1"
            >
              <span>Promo</span>
              <span>🎉</span>
            </Link>
            <Link to="/about" className="hover:text-blue-500">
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
                className="border border-gray-300 rounded-full p-2 pl-10 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span className="absolute left-3 top-2 text-gray-500">🔍</span>
            </div>
            <Link to="login" className="border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white rounded-full p-2 px-4 font-bold">
              Masuk
            </Link>
            <Link to="register" className="bg-green-500 text-white hover:bg-green-700 rounded-full p-2 px-4 font-bold">
              Daftar
            </Link>
          </nav>
        </div>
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
                src="/images/banner2.jpg"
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
                src="/images/banner2.jpg"
                alt="Banner 3"
                className="rounded-lg shadow-lg"
              />
            </SwiperSlide>
          </Swiper>
        </section>
        <section className="p-12 bg-white">
          <h1 className="text-3xl font-bold text-blue-500 pb-4">Kategori</h1>
          <div className="grid grid-cols-4 gap-6">
            {["Handphone", "Komputer", "Fashion", "Elektronik"].map(
              (kategori, idx) => (
                <div
                  key={idx}
                  className="bg-gray-50 p-6 shadow-md rounded-lg hover:bg-blue-500 hover:text-white cursor-pointer transition duration-300"
                >
                  <h1 className="text-xl font-semibold">{kategori}</h1>
                  <p>4 Products</p>
                </div>
              )
            )}
          </div>
        </section>
        <section className="p-12 bg-gray-50">
          <h1 className="text-3xl font-bold text-blue-500 pb-4">
            Products & Recommended
          </h1>
          <div className="grid grid-cols-4 gap-6">
            {["Samsung A9", "Laptop ROG", "Baju Erigo", "TV keren"].map(
              (product, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 shadow-md rounded-lg hover:shadow-xl cursor-pointer transition duration-300"
                >
                  <h1 className="text-xl font-semibold">{product}</h1>
                  <p>Best Seller</p>
                </div>
              )
            )}
          </div>
          <div className="flex justify-center items-center pt-10">
            <button className="bg-blue-500 text-white rounded-full py-2 px-6 font-bold hover:bg-blue-700">
              Lihat Semua Produk ▶️
            </button>
          </div>
        </section>
      </main>
      <footer className="bg-blue-500 text-white py-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="pl-12">
            <h1>Ramjek adalah platform e-commerce...</h1>
            <p>Email: cs@example.com</p>
          </div>
          <div className="pr-12">
            <h1>Metode Pembayaran</h1>
            <p>BCA, Mandiri, OVO, DANA</p>
          </div>
        </div>
        <div className="text-center mt-6">
          <p>© 2025 Ramjek - All rights reserved</p>
        </div>
      </footer>
    </>
  );
};

export default HomePage;

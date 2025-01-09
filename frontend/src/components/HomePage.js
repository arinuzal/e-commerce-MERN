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
        <div className="fixed z-50 flex justify-between bg-white p-5 w-full">
          <Link to="/" className="nav-link text-2xl gap-2">
            <img
              src="/images/picture1.jpg"
              alt="Ramjek Logo"
              className="mr-2 w-8 h-8 inline rounded-full"
            />
            RamBuy
          </Link>
          <nav className="space-x-8 text-lg">
            <Link to="/" className="nav-link">
              Home
            </Link>
            <Link to="/products" className="nav-link">
              Products
            </Link>
            <Link
              to="/promo"
              className="nav-link border border-green-500 rounded-lg p-1 px-3 font-bold"
            >
              Promo 🎉
            </Link>
            <Link to="/about" className="nav-link">
              Tentang Kami
            </Link>
            <Link to="/search" className="nav-link">
              Search
            </Link>
            <button className="border border-green-500 text-green rounded-lg p-1 px-3 font-bold">
              Masuk
            </button>
            <button className="bg-green-700 text-white rounded-lg p-1 px-3 font-bold">
              Daftar
            </button>
          </nav>
        </div>
      </header>
      <main>
        <section className="pt-24">
          <Swiper
            modules={[Navigation, Pagination, Scrollbar, A11y]}
            spaceBetween={50}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            scrollbar={{ draggable: true }}
            onSwiper={(swiper) => console.log(swiper)}
            onSlideChange={() => console.log("slide change")}
            className="w-11/12"
          >
            <SwiperSlide>
              <img
                src="/images/banner2.jpg"
                alt="Banner 1"
                className="swiper-slide-img"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                src="/images/banner2.jpg"
                alt="Banner 2"
                className="swiper-slide-img"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                src="/images/banner2.jpg"
                alt="Banner 3"
                className="swiper-slide-img"
              />
            </SwiperSlide>
          </Swiper>
        </section>

        <section className="p-12">
          <h1 className="text-3xl font-bold text-blue-500 pb-4">Kategori</h1>
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-white p-10 shadow-cool rounded-xl flex flex-col cursor-pointer hover:bg-blue-500">
              <h1>Handphone & Aksesoris</h1>
              <h1>4 Products</h1>
            </div>
            <div className="bg-white p-10 shadow-cool rounded-xl flex flex-col cursor-pointer hover:bg-blue-500">
              <h1>Komputer</h1>
              <h1>4 Products</h1>
            </div>
            <div className="bg-white p-10 shadow-cool rounded-xl flex flex-col cursor-pointer hover:bg-blue-500">
              <h1>Fashion</h1>
              <h1>2 Products</h1>
            </div>
            <div className="bg-white p-10 shadow-cool rounded-xl flex flex-col cursor-pointer hover:bg-blue-500">
              <h1>Elektronik</h1>
              <h1>2 Products</h1>
            </div>
          </div>
        </section>

        <section className="p-12">
          <h1 className="text-3xl font-bold text-blue-500 pb-4">
            Products & Recommended
          </h1>
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-white p-10 shadow-cool rounded-xl flex flex-col cursor-pointer ">
              <h1>Handphone & Aksesoris</h1>
              <h1>Samsung A9</h1>
            </div>
            <div className="bg-white p-10 shadow-cool rounded-xl flex flex-col cursor-pointer ">
              <h1>Komputer</h1>
              <h1>Laptop ROG</h1>
            </div>
            <div className="bg-white p-10 shadow-cool rounded-xl flex flex-col cursor-pointer ">
              <h1>Fashion</h1>
              <h1>Baju Erigo</h1>
            </div>
            <div className="bg-white p-10 shadow-cool rounded-xl flex flex-col cursor-pointer ">
              <h1>Elektronik</h1>
              <h1>TV keren</h1>
            </div>
          </div>
          <div className="flex justify-center items-center pt-10">
            <button className="bg-blue-500 text-white rounded-full p-3 px-6 font-bold hover:bg-blue-800">
              Lihat semua products ▶️
            </button>
          </div>
        </section>
      </main>

      <footer>
        <div className="p-12 flex justify-between items-center bg-blue-500">
          <div className="w-80">
            <h1>
              Ramjek adalah platform e-commerce yang menyediakan berbagai
              kebutuhan anda dengan mudah dan nyaman.
            </h1>
            <h1>Kontak</h1>
            <h1>Email</h1>
          </div>
          <div>
            <h1>Metode Pembayaran</h1>
            <div className="grid grid-cols-4 gap-2 pt-2">
            <h1>BCA</h1>
            <h1>MANDIRI</h1>
            <h1>BNI</h1>
            <h1>OVO</h1>
            <h1>DANA</h1>
            </div>
          </div>
          <div>
            <h1 className="pb-2">Layanan Pelanggan</h1>
            <h1>csbelanja@example.com</h1>
            <div className="flex gap-2">
            <h1>whatsaapp</h1>
            <h1>Instagram</h1>
            </div>
          </div>
        </div>
        <div className="p-4 flex justify-between items-center">
          <h1>Copyright 2025-Ramjek All right reserved</h1>
          <h1>Privacy Terms & Conditions</h1>
        </div>
      </footer>
    </>
  );
};

export default HomePage;

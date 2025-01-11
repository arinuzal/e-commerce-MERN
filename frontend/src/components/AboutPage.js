// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import Product from "./Product";
import { Link } from "react-router-dom";

const AboutPage = () => {
  // const [products, setProducts] = useState([]);

  // useEffect(() => {
  //   const fetchProducts = async () => {
  //     try {
  //       const { data } = await axios.get("http://localhost:5000/api/products");
  //       setProducts(data);
  //     } catch (err) {
  //       console.error("Error fetching products:", err);
  //     }
  //   };

  //   fetchProducts();
  // }, []);

  return (
    // <div>
    //   <h1>Products</h1>
    //   <div>
    //     {products.length > 0 ? (
    //       products.map((product) => (
    //         <Product key={product._id} product={product} />
    //       ))
    //     ) : (
    //       <p>Loading products...</p>
    //     )}
    //   </div>
    // </div>
    <>
      <header>
        <div className="fixed flex justify-between items-center bg-white p-4 w-full">
          <Link to="/" className="text-gray-800 hover:text-blue-800 text-2xl gap-2 flex items-center">
            <img
              src="/images/logo.png"
              alt="logo"
              className="inline rounded-full"
              width={40}
              height={40}
            />
            <span className="font-bold">KlikStore</span>
          </Link>
          <nav className="space-x-8 text-lg">
            <Link to="/" className="hover:text-blue-600">
              Home
            </Link>
            <Link to="/partner" className="hover:text-blue-600">
              Partner with us
            </Link>
            <Link to="/ramcorp" className="hover:text-blue-600">
              RamCorp
            </Link>
            <Link to="/careers" className="hover:text-blue-600">
              Careers
            </Link>
            <Link to="/company" className="hover:text-blue-600">
              Company
            </Link>
            <Link to="/products" className="hover:text-blue-600">
              Products
            </Link>
            <Link to="/blog" className="hover:text-blue-600">
              Blog
            </Link>
            <Link to="/help" className="hover:text-blue-600">
              Help
            </Link>
            <Link to="/en" className="hover:text-blue-600">
              EN
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="bg-black flex flex-col justify-center items-center h-screen gap-4">
          <h1 className="text-5xl text-white">KlikStore, easy shopping, just click</h1>
          <button className="bg-green-700 text-white rounded-full p-3 px-6 font-bold">
            Explore Careers
          </button>
        </section>

        <section className="bg-white flex rounded-tl-[6rem] rounded-tr-[6rem] flex-col justify-center items-center h-full">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-10 p-32">
            <div className="w-64">
              <h1 className="font-bold text-2xl">Fortune favorite</h1>
              <h2>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</h2>
            </div>
            <div className="w-64">
              <h1 className="font-bold text-2xl">$7.1 b contribution</h1>
              <h2>
                Maecenas aliquet condimentum lorem, vel malesuada massa aliquam
                eget.
              </h2>
            </div>
            <div className="w-64">
              <h1 className="font-bold text-2xl">Tonne times greener</h1>
              <h2>
                Donec aliquam nulla fringilla libero fringilla, eget fringilla
                mi dapibus. Proin a auctor tortor.
              </h2>
            </div>
            <div className="w-64">
              <h1 className="font-bold text-2xl">Digitising merchants</h1>
              <h2>
                lorem lobortis quis. Suspendisse erat diam, semper ac leo nec,
                accumsan fringilla erat.
              </h2>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center gap-4">
            <h1 className="text-5xl font-bold">We scale like a dream</h1>
            <button className="bg-green-700 text-white rounded-full p-3 px-6 font-bold">
              Scale with us
            </button>
          </div>

          <div className="flex gap-12 mb-12">
            <div className="p-12 bg-red-500 shadow-cool rounded-3xl flex flex-col justify-center items-center mt-24 gap-4">
              <div className="">
                <h1 className="text-3xl font-bold">190</h1>
                <h1 className="text-3xl font-bold">million+</h1>
                <h1 className="text-md mt-4">app downloads</h1>
                <h1 className="text-md">since 2015</h1>
              </div>
            </div>
            <div className="p-12 bg-yellow-500 shadow-cool rounded-3xl flex flex-col justify-center items-center mt-24 gap-4">
              <div className="">
                <h1 className="text-3xl font-bold">2</h1>
                <h1 className="text-3xl font-bold">million+</h1>
                <h1 className="text-md mt-4">driver partners</h1>
              </div>
            </div>
            <div className="p-12 bg-blue-500 shadow-cool rounded-3xl flex flex-col justify-center items-center mt-24 gap-4">
              <div className="">
                <h1 className="text-3xl font-bold">900.000+</h1>
                <h1 className="text-md mt-4">GoFood merchants</h1>
              </div>
            </div>
            <div className="p-12 bg-violet-500 shadow-cool rounded-3xl flex flex-col justify-center items-center mt-24 gap-4">
              <div className="">
                <h1 className="text-3xl font-bold">2.448x</h1>
                <h1 className="text-md mt-4">jump in downloads</h1>
                <h1 className="text-md ">from 2015 to 2020</h1>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-black p-20"></footer>
    </>
  );
};

export default AboutPage;

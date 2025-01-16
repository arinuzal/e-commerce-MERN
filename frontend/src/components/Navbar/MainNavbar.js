import { Link } from "react-router-dom";

const MainNavbar = () => {
  return (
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
        <h1 className="font-bold">
          <span className="text-blue-600">Klik</span>Store
        </h1>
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
  );
};
export default MainNavbar;

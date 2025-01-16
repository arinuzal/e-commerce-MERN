import { Link } from "react-router-dom";

const SecondNavbar = () => {
  return (
    <div className="fixed flex justify-between items-center bg-white p-4 w-full shadow-md">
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
      <nav className="space-x-8 text-lg mr-8">
        <Link to="/" className="hover:text-blue-600">
          Beranda
        </Link>
        <Link to="/about/our-story" className="hover:text-blue-600">
          Tentang kami
        </Link>
        <Link to="/about/company" className="hover:text-blue-600">
          Perusahaan
        </Link>
        <Link to="/about/join-us" className="hover:text-blue-600">
          Bergabung dengan kami
        </Link>
        <Link to="/about/contact-us" className="hover:text-blue-600">
          Kontak
        </Link>
      </nav>
    </div>
  );
};
export default SecondNavbar;

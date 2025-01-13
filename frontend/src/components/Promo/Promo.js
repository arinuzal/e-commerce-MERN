import { Link } from "react-router-dom";

const Promo = () => {
  return (
    <>
     <header>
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
            <span className="font-bold">KlikStore</span>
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
      </header>

      <main>
        <section className="bg-black flex flex-col justify-center items-center h-screen gap-4">
          <h1 className="text-6xl text-white">Promo Menarik</h1>
          <h2 className="text-gray-300 text-center text-md w-[600px]">
            Jangan lewatkan promo menarik di KlikStore dengan banyak keuntungan.
          </h2>
        </section>

        <section className="bg-white flex rounded-tl-[6rem] rounded-tr-[6rem] flex-col justify-center items-center h-full">
          <div className="space-y-8 w-[800px] pt-20">
            <h1 className="text-4xl font-bold text-center">
              Apa saja promo di KlikStore?
            </h1>
          </div>

          <div className="grid grid-cols-2 p-32 gap-60">
            <div>
              <h1 className="font-bold text-2xl">Diskon untuk barang elektronik</h1>
              <h2 className="text-gray-800">
                Diskon 20% untuk barang elektronik.
              </h2>
            </div>
            <div>
              <h1 className="font-bold text-2xl">Gratis Voucher</h1>
              <h2 className="text-gray-800">
                Gratis voucher untuk total pembelian 5 item.
              </h2>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-black p-20"></footer>
    </>
  );
};
export default Promo;

import { Link } from "react-router-dom";

const Company = () => {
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
          <h1 className="text-6xl text-white">Bisnis Kami</h1>
          <h2 className="text-gray-300 text-center text-md w-[600px]">
            Kami menyediakan solusi teknologi hingga layanan konsumen, ragam
            bisnis yang dirancang untuk memenuhi kebutuhanmu. Cek inovasi bisnis
            kami!
          </h2>
        </section>

        <section className="bg-white flex rounded-tl-[6rem] rounded-tr-[6rem] flex-col justify-center items-center h-full">
          <div className="space-y-8 w-[800px] pt-20">
            <h1 className="text-4xl font-bold text-center">
              E-Commerce dengan lebih dari 14 juta penjual terdaftar
            </h1>
            <h2 className="text-lg text-gray-800 text-center">
              Temukan ragam pilihan produk fisik dan digital yang telah
              terkurasi melalui aplikasi seluler maupun desktop.
            </h2>
          </div>

          <div className="flex justify-center items-center">
            <img
              src="/images/logo.png"
              alt="logo"
              className="inline rounded-full"
              width={500}
              height={500}
            />
            <div className="space-y-8 w-[600px]">
              <h1 className="text-4xl font-bold">
                Solusi Logistik & Fulfillment Terdepan di KlikStore
              </h1>
              <h2 className="text-md text-gray-800">
                KlikStore bekerjasama dengan lebih dari 15 partner logistik dan
                fulfillment yang dilengkapi layanan pengiriman di hari yang sama
                dengan sistem yang terintegrasi. Penjual juga dapat menyimpan
                produk di gudang pintar kami yang berlokasi di berbagai daerah
                di seluruh Indonesia.
              </h2>
            </div>
          </div>

          <div className="flex justify-center items-center">
            <div className="space-y-8 w-[600px]">
              <h1 className="text-4xl font-bold">
                Perluas jangkauan dengan Teknologi Periklanan dan Pemasaran
              </h1>
              <h2 className="text-md text-gray-800">
                KlikStore Marketing Solutions adalah alat pemasaran komprehensif
                untuk membantu bisnis memaksimalkan potensinya melalui platform
                e-commerce, mencapai tujuan promosi, dan menciptakan pertumbuhan
                bisnis yang berkelanjutan. Memungkinkan penjual dari semua skala
                bisnis untuk memperluas jangkauan audiens mereka, meningkatkan
                visibilitas bisnis, dan meningkatkan tingkat konversi penjualan
                mereka.
              </h2>
            </div>
            <img
              src="/images/logo.png"
              alt="logo"
              className="inline rounded-full"
              width={500}
              height={500}
            />
          </div>
        </section>
      </main>

      <footer className="bg-black p-20"></footer>
    </>
  );
};

export default Company;

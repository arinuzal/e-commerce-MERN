import { Link } from "react-router-dom";

const JoinUs = () => {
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
          <h1 className="text-6xl text-white">Mulai berjualan</h1>
          <h2 className="text-gray-300 text-center text-md w-[600px]">
            4 juta penjual membuktikan bahwa tidak pernah terlambat untuk
            memulai di KlikStore. Sukses bagi kami terukur ketika para penjual
            meraih kehidupan yang lebih baik, menjangkau lebih banyak pelanggan,
            dan memperluas usaha mereka dengan teknologi kami.
          </h2>
        </section>

        <section className="bg-white flex rounded-tl-[6rem] rounded-tr-[6rem] flex-col justify-center items-center h-full">
          <div className="space-y-8 w-[800px] pt-20">
            <h1 className="text-4xl font-bold text-center">
              Mengapa berjualan di KlikStore?
            </h1>
          </div>

          <div className="grid grid-cols-2 p-32 gap-10">
            <div>
              <h1 className="font-bold text-2xl">Gratis</h1>
              <h2 className="text-gray-800">
                Tidak ada biaya untuk memulai bisnis di marketplace KlikStore.
              </h2>
            </div>
            <div>
              <h1 className="font-bold text-2xl">
                Menggapai Seluruh Indonesia
              </h1>
              <h2 className="text-gray-800">
                Penjual dan pelanggan kami datang dari seluruh Indonesia,
                menjangkau 99% kecamatan di seluruh Indonesia
              </h2>
            </div>
            <div>
              <h1 className="font-bold text-2xl">Logistik Lengkap</h1>
              <h2 className="text-gray-800">
                Terdapat 15 mitra logistik sebagai opsi bagi para penjual dalam
                memilih logistik yang mereka sukai
              </h2>
            </div>
            <div>
              <h1 className="font-bold text-2xl">Banyak Fitur Pendukung</h1>
              <h2 className="text-gray-800">
                Terdapat banyak produk teknologi finansial dan fitur pendukung
                lainnya yang siap membantu mengembangkan toko Anda
              </h2>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-black p-20"></footer>
    </>
  );
};

export default JoinUs;

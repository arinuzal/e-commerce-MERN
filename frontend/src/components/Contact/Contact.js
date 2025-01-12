import { Link } from "react-router-dom";

const Contact = () => {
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
          <h1 className="text-6xl text-white">Kontak</h1>
          <h2 className="text-gray-300 text-center text-md w-[600px]">
            Punya pertanyaan? Cek informasi di bawah ini!
          </h2>
        </section>

        <section className="bg-white flex rounded-tl-[6rem] rounded-tr-[6rem] flex-col justify-center items-center h-full">
          <div className="space-y-8 w-[800px] pt-20">
            <h1 className="text-4xl font-bold text-center">
              Mengapa berjualan di KlikStore?
            </h1>
          </div>

          <div className="grid grid-cols-2 p-32 gap-10">
            <div className="rounded-3xl p-10 gap-4 flex flex-col justify-center items-center border border-black">
              <h1 className="font-bold text-2xl">
                Ada kendala dengan transaksi di KlikStore?
              </h1>
              <h2 className="text-gray-800">
                Jika Anda memiliki pertanyaan seputar transaksi atau membutuhkan
                bantuan lainnya, hubungi KlikStore Care di sini!
              </h2>
              <button className="bg-green-700 text-white rounded-full p-3 px-6 font-bold">
                Buka KlikStore Care
              </button>
            </div>
            <div className="rounded-3xl p-10 gap-4 flex flex-col justify-center items-center border border-black">
              <h1 className="font-bold text-2xl">
                Ingin melaporkan HAKI (Hak Kekayaan Intelektual)?
              </h1>
              <h2 className="text-gray-800">
                Upaya KlikStore dalam melindungi Kekayaan Intelektual (HAKI) dan
                memastikan keamanan serta kenyamanan di dalam ekosistem.
              </h2>
              <button className="bg-green-700 text-white rounded-full p-3 px-6 font-bold">
                Baca Selengkapnya
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-black p-20"></footer>
    </>
  );
};

export default Contact;

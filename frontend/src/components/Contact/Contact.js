import SecondNavbar from "../Navbar/SecondNavbar";

const Contact = () => {
  return (
    <>
      <header>
        <SecondNavbar />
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

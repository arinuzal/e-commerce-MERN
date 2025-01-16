import SecondNavbar from "../Navbar/SecondNavbar";

const Promo = () => {
  return (
    <>
      <header>
        <SecondNavbar />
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
              <h1 className="font-bold text-2xl">
                Diskon untuk barang elektronik
              </h1>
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

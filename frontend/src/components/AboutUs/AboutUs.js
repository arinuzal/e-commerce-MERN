import SecondNavbar from "../Navbar/SecondNavbar";

const AboutUs = () => {
  return (
    <>
      <header>
        <SecondNavbar />
      </header>

      <main>
        <section className="bg-black flex flex-col justify-center items-center h-screen gap-4">
          <h1 className="text-6xl text-white">Kisah Kami</h1>
          <h2 className="text-gray-300 text-center text-md w-[600px]">
            Kami sering dipandang sebagai perusahaan Indonesia yang melewati
            jalan yang mulus. Namun, kami selalu menganggap diri kami sebagai
            perusahaan teknologi penuh energi yang semakin kuat berjuang
            melewati berbagai tantangan sulit setiap hari.
          </h2>
        </section>

        <section className="bg-white flex rounded-tl-[6rem] rounded-tr-[6rem] flex-col justify-center items-center h-full">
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
                Bagaimana KlikStore dimulai
              </h1>
              <h2 className="text-md text-gray-800">
                KlikStore didirikan oleh Arinuzal Rama Desta. Saat itu,
                menghadapi pengalaman hidup dan tantangan yang serupa, di mana
                untuk menghentikan masalah tersebut, harus melakukan sesuatu
                untuk menghilangkan jurang pemisah antara kota besar dan kota
                kecil. Pada 17 Agustus 2024, meluncurkan KlikStore dengan misi
                pemerataan ekonomi secara digital.
              </h2>
            </div>
          </div>

          <div className="flex justify-center items-center">
            <div className="space-y-8 w-[600px]">
              <h1 className="text-4xl font-bold">
                Membangun jembatan melalui teknologi
              </h1>
              <h2 className="text-md text-gray-800">
                Pendiri kami ingin membangun perusahaan yang usianya melebihi
                pendirinya. kami mendorong pemerataan ekonomi digital dengan
                memotivasi masyarakat Indonesia untuk mulai berjualan secara
                online. Inisiatif ini dilakukan dengan membangun platform yang
                memungkinkan setiap orang dapat memulai dan menemukan apa pun,
                di mana pun.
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

export default AboutUs;

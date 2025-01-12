import { Link } from "react-router-dom";

const RegisterPage = () => {
  return (
    <div className="bg-white">
      <div className="flex justify-center items-center w-full h-screen">
        <main>
          <div className="flex justify-center items-center p-4">
            <Link to="/" className="text-4xl font-bold text-blue-800">KlikStore</Link>
          </div>
          <div className="flex justify-between items-center gap-24">
            <div className="flex justify-center items-center flex-col gap-3">
              <img
                src="/images/logo.png"
                alt="logo"
                className="object-cover mr-1 inline rounded-full"
                width={500}
                height={500}
              />
            </div>
            <form className="flex justify-center items-center flex-col bg-gray-50 w-96 h-[400px] p-4 rounded-lg shadow-cool">
              <div className="flex flex-col justify-center items-center pb-6">
                <h1 className="text-2xl font-bold">Daftar Sekarang</h1>
                <h2>
                  Sudah punya akun KlikStore?
                  <Link to="/login" className="text-green-800">
                    {" "}
                    Masuk
                  </Link>
                </h2>
              </div>
              <button className="flex justify-center items-center mb-6 w-64 text-gray-800 border border-gray-500 rounded-lg p-2 px-4 font-bold">
                <img
                  src="/images/logoGoogle.webp"
                  alt="logo"
                  className="object-cover mr-1 inline rounded-full"
                  width={20}
                  height={20}
                />
                Google
              </button>
              <div className="flex justify-center items-center gap-4 pb-6">
                <div className="w-24 h-[2px] bg-gray-300"></div>
                <span>atau</span>
                <div className="w-24 h-[2px] bg-gray-300"></div>
              </div>
              <label htmlFor="NoHp&E-mail"></label>
              <input
                type="text"
                id="NoHp&E-mail"
                name="NoHp&E-mail"
                placeholder="Nomor Hp atau E-mail"
                required
                className="border border-gray-300 rounded-lg p-2 pl-10 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></input>
              <br></br>
              <button className="mb-6 w-64 bg-green-800 text-white hover:bg-green-600 rounded-lg p-2 px-4 font-bold">
                Daftar
              </button>
              <div className="text-center text-sm">
                <h3>Dengan mendaftar, saya menyetujui</h3>
                <h3>
                  <span className="text-green-800 font-bold">
                    Syarat & Ketentuan
                  </span>{" "}
                  serta{" "}
                  <span className="text-green-800 font-bold">
                    Kebijakan Privasi KlikStore.
                  </span>
                </h3>
              </div>
            </form>
          </div>
        </main>
      </div>
      <footer>
        <div className="text-center p-6">
          <p>
            © 2025 <span className="text-blue-500 font-bold">KlikStore</span> -
            All rights reserved
          </p>
        </div>
      </footer>
    </div>
  );
};

export default RegisterPage;

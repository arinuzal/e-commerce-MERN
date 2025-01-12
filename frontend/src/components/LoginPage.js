import { Link } from "react-router-dom";

const LoginPage = () => {
  return (
    <div className="bg-white">
      <header>
        <div className="flex justify-center items-center p-10">
          <Link to="/" className="text-4xl font-bold text-blue-800">KlikStore</Link>
        </div>
      </header>
      <main>
        <div className="flex justify-center items-center gap-40">
          <form className="flex justify-center items-center flex-col bg-gray-50 w-96 h-[400px] p-4 rounded-lg shadow-cool">
            <div className="flex flex-col justify-center items-center pb-6">
              <h1 className="text-2xl font-bold">Masuk ke KlikStore</h1>
              <Link to="/register" className="text-green-800">
                {" "}
                Daftar
              </Link>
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
              Selanjutnya
            </button>
            <div className="flex justify-center items-center gap-4 pb-6">
              <div className="w-14 h-[2px] bg-gray-300"></div>
              <span className="text-sm text-gray-800">atau masuk dengan</span>
              <div className="w-14 h-[2px] bg-gray-300"></div>
            </div>
            <button className="flex justify-center items-center mb-2 w-64 text-gray-800 border border-gray-500 rounded-lg p-2 px-4 font-bold">
              <img
                src="/images/logoFacebook.webp"
                alt="logo"
                className="object-cover mr-1 inline rounded-full"
                width={20}
                height={20}
              />
              Facebook
            </button>
            <button className="flex justify-center items-center mb-2 w-64 text-gray-800 border border-gray-500 rounded-lg p-2 px-4 font-bold">
              <img
                src="/images/logoGoogle.webp"
                alt="logo"
                className="object-cover mr-1 inline rounded-full"
                width={20}
                height={20}
              />
              Google
            </button>
          </form>
        </div>
      </main>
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

export default LoginPage;

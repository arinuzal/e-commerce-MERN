import { Link } from "react-router-dom";

const ProductByCategory = () => {
  return (
    <>
      <div className="grid grid-cols-4 gap-6">
        {["Elektronik", "Fashion", "Olahraga", "Gadget"].map(
          (kategori, idx) => (
            <Link
              to={`/category/${kategori}`}
              key={idx}
              className="bg-gray-50 p-6 shadow-md rounded-lg hover:bg-blue-600 hover:text-white cursor-pointer transition duration-300"
            >
              <h1 className="text-xl font-semibold">{kategori}</h1>
            </Link>
          )
        )}
      </div>
    </>
  );
};

export default ProductByCategory;

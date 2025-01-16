import React from "react";
import { Link } from "react-router-dom";

const ProductByCategory = ({ product }) => {
  return (
    <>
      <div className="grid grid-cols-4 gap-6">
        <Link
          to={`/category/${product.category}`}
          className="bg-gray-50 p-6 shadow-md rounded-lg hover:bg-blue-600 hover:text-white cursor-pointer transition duration-300"
        >
          <h1 className="text-xl font-semibold">{product.category}</h1>
          <p>4 Products</p>
        </Link>
      </div>
    </>
  );
};

export default ProductByCategory;

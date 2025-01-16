import React from "react";
import { Link } from "react-router-dom";

const ProductById = ({ product }) => {
  return (
    <Link to={`/product/${product._id}`}>
      <div className="flex justify-center items-center">
      <img
        src={product.image}
        alt={product.name}
        width={250}
        height={250}
        />
        </div>
      <h3 className="text-lg font-bold pb-4">{product.name}</h3>
      {/* <p>{product.description}</p> */}
      <div className="absolute bottom-2">
        <p className="text-xl font-semibold text-blue-800">
          Rp.{product.price}
        </p>
      </div>
    </Link>
  );
};

export default ProductById;

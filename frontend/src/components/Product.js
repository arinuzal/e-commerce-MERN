import React from 'react';
import { Link } from 'react-router-dom';

const Product = ({ product }) => {
  return (
    <Link to={`/product/${product._id}`} className='flex  flex-col items-center' style={{ border: '1px solid #ccc', padding: '10px', margin: '10px' }}>
      <img src={product.image} alt={product.name} style={{ width: '170px', height: '150px' }} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p>Rp.{product.price}</p>
    </Link>
  );
};

export default Product;
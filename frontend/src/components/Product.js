import React from 'react';

const Product = ({ product }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px' }}>
      <img src={product.image} alt={product.name} style={{ width: '100px', height: '100px' }} />
      <h3>{product.name}</h3>
      <p>Rp.{product.price}</p>
      <p>{product.description}</p>
    </div>
  );
};

export default Product;
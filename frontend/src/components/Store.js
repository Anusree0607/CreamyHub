// frontend/src/components/Store.js

import React from 'react';
import { products } from '../productData';
import { useCart } from '../context/CartContext';

const Store = () => {
  const { addToCart } = useCart();

  return (
    <div className="store-container">
      <h2>Our Products</h2>
      <div className="product-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} className="product-image" />
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <button onClick={() => addToCart(product)} className="btn btn-primary">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Store;
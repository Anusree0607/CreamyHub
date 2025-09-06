// frontend/src/components/Cart.js

import React from 'react';
import { useCart } from '../context/CartContext';

const Cart = ({ setView }) => {
  const { cartItems, clearCart } = useCart();
  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const handleCheckout = () => {
    // In a real app, you would integrate a payment gateway here.
    // For this demo, we'll just simulate a successful order.
    alert('Thank you for your order! Your payment was successful.');
    clearCart();
    setView('store'); // Go back to store after order
  };

  return (
    <div className="cart-container">
      <h2>Your Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-items-list">
            {cartItems.map(item => (
              <li key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} />
                <span>{item.name}</span>
                <span>Qty: {item.quantity}</span>
                <span>₹{item.price * item.quantity}</span>
              </li>
            ))}
          </ul>
          <div className="cart-summary">
            <h3>Total: ₹{totalPrice}</h3>
            <button onClick={handleCheckout} className="btn btn-primary">
              Proceed to Demo Payment
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
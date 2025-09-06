// frontend/src/components/Header.js

import React from 'react';
import { useCart } from '../context/CartContext';

const Header = ({ user, setView }) => {
  const { cartItems } = useCart();
  const cartItemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  const handleLogout = () => {
    window.location.href = 'http://localhost:5000/auth/logout';
  };

  return (
    <header className="app-header">
      <div className="logo" onClick={() => setView('store')}>MilkCart</div>
      <nav>
        <span className="user-email">{user.email}</span>
        <button className="nav-button" onClick={() => setView('cart')}>
          Cart ({cartItemCount})
        </button>
        <button className="nav-button" onClick={handleLogout}>Logout</button>
      </nav>
    </header>
  );
};

export default Header;
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import io from 'socket.io-client';
// import Login from './components/Login';
// import Dashboard from './components/Dashboard';
// import './App.css';

// axios.defaults.withCredentials = true;

// function App() {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // This effect runs once when the component loads to check auth status
//   useEffect(() => {
//     const checkAuthStatus = async () => {
//       try {
//         const response = await axios.get('http://localhost:5000/auth/status');
//         setUser(response.data.user);
//       } catch (error) {
//         console.error('Error checking auth status:', error);
//         setUser(null);
//       } finally {
//         setLoading(false);
//       }
//     };
//     checkAuthStatus();
//   }, []);

//   // This effect sets up the real-time connection with Socket.IO
//   useEffect(() => {
//     const socket = io('http://localhost:5000');
//     socket.on('connect', () => {
//       console.log('Connected to WebSocket server!');
//     });
//     // You can add more socket event listeners here
//     // e.g., socket.on('notification', (data) => { ... });
    
//     // Cleanup the connection when the component unmounts
//     return () => socket.disconnect();
//   }, []);
  
//   // Decide which page to show based on the URL path
//   const path = window.location.pathname;
  
//   if(loading) {
//     return <div className="container"><h1>Loading...</h1></div>
//   }

//   let component;
//   if (path === '/dashboard') {
//     // If the user is logged in, show Dashboard, otherwise redirect to login
//     component = user ? <Dashboard user={user} /> : <Login />;
//     if (!user) window.history.pushState({}, '', '/login');
//   } else {
//     // If the user is logged in, redirect to dashboard, otherwise show Login
//     component = user ? <Dashboard user={user} /> : <Login />;
//     if (user) window.history.pushState({}, '', '/dashboard');
//   }

//   return <div>{component}</div>;
// }

// export default App;




// frontend/src/App.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Login from './components/Login';
import Store from './components/Store';
import Cart from './components/Cart';
import './App.css';

axios.defaults.withCredentials = true;

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('store'); // 'store', 'cart'

  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const response = await axios.get('http://localhost:5000/auth/status');
        setUser(response.data.user);
      } catch (error) {
        console.error('Error checking auth status:', error);
      } finally {
        setLoading(false);
      }
    };
    checkAuthStatus();
  }, []);

  if (loading) {
    return <div className="container"><h1>Loading...</h1></div>;
  }

  return (
    <CartProvider>
      <div className="App">
        {user ? (
          <>
            <Header user={user} setView={setView} />
            <main className="main-content">
              {view === 'store' && <Store />}
              {view === 'cart' && <Cart setView={setView} />}
            </main>
          </>
        ) : (
          <Login />
        )}
      </div>
    </CartProvider>
  );
}

export default App;
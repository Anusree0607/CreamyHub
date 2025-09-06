// import React, { useState } from 'react';
// import axios from 'axios';

// // Set axios to send cookies with every request
// axios.defaults.withCredentials = true;

// const Login = () => {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [isRegistering, setIsRegistering] = useState(false);
//   const [error, setError] = useState('');

//   const handleGoogleLogin = () => {
//     // Redirects to the backend Google auth route
//     window.location.href = 'http://localhost:5000/auth/google';
//   };

//   const handleFormSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     const url = isRegistering ? 'http://localhost:5000/auth/register' : 'http://localhost:5000/auth/login';
//     try {
//         const response = await axios.post(url, { username, password });
//         if(response.status === 201 || response.status === 200) {
//             // On successful login/register, the backend logs us in and we can redirect
//             window.location.href = '/dashboard';
//         }
//     } catch (err) {
//         setError(err.response?.data?.msg || 'An error occurred.');
//     }
//   };

//   return (
//     <div className="container">
//       <h1>{isRegistering ? 'Create Account' : 'Welcome Back'}</h1>
//       <p>{isRegistering ? 'Get started with a new account' : 'Sign in to continue'}</p>
      
//       {error && <p style={{color: 'red'}}>{error}</p>}

//       <form onSubmit={handleFormSubmit}>
//         <div className="form-group">
//             <label>Username</label>
//             <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />
//         </div>
//         <div className="form-group">
//             <label>Password</label>
//             <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
//         </div>
//         <button type="submit" className="btn btn-primary">
//             {isRegistering ? 'Register' : 'Login'}
//         </button>
//       </form>

//       <div className="divider">OR</div>

//       <button onClick={handleGoogleLogin} className="btn btn-google">
//         Sign in with Google
//       </button>

//       <p style={{marginTop: '20px'}}>
//         {isRegistering ? 'Already have an account?' : "Don't have an account?"}
//         <button onClick={() => setIsRegistering(!isRegistering)} style={{background: 'none', border: 'none', color: '#007bff', cursor: 'pointer', marginLeft: '5px'}}>
//             {isRegistering ? 'Login' : 'Register'}
//         </button>
//       </p>
//     </div>
//   );
// };

// export default Login;





// frontend/src/components/Login.js

import React, { useState } from 'react';
import axios from 'axios';

axios.defaults.withCredentials = true;

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');

  const handleGoogleLogin = () => {
    window.location.href = 'http://localhost:5000/auth/google';
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const url = isRegistering ? 'http://localhost:5000/auth/register' : 'http://localhost:5000/auth/login';
    try {
        await axios.post(url, { email, password });
        window.location.reload(); // Reload the page to check auth status
    } catch (err) {
        setError(err.response?.data?.msg || 'An error occurred.');
    }
  };

  return (
    <div className="container">
      <h1>{isRegistering ? 'Create Account' : 'Welcome to MilkCart'}</h1>
      <p>{isRegistering ? 'Get started with fresh products' : 'Sign in to continue'}</p>
      
      {error && <p style={{color: 'red'}}>{error}</p>}

      <form onSubmit={handleFormSubmit}>
        <div className="form-group">
            <label>Email Address</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit" className="btn btn-primary">
            {isRegistering ? 'Register' : 'Login'}
        </button>
      </form>

      <div className="divider">OR</div>

      <button onClick={handleGoogleLogin} className="btn btn-google">
        Sign in with Google
      </button>

      <p style={{marginTop: '20px'}}>
        {isRegistering ? 'Already have an account?' : "Don't have an account?"}
        <button onClick={() => setIsRegistering(!isRegistering)} style={{background: 'none', border: 'none', color: '#007bff', cursor: 'pointer', marginLeft: '5px'}}>
            {isRegistering ? 'Login' : 'Register'}
        </button>
      </p>
    </div>
  );
};

export default Login;
import React from 'react';

const Dashboard = ({ user }) => {
  const handleLogout = () => {
    // Redirects to the backend logout route
    window.location.href = 'http://localhost:5000/auth/logout';
  };

  if (!user) {
    return (
      <div className="container">
        <h1>Loading...</h1>
        <p>If you are not redirected, <a href="/login">click here to login</a>.</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Welcome, {user.username}!</h1>
      <p>You have successfully logged in.</p>
      <p>This is your dashboard. A real-time notification could appear here!</p>
      <button onClick={handleLogout} className="btn btn-logout">
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
import React from 'react';
import { useSelector } from 'react-redux';

const UserDashboard = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">User Dashboard</h1>
      {user ? (
        <div>
          <h2 className="text-xl">Welcome, {user.name}!</h2>
          <p className="mt-2">Email: {user.email}</p>
          <p className="mt-2">Role: {user.role}</p>
        </div>
      ) : (
        <p className="text-red-500">Please log in to access your dashboard.</p>
      )}
    </div>
  );
};

export default UserDashboard;
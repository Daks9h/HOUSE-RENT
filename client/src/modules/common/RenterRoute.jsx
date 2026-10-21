import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const RenterRoute = () => {
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  // Check if user is logged in AND is a Renter
  if (userInfo && userInfo.type === 'Renter') {
    return <Outlet />;
  }

  // Otherwise, redirect to login
  return <Navigate to="/login" replace />;
};

export default RenterRoute;

import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const OwnerRoute = () => {
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  // Check if user is logged in AND is an Owner
  if (userInfo && userInfo.type === 'Owner') {
    return <Outlet />;
  }

  // Otherwise, redirect to login
  return <Navigate to="/login" replace />;
};

export default OwnerRoute;

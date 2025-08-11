import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, role }) => {
  const { token: contextToken, role: userRole } = useAuth();
  const location = useLocation();

  //Get token from URL query params
  const urlParams = new URLSearchParams(window.location.search);
  const tokenFromUrl = urlParams.get("token");
  console.log("tokenFromUrl",tokenFromUrl);
  
  //Use token from either URL or AuthContext
  const token = tokenFromUrl || contextToken;
  console.log("LOGIN TOKEN::::",token);
  
  if (!token) {
    return <Navigate to="/login"  />;
  }

  // if (role && userRole !== role) {
  //   return <Navigate to="/" />;
  // }

  return children;
};

export default ProtectedRoute;

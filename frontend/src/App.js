import React from "react";
import {BrowserRouter,Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar"; 
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import CartPage from "./pages/CartPage";
import OrdersPage from "./pages/OrdersPage";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminOrdersPage from "./pages/admin/AdminOrdersPage";

function App() {
  return (
    <>
    
    <Navbar />
    
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Admin Routes */}
      <Route
        path="/admin-dashboard"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
          
        }
      />
      <Route
        path="/admin-orders"
        element={
          <ProtectedRoute>
            <AdminOrdersPage />
          </ProtectedRoute>
          
        }
      />

      {/* User Routes */}
      <Route
        path="/user-dashboard"
        element={
          <ProtectedRoute role="user">
            <UserDashboard />
          </ProtectedRoute>
          
        }
      />
      <Route
        path="/cart"
        element={
         <ProtectedRoute role="user">
           <CartPage />
         </ProtectedRoute>
         
        }
      />
      <Route
        path="/orders"
        element={
         <ProtectedRoute role="user">
           <OrdersPage />
         </ProtectedRoute>
         
        }
      />
    </Routes>
  
    </>
    
    
  );
}

export default App;

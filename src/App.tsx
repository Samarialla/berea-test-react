import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import {AnimatePresence } from "framer-motion";
import LoginPage from "./pages/Login";
import HomePage from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import { useAuth } from "./hooks/useAuth";
import Navbar from "./components/Navbar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { token } = useAuth();
  const location = useLocation();
  if (!token)
    return (
      <Navigate
        to="/login"
        state={{
          from: { pathname: location.pathname, search: location.search },
        }}
        replace
      />
    );
  return children;
}

export default function App() {
  const location = useLocation();
  const { token } = useAuth();
  return (
    <>
      {token && <Navbar />}
      <ToastContainer />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <HomePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/products/:id"
            element={
              <ProtectedRoute>
                <ProductDetail />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

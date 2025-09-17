import React, { Children, useState } from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoutes({ children }) {
  let token = localStorage.getItem("token");
  if (token) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default ProtectedRoutes;

import React from "react";
import LoginSingup from "../Pages/LoginSingup";
import { Route, Routes } from "react-router-dom";
import Login from "../Pages/Login";
import Signup from "../Pages/Signup";
import Profile from "../Pages/Profile";
import ProtectedRoutes from "../Utils/ProtectedRoutes";

function PageRoutes() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LoginSingup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoutes>
              <Profile />
            </ProtectedRoutes>
          }
        />
      </Routes>
    </>
  );
}

export default PageRoutes;

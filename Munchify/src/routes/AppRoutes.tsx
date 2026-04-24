import { Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import Landing from "../pages/LandingPage";
import Dashboard from "../pages/Dashboard";
import ProtectedRoute from "../components/ProtectedRoute";

export default function AppRoutes() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/landing"
          element={
            <ProtectedRoute role="user">
              <Landing />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute role="admin">
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}
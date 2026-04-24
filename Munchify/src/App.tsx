import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Landing from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      {/* Navbar only for protected pages */}
      <Routes>
        
        {/* public route */}
        <Route path="/" element={<Login />} />

        {/* user route */}
        <Route
          path="/landing"
          element={
            <ProtectedRoute role="user">
              <>
                <Navbar />
                <Landing />
              </>
            </ProtectedRoute>
          }
        />

        {/* admin route */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute role="admin">
              <>
                <Navbar />
                <Dashboard />
              </>
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
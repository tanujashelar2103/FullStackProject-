import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import OwnerDashboard from "./pages/OwnerDashboard";
import ProtectedRoute from "./components/ProtectedRoute";  // We'll create this

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/admin-dashboard"
          element={<ProtectedRoute allowedRoles={["ADMIN"]}><AdminDashboard /></ProtectedRoute>}
        />
        <Route
          path="/user-dashboard"
          element={<ProtectedRoute allowedRoles={["USER"]}><UserDashboard /></ProtectedRoute>}
        />
        <Route
          path="/owner-dashboard"
          element={<ProtectedRoute allowedRoles={["STORE_OWNER"]}><OwnerDashboard /></ProtectedRoute>}
        />
      </Routes>
    </Router>
  );
}

export default App;

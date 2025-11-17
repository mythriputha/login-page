// Route.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import DepartmentTable from "./DepartmentTable";
import EmployeeTable from "./EmployeeTable";
import Login from "./Login";
import UserInfo from "./UserInfo";
import Upload from "./Upload";

function AppRoutes({ token, setToken }) {
  const handleLogout = () => setToken("");

  return (
    <Router>
      {!token ? (
        <Routes>
          <Route path="/" element={<Login setToken={setToken} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      ) : (
        <div style={{ display: "flex", height: "100vh" }}>
          <Sidebar />
          <div style={{ flex: 1, padding: "20px" }}>
            <Header onLogout={handleLogout} />
            <Routes>
              <Route path="/departments" element={<DepartmentTable token={token} />} />
              <Route path="/employees" element={<EmployeeTable token={token} />} />
              <Route path="/userinfo" element={<UserInfo />} />
              <Route path="/upload" element={<Upload />} />
              <Route path="*" element={<Navigate to="/departments" />} />
            </Routes>
          </div>
        </div>
      )}
    </Router>
  );
}

export default AppRoutes;

import React, { useState } from "react";
import Sidebar from "./Sidebar";
import EmployeeTable from "./EmployeeTable";
import DepartmentTable from "./DepartmentTable";
import Header from "./Header";
import { FaBars } from "react-icons/fa";
import UserInfo from "./UserInfo";

function MainPage({ token, setToken }) {
  const [activeTab, setActiveTab] = useState("departments");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleLogout = () => setToken("");
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      {isSidebarOpen && (
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      )}

      {/* Sidebar toggle icon */}
      <div
        onClick={toggleSidebar}
        style={{
          position: "absolute",
          top: "20px",
          left: isSidebarOpen ? "240px" : "20px",
          background: "#f2f2f2",
          borderRadius: "50%",
          width: "35px",
          height: "35px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: "0 0 6px rgba(0,0,0,0.3)",
          transition: "left 0.3s ease",
          zIndex: 1000,
        }}
      >
        <FaBars />
      </div>

      {/* Main content area */}
      <div
        style={{
          flex: 1,
          padding: "20px",
          marginLeft: isSidebarOpen ? "0" : "0",
        }}
      >
        <Header onLogout={handleLogout} />

        {/* Tabs rendering */}
        {activeTab === "departments" ? (
          <DepartmentTable token={token} />
        ) : activeTab === "employees" ? (
          <EmployeeTable token={token} />
        ) : (
          <UserInfo />
        )}
      </div>
    </div>
  );
}

export default MainPage;

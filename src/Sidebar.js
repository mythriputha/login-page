// Sidebar.js
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaBars } from "react-icons/fa";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const links = [
    { path: "/departments", label: "Departments" },
    { path: "/employees", label: "Employees" },
    { path: "/userinfo", label: "User Info" },
    { path: "/upload", label: "Upload" }, // ✅ Added this line only
  ];

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar */}
      <div
        style={{
          width: isOpen ? "220px" : "0",
          background: "#f2f2f2",
          padding: isOpen ? "20px" : "0",
          overflow: "hidden",
          transition: "width 0.3s ease",
          boxShadow: isOpen ? "2px 0 5px rgba(0,0,0,0.1)" : "none",
        }}
      >
        {isOpen && (
          <>
            <h3 style={{ marginBottom: "20px", textAlign: "center" }}>Menu</h3>
            {links.map(({ path, label }) => (
              <NavLink
                key={path}
                to={path}
                style={({ isActive }) => ({
                  padding: "12px",
                  marginBottom: "8px",
                  borderRadius: "6px",
                  textDecoration: "none",
                  color: "black",
                  background: isActive ? "#d0e2ff" : "transparent",
                  borderLeft: isActive
                    ? "4px solid #007bff"
                    : "4px solid transparent",
                  fontWeight: isActive ? "bold" : "normal",
                  display: "block",
                })}
              >
                {label}
              </NavLink>
            ))}
          </>
        )}
      </div>

      {/* Hamburger + Main content */}
      <div style={{ flex: 1, padding: "10px" }}>
        <FaBars
          onClick={toggleSidebar}
          style={{ cursor: "pointer", fontSize: "22px", marginBottom: "10px" }}
        />
      </div>
    </div>
  );
}

export default Sidebar;

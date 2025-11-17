// Header.js
import React from "react";

function Header({ onLogout }) {
  return (
    <div style={{
      display: "flex",
      justifyContent: "flex-end",
      alignItems: "center",
      padding: "10px 20px",
      background: "#d0d3d4ff",
      color: "white",
      borderRadius: "4px",
      marginBottom: "15px"
    }}>
      <button
        onClick={onLogout}
        style={{
          padding: "8px 14px",
          background: "crimson",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Header;

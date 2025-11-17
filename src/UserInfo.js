import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const UserInfo = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    dob: "",
    address: "",
    city: "",
    state: "",
    country: "",
    pincode: "",
  });
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/userinfo")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) {
          setUser(data[0]);
          setUserId(data[0].id);
        }
      })
      .catch((err) => toast.error("Failed to fetch user info!"));
  }, []);

  const handleSave = async () => {
    try {
      if (userId) {
        const res = await fetch(`http://localhost:5000/api/userinfo/${userId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(user),
        });

        if (res.ok) toast.success("User info updated successfully!");
        else toast.error("Failed to update user info.");
      } else {
        const res = await fetch("http://localhost:5000/api/userinfo", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(user),
        });

        const data = await res.json();
        if (data.id) {
          setUserId(data.id);
          toast.success("User info saved successfully!");
        } else {
          toast.error("Failed to save user info.");
        }
      }
    } catch (error) {
      console.error("Save error:", error);
      toast.error("An error occurred while saving.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  return (
    <div style={{ padding: "20px" }}>
      <ToastContainer position="top-center" autoClose={2000} />
      <h2>User Information</h2>

      {Object.keys(user)
        .filter((key) => key !== "id")
        .map((key) => (
          <div key={key} style={{ marginBottom: "10px" }}>
            <label style={{ width: "120px", display: "inline-block" }}>
              {key.charAt(0).toUpperCase() + key.slice(1)}:
            </label>
            <input
              type="text"
              name={key}
              value={user[key] || ""}
              onChange={handleChange}
              style={{ padding: "5px", width: "200px" }}
            />
          </div>
        ))}

      <button
        onClick={handleSave}
        style={{
          marginTop: "10px",
          padding: "6px 12px",
          backgroundColor: "#f4f4f4",
          color: "black",
          border: "1px solid #ccc",
          borderRadius: "2px",
          cursor: "pointer",
        }}
      >
        {userId ? "Save Changes" : "Save"}
      </button>
    </div>
  );
};

export default UserInfo;

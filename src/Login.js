import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Login({ setToken }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!username.trim()) newErrors.username = "Username is required";
    if (!password.trim()) newErrors.password = "Password is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    try {
      const res = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (res.ok) {
        setToken(data.token);
        toast.success("Login successful!");
      } else {
        toast.error(data.message || "Invalid credentials");
      }
    } catch {
      toast.error("Invalid credentials");
    }
  };

  return (
    <div style={{ width: "300px", margin: "100px auto", textAlign: "center" }}>
      <ToastContainer position="top-center" autoClose={2000} />
      <h2>Login</h2>

      <div style={{ marginBottom: 10 }}>
        <input
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value.replace(/\s/g, ""))}
          style={{ width: "100%", padding: "8px" }}
        />
        {errors.username && <div style={{ color: "red", fontSize: 12 }}>{errors.username}</div>}
      </div>

      <div style={{ marginBottom: 10 }}>
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value.replace(/\s/g, ""))}
          style={{ width: "100%", padding: "8px" }}
        />
        {errors.password && <div style={{ color: "red", fontSize: 12 }}>{errors.password}</div>}
      </div>

      <button onClick={handleLogin} style={{ padding: "8px 14px" }}>Login</button>
    </div>
  );
}

export default Login;

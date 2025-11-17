// App.js
import React, { useState } from "react";
import Login from "./Login";
import AppRoutes from "./Route";

function App() {
  const [token, setToken] = useState("");

  return (
    <div>
      {!token ? (
        <Login setToken={setToken} />
      ) : (
        <AppRoutes token={token} setToken={setToken} />
      )}
    </div>
  );
}

export default App;

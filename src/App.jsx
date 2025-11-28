import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Keep user logged in on refresh
  useEffect(() => {
    const savedLogin = localStorage.getItem("studentLogin");
    if (savedLogin === "true") {
      setIsLoggedIn(true);
    }
  }, []);

  // Login function
  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "student" && password === "1234") {
      localStorage.setItem("studentLogin", "true");
      setIsLoggedIn(true);
    } else {
      alert("Invalid Username or Password");
    }
  };

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("studentLogin");
    setIsLoggedIn(false);
    setUsername("");
    setPassword("");
  };

  // ---------------- UI ----------------
  return (
    <>
      {!isLoggedIn ? (
        /* ---------- LOGIN PAGE ---------- */
        <div className="login-container">
          <h2>Student Login</h2>

          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">Login</button>
          </form>

          <p className="demo">Demo: student / 1234</p>
        </div>
      ) : (
        /* ---------- DASHBOARD ---------- */
        <div className="dashboard">
          <h1>Student Dashboard</h1>
          <p>Welcome to your portal</p>

          <ul>
            <li>Profile</li>
            <li>Attendance</li>
            <li>Marks</li>
            <li>Fee Details</li>
            <li>Certificates</li>
          </ul>

          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </>
  );
}

export default App;

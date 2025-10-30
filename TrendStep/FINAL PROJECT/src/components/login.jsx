import React, { useState, useEffect } from "react";
import "./Login.css"; // create/update this file with the CSS below
import usersData from "./Data/user.json"; // keep your existing import path

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loggedInCount, setLoggedInCount] = useState(0);

  useEffect(() => {
    if (!localStorage.getItem("users")) {
      localStorage.setItem("users", JSON.stringify(usersData));
    }
    if (!localStorage.getItem("loggedInUsers")) {
      localStorage.setItem("loggedInUsers", JSON.stringify([]));
    }
    const loggedInUsers = JSON.parse(localStorage.getItem("loggedInUsers")) || [];
    setLoggedInCount(loggedInUsers.length);

    const onStorage = () => {
      const updated = JSON.parse(localStorage.getItem("loggedInUsers")) || [];
      setLoggedInCount(updated.length);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      sessionStorage.setItem("currentUser", JSON.stringify(user));
      let loggedInUsers = JSON.parse(localStorage.getItem("loggedInUsers")) || [];
      if (!loggedInUsers.find((u) => u.username === user.username)) {
        loggedInUsers.push(user);
        localStorage.setItem("loggedInUsers", JSON.stringify(loggedInUsers));
      }
      setMessage(`Welcome, ${user.username}!`);
      setLoggedInCount(loggedInUsers.length);
    } else {
      setMessage("Invalid username or password");
    }
  };

  const handleLogout = () => {
    const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));
    sessionStorage.removeItem("currentUser");
    let loggedInUsers = JSON.parse(localStorage.getItem("loggedInUsers")) || [];
    if (currentUser) {
      loggedInUsers = loggedInUsers.filter((u) => u.username !== currentUser.username);
      localStorage.setItem("loggedInUsers", JSON.stringify(loggedInUsers));
    }
    
    setUsername("");
    setPassword("");
    setLoggedInCount(loggedInUsers.length);
  };

  const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));

  return (
    // NOTE: .login-page centers the card; keep this wrapper
    <div className="login-page">
      <div className="login-container">
        {currentUser ? (
          <div className="login-centered">
            <h2>Welcome, {currentUser.username}</h2>
            <p>Currently logged in users: {loggedInCount}</p>
            <button className="btn" onClick={handleLogout}>Logout</button>
            <p>{message}</p>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="login-centered">
            <h1>Admin Login</h1>

            <div className="input-group">
              <label>Username</label>
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn">Login</button>
            <p className="message">{message}</p>
            <p>Currently logged in users: {loggedInCount}</p>
          </form>
        )}
      </div>
    </div>
  );
}

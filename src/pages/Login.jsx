import React, { useState } from "react";
import Toast from "../components/Toast";
import "./Login.css";
import { Link, useNavigate } from "react-router";

const Login = () => {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  // Simulate login using stored user info from signup
  const handleSubmit = (e) => {
    e.preventDefault();
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      setToast({
        message: "No account found. Please register.",
        type: "error",
      });
      return;
    }

    if (
      credentials.email === savedUser.email &&
      credentials.password === savedUser.password
    ) {
      const token = generateToken();
      const expiryTime = Date.now() + 15 * 60 * 1000; // 15 mins

      localStorage.setItem(
        "ticketapp_session",
        JSON.stringify({ token, expiry: expiryTime, name: savedUser.username })
      );

      setToast({ message: "Login successful!", type: "success" });

      setTimeout(() => {
        navigate("/dashboard");
      }, 1200);
    } else {
      setToast({ message: "Invalid email or password.", type: "error" });
    }
  };

  // Generate simple random token
  const generateToken = () => {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  };

  return (
    <main className="form-container">
      <h1>Login</h1>
      <form onSubmit={handleSubmit} aria-describedby="formError">
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            value={credentials.email}
            onChange={(e) =>
              setCredentials({ ...credentials, email: e.target.value })
            }
            placeholder="example@mail.com"
            aria-required="true"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            value={credentials.password}
            onChange={(e) =>
              setCredentials({ ...credentials, password: e.target.value })
            }
            placeholder="Enter your password"
            aria-required="true"
          />
        </div>

        <button type="submit">Login</button>
        <p className="register-text">
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </form>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </main>
  );
};

export default Login;

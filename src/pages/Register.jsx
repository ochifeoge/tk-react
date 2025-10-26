import React, { useState } from "react";
import "./register.css";
import { Link, useNavigate } from "react-router";
import Toast from "../components/Toast";
const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.username.trim() || formData.username.length < 3) {
      newErrors.username = "Username must be at least 3 characters.";
    }

    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!emailPattern.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setToast({
        message: "Account Created Successfully",
        type: "success",
      });
      localStorage.setItem("user", JSON.stringify(formData));

      setFormData({ username: "", email: "", password: "" });

      navigate("/login"); // navigate to login
    }
  };

  return (
    <main className="form-container">
      <h1>Register</h1>
      <form onSubmit={handleSubmit} noValidate aria-describedby="formError">
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter your username"
            aria-required="true"
            aria-invalid={!!errors.username}
          />
          {errors.username && (
            <span className="error" role="alert">
              {errors.username}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="example@mail.com"
            aria-required="true"
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <span className="error" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            aria-required="true"
            aria-invalid={!!errors.password}
          />
          {errors.password && (
            <span className="error" role="alert">
              {errors.password}
            </span>
          )}
        </div>

        <button type="submit">Sign Up</button>
        <p className="login-text">
          Already have an account? <Link to="/login">Login</Link>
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

export default Register;

import React, { useState } from "react";
import { Link } from "react-router-dom";

const Signup = () => {
  // 1. Manage form data in a single object
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Extract the values here
  const { fullName, email, password, confirmPassword } = formData;
  // 2. Update state dynamically
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 3. Handle Form Submission
const handleSignup = async (e) => {
  e.preventDefault();
  
  if (formData.password !== formData.confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  try {
    const response = await axios.post("http://localhost:5000/register", {
      fullName: formData.fullName,
      email: formData.email,
      password: formData.password
    });
    
    alert(response.data.message);
    // Optional: Redirect to login page after success
  } catch (err) {
    alert(err.response?.data?.error || "Something went wrong");
  }
};

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div
        className="card shadow-lg p-4"
        style={{ width: "100%", maxWidth: "450px", borderRadius: "15px" }}
      >
        <div className="text-center mb-4">
          <h2 className="fw-bold text-dark">Create Account</h2>
          <p className="text-muted">Join us today! It only takes a minute.</p>
        </div>

        <form onSubmit={handleSignup}>
          {/* Full Name */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Full Name</label>
            <input
              type="text"
              name="fullName"
              className="form-control"
              placeholder="e.g. Jane Doe"
              onChange={handleChange}
              value={formData.fullName}
              required
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Email Address</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="name@example.com"
              onChange={handleChange}
              value={formData.email}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              className="form-control"
              placeholder="••••••••"
              onChange={handleChange}
              value={formData.confirmPassword}
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn btn-warning w-100 fw-bold py-2 mb-3"
          >
            Sign Up
          </button>

          <div className="text-center">
            <span className="text-muted">Already have an account? </span>
            <Link
              to="/login"
              className="text-warning fw-bold text-decoration-none"
            >
              Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;

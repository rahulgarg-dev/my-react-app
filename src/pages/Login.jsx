import React from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="phone-screen">
      <h2>Sign in to your PopX account</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <form>
        <label>Email Address</label>
        <input placeholder="Enter email address" disabled />
        <label>Password</label>
        <input placeholder="Enter password" disabled />

        <button
          type="button"
          className="btn-primary"
          onClick={() => navigate("/profile")}
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
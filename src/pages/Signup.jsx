import React from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  return (
    <div className="phone-screen">
      <h2>Create your PopX account</h2>
      <form>
        <label>Full Name</label>
        <input value="Marry Doe" disabled />
        <label>Phone Number</label>
        <input value="Marry Doe" disabled />
        <label>Email Address</label>
        <input value="Marry Doe" disabled />
        <label>Password</label>
        <input  value="Marry Doe" disabled />
        <label>Company Name</label>
        <input value="Marry Doe" disabled />

        <p>Are you an Agency?</p>
        <div className="radio-group">
          <label>
            <input type="radio" name="agency" defaultChecked /> Yes
          </label>
          <label>
            <input type="radio" name="agency" /> No
          </label>
        </div>

        <button
          type="button"
          className="btn-primary"
          onClick={() => navigate("/profile")}
        >
          Create Account
        </button>
      </form>
    </div>
  );
};

export default Signup;
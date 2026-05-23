import React, { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Signup.css";
import useSubmit from "../hooks/useSubmit";
import { useAuth } from "../hooks/useAuth";

const Signup = () => {
  const { submit, loading } = useSubmit();
  const navigate = useNavigate();

  const { isAuthenticated, login } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (isAuthenticated) {
    return <Navigate to="/home" />;
  }

  const HandleSubmit = async (e) => {
    e.preventDefault();

    const res = await submit("/auth/signup", {   // 🔥 FIXED ENDPOINT
      fullName,
      email,
      password,
    });

    if (res?.ok) {
      login({
        token: res.data?.token,
        user: res.data?.user,
      });

      toast.success("Signup successful");
      navigate("/home");
    } else {
      // 🔥 FIXED ERROR HANDLING
      toast.error(res?.error || "Signup failed");
      console.log("Signup error:", res);
    }
  };

  return (
    <form onSubmit={HandleSubmit} className="signup-form">
      <header className="form-header-block">
        <h2>Create Account</h2>
        <p className="subtitle">
          Unlock exclusive access to premium perfumes, <br />
          special offers, and early launches from Veyrano.
        </p>
      </header>

      <div className="form-group">
        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <button type="submit" disabled={loading} className="submit-btn">
        {loading ? "Creating Account..." : "Sign Up"}
      </button>

      <footer className="form-footer">
        <p>
          Already have an account?{" "}
          <Link to="/login" className="luxury-link">
            Login here
          </Link>
        </p>
      </footer>
    </form>
  );
};

export default Signup;
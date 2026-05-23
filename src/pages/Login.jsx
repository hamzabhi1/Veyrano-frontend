import React, { useState } from "react";
import "./Login.css";
import { toast } from "react-toastify";
import useSubmit from "../hooks/useSubmit";
import { useAuth } from "../hooks/useAuth";
import { Link, Navigate, useNavigate } from "react-router-dom";

const Login = () => {
  const { submit, loading } = useSubmit();
  const navigate = useNavigate();
  const { isAuthenticated, login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (isAuthenticated) {
    return <Navigate to="/home" />;
  }

  const HandleSubmit = async (e) => {
    e.preventDefault();

    const res = await submit("/auth/login", { email, password });

    if (res?.ok) {
      login({
        token: res.data?.token,
        user: res.data?.user,
      });

      toast.success("Login successful");
      navigate("/home");
    } else {
      toast.error(res?.message || "Login failed");
    }
  };

  return (
    <form className="login-container" onSubmit={HandleSubmit}>
      <h1>Login Now</h1>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <div className="forgot-wrapper">
  <span
    className="forgot-password-link"
    onClick={() => navigate("/forgot-password")}
  >
    Forgot Password?
  </span>
</div>

      <button type="submit" disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </button>

      <p className="login-footer">
        Use this page to sign in{" "}
        <Link to="/signup">Create a new account</Link>.
      </p>
    </form>
  );
};

export default Login;
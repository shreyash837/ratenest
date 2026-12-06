import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./LoginPage.css";

import { Link,useLocation } from "react-router-dom";


import { PANEL_BY_ROLE } from "../utils/roles";



function LoginPage() {
  const { user, login } = useAuth();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // if (user) return <Navigate to={HOME_BY_ROLE[user.role]} replace />;
  if (user) return <Navigate to={PANEL_BY_ROLE[user.role]} replace />;

  const submitHandler = async (e) => {
    e.preventDefault();
    if (submitting) return; // double submit block

    const { email, password } = Object.fromEntries(new FormData(e.target));
    setError("");
    setSubmitting(true);

    try {
      await login(email, password);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={submitHandler}>
        <h1 className="login-title">Login</h1>

        <input type="email" name="email" placeholder="Email" required />
        <input type="password" name="password" placeholder="Password" required />

        {error && <p className="login-error">{error}</p>}

        <button type="submit" disabled={submitting}>
          {submitting ? "Logging in..." : "Login"}
        </button>
        <p>New here? <Link to="/signup">Create an account</Link></p>
      </form>
      
    </main>
  );
}

export default LoginPage;
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { validateAddress, validateEmail, validateName, validatePassword } from "../utils/validators";
import "./SignupPage.css";

const SIGNUP_URL = "http://localhost:5000/api/auth/signup";

function SignupPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.target));
    const found = {
      name: validateName(values.name),
      email: validateEmail(values.email),
      address: validateAddress(values.address),
      password: validatePassword(values.password),
    };
    setErrors(found);
    setServerError("");

    if (Object.values(found).some(Boolean)) {
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(SIGNUP_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      navigate("/login", { state: { message: "Account created. Please sign in." } });
    } catch (error) {
      setServerError(error.message || "Signup failed. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <main className="signup-page">
      <form className="signup-card" onSubmit={handleSubmit} noValidate>
        <h1>Create account</h1>

        <input name="name" placeholder="Full name" />
        <small>{errors.name}</small>
        <input name="email" type="email" placeholder="Email" />
        <small>{errors.email}</small>
        <textarea name="address" placeholder="Address" />
        <small>{errors.address}</small>
        <input name="password" type="password" placeholder="Password" autoComplete="new-password" />
        <small>{errors.password}</small>

        {serverError && <small role="alert">{serverError}</small>}

        <button type="submit" disabled={submitting}>
          {submitting ? "Creating..." : "Sign up"}
        </button>
        <p>Already have an account? <Link to="/login">Sign in</Link></p>
      </form>
    </main>
  );
}

export default SignupPage;
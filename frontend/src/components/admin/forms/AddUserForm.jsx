import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { postToAdmin } from "../../../utils/adminApi";
import { validateAddress, validateEmail, validateName, validatePassword } from "../../../utils/validators";
import "./AdminForms.css";

function AddUserForm() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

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
    if (Object.values(found).some(Boolean)) return;

    setSubmitting(true);
    try {
      await postToAdmin("/users", { ...values, role: "USER" });
      navigate("/admin");
    } catch (error) {
      setServerError(error.message);
      setSubmitting(false);
    }
  };

  return (
    <form className="admin-form" onSubmit={handleSubmit} noValidate>
      <h1>Add Normal User</h1>

      <input name="name" placeholder="Full name" />
      <small>{errors.name}</small>
      <input name="email" type="email" placeholder="Email" />
      <small>{errors.email}</small>
      <textarea name="address" placeholder="Address" />
      <small>{errors.address}</small>
      <input name="password" type="password" placeholder="Password" autoComplete="new-password" />
      <small>{errors.password}</small>

      {serverError && <p role="alert">{serverError}</p>}
      <button type="submit" disabled={submitting}>{submitting ? "Saving..." : "Add User"}</button>
      <Link to="/admin">Cancel</Link>
    </form>
  );
}

export default AddUserForm;
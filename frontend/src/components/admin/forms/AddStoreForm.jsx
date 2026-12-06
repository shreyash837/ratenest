import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { postToAdmin } from "../../../utils/adminApi";
import { validateAddress, validateEmail, validateName, validatePassword } from "../../../utils/validators";
import "./AdminForms.css";

function AddStoreForm() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.target));
    const found = {
      ownerName: validateName(v.ownerName),
      ownerEmail: validateEmail(v.ownerEmail),
      ownerAddress: validateAddress(v.ownerAddress),
      password: validatePassword(v.password),
      storeName: validateName(v.storeName),
      storeEmail: validateEmail(v.storeEmail),
      storeAddress: validateAddress(v.storeAddress),
    };
    setErrors(found);
    setServerError("");
    if (Object.values(found).some(Boolean)) return;

    setSubmitting(true);
    try {
      await postToAdmin("/stores", {
        owner: { name: v.ownerName, email: v.ownerEmail, address: v.ownerAddress, password: v.password },
        store: { name: v.storeName, email: v.storeEmail, address: v.storeAddress },
      });
      navigate("/admin");
    } catch (error) {
      setServerError(error.message);
      setSubmitting(false);
    }
  };

  return (
    <form className="admin-form" onSubmit={handleSubmit} noValidate>
      <h1>Add Store</h1>

      <h2>Owner Details</h2>
      <input name="ownerName" placeholder="Owner name" />
      <small>{errors.ownerName}</small>
      <input name="ownerEmail" type="email" placeholder="Owner email" />
      <small>{errors.ownerEmail}</small>
      <textarea name="ownerAddress" placeholder="Owner address" />
      <small>{errors.ownerAddress}</small>
      <input name="password" type="password" placeholder="Owner password" autoComplete="new-password" />
      <small>{errors.password}</small>

      <h2>Store Details</h2>
      <input name="storeName" placeholder="Store name" />
      <small>{errors.storeName}</small>
      <input name="storeEmail" type="email" placeholder="Store email" />
      <small>{errors.storeEmail}</small>
      <textarea name="storeAddress" placeholder="Store address" />
      <small>{errors.storeAddress}</small>

      {serverError && <p role="alert">{serverError}</p>}
      <button type="submit" disabled={submitting}>{submitting ? "Saving..." : "Add Store"}</button>
      <Link to="/admin">Cancel</Link>
    </form>
  );
}

export default AddStoreForm;
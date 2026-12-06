import { useState } from "react";
import { validatePassword } from "../../utils/validators";
import "./ChangePasswordForm.css";

const PASSWORD_URL = "http://localhost:5000/api/auth/password";

function ChangePasswordForm() {
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const { currentPassword, newPassword, confirmPassword } = Object.fromEntries(new FormData(form));

    let validationError = validatePassword(newPassword);
    if (!validationError && newPassword !== confirmPassword) {
      validationError = "New passwords do not match";
    }
    if (validationError) {
      setMessage(validationError);
      return;
    }

    setSubmitting(true);
    setMessage("");

    try {
      const response = await fetch(PASSWORD_URL, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await response.json();
      setMessage(data.message);

      if (response.ok) {
        form.reset();
      }
    } catch {
      setMessage("We couldn't update your password. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="password-form" onSubmit={handleSubmit}>
      <h2>Change Password</h2>
      <input name="currentPassword" type="password" placeholder="Current password" required />
      <input name="newPassword" type="password" placeholder="New password" required />
      <input name="confirmPassword" type="password" placeholder="Confirm new password" required />
      {message && <p role="status">{message}</p>}
      <button type="submit" disabled={submitting}>Update Password</button>
    </form>
  );
}

export default ChangePasswordForm;
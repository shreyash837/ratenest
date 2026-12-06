export function validateName(value) {
  const length = value.trim().length;
  if (length < 20 || length > 60) return "Name must be 20 to 60 characters";
  return "";
}

export function validateEmail(value) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
    return "Enter a valid email address";
  }
  return "";
}

export function validateAddress(value) {
  const length = value.trim().length;
  if (length === 0 || length > 400) return "Address is required (max 400 characters)";
  return "";
}

export function validatePassword(value) {
  if (!/^(?=.*[A-Z])(?=.*[^A-Za-z0-9\s]).{8,16}$/.test(value)) {
    return "Use 8-16 characters with one uppercase letter and one special character";
  }
  return "";
}
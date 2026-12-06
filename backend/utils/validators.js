const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_PATTERN = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9\s]).{8,16}$/;

function isText(value, min, max) {
  if (typeof value !== "string") {
    return false;
  }
  const length = value.trim().length;
  return length >= min && length <= max;
}

function isEmail(value) {
  return isText(value, 3, 255) && EMAIL_PATTERN.test(value.trim());
}

export function getProfileError({ name, email, address } = {}) {
  if (!isText(name, 20, 60)) {
    return "Name must be 20 to 60 characters";
  }
  if (!isEmail(email)) {
    return "Enter a valid email address";
  }
  if (!isText(address, 1, 400)) {
    return "Address is required (max 400 characters)";
  }
  return "";
}

export function getPasswordError(password) {
  if (typeof password !== "string" || !PASSWORD_PATTERN.test(password)) {
    return "Password needs 8-16 characters, one uppercase letter and one special character";
  }
  return "";
}
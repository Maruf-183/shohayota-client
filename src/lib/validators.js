export function validateName(name) {
  if (!name.trim()) return "Please enter your name.";
  if (name.trim().length < 2) return "Name must be at least 2 characters long.";
  return null;
}

export function validateEmail(email) {
  if (!email.trim()) return "Please enter your email address.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return "Please enter a valid email address.";
  }
  return null;
}

export function validatePhotoUrl(url) {
  if (!url.trim()) return "Please add a photo URL.";
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return "Photo URL must start with http:// or https://";
    }
  } catch {
    return "Please enter a valid photo URL.";
  }
  return null;
}

export function validatePassword(password) {
  if (password.length < 6) return "Password must be at least 6 characters long.";
  if (!/[A-Z]/.test(password)) return "Password must include at least one uppercase letter.";
  if (!/[a-z]/.test(password)) return "Password must include at least one lowercase letter.";
  return null;
}
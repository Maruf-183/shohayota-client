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
function isHttpUrl(value) {
  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function validateEventForm(values) {
  const errors = {};

  if (values.title.trim().length < 5) {
    errors.title = "Title must be at least 5 characters long.";
  }
  if (values.description.trim().length < 20) {
    errors.description = "Description must be at least 20 characters long.";
  }
  if (!values.eventType) {
    errors.eventType = "Please choose an event type.";
  }
  if (!isHttpUrl(values.thumbnail)) {
    errors.thumbnail = "Please enter a valid thumbnail image URL.";
  }
  if (values.location.trim().length < 3) {
    errors.location = "Please enter the event location.";
  }
  if (!values.eventDate) {
    errors.eventDate = "Please choose the event date and time.";
  } else if (new Date(values.eventDate) <= new Date()) {
    errors.eventDate = "Event date must be in the future.";
  }

  return errors;
}
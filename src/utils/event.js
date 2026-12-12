export function todayKey() {
  // "YYYY-MM-DD" in the user's local time
  return new Date().toLocaleDateString("en-CA");
}

export function isEnded(event) {
  return event.date < todayKey();
}

export function formatDate(dateStr) {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function formatTime(timeStr) {
  const [hours, minutes] = timeStr.split(":").map(Number);
  const d = new Date();
  d.setHours(hours, minutes, 0, 0);
  return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

export function getStatus(event) {
  const taken = event.attendees.length;
  if (taken >= event.capacity) return "full";
  if (taken / event.capacity >= 0.8) return "almost-full";
  return "open";
}

export function validateEvent(form) {
  const errors = {};
  const title = form.title.trim();

  if (title.length < 3 || title.length > 80) {
    errors.title = "Title must be 3 to 80 characters.";
  }
  if (!form.category) errors.category = "Pick a category.";
  if (!form.date) {
    errors.date = "Pick a date.";
  } else if (form.date < todayKey()) {
    errors.date = "Pick a date that hasn't passed.";
  }
  if (!form.startTime) errors.startTime = "Pick a start time.";
  if (!form.location.trim()) errors.location = "Location is required.";
  if (form.description.trim().length < 20) {
    errors.description = "Description must be at least 20 characters.";
  }
  const capacity = Number(form.capacity);
  if (!Number.isInteger(capacity) || capacity < 1 || capacity > 500) {
    errors.capacity = "Capacity must be between 1 and 500.";
  }
  if (!form.organizerName.trim()) errors.organizerName = "Organizer name is required.";
  if (!form.price) errors.price = "Pick free or paid.";

  return errors;
}
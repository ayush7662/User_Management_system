export function validateUserForm({ firstName, lastName, email, department }) {
  const errors = {};

  if (!firstName || !firstName.trim()) errors.firstName = "First name is required.";
  if (!lastName || !lastName.trim()) errors.lastName = "Last name is required.";

  if (!email || !email.trim()) {
    errors.email = "Email is required.";
  } else {
    // Simple but effective email regex for client-side validation
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email.trim())) errors.email = "Invalid email format.";
  }

  if (!department || !department.trim()) errors.department = "Department is required.";

  return errors;
}


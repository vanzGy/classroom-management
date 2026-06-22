export const validateEmail = (value: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(value.toLocaleLowerCase())) {
    return "This email address is invalid.";
  }

  return "";
};

export const validatePhoneNumber = (value: string) => {
  if (!value.trim()) {
    return "Phone number is required";
  }

  // Remove spaces and dashes before checking
  const cleanedPhone = value.replace(/[\s-]/g, "");

  // Singapore phone number
  const sgPhoneRegex = /^(\+65)?[689]\d{7}$/;

  if (!sgPhoneRegex.test(cleanedPhone)) {
    return "This work contact number is invalid. Please enter Singapore phone number.";
  }

  return "";
};

export const validateRequiredString = (
  value: unknown,
  field: string,
  label: string
) => {
  if (typeof value !== "string" || value.trim().length === 0) {
    return {
      error: `${label} is required and must be a string`,
    };
  }

  return null;
};

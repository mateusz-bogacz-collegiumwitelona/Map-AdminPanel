export type PasswordRequirement = {
  label: string;
  isValid: (value: string) => boolean;
};

export const passwordRequirements: PasswordRequirement[] = [
  {
    label: "At least 8 characters",
    isValid: (value) => value.length >= 8,
  },
  {
    label: "At least one uppercase letter",
    isValid: (value) => /[A-Z]/.test(value),
  },
  {
    label: "At least one number",
    isValid: (value) => /[0-9]/.test(value),
  },
  {
    label: "At least one special character",
    isValid: (value) => /[\W_]/.test(value),
  },
];

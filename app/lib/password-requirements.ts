export type PasswordRequirement = {
  label: string;
  isValid: (value: string) => boolean;
};

export const passwordRequirements: PasswordRequirement[] = [
  {
    label: "Co najmniej 8 znaków",
    isValid: (value) => value.length >= 8,
  },
  {
    label: "Co najmniej jedna wielka litera",
    isValid: (value) => /[A-Z]/.test(value),
  },
  {
    label: "Co najmniej jedna cyfra",
    isValid: (value) => /[0-9]/.test(value),
  },
  {
    label: "Co najmniej jeden znak specjalny",
    isValid: (value) => /[\W_]/.test(value),
  },
];

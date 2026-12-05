export function validateBanReason(reason: string): string | null {
  const trimmed = reason.trim();

  if (!trimmed) {
    return "Powód blokady jest wymagany.";
  }
  if (trimmed.length < 5) {
    return "Powód blokady musi mieć co najmniej 5 znaków.";
  }
  if (trimmed.length > 500) {
    return "Powód blokady nie może przekraczać 500 znaków.";
  }

  return null;
}

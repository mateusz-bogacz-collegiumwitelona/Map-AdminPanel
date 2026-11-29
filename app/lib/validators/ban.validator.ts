const EMPTY_GUID = "00000000-0000-0000-0000-000000000000";
const MAX_BAN_DAYS = 365;

export function isValidGuid(value: string): boolean {
  const guidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return guidRegex.test(value) && value !== EMPTY_GUID;
}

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

export function validateBanDurationDays(days: number | null): string | null {
  if (days === null) {
    return null; // ban permanentny
  }
  if (!Number.isFinite(days) || days <= 0) {
    return "Czas trwania blokady musi być większy niż 0.";
  }
  if (days > MAX_BAN_DAYS) {
    return `Czas trwania blokady nie może przekraczać ${MAX_BAN_DAYS} dni.`;
  }

  return null;
}

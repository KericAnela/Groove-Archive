import type { Format } from '@/types';

export type MusicValidationValues = {
  title: string;
  artist: string;
  releaseYear: string;
  format: Format | null;
  rating: string;
  condition: string;
  image: string;
  notes: string;
};

export type MusicFormErrors = Partial<Record<keyof MusicValidationValues, string>>;

export function today(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseNumberWithComma(raw: string): number {
  return Number(raw.trim().replace(',', '.'));
}

function isValidCalendarDate(ymd: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd.trim());
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (month < 1 || month > 12 || day < 1 || day > 31) return false;

  const candidate = new Date(Date.UTC(year, month - 1, day));
  return (
    candidate.getUTCFullYear() === year &&
    candidate.getUTCMonth() === month - 1 &&
    candidate.getUTCDate() === day
  );
}

function validateReleaseYear(rawYear: string, todayDate: string): string | undefined {
  const trimmed = rawYear.trim();
  if (!trimmed) return undefined;

  // If entered as YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    if (!isValidCalendarDate(trimmed)) {
      return 'Enter a valid calendar date (YYYY-MM-DD).';
    }
    if (trimmed > todayDate) {
      return 'Date cannot be in the future.';
    }
    return undefined;
  }

  // Otherwise allow a 4-digit year
  if (!/^\d{4}$/.test(trimmed)) {
    return 'Enter a 4-digit year or YYYY-MM-DD date.';
  }

  const yearNum = Number(trimmed);
  const currentYear = Number(todayDate.slice(0, 4));
  if (yearNum < 1900 || yearNum > currentYear) {
    return `Year must be between 1900 and ${currentYear}.`;
  }

  return undefined;
}

export function validate(
  values: MusicValidationValues,
  todayDate: string = today()
): MusicFormErrors {
  const errors: MusicFormErrors = {};

  if (!values.title.trim()) {
    errors.title = 'Title is required.';
  }

  if (!values.artist.trim()) {
    errors.artist = 'Artist is required.';
  }

  if (!values.format) {
    errors.format = 'Select a format.';
  }

  const yearError = validateReleaseYear(values.releaseYear, todayDate);
  if (yearError) {
    errors.releaseYear = yearError;
  }

  // Rating
  const trimmedRating = values.rating.trim();
  if (!trimmedRating) {
    errors.rating = 'Rating is required.';
  } else {
    const parsedRating = parseNumberWithComma(trimmedRating);
    if (!Number.isFinite(parsedRating)) {
      errors.rating = 'Enter a valid number.';
    } else if (parsedRating < 0) {
      errors.rating = 'Rating cannot be negative.';
    }
  }

  // Condition
  const trimmedCondition = values.condition.trim();
  if (!trimmedCondition) {
    errors.condition = 'Select a condition.';
  } else {
    const parsedCondition = parseNumberWithComma(trimmedCondition);
    if (!Number.isFinite(parsedCondition) || parsedCondition < 0) {
      errors.condition = 'Condition must be a non-negative number.';
    }
  }

  return errors;
}
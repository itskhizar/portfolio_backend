import { ProjectStatus, InvoiceStatus, ReviewStatus } from '../enums';

/** Normalize UI/API status strings to lowercase enum values */
export function parseStatus(value: string | undefined | null): string {
  return String(value || '').trim().toLowerCase().replace(/[\s-]+/g, '_');
}

/** Convert stored enum value to uppercase for frontend display/filters */
export function toDisplayStatus(value: string | undefined | null): string {
  return parseStatus(value).toUpperCase();
}

export function toProjectStatus(value: string): ProjectStatus {
  const normalized = parseStatus(value) as ProjectStatus;
  const allowed = Object.values(ProjectStatus);
  if (!allowed.includes(normalized)) {
    return ProjectStatus.PENDING;
  }
  return normalized;
}

export function toInvoiceStatus(value: string): InvoiceStatus {
  return parseStatus(value) as InvoiceStatus;
}

export function toReviewStatus(value: string): ReviewStatus {
  return parseStatus(value) as ReviewStatus;
}

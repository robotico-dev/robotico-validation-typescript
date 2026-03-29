/**
 * Single validation finding (field path + message).
 */
export interface ValidationIssue {
  readonly path: string;
  readonly message: string;
  readonly code?: string;
}

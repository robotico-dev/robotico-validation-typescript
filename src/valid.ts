/**
 * Successful validation outcome.
 */
export type Valid<T> = Readonly<{
  valid: true;
  value: T;
}>;

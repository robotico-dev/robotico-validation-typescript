import type { Valid } from "./valid.js";

export function validOf<T>(value: T): Valid<T> {
  return { valid: true, value };
}

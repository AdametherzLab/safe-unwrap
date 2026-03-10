import type { Nullable, UnwrapError as UnwrapErrorInterface } from "./types.js";

/** Custom error thrown when unwrapping null/undefined values */
export class UnwrapError extends Error implements UnwrapErrorInterface {
  readonly name = "UnwrapError";

  constructor(
    message: string,
    public readonly context?: string,
  ) {
    super(context ? `${context}: ${message}` : message);
    Error.captureStackTrace?.(this, this.constructor);
  }
}

/**
 * Safely unwrap a nullable value, throwing with context if null/undefined
 * @param value - Value to unwrap
 * @param context - Optional description for error messages
 * @returns Non-nullable value of type T
 * @throws {UnwrapError} When value is null or undefined
 * @example
 * const user = unwrap(maybeUser, 'User loading');
 */
export function unwrap<T>(value: Nullable<T>, context?: string): NonNullable<T>;
export function unwrap<T>(value: Nullable<T>): NonNullable<T>;
export function unwrap<T>(value: Nullable<T>, context?: string): NonNullable<T> {
  if (value === null) {
    throw new UnwrapError("Expected value to be non-null", context);
  }
  if (value === undefined) {
    throw new UnwrapError("Expected value to be non-undefined", context);
  }
  return value as NonNullable<T>;
}

/**
 * Type guard assertion for non-nullable values
 * @param value - Value to validate
 * @param message - Optional error message
 * @throws {UnwrapError} When value is null/undefined
 * @example
 * function saveUser(user: User | undefined) {
 *   assertDefined(user, 'User must be defined');
 *   // user is now typed as User
 * }
 */
export function assertDefined<T>(
  value: Nullable<T>,
  message?: string,
): asserts value is NonNullable<T> {
  if (value === null || value === undefined) {
    throw new UnwrapError(
      `Expected defined value, got ${value === null ? "null" : "undefined"}`,
      message,
    );
  }
}
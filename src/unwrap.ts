import type { Nullable, UnwrapErrorInterface } from './types';
import { getUnwrapConfig } from './config';

/**
 * Custom error thrown when unwrapping null/undefined values. This is the default
 * error type used by `safe-unwrap` unless a custom `errorFactory` is provided.
 */
export class UnwrapError extends Error implements UnwrapErrorInterface {
  readonly name = "UnwrapError";

  constructor(
    message: string,
    public readonly context?: string,
  ) {
    // If context is provided, prepend it to the message for clarity.
    // Otherwise, just use the message.
    super(context ? `${context}: ${message}` : message);
    // Capture stack trace for better debugging, if available.
    Error.captureStackTrace?.(this, this.constructor);
  }
}

/**
 * Safely unwrap a nullable value, throwing with context if null/undefined.
 * This function uses the configured `errorFactory` to create the error.
 * @template T The expected non-nullable type of the value.
 * @param value - The value to unwrap.
 * @param context - An optional string providing additional context for the error message.
 * @returns The non-nullable value of type T.
 * @throws {Error | UnwrapErrorInterface} When the value is null or undefined, using the configured error factory.
 * @example
 * const user = unwrap(maybeUser, 'User loading');
 * // user is now typed as User
 */
export function unwrap<T>(value: Nullable<T>, context?: string): NonNullable<T> {
  const { errorFactory } = getUnwrapConfig();
  if (value === null) {
    throw errorFactory("Expected value to be non-null", context);
  }
  if (value === undefined) {
    throw errorFactory("Expected value to be non-undefined", context);
  }
  return value as NonNullable<T>;
}

/**
 * Type guard assertion for non-nullable values. This function uses the configured
 * `errorFactory` to create the error.
 * @template T The expected non-nullable type of the value.
 * @param value - The value to validate.
 * @param message - An optional string providing additional context for the error message.
 * @throws {Error | UnwrapErrorInterface} When the value is null or undefined, using the configured error factory.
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
    const { errorFactory } = getUnwrapConfig();
    throw errorFactory(
      `Expected defined value, got ${value === null ? "null" : "undefined"}`,
      message,
    );
  }
}

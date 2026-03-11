import type { ExpectChain, UnwrapErrorInterface } from "./types";
import { getUnwrapConfig } from "./config";

/**
 * Type guard that checks if a value is defined (not undefined).
 * Note: `null` is considered defined by this guard.
 * @param value - Value to check
 * @returns True if the value is not undefined, false otherwise
 * @example
 * const maybeString: string | undefined = getValue();
 * if (isDefined(maybeString)) {
 *   // maybeString is now string | null
 * }
 */
export function isDefined<T>(value: T): value is Exclude<T, undefined> {
  return value !== undefined;
}

/**
 * Type guard that checks if a value is non-nullable (not null or undefined).
 * @param value - Value to check
 * @returns True if the value is not null or undefined, false otherwise
 * @example
 * const maybeNumber: number | null = getValue();
 * if (isNonNull(maybeNumber)) {
 *   // maybeNumber is now number
 * }
 */
export function isNonNull<T>(value: T): value is NonNullable<T> {
  return value !== null && value !== undefined;
}

/**
 * Creates an expectation chain for safe value unwrapping with runtime checks.
 * @param value - Value to validate
 * @returns Expectation chain for type-safe assertions
 * @example
 * const user = expect(getUser()).toBeDefined('User must exist').value;
 */
export function expect<T>(value: T): ExpectChain<T> {
  return {
    value,
    toBeDefined(message?: string): asserts this is ExpectChain<NonNullable<T>> {
      if (!isNonNull(this.value)) {
        const errorMessage = `Expected value to be defined${message ? ` (${message})` : ""}, but received ${this.value}`;
        const { errorFactory } = getUnwrapConfig();
        const error = errorFactory(errorMessage, message);
        throw error;
      }
    },

    toBeNull(message?: string): asserts this is ExpectChain<null> {
      if (this.value !== null) {
        const errorMessage = `Expected value to be null${message ? ` (${message})` : ""}, but received ${this.value}`;
        const { errorFactory } = getUnwrapConfig();
        const error = errorFactory(errorMessage, message);
        throw error;
      }
    },

    toBeUndefined(message?: string): asserts this is ExpectChain<undefined> {
      if (this.value !== undefined) {
        const errorMessage = `Expected value to be undefined${message ? ` (${message})` : ""}, but received ${this.value}`;
        const { errorFactory } = getUnwrapConfig();
        const error = errorFactory(errorMessage, message);
        throw error;
      }
    },
  };
}

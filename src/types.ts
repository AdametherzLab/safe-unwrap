/**
 * Represents a value that might be null or undefined. Use this type
 * instead of `T | null | undefined` for explicit nullable handling.
 * @template T The non-nullable base type
 */
export type Nullable<T> = T | null | undefined;

/**
 * Specialized error thrown when unwrapping fails. Carries additional
 * context about where the validation failed.
 */
export interface UnwrapErrorInterface extends Error {
  /** Human-readable description of error context */
  readonly context?: string;
}

/**
 * A factory function that creates an error object. This allows users to
 * provide custom error classes or integrate with existing error handling systems.
 * @param message The primary error message.
 * @param context An optional string providing additional context for the error.
 * @returns An instance of an Error or a class implementing UnwrapErrorInterface.
 */
export type ErrorFactory = (message: string, context?: string) => Error | UnwrapErrorInterface;

/**
 * Configuration options for the safe-unwrap library.
 */
export interface UnwrapConfig {
  /**
   * A factory function to create error objects. Defaults to `UnwrapError`.
   * This allows custom error handling and integration with specific error types.
   */
  errorFactory: ErrorFactory;
}

/**
 * Chainable validation API for type-safe null checking. Methods perform
 * runtime checks and narrow the TypeScript type through type predicates.
 * @template T Current type (narrows through method calls)
 */
export interface ExpectChain<T> {
  /**
   * Current value being validated. Changes type through chain methods.
   * @example
   * const value = expect(maybeString).toBeDefined().value;
   * // value is now typed as string
   */
  readonly value: T;

  /**
   * Asserts value is non-nullable and narrows type
   * @throws {Error | UnwrapErrorInterface} If value is null/undefined
   * @example
   * expect(maybeUser).toBeDefined('User profile');
   */
  toBeDefined(message?: string): asserts this is ExpectChain<NonNullable<T>>;

  /**
   * Asserts value is exactly null and narrows type
   * @throws {Error | UnwrapErrorInterface} If value is not null
   * @example
   * expect(errorField).toBeNull('Form errors');
   */
  toBeNull(message?: string): asserts this is ExpectChain<null>;

  /**
   * Asserts value is exactly undefined and narrows type
   * @throws {Error | UnwrapErrorInterface} If value is not undefined
   * @example
   * expect(optionalProp).toBeUndefined('Component state');
   */
  toBeUndefined(message?: string): asserts this is ExpectChain<undefined>;
}

/**
 * Type guard function that throws descriptive error when value is null/undefined.
 * @template T Type being checked
 * @throws {Error | UnwrapErrorInterface} When value is null/undefined
 */
export type AssertDefinedFn<T> = (
  value: T,
  message?: string,
) => asserts value is NonNullable<T>;

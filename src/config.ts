import { UnwrapError } from './unwrap';
import type { UnwrapConfig } from './types';

/**
 * The default configuration for the safe-unwrap library.
 * Uses `UnwrapError` as the default error factory.
 */
const defaultConfig: UnwrapConfig = {
  errorFactory: (message, context) => new UnwrapError(message, context),
};

let currentConfig: UnwrapConfig = { ...defaultConfig };

/**
 * Sets the global configuration for the safe-unwrap library.
 * This allows users to customize behavior, such as providing a custom error factory.
 * @param config - The configuration object to set. Only provided properties will be updated.
 * @example
 * // Set a custom error factory
 * setUnwrapConfig({
 *   errorFactory: (message, context) => new MyCustomError(message, context)
 * });
 * @example
 * // Reset to default configuration
 * setUnwrapConfig({});
 */
export function setUnwrapConfig(config: Partial<UnwrapConfig>): void {
  currentConfig = { ...currentConfig, ...config };
}

/**
 * Retrieves the current global configuration for the safe-unwrap library.
 * @returns The current configuration object.
 */
export function getUnwrapConfig(): UnwrapConfig {
  return { ...currentConfig };
}

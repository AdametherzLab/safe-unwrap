import { unwrap, UnwrapError, assertDefined } from "./unwrap.js";
import { isDefined, isNonNull, expect } from "./guards.js";
import type { Nullable, UnwrapErrorInterface, ExpectChain, ErrorFactory, UnwrapConfig } from "./types.js";
import { setUnwrapConfig, getUnwrapConfig } from "./config.js";

export {
  unwrap,
  assertDefined,
  UnwrapError,
  isDefined,
  isNonNull,
  expect,
  setUnwrapConfig,
  getUnwrapConfig,
};

export type {
  Nullable,
  UnwrapErrorInterface,
  ExpectChain,
  ErrorFactory,
  UnwrapConfig,
};

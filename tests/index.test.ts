import { describe, it, expect, beforeEach, afterEach } from "bun:test";
import {
  unwrap,
  assertDefined,
  isDefined,
  isNonNull,
  expect as safeExpect,
  UnwrapError,
} from "../src/index";
import { setUnwrapConfig } from "../src/config";

class CustomError extends Error {
  constructor(message: string, public context?: string) {
    super(message);
    this.name = 'CustomError';
  }
}

describe("unwrap()", () => {
  it("returns value for non-nullish including falsy values", () => {
    expect(unwrap(0)).toBe(0);
    expect(unwrap(false)).toBe(false);
    expect(unwrap("")).toBe("");
    expect(unwrap({})).toEqual({});
  });

  it("throws UnwrapError with context when value is null/undefined", () => {
    expect(() => unwrap(null, "test")).toThrow(UnwrapError);
    expect(() => unwrap(undefined, "test")).toThrow(UnwrapError);

    try {
      unwrap(null, "ctx");
    } catch (error) {
      expect(error.message).toInclude("ctx");
    }
  });
});

describe("custom error handling", () => {
  const originalErrorFactory = (msg: string, ctx?: string) => new UnwrapError(msg, ctx);

  beforeEach(() => {
    setUnwrapConfig({
      errorFactory: (msg, ctx) => new CustomError(msg, ctx)
    });
  });

  afterEach(() => {
    // Reset to default UnwrapError after each test
    setUnwrapConfig({
      errorFactory: originalErrorFactory
    });
  });

  it("uses custom error class for unwrap", () => {
    expect(() => unwrap(null, 'test')).toThrow(CustomError);
    expect(() => unwrap(undefined)).toThrow(CustomError);

    try {
      unwrap(null, 'custom unwrap context');
    } catch (error) {
      expect(error).toBeInstanceOf(CustomError);
      expect((error as CustomError).context).toBe('custom unwrap context');
      expect(error.message).toInclude('Expected value to be non-null');
    }
  });

  it("uses custom error for assertDefined", () => {
    expect(() => assertDefined(null)).toThrow(CustomError);
    expect(() => assertDefined(undefined, 'ctx')).toThrow(CustomError);

    try {
      assertDefined(undefined, 'custom assert context');
    } catch (error) {
      expect(error).toBeInstanceOf(CustomError);
      expect((error as CustomError).context).toBe('custom assert context');
      expect(error.message).toInclude('Expected defined value');
    }
  });

  it("uses custom error in expect chain", () => {
    expect(() => safeExpect(null, "ctx").toBeDefined()).toThrow(CustomError);
    expect(() => safeExpect(undefined, "ctx").toBeDefined()).toThrow(CustomError);

    try {
      safeExpect(null, "context").toBeDefined();
    } catch (error) {
      expect(error).toBeInstanceOf(CustomError);
      expect((error as CustomError).context).toBe("context");
      expect(error.message).toInclude('Expected value to be defined');
    }
  });

  it('custom error factory can return any Error instance', () => {
    class AnotherCustomError extends Error { constructor(msg: string) { super(msg); this.name = 'AnotherCustomError'; } }
    setUnwrapConfig({
      errorFactory: (msg) => new AnotherCustomError(`Factory: ${msg}`)
    });

    expect(() => unwrap(null)).toThrow(AnotherCustomError);
    try {
      unwrap(null);
    } catch (error) {
      expect(error.message).toInclude('Factory: Expected value to be non-null');
    }
  });
});

describe("assertDefined()", () => {
  it("throws UnwrapError when value is null/undefined", () => {
    expect(() => assertDefined(null)).toThrow(UnwrapError);
    expect(() => assertDefined(undefined, "ctx")).toThrow(UnwrapError);

    const val = "ok" as string | undefined;
    assertDefined(val);
    expect(val).toBe("ok");
  });
});

describe("type guards", () => {
  it("isDefined and isNonNull return correct boolean predicates", () => {
    expect(isDefined(undefined)).toBeFalse();
    expect(isDefined(null)).toBeTrue(); // null is defined, just not non-null
    expect(isDefined(0)).toBeTrue();

    expect(isNonNull(undefined)).toBeFalse();
    expect(isNonNull(null)).toBeFalse();
    expect(isNonNull(0)).toBeTrue();
  });
});

describe("expect() chain", () => {
  it("toBeDefined throws with message and narrows type", () => {
    const chain = safeExpect("value");
    expect(() => chain.toBeDefined()).not.toThrow();
    expect(chain.value).toBe("value");

    expect(() => safeExpect(null, "ctx").toBeDefined()).toThrow(UnwrapError);
    expect(() => safeExpect(undefined, "ctx").toBeDefined()).toThrow(UnwrapError);

    try {
      safeExpect(null, "context").toBeDefined();
    } catch (error) {
      expect(error.message).toInclude("context");
    }
  });
});

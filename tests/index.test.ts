import { describe, it, expect } from "bun:test";
import {
  unwrap,
  assertDefined,
  isDefined,
  isNonNull,
  expect as safeExpect,
  UnwrapError,
} from "../src/index";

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
    expect(isDefined(null)).toBeTrue();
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
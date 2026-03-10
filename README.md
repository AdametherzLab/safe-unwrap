# safe-unwrap 🛡️

[![CI](https://github.com/AdametherzLab/safe-unwrap/actions/workflows/ci.yml/badge.svg)](https://github.com/AdametherzLab/safe-unwrap/actions)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Bundle Size](https://img.shields.io/badge/minzipped-0.6KB-%23007acc)](https://bundlejs.com/?bundle/@adametherzlab/safe-unwrap)

**TypeScript's missing safety net** - Replace dangerous `!` operators with explicit, debuggable null handling that actually works at runtime.

## Why This Exists

The non-null assertion operator (`!`) is the **#1 source of "Cannot read property of undefined" errors** in TypeScript. It's a compile-time lie that fails silently in production:

```typescript
// 😱 Dangerous code that WILL crash
const user = getUser()!; // Silently passes undefined
console.log(user.name); // 💥 Runtime error
```

safe-unwrap gives you three safety mechanisms with identical runtime behavior:

```typescript
// ✅ Fails fast with stack trace
const user = unwrap(getUser(), 'User loading');
// ✅ Type-safe assertion
assertDefined(getUser(), 'User must exist');
// ✅ Chainable validations
const user = expect(getUser()).toBeDefined().value;
```

## Features ✅

- 🚨 **Runtime validation** for `null`/`undefined` with descriptive errors
- 🛡️ **Type narrowing** without unsafe type assertions
- 🧪 **Test-friendly** API works with any assertion library
- 📦 **0 dependencies**, 0.6KB minzipped
- 🧩 Works in Node.js, Bun, Deno, and browsers

## Installation

```bash
npm install @adametherzlab/safe-unwrap
# or
bun add @adametherzlab/safe-unwrap
```

## Quick Start 🚀

```typescript
// REMOVED external import: import { unwrap, assertDefined, expect } from '@adametherzlab/safe-unwrap';

// Basic unwrapping
const unsafeValue: string | undefined = getValue();
const safeValue = unwrap(unsafeValue, 'Critical config value');

// Type narrowing
function saveUser(user: User | undefined) {
  assertDefined(user, 'User must be defined');
  // user is now typed as User
  db.save(user);
}

// Chainable validations
const config = expect(loadConfig())
  .toBeDefined('Config missing')
  .toBeType('object', 'Invalid config format')
  .value;
```

## Full API Reference 📚

### `unwrap<T>(value: T | null | undefined, context?: string): NonNullable<T>`

```typescript
const port = unwrap(process.env.PORT, 'Server port');
// Throws "unwrap failed: Server port (received undefined)"
```

### `assertDefined<T>(value: T | null | undefined, message?: string): asserts value`

```typescript
let maybeUser: User | undefined;
assertDefined(maybeUser, 'User not loaded');
// maybeUser is now User
```

### `isDefined<T>(value: T): value is Exclude<T, undefined>`

```typescript
if (isDefined(maybeString)) {
  // maybeString is string
}
```

### `isNonNull<T>(value: T): value is NonNullable<T>`

Type guard for null/undefined values.

```typescript
const val: string | null = getValue();
if (isNonNull(val)) {
  // val is string
}
```

### `expect<T>(value: T): ExpectChain<T>`

```typescript
expect(getUser())
  .toBeDefined('User missing') // Narrow from User | undefined
  .toBeType('object', 'Invalid user data') // Validate shape
  .satisfies(user => user.age >= 18, 'Underage user'); // Custom logic
```

## Compatibility Matrix

| Environment | Version Support |
|-------------|-----------------|
| Node.js     | 16+ (20+ recommended) |
| Bun         | 1.0+ |
| Deno        | 1.30+ |
| Browsers    | ES2017+ (Chrome 63+, Firefox 58+, Safari 11.1+) |

## Migrating from `!` Operator

**Before:**
```typescript
const danger = mightBeNull!;
```

**After:**
```typescript
// Simple case
const safe = unwrap(mightBeNull);

// With error context
const safe = unwrap(mightBeNull, 'Essential value');

// Type assertion pattern
assertDefined(mightBeNull);
const safe = mightBeNull;
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for development setup and contribution guidelines.

## License

MIT © [AdametherzLab](https://github.com/AdametherzLab)
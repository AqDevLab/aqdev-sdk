# Getting Started

`aqdev-sdk` is a lightweight TypeScript developer toolkit that provides simple, reusable utility functions.

## Features

- `normalizeString` — Normalize whitespace and string casing.
- `validateEmail` — Check whether an email address has a valid basic format.
- `slugify` — Convert text into URL-friendly slugs.
- `truncate` — Truncate strings to a specified maximum length.

## Installation

The package is not currently published to npm.

You can clone the repository and install its development dependencies:

```bash
git clone https://github.com/AqDevLab/aqdev-sdk.git
cd aqdev-sdk
npm install
```

## Usage

### normalizeString

```ts
import { normalizeString } from "aqdev-sdk";

normalizeString("  Hello   World  ");
// "Hello World"

normalizeString("  Hello   World  ", {
  lowercase: true
});
// "hello world"
```

### validateEmail

```ts
import { validateEmail } from "aqdev-sdk";

validateEmail("hello@example.com");
// true

validateEmail("invalid-email");
// false
```

### slugify

```ts
import { slugify } from "aqdev-sdk";

slugify("Hello World");
// "hello-world"

slugify("TypeScript Developer Tools");
// "typescript-developer-tools"
```

### truncate

```ts
import { truncate } from "aqdev-sdk";

truncate("Hello World", 8);
// "Hello..."

truncate("Hello World", 8, "…");
// "Hello W…"
```

## Development

Run the test suite:

```bash
npm test
```

Run TypeScript type checking:

```bash
npm run typecheck
```

Build the package:

```bash
npm run build
```

## License

This project is licensed under the MIT License.

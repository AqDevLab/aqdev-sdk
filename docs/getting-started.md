# Getting Started

Welcome to aqdev-sdk!

A lightweight TypeScript developer toolkit designed to provide simple and reusable utilities.

## Requirements

- Node.js 20 or later
- TypeScript 5 or later

## Installation

The package is currently under development and is not yet published to npm.

Once published, install it with:

```bash
npm install aqdev-sdk
```

## Available Utilities

### normalizeString

Normalize a string with configurable options.

```ts
import { normalizeString } from "aqdev-sdk";

normalizeString("  Hello World  ");
// "Hello World"

normalizeString("HELLO WORLD", {
  lowercase: true
});
// "hello world"
```

Options:

| Option | Default | Description |
|---|---|---|
| trim | true | Remove surrounding whitespace |
| lowercase | false | Convert text to lowercase |
| collapseWhitespace | true | Collapse repeated whitespace |

### validateEmail

Check whether a string has a basic email format.

```ts
import { validateEmail } from "aqdev-sdk";

validateEmail("user@example.com");
// true

validateEmail("invalid-email");
// false
```

This function checks syntax only. It does not verify whether an email address exists.

## Development

Clone the repository:

```bash
git clone https://github.com/AqDevLab/aqdev-sdk.git
cd aqdev-sdk
```

Install dependencies:

```bash
npm install
```

Run tests:

```bash
npm test
```

Run type checking:

```bash
npm run typecheck
```

Build the package:

```bash
npm run build
```

## License

MIT

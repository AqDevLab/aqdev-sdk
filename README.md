# aqdev-sdk

A lightweight TypeScript developer toolkit.

`aqdev-sdk` provides reusable utilities for building TypeScript applications, with a focus on simplicity, consistency, and developer experience.

## Features

- Lightweight and easy to integrate
- TypeScript-first with type definitions
- Reusable utility functions
- Simple and predictable API
- Designed for modern JavaScript and TypeScript projects
- - String normalization
- Basic email validation
- URL-friendly slug generation

## Installation

```bash
npm install aqdev-sdk
```

> Package publication is planned. Installation will be available once the package is published to npm.

## Usage

```ts
import { normalizeString } from "aqdev-sdk";

const result = normalizeString("  Hello World  ");

console.log(result);

import { slugify } from "aqdev-sdk";

const url = slugify("AqDev SDK 2026");

console.log(url);
// "aqdev-sdk-2026"
```

## Project Status

🚧 Under active development.

APIs and features may change before the first stable release.

## License

MIT

## Documentation

- [Getting Started](docs/getting-started.md)
- [Basic Example](examples/basic.ts)

## Development

```bash
npm install
npm test
npm run typecheck
npm run build

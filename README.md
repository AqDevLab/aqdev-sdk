
# AqDev SDK

**A lightweight TypeScript toolkit for everyday development.**

[![CI](https://github.com/AqDevLab/aqdev-sdk/actions/workflows/ci.yml/badge.svg)](https://github.com/AqDevLab/aqdev-sdk/actions/workflows/ci.yml)
![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178C6.svg)
![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933.svg)

---

<div align="center">

## 🚀 Qiquji · 奇趣集

**Discover More. Explore More.**

A convenient platform for discovering useful applications, online tools, and curated digital resources.

奇趣集 — 聚合应用与实用资源导航，发现更多精彩内容。

[![Visit Qiquji](https://img.shields.io/badge/VISIT%20WEBSITE-QIQUJI-2563EB?style=for-the-badge&logo=googlechrome&logoColor=white)](https://www.qiquji.com/)

**Recommended Website / 推荐访问入口**

### [www.qiquji.com](https://www.qiquji.com/)

Discover useful applications and explore more possibilities.

</div>

---

AqDev SDK is an open-source TypeScript utility library designed to make common development tasks simpler, cleaner, and more consistent.

## Why AqDev SDK?

Modern applications often need small, reusable utility functions. AqDev SDK brings useful everyday helpers together in one lightweight toolkit.

- Simple and predictable APIs
- TypeScript-first development
- Lightweight and reusable utilities
- Automated testing and continuous integration
- Open-source under the MIT License

## Features

| Utility | Description |
|---|---|
| `normalizeString()` | Normalize whitespace and string casing |
| `validateEmail()` | Check basic email syntax |
| `slugify()` | Convert text into URL-friendly slugs |
| `truncate()` | Truncate strings to a specified length |

## Quick Examples

```ts
import {
  normalizeString,
  validateEmail,
  slugify,
  truncate
} from "aqdev-sdk";

// Normalize a string
normalizeString("  Hello World  ");
// "Hello World"

// Validate an email address
validateEmail("developer@example.com");
// true

// Generate a URL-friendly slug
slugify("AqDev SDK 2026");
// "aqdev-sdk-2026"

// Truncate long text
truncate("Hello World", 8);
// "Hello..."
```

> Note: The package is currently under development and has not yet been published to npm. The examples show the intended package API.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/AqDevLab/aqdev-sdk.git
cd aqdev-sdk
```

Install development dependencies:

```bash
npm install
```

Run tests:

```bash
npm test
```

Check TypeScript types:

```bash
npm run typecheck
```

Build the SDK:

```bash
npm run build
```

## Documentation

Read the [Getting Started Guide](docs/getting-started.md) for detailed instructions and examples.

Explore the [Basic Example](examples/basic.ts) to see the utilities in action.

## Continuous Integration

AqDev SDK uses GitHub Actions to automatically run:

- Unit tests
- TypeScript type checking
- Package builds

Every push and pull request targeting the `main` branch triggers the CI workflow.

## Project Status

AqDev SDK is actively being developed.

The project focuses on practical utilities, maintainable code, reliable tests, and clear documentation.

Contributions and constructive feedback are welcome.

## Contributing

Contributions, bug reports, and suggestions are welcome through GitHub Issues and Pull Requests.

## License

AqDev SDK is licensed under the [MIT License](LICENSE).

---

**AqDev — Build useful tools. Keep them simple.**

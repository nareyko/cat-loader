# Contributing to Cat Loader

Thank you for your interest in contributing to Cat Loader! This document provides guidelines and instructions for contributing.

## Development Workflow

### Prerequisites

- Node.js >= 18.0.0
- npm
- Git

### Getting Started

1. Fork the repository
2. Clone your fork: `git clone <your-fork-url>`
3. Install dependencies: `npm install`
4. Create a branch for your changes: `git checkout -b feature/your-feature-name`

### Code Quality Standards

#### Linting

We use ESLint with the recommended configuration for ES2020+ modules. All code must pass linting before it can be committed.

- Run linting: `npm run lint`
- Auto-fix issues: `npm run lint:fix`

#### Formatting

We use Prettier with the following configuration:

- Line length: 120 characters
- Single quotes
- 2-space indentation
- Trailing commas (ES5)

- Format code: `npm run format`
- Check formatting: `npm run format:check`

#### Editor Configuration

We provide an `.editorconfig` file to ensure consistent editor settings across different IDEs. Most modern editors support EditorConfig automatically.

### Git Hooks

We use Husky to run git hooks automatically:

- **Pre-commit hook**: Runs ESLint and Prettier on staged files via lint-staged
- **Pre-push hook**: Runs the full test suite

These hooks ensure code quality before commits and pushes. If a hook fails, fix the issues before proceeding.

### Testing

We use Vitest for testing with the following structure:

- Unit tests: `src/__tests__/`
- Integration tests: `tests/integration/`

#### Running Tests

- Run tests once: `npm run test`
- Run tests in watch mode: `npm run test:watch`
- Run tests with coverage: `npm run test:coverage`

#### Coverage Requirements

- Statements: 80%
- Branches: 70%
- Functions: 80%
- Lines: 80%

### Making Changes

1. Make your changes in your feature branch
2. Write or update tests as needed
3. Ensure all tests pass: `npm run test`
4. Ensure linting passes: `npm run lint`
5. Ensure formatting is correct: `npm run format:check`
6. Commit your changes (hooks will run automatically)

### Commit Messages

Write clear, descriptive commit messages:

- Use the imperative mood ("Add feature" not "Added feature")
- Keep the first line under 72 characters
- Add a blank line between the subject and body if needed
- Reference issues/PRs when applicable

### Submitting Changes

1. Push your branch to your fork
2. Create a pull request targeting the main branch
3. Ensure all CI checks pass
4. Address any review feedback

## Project Structure

```
cat-loader/
├── src/              # Source code
│   └── __tests__/    # Unit tests
├── tests/            # Integration tests
│   └── integration/
├── dist/             # Build output (generated)
├── docs/             # Documentation
└── .github/          # GitHub workflows
```

## Questions?

If you have questions or need help, please open an issue or contact the maintainers.

Thank you for contributing!

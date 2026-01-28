# Timeleft Events

The application provides a way to show the past, current and upcoming events hosted by Timeleft

## Stack

- NextJS
- Shadcn/ui
- Nuqs for url state management
- Tanstack Table to handle pagination, sorting, filtering etc
- Lefthook for git hooks
- Biome for linting & formatting

## Installation

- run pnpm install
- run pnpm dev

## Contributing

- components name should use kebab-case
- make sure to allow postbuild scripts so that lefthook can install its commit hooks (mainly linting on pre-commit)

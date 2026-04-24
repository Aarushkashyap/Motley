# Architecture

## Initial Structure

Project uses Next.js App Router with a `src`-first layout for clarity and scaling.

- `src/app`
  - Route entries, root layout, and global styles.
- `src/components`
  - Reusable UI building blocks shared across features.
- `src/features`
  - Domain-oriented feature modules. Each feature can be developed and tested independently.
- `src/lib`
  - Shared utility functions and cross-feature helpers.
- `docs`
  - Project documentation (`features.md`, `architecture.md`) updated after each feature delivery.

## Notes

- TailwindCSS is configured through `tailwind.config.ts` and `postcss.config.js`.
- TypeScript path alias `@/*` maps to `src/*`.

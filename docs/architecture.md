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

## Database (Firestore)

Firebase is initialized in `src/lib/firebase.ts` through environment variables, and exports a shared Firestore instance (`db`) for the app.

### Collections

- `characters`
  - Stores canonical character profiles.
  - Suggested fields: `name`, `aliases`, `description`, `traits`, `createdAt`, `updatedAt`.
- `relations`
  - Stores graph-like links between characters.
  - Suggested fields: `fromCharacterId`, `toCharacterId`, `type`, `strength`, `notes`, `createdAt`, `updatedAt`.

### Environment Variables

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

### Security Note (MVP)

- Firestore rules are currently open for rapid prototyping in this personal project.
- Before any wider/public release, tighten rules to require authentication and least-privilege access.

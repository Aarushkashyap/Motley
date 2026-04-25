# Features

## Initial Setup

- Bootstrapped app with Next.js 14, TypeScript, TailwindCSS, and App Router.
- Added a basic homepage in `src/app/page.tsx`.
- Established initial source module folders:
  - `src/components`
  - `src/features`
  - `src/lib`

## Characters model and Firestore helpers

- `src/lib/characters.ts`
  - `Character` type with fields:
    - `id`
    - `name`
    - `description`
    - `tags` (object map)
    - `notes` (markdown string)
    - `createdAt`
  - Functions:
    - `createCharacter(input)` – creates a new document in the `characters` collection.
    - `getCharacter(id)` – fetches a single character by document id (or `null` if missing).
    - `getAllCharacters()` – returns all characters ordered by `createdAt` (newest first).

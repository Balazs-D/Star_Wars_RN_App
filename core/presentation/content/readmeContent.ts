// This file is auto-generated from README.md.
// Run: npm run sync:instructions

export const readmeContent = `# SWAPI API Showcase App

This app demonstrates clean architecture, typed API integration, reusable UI patterns, and pragmatic engineering decisions in an Expo + React Native project.

## Quick Start

1. Install dependencies:

\`\`\`bash
npm install
\`\`\`

2. Start the project:

\`\`\`bash
npx expo start
\`\`\`

3. Open the app on iOS, Android, or web from the Expo CLI menu.

## Task Summary

This project is a pragmatic Star Wars-themed React Native app built as a technical showcase within a 4–8 hour timebox.

The app connects to a Star Wars API, fetches category and entity data, and presents it in a simple, clean UI with minimal design overhead, as requested.

The implementation focuses on:

- clear architecture and maintainable code structure,
- reliable data fetching and state handling,
- reusable UI components,
- typed API integration,
- and sensible trade-offs aligned with the limited time budget.

Where scope decisions were necessary, priority was given to core functionality, code quality, maintainability, and developer experience over visual polish.

## API Decision

The original recommendation was to use \`https://swapi.dev/\` or \`https://swapi.py4e.com/api\`.

I chose to use \`https://swapi.info/\` instead because \`swapi.dev\` was not reliably available during implementation, while \`swapi.py4e.com/api\` provided a less convenient developer experience for this task.

This decision was made to ensure stable API access and efficient delivery within the given time constraints.

## Time Sheet

- **ca. 1h** – Project setup, ESLint, base architecture, and initial file-based routing.
- **ca. 45m** – Theme concept, design tokens, variables, and custom styling utilities.
- **ca. 45m** – Base reusable components.
- **ca. 1h** – API layer, query hook, domain helpers, and categories UI.
- **ca. 1h** – Dynamic category API layer, query hook, domain helpers, and category entries UI.
- **ca. 30m** – \`QueryStateBoundary\` implementation.
- **ca. 30m** – i18n implementation and refactoring.
- **ca. 1h** – Final testing, cleanup, SDK downgrade, and documentation.

## How To Use

- Open the Start tab and choose a category.
- Browse entries loaded from SWAPI.
- Use back navigation to return to the category list.
- Open the Instructions tab for project overview and setup details.
- The Instructions tab is generated from \`README.md\` via script and is not editable in the app.

## Architecture

The app is inspired by MVVM and Clean Architecture principles.

It separates concerns across:

- \`presentation\`
- \`domain\`
- \`infrastructure\`

The codebase is split into:

- \`core\` – shared building blocks and cross-cutting concerns
- \`features\` – feature-specific domain, infrastructure, and presentation logic

Feature modules encapsulate their own logic where applicable to keep responsibilities local and reduce coupling.

## Features & Decisions

- Simplified SWAPI response types containing only the fields required by the UI.
- Two-level data structure consisting of categories and category entries.
- No dedicated detail screen for individual entries within the current scope.
- Simple UI built from reusable components and consistent programmatic styling.
- Shared loading and error handling through \`QueryStateBoundary\`.
- Internationalization support via i18next.
- Environment-based API base URL configuration.

## Tech Showcase

- Expo Router for file-based navigation.
- TanStack Query for data fetching, caching, and server-state handling.
- Typed API/resource layer under \`core/infrastructure\`.
- Reusable presentation atoms, molecules, and templates.
- Localization via i18next.
- ESLint and Prettier for code quality and consistent formatting.
- Accessibility-minded components and interaction patterns.
- TypeScript for static typing and safer refactoring.

## Project Structure

\`\`\`text
app/
├── (tabs)/
└── _layout.tsx

src/
├── core/
│   ├── domain/
│   ├── infrastructure/
│   └── presentation/
│
└── features/
    ├── categories/
    └── category/

assets/
scripts/
\`\`\`

The structure is intentionally lightweight and avoids unnecessary abstraction for the scope of the challenge.

## Main Libraries Used

- **Expo SDK 54** – React Native application platform and Expo Go compatibility.
- **Expo Router** – file-based routing and navigation.
- **React Native 0.81** – mobile application framework.
- **React 19.1** – UI rendering and component model.
- **TanStack Query** – server-state management, caching, and asynchronous data fetching.
- **i18next + react-i18next** – internationalization.
- **ESLint + Prettier** – code quality and consistent formatting.

The project currently uses Expo SDK 54 because the Expo Go version used for Android testing was not compatible with the SDK 57 setup used during development.

## Trade-offs & Limitations

Due to the limited implementation time:

- SWAPI responses use simplified shared types instead of fully modeled resource schemas.
- Runtime response validation is not implemented.
- Individual entry detail screens are out of scope.
- Automated test coverage is not yet included.
- Visual design is intentionally minimal.

In a production project, runtime validation with a schema library such as Zod or Valibot would add an additional safety layer between the API and application types.

## Possible Improvements

- Unit tests for domain helpers and API logic.
- Component tests for reusable UI components.
- E2E tests for navigation and main user flows.
- Dedicated detail screens for individual SWAPI resources.
- Resource-specific API and domain types.
- Runtime API response validation.
- Improved offline and retry behavior.
- More polished loading, empty, and error states.
- Extended accessibility testing.

## Helpful Scripts

- \`npm run start\` – Start the Expo development server.
- \`npm run ios\` – Start and open the iOS target.
- \`npm run android\` – Start and open the Android target.
- \`npm run web\` – Start the web target.
- \`npm run lint\` – Run lint checks.
- \`npm run check-types\` – Run TypeScript type checks.`;

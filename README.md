# SWAPI API Showcase App

This app demonstrates clean architecture, typed API integration, and reusable UI patterns in an Expo + React Native project.

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Start the project:

```bash
npx expo start
```

3. Open the app on iOS, Android, or web from the Expo CLI menu.


## Task Summary

This project is a pragmatic Star Wars themed React Native app built as a technical showcase within a 4–8 hour timebox.  
The app connects to a Star Wars API, fetches category and entity data, and presents it in a simple, clean UI with minimal design overhead, as requested.

The implementation focuses on:
- clear architecture and maintainable code structure,
- reliable data fetching and state handling,
- reusable UI components,
- and sensible trade-offs aligned with the limited time budget.

Where scope decisions were necessary, priority was given to core functionality, code quality, and developer experience over visual polish.

## API Decision

The original recommendation was to use `https://swapi.dev/` or `https://swapi.py4e.com/api`.  
I chose to use `https://swapi.info/` instead, because `swapi.dev` was not reliably available during implementation, and `swapi.py4e.com/api` provided a weaker developer experience (less clear documentation and less practical usability for this project).

This decision was made to ensure stable API access and efficient delivery within the given time constraints.

## Time Sheet (5 Hours in total)

- ca. 1h - Project setup, ESLint, base architecture, and initial custom file-based routing.
- ca. 45m - Theme concept, design tokens, variables, and custom style hook.
- ca. 45m - Base reusable components.
- ca. 1h - API layer, query hook, domain helper functions, and categories UI.
- ca. 1h - Dynamic category API layer, hook, domain helper functions, and category items UI.
- ca. 30m - `QueryStateBoundary` implementation.
- ca. 30m - i18n implementation and refactoring.
- ca. 1h - Final testing, cleanup, SDK downgrade and documentation.

## How To Use

- Open the Start tab and choose a category.
- Browse category entries loaded from SWAPI.
- Use back navigation to return to category list.
- Open the Instructions tab for project overview and setup details.
- Instructions tab is generated via script from the `README.md` file and is not editable in the app.

## Architecture

- The app is inspired by MVVM and Clean Architecture principles.
- It separates concerns across `presentation`, `domain`, and `infrastructure` layers.
- The codebase is split into `core` (shared building blocks) and `features` (feature-specific logic).
- Feature modules encapsulate their own domain and infrastructure/presentation concerns where applicable.

## Features & Decisions

- Simplified response types for SWAPI API to only include relevant fields for the app.
- 2 level data structure: categories and entries, with entries nested under categories. No Details screen for category entries, only for individual entry details.
- Simply designed UI with reusable components and consistent, programmatic styling.

## Tech Showcase

- Expo Router for file-based navigation.
- TanStack Query for data fetching and caching.
- Typed API/resource layer under `core/infrastructure`.
- Reusable presentation atoms, molecules, and templates.
- Localization via i18next.
- Import rules and linting via `eslint-config` package.
- Accessibility optimizations for WCAG 2.1.

## Main Libraries Used (not fully exhaustive)

- Expo SDK 54 – used for the React Native application setup and Expo Go compatibility on Android.
- Expo Router – file-based routing and navigation.
- React Native 0.81 – core mobile application framework.
- React 19.1 – UI rendering and component model.
- TanStack Query – server-state management, caching, and asynchronous data fetching.
- i18next + react-i18next – internationalization and translated UI content.
- ESLint + Prettier – code quality and consistent formatting.

The project currently uses Expo SDK 54 because the Expo Go version used for Android testing is not compatible with the SDK 57 setup used during development.

## Possible Improvements
- Unit Tests
- E2E Tests

## Helpful Scripts

- `npm run start` - Start Expo dev server.
- `npm run ios` - Start and open iOS target.
- `npm run android` - Start and open Android target.
- `npm run web` - Start web target.
- `npm run lint` - Run lint checks.
- `npm run check-types` - Run TypeScript checks.

# @carefully-built/google-calendar

Google Calendar events client and Next.js route handlers for SaaS apps.

## Install

```bash
bun add @carefully-built/google-calendar
```

For local development in an app inside the same parent workspace, use the packed tarball or workspace link already used by the consuming app.

## Import Paths

- `@carefully-built/google-calendar`
- `@carefully-built/google-calendar/routes`

## Helper Usage

```ts
import { createGoogleCalendarEvent } from '@carefully-built/google-calendar';
```

Helpers in this package:

- `createGoogleCalendarEvent`
- `createGoogleCalendarEventsGetHandler`
- `createGoogleCalendarSyncDeleteHandler`
- `createGoogleCalendarSyncPostHandler`
- `deleteGoogleCalendarEvent`
- `listGoogleCalendarEvents`
- `resolveGoogleCalendarPreferences`

## Types And Schemas

- `GoogleCalendarAccessTokenResult`
- `GoogleCalendarEventListItem`
- `GoogleCalendarIntegrationPreferences`
- `GoogleCalendarPreferences`
- `GoogleCalendarRouteOptions`
- `GoogleCalendarRouteSession`


## API Catalog

| Export | Kind | Source |
|---|---|---|
| `createGoogleCalendarEvent` | Helper | `packages/google-calendar/src/index.ts` |
| `createGoogleCalendarEventsGetHandler` | Helper | `packages/google-calendar/src/routes.ts` |
| `createGoogleCalendarSyncDeleteHandler` | Helper | `packages/google-calendar/src/routes.ts` |
| `createGoogleCalendarSyncPostHandler` | Helper | `packages/google-calendar/src/routes.ts` |
| `deleteGoogleCalendarEvent` | Helper | `packages/google-calendar/src/index.ts` |
| `listGoogleCalendarEvents` | Helper | `packages/google-calendar/src/index.ts` |
| `resolveGoogleCalendarPreferences` | Helper | `packages/google-calendar/src/index.ts` |
| `GoogleCalendarAccessTokenResult` | Type | `packages/google-calendar/src/routes.ts` |
| `GoogleCalendarEventListItem` | Type | `packages/google-calendar/src/index.ts` |
| `GoogleCalendarIntegrationPreferences` | Type | `packages/google-calendar/src/index.ts` |
| `GoogleCalendarPreferences` | Type | `packages/google-calendar/src/index.ts` |
| `GoogleCalendarRouteOptions` | Type | `packages/google-calendar/src/routes.ts` |
| `GoogleCalendarRouteSession` | Type | `packages/google-calendar/src/routes.ts` |


## Consumer Responsibilities

- Provide the app-specific data, copy, routing, and mutation/query adapters.
- Keep domain-specific business rules in the consuming app.
- Pass design-system compatible classes/components where a package exposes slots.

## Package Responsibilities

- Own reusable SaaS behavior and presentation.
- Stay free of Immobiliare-specific domain concepts.
- Keep exported APIs documented here when they change.

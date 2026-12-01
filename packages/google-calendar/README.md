# @carefully-built/google-calendar

Google Calendar for SaaS apps: a small client for the events of the user's primary calendar, and the Next.js route
handlers the agenda of `@carefully-built/agenda` calls.

The package never deals with OAuth: the app hands it an access token (for example from WorkOS Pipes, with
`getWorkOSPipesAccessToken` of `@carefully-built/workos/server`).

## Client

```ts
import {
  createGoogleCalendarEvent,
  deleteGoogleCalendarEvent,
  listGoogleCalendarEvents,
  resolveGoogleCalendarPreferences,
} from '@carefully-built/google-calendar';

const events = await listGoogleCalendarEvents({ accessToken, start, end }); // ISO dates
const { id } = await createGoogleCalendarEvent({ accessToken, title, startAt, endAt, timeZone, allDay: false });
await deleteGoogleCalendarEvent({ accessToken, eventId: id }); // an event already gone is fine
```

`resolveGoogleCalendarPreferences` fills in the defaults of the two switches a user has: show the events of Google in
the agenda, and copy to Google the events made in the app.

## Route handlers

```ts
// app/api/integrations/google-calendar/events/route.ts
import { createGoogleCalendarEventsGetHandler } from '@carefully-built/google-calendar/routes';

export const GET = createGoogleCalendarEventsGetHandler({ getSession, getAccessToken });
```

```ts
// app/api/integrations/google-calendar/sync/route.ts
import {
  createGoogleCalendarSyncDeleteHandler,
  createGoogleCalendarSyncPostHandler,
} from '@carefully-built/google-calendar/routes';

const options = { getSession, getAccessToken };
export const POST = createGoogleCalendarSyncPostHandler(options);
export const DELETE = createGoogleCalendarSyncDeleteHandler(options);
```

- `getSession` returns the signed-in user (`{ user: { id }, organizationId }`) or nothing: without a user the routes
  answer 401.
- `getAccessToken` returns `{ accessToken }`, or `{ accessToken: null, error }` when the user has not connected Google:
  the events route then answers an empty list with `connectionError`, the sync routes 409.

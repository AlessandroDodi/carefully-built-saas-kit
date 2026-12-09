# Carefully Built SaaS Kit

Reusable packages for building B2B SaaS apps with React, Next.js, Convex, WorkOS, and strongly typed CRUD/resource patterns.

The goal of this repo is to collect the boring-but-important SaaS building blocks once, keep them polished, and reuse them across projects instead of rebuilding tables, filters, organization flows, CRUD screens, and dashboard shells every time.

## Packages

| Package | Version | Purpose |
|---|---:|---|
| [`@carefully-built/agenda`](./docs/packages/agenda.md) | 0.1.17 | Reusable agenda helpers, activity lists, time utilities, and activity type primitives for SaaS apps. |
| [`@carefully-built/app-shell`](./docs/packages/app-shell.md) | 0.1.15 | Reusable dashboard shell primitives for Carefully Built SaaS apps. |
| [`@carefully-built/association-picker`](./docs/packages/association-picker.md) | 0.1.3 | Reusable entity association picker for multitenant SaaS apps. |
| [`@carefully-built/audio`](./docs/packages/audio.md) | 0.1.0 | Audio players for Carefully Built SaaS apps: a waveform player coloured by who is speaking. |
| [`@carefully-built/auth-pages`](./docs/packages/auth-pages.md) | 0.1.15 | Reusable SaaS auth pages, layouts, legal consent, and form presentation for Carefully Built apps. |
| [`@carefully-built/automations`](./docs/packages/automations.md) | 0.1.3 | Reusable automation builder primitives, canvas, options, and draft validation for SaaS apps. |
| [`@carefully-built/charts`](./docs/packages/charts.md) | 0.1.10 | Reusable chart widgets, cards, and legends for Carefully Built SaaS apps. |
| [`@carefully-built/cli`](./docs/packages/cli.md) | 0.1.5 | Add Carefully Built SaaS components to apps as editable source, with package imports when you want managed upgrades. |
| [`@carefully-built/convex-crud`](./docs/packages/convex-crud.md) | 0.1.15 | Reusable Convex CRUD audit, archive, and organization-record helpers. |
| [`@carefully-built/convex-multitenant`](./docs/packages/convex-multitenant.md) | 0.1.2 | Reusable Convex multitenant guards and organization-scoped lookup helpers. |
| [`@carefully-built/convex-platform`](./docs/packages/convex-platform.md) | 0.1.7 | Reusable Convex SaaS platform helpers for org-scoped CRUD, entity associations, and multitenant apps. |
| [`@carefully-built/convex-workos`](./docs/packages/convex-workos.md) | 0.1.3 | Reusable Convex helpers for syncing WorkOS users across base and organization-scoped records. |
| [`@carefully-built/crud`](./docs/packages/crud.md) | 0.1.10 | Config-driven CRUD table and form helpers for Carefully Built SaaS apps. |
| [`@carefully-built/custom-fields`](./docs/packages/custom-fields.md) | 0.1.4 | Reusable custom-field options, form mapping, payload building, and display helpers for SaaS apps. |
| [`@carefully-built/elevenlabs`](./docs/packages/elevenlabs.md) | 0.1.7 | Typed, fetch-only client for ElevenLabs Agents (outbound calls, phone numbers, conversations) and post-call webhook verification. |
| [`@carefully-built/elevenlabs-react`](./docs/packages/elevenlabs-react.md) | 0.1.4 | React hook for talking to an ElevenLabs agent from the browser (microphone, WebRTC), with the token fetched from your own backend. |
| [`@carefully-built/files`](./docs/packages/files.md) | 0.1.14 | Reusable file and document UI primitives, previews, filters, and association helpers for SaaS apps. |
| [`@carefully-built/forms`](./docs/packages/forms.md) | 0.1.20 | Reusable React Hook Form fields and schema-driven form helpers for Carefully Built SaaS apps. |
| [`@carefully-built/gmail`](./docs/packages/gmail.md) | 0.1.1 | Reusable Gmail API client and message preview helpers for SaaS apps. |
| [`@carefully-built/google-calendar`](./docs/packages/google-calendar.md) | 0.1.0 | Google Calendar events client and Next.js route handlers for SaaS apps. |
| [`@carefully-built/import-export`](./docs/packages/imports.md) | 0.1.8 | Reusable tabular import/export for SaaS apps: CSV and Excel import with column mapping, dedupe and preview, CSV export. |
| [`@carefully-built/kanban`](./docs/packages/kanban.md) | 0.1.4 | Reusable Kanban board and card primitives for SaaS pipelines. |
| [`@carefully-built/legal-ui`](./docs/packages/legal-ui.md) | 0.1.3 | Reusable legal document renderer for Carefully Built SaaS apps. |
| [`@carefully-built/maps-ui`](./docs/packages/maps-ui.md) | 0.1.6 | Reusable Google Maps UI, map themes, and attribution helpers for Carefully Built apps. |
| [`@carefully-built/notes`](./docs/packages/notes.md) | 0.1.5 | Reusable notes cards, grids, helpers, and editor shell pieces for SaaS apps. |
| [`@carefully-built/notifications`](./docs/packages/notifications.md) | 0.1.5 | Reusable notification center UI for Carefully Built SaaS apps. |
| [`@carefully-built/organizations`](./docs/packages/organizations.md) | 0.1.1 | B2B organization management UI: members roster, role assignment, invite flow, and seat/license billing — presentational, data-via-props. |
| [`@carefully-built/resource-kit`](./docs/packages/resource-kit.md) | 0.1.8 | Reusable resource-page state helpers for CRUD SaaS surfaces. |
| [`@carefully-built/rich-text`](./docs/packages/rich-text.md) | 0.1.3 | Reusable rich text editor, renderer, AI action affordances, and serialization helpers for SaaS apps. |
| [`@carefully-built/saas-kit`](./docs/packages/saas-kit.md) | 0.1.66 | One-install Carefully Built SaaS Kit package for React, Next.js, Convex, WorkOS, and editable SaaS components. |
| [`@carefully-built/search`](./docs/packages/search.md) | 0.1.8 | Reusable fuzzy search and ranking helpers for Carefully Built SaaS apps. |
| [`@carefully-built/settings-ui`](./docs/packages/settings-ui.md) | 0.1.15 | Reusable SaaS settings tabs, section cards, and settings metrics for Carefully Built apps. |
| [`@carefully-built/superadmin`](./docs/packages/superadmin.md) | 0.1.20 | Reusable superadmin UI for Carefully Built SaaS apps. |
| [`@carefully-built/theme`](./docs/packages/theme.md) | 0.1.13 | Tailwind v4 design tokens, color presets, and third-party widget styles for Carefully Built apps. |
| [`@carefully-built/theme-ui`](./docs/packages/theme-ui.md) | 0.1.5 | Reusable SaaS theme, map theme, color, and shape selectors for Carefully Built apps. |
| [`@carefully-built/ui`](./docs/packages/ui.md) | 0.1.32 | Reusable React UI primitives and data-display components for Carefully Built SaaS apps. |
| [`@carefully-built/user-picker`](./docs/packages/user-picker.md) | 0.1.2 | Reusable user picker for SaaS forms. |
| [`@carefully-built/widgets`](./docs/packages/widgets.md) | 0.1.7 | Reusable SaaS dashboard and detail widgets for Carefully Built apps. |
| [`@carefully-built/workos`](./docs/packages/workos.md) | 0.1.12 | Reusable WorkOS organization creation and organization logo primitives for SaaS apps. |

## Documentation

- [Package docs](./docs/packages/README.md)
- [Component catalog](./docs/components/README.md)
- [Full API catalog](./docs/api.md)

Every exported component/helper should be discoverable from the generated docs. Package docs explain import paths, basic usage, exported API, consumer responsibilities, and package responsibilities.

## Development

```bash
bun install
bun run docs
bun run typecheck
bun run build
```

Packages are designed to be published publicly, but can also be consumed locally with file/tarball dependencies while they are under active development.

## Maintenance Rules

- Keep app/domain behavior in the consuming app.
- Move reusable SaaS platform behavior into these packages.
- Run `bun run docs` after adding or renaming exports.
- Update package READMEs manually when behavior, constraints, or required adapters change.

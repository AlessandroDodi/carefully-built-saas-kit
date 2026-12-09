/**
 * Server-safe entry: plain functions with no React state, importable from Server Components.
 *
 * The root entry is a `'use client'` module, so on the server every value it exports (`cn`
 * included) is a client reference: a Server Component that CALLS one crashes with "Attempted to
 * call cn() from the server but cn is on the client". Kit components that can render on the
 * server (layouts, badges, widgets...) import these from `@carefully-built/ui/utils`.
 */
export * from './utils/cn';
export * from './utils/date-display';
export * from './utils/search';
export * from './locale/kit-texts-core';

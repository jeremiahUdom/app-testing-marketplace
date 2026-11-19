# Supabase clients, cookies, and route protection

## Server client and cookies

`lib/supabase/server.ts` creates the Supabase client used by Server Actions,
route handlers, and Server Components. It receives Next.js's cookie store,
gives its cookies to Supabase, and lets Supabase write cookie changes back to
that store.

This client is used by the email actions, Google callback, dashboard, and
logout action. Supabase chooses the session-cookie names and values; TMA does
not create its own session cookie.

`lib/supabase/client.ts` creates a browser client, but the authentication flows
documented here use the server client above.

## Session refresh and proxy protection

`proxy.ts` runs `updateSession()` from `lib/supabase/proxy.ts` on matched
requests. Static Next.js files, image routes, the favicon, and listed image
extensions are excluded.

`updateSession()` creates a request client and calls `getClaims()` immediately.
When Supabase returns updated cookies, the proxy copies them to the forwarded
request and browser response. This keeps the request and browser session in
step.

```mermaid
flowchart TD
    A[Browser request] --> B[proxy.ts]
    B --> C[updateSession]
    C --> D[Supabase getClaims]
    D --> E{Claims found?}
    E -->|Yes| F[Return refreshed cookies and continue]
    E -->|No, public route| G[Continue without session]
    E -->|No, other route| H[Redirect to /login]
```

The proxy allows these paths without Supabase claims:

- `/login`
- `/signup`
- `/forgot-password`
- `/reset-password`
- `/resend-confirmation`
- `/auth` and every path below it, including `/auth/confirm`,
  `/auth/callback`, and `/auth/error`

Every other matched route redirects to `/login` when `getClaims()` finds no
user.

## Dashboard checks

The proxy is the first check. `app/dashboard/layout.tsx` is a second check for
every dashboard child page. It creates the server client, calls `getUser()`,
and redirects to `/login` when Supabase returns no user. When a user is found,
it loads the display profile and renders the dashboard layout.

`app/dashboard/page.tsx` repeats `getUser()` before rendering the home page.
Dashboard access therefore needs both a request that passes the proxy and a user
returned by Supabase on the server.

```mermaid
flowchart TD
    A[Request dashboard route] --> B[Proxy getClaims]
    B --> C{Claims found?}
    C -->|No| D[/login]
    C -->|Yes| E[Dashboard layout getUser]
    E --> F{User found?}
    F -->|No| D
    F -->|Yes| G[Render dashboard]
```

`/reset-password` is public at the proxy level so the recovery page can open.
That does not grant password-change access. The update action calls `getUser()`
before `updateUser()`, so it rejects a missing or expired Supabase session.

# TMA Supabase authentication

This documentation describes the Supabase authentication code currently used by
TMA. It covers only the Supabase implementation.

```mermaid
flowchart LR
    A[Public auth page] --> B[Server Action or route handler]
    B --> C[Supabase Auth]
    C --> D[Supabase session cookies]
    D --> E[Proxy and dashboard checks]
    E --> F[Dashboard]
```

## Read by topic

- [Email and password](./email-password.md): signup, confirmation, login,
  logout, password recovery, and password update.
- [Google OAuth](./google-oauth.md): Google sign-in, callback, and session
  exchange.
- [Sessions and route protection](./session-management.md): clients, cookies,
  session refresh, public routes, and dashboard checks.

## Main files

| File | Responsibility |
| --- | --- |
| `lib/supabase/server.ts` | Creates the cookie-aware server Supabase client. |
| `lib/supabase/proxy.ts` | Refreshes or validates a session for proxy-handled requests. |
| `proxy.ts` | Runs `updateSession` for most routes. |
| `app/auth/confirm/route.ts` | Verifies email-link tokens. |
| `app/auth/callback/route.ts` | Exchanges a Google authorization code for a session. |
| `app/dashboard/layout.tsx` | Blocks dashboard rendering when Supabase returns no user. |

## Known Issues and Limitations

### Email-link format cannot be confirmed from this repository

`app/auth/confirm/route.ts` only accepts links that contain both `token_hash`
and `type`, then calls `supabase.auth.verifyOtp()`.

The repository does not contain the Supabase email templates or project redirect
settings. The signup, resend, and recovery actions set a redirect URL, but that
does not show what query values the live email link will have. The source alone
cannot prove that a clicked link reaches
`/auth/confirm?token_hash=...&type=...`.

If the live link uses another format, the route sends the user to
`/auth/error?code=missing_parameters`. Email confirmation and password recovery
will not finish.

Affected files: `app/auth/confirm/route.ts`,
`features/auth/actions/signup.ts`,
`features/auth/actions/resend-confirmation.ts`, and
`features/auth/actions/forgot-password.ts`.

### Password update can show an error after changing the password

`features/auth/actions/update-password.ts` calls Next.js `redirect()` inside a
broad `try/catch`. A redirect ends the request by throwing a special signal.
The catch can intercept that signal after `supabase.auth.updateUser()` succeeds
and return the generic error state instead.

The user can see an error even though the password was updated, rather than
being sent to `/login?password_updated=true`. The form's success panel is also
not used because the action attempts a redirect instead of returning success.

### Required live Supabase settings are not stored here

The application expects `NEXT_PUBLIC_SUPABASE_URL`,
`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `NEXT_PUBLIC_BASE_URL`. It also
depends on Supabase allowing the confirmation, recovery, and Google callback
URLs, and on the Google provider being enabled in Supabase. Those settings are
not available in the tracked source.

An incorrect value or unapproved redirect URL can make signup, recovery, or
Google sign-in fail or reach the generic error page.

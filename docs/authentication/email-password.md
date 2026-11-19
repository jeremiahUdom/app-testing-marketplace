# Email and password flows

`features/auth/components/auth-form.tsx` is the shared email/password form. It
uses React `useActionState` to submit Next.js Server Actions and show their
returned messages. `app/(auth)/signup/page.tsx` renders it for signup;
`app/(auth)/login/page.tsx` renders it for login.

## Signup

1. The user submits `/signup`.
2. `features/auth/actions/signup.ts` validates with
   `features/auth/schemas/signup-schema.ts`. The password needs at least eight
   characters, lowercase, uppercase, number, and symbol characters.
3. The action creates the server client with `lib/supabase/server.ts` and calls
   `supabase.auth.signUp()`.
4. It passes `${NEXT_PUBLIC_BASE_URL}/auth/confirm` as the email redirect URL.
5. On success it shows
   `features/auth/components/email-confirmation-message.tsx`; errors stay on
   the form.

```mermaid
flowchart TD
    A[Submit signup form] --> B[signup.ts]
    B --> C{Values valid?}
    C -->|No| D[Show field errors]
    C -->|Yes| E[Supabase signUp]
    E --> F{Supabase error?}
    F -->|Yes| G[Show signup error]
    F -->|No| H[Show check-email message]
```

## Email confirmation and resend

`app/auth/confirm/route.ts` reads `token_hash` and `type` from the link. It
only supports `signup`, `email`, and `recovery`. It creates the server client
and calls `verifyOtp()`.

- A verified `signup` or `email` link redirects to `/dashboard`.
- A verified `recovery` link redirects to `/reset-password`.
- Missing, unsupported, or failed links redirect to `/auth/error`.

`app/auth/error/page.tsx` displays a fixed message selected from
`features/auth/constants/error-content.ts`.

```mermaid
flowchart TD
    A[Open email link] --> B["/auth/confirm"]
    B --> C{token_hash and type present?}
    C -->|No| D["/auth/error"]
    C -->|Yes| E{Supported type?}
    E -->|No| D
    E -->|Yes| F[Supabase verifyOtp]
    F --> G{Verified?}
    G -->|No| D
    G -->|signup or email| H["/dashboard"]
    G -->|recovery| I["/reset-password"]
```

`app/(auth)/resend-confirmation/page.tsx` renders
`features/auth/components/resend-confirmation-form.tsx`. Its action,
`features/auth/actions/resend-confirmation.ts`, validates with
`features/auth/schemas/resend-confirmation.ts` then calls
`supabase.auth.resend({ type: "signup" })`. For valid input it always returns
the same success message; Supabase failures are logged, not displayed.

The live email-link format is not in the repository. See
[Known Issues and Limitations](./README.md#known-issues-and-limitations).

## Login and logout

1. The user submits `/login`.
2. `features/auth/actions/login.ts` validates with
   `features/auth/schemas/login-schema.ts` and calls `signInWithPassword()`.
3. On success Supabase supplies cookie updates through `lib/supabase/server.ts`
   and the action redirects to `/dashboard`.
4. On failure, the form shows a generic invalid-credentials message.

```mermaid
flowchart TD
    A[Submit login form] --> B[login.ts]
    B --> C{Values valid?}
    C -->|No| D[Show field errors]
    C -->|Yes| E[Supabase signInWithPassword]
    E --> F{Accepted?}
    F -->|No| G[Show invalid credentials]
    F -->|Yes| H[Set session cookies]
    H --> I["/dashboard"]
```

The logout form in `components/app-sidebar.tsx` calls
`features/auth/actions/logout.ts`. It calls `supabase.auth.signOut()`, forwards
Supabase's cookie changes, and redirects to `/login`.

## Password recovery and update

1. `/forgot-password` renders
   `features/auth/components/forgot-password-form.tsx`.
2. `features/auth/actions/forgot-password.ts` validates with
   `features/auth/schemas/forgot-password-schema.ts` and calls
   `resetPasswordForEmail()`.
3. It passes `/auth/confirm?next=/reset-password` as a redirect URL. The route
   handler does not read `next`; its own `recovery` destination is
   `/reset-password`.
4. A recovery link in the expected format is verified by `verifyOtp()`, which
   establishes the Supabase recovery session before the redirect.
5. `/reset-password` renders
   `features/auth/components/reset-password-form.tsx`, which calls
   `features/auth/actions/update-password.ts`.
6. That action validates with `features/auth/schemas/update-password-schema.ts`,
   calls `getUser()`, and refuses an update when Supabase returns no user. With
   a user, it calls `updateUser({ password })`.

```mermaid
flowchart TD
    A[Submit forgot-password form] --> B[forgot-password.ts]
    B --> C{Email valid?}
    C -->|No| D[Show field error]
    C -->|Yes| E[Supabase resetPasswordForEmail]
    E --> F{Request accepted?}
    F -->|No| G[Show request error]
    F -->|Yes| H[Recovery email]
    H --> I["/auth/confirm recovery link"]
    I --> J{Verified?}
    J -->|No| K["/auth/error"]
    J -->|Yes| L["/reset-password"]
    L --> M[update-password.ts]
    M --> N{Supabase user exists?}
    N -->|No| O[Show invalid or expired session]
    N -->|Yes| P[Supabase updateUser]
```

`/reset-password` is public so the recovery page can open. It does not grant
password-change access: `update-password.ts` checks the Supabase session before
calling `updateUser()`.

The successful-update redirect is unreliable; see
[Known Issues and Limitations](./README.md#known-issues-and-limitations).
